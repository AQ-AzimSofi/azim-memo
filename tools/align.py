# /// script
# requires-python = ">=3.11,<3.13"
# dependencies = ["faster-whisper", "mecab-python3", "unidic-lite", "numpy"]
# ///
"""Find when each part of a recorded text is spoken: uv run tools/align.py <jobs.json>

in:  [{"file": raw 16-bit mono sound, "rate": 24000, "texts": ["...", ...], "result": file to write}], the texts in the order they are read.
out: one file per job, {"score": 0 to 1, "heard": "...", "unsure": [text numbers], "cues": [{"start", "end", "marks": [[offset, seconds, startsSentence]]}]}
Offsets count visible characters, without spaces. Seconds in marks count from the start of the text. Every mark starts a 文節.
"""

import json
import os
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from dataclasses import dataclass
from difflib import SequenceMatcher
from functools import lru_cache

import numpy as np

MODEL = "small"
WORKERS = 2
THREADS_PER_WORKER = 6
HEARING_RATE = 16000
FRAME_SECS = 0.01
SILENCE_SHARE_OF_PEAK = 0.02
MIN_SILENCE_SECS = 0.12
SEARCH_MARGIN_SECS = 0.15
LEAD_IN_SECS = 0.06
SNAP_SECS = 0.2
SMALL_KANA = set("ャュョァィゥェォヮ")
CONTENT_WORDS = ("名詞", "代名詞", "動詞", "形容詞", "形状詞", "副詞", "連体詞", "接続詞", "感動詞", "接頭辞")


@dataclass
class Token:
    offset: int
    surface: str
    sound: str
    kind: str


@lru_cache(maxsize=1)
def tagger():
    import MeCab

    return MeCab.Tagger()


@lru_cache(maxsize=1)
def listener():
    from faster_whisper import WhisperModel

    return WhisperModel(MODEL, device="cpu", compute_type="int8", cpu_threads=THREADS_PER_WORKER)


def visible(text):
    return re.sub(r"\s", "", text)


def tokens_of(text):
    """Words of a text without spaces, with how each one sounds. Punctuation has no sound."""
    found, offset = [], 0
    for line in tagger().parse(text).splitlines():
        fields = line.split("\t")
        if len(fields) < 5:
            continue
        surface, kind = fields[0], fields[4]
        sound = "" if "記号" in kind else (fields[1] or surface).lower()
        found.append(Token(offset, surface, sound, kind))
        offset += len(surface)
    return found


def starts_phrase(token, before):
    if before is None:
        return True
    if before.kind.startswith(("接頭辞", "補助記号-括弧開")):
        return False
    if token.kind.startswith("補助記号-括弧開"):
        return True
    if before.kind.startswith("補助記号") and not before.kind.startswith("補助記号-括弧閉"):
        return not token.kind.startswith("補助記号")
    if not token.kind.startswith(CONTENT_WORDS):
        return False
    if "非自立可能" in token.kind and (before.surface in ("て", "で") or before.kind.startswith(("動詞", "名詞", "助動詞"))):
        return False
    is_compound = token.kind.startswith("名詞") and before.kind.startswith(("名詞", "接尾辞"))
    return not is_compound


def sentence_offsets(text):
    """A quotation that the sentence goes on after, like 「なぜ？」と, does not end it."""
    ends = [m.end() for m in re.finditer(r"[。！？]+([」』）]*)", text) if not (m.group(1) and re.match(r"[ぁ-ん]", text[m.end():]))]
    return [0] + [end for end in ends if end < len(text)]


def hear(sound):
    segments, _ = listener().transcribe(sound, language="ja", word_timestamps=True, beam_size=1, condition_on_previous_text=False)
    return [word for segment in segments for word in segment.words]


def timed_sounds(words):
    """Every kana heard, with the second it starts at."""
    letters = [
        (letter, word.start + (word.end - word.start) * i / len(word.word.strip()))
        for word in words
        for i, letter in enumerate(word.word.strip())
        if letter.strip()
    ]
    heard = "".join(letter for letter, _ in letters)
    times = [time for _, time in letters] + [words[-1].end if words else 0.0]
    sounds = []
    for token in tokens_of(heard):
        begin, end = times[token.offset], times[min(token.offset + len(token.surface), len(times) - 1)]
        sounds += [(kana, begin + (end - begin) * i / len(token.sound)) for i, kana in enumerate(token.sound)]
    return heard, sounds


def silences_in(sound):
    size = int(HEARING_RATE * FRAME_SECS)
    frames = sound[: len(sound) // size * size].reshape(-1, size)
    loudness = np.sqrt((frames**2).mean(axis=1))
    is_quiet = np.concatenate([[False], loudness < loudness.max() * SILENCE_SHARE_OF_PEAK, [False]])
    edges = np.flatnonzero(np.diff(is_quiet.astype(int)))
    spans = [(begin * FRAME_SECS, end * FRAME_SECS) for begin, end in zip(edges[::2], edges[1::2])]
    return [(begin, end) for begin, end in spans if end - begin >= MIN_SILENCE_SECS]


def align(job):
    pcm = np.fromfile(job["file"], dtype=np.int16).astype(np.float32) / 32768
    length = len(pcm) / job["rate"]
    sound = np.interp(np.arange(int(length * HEARING_RATE)) / HEARING_RATE, np.arange(len(pcm)) / job["rate"], pcm).astype(np.float32)
    texts = [visible(text) for text in job["texts"]]
    words = [tokens_of(text) for text in texts]
    bases = np.cumsum([0] + [len(text) for text in texts])
    expected = [
        (kana, bases[text_i] + token.offset + len(token.surface) * i / len(token.sound))
        for text_i, tokens in enumerate(words)
        for token in tokens
        for i, kana in enumerate(token.sound)
    ]
    heard, sounds = timed_sounds(hear(sound))
    matcher = SequenceMatcher(None, [kana for kana, _ in expected], [kana for kana, _ in sounds], autojunk=False)
    pairs = [(block.a + i, sounds[block.b + i][1]) for block in matcher.get_matching_blocks() for i in range(block.size)]
    known = [(-1, 0.0)] + pairs + [(len(expected), length)]
    times = np.interp(np.arange(len(expected)), [i for i, _ in known], [time for _, time in known])
    places = np.array([place for _, place in expected])
    silences = silences_in(sound)

    def sound_at(place):
        return min(int(np.searchsorted(places, place - 1e-6)), len(times) - 1)

    def pause_before(place, after=-1.0):
        """The longest silence between the last kana before a place and the kana after it, later than the second given."""
        first = sound_at(place)
        low, high = times[max(first - 1, 0)] - SEARCH_MARGIN_SECS, times[min(first + 1, len(times) - 1)] + SEARCH_MARGIN_SECS
        near = [(begin, end) for begin, end in silences if end > low and after < begin < high]
        return max(near, key=lambda span: span[1] - span[0], default=None)

    # A short word must not get the same pause on both sides.
    gaps = []
    for base in bases[1:-1]:
        gaps.append(pause_before(base, max((gap[1] for gap in gaps if gap), default=-1.0)))
    guesses = [float(times[sound_at(base)]) for base in bases[1:-1]]
    starts = [0.0] + [gap[1] - LEAD_IN_SECS if gap else guess for gap, guess in zip(gaps, guesses)]
    ends = [gap[0] + LEAD_IN_SECS if gap else guess for gap, guess in zip(gaps, guesses)] + [length]
    opening = next((end for begin, end in silences if begin < 0.05), LEAD_IN_SECS)
    closing = next((begin for begin, end in silences if end > length - 0.05), length - LEAD_IN_SECS)
    starts[0], ends[-1] = max(0.0, opening - LEAD_IN_SECS), min(length, closing + LEAD_IN_SECS)

    def mark_time(place, is_sentence, latest):
        guess = float(times[sound_at(place)])
        if is_sentence:
            pause = pause_before(place)
            return pause[1] - LEAD_IN_SECS if pause else guess
        # A silence that began before the previous phrase did belongs to that phrase.
        return next((end for begin, end in silences if begin > latest and abs(end - guess) <= SNAP_SECS), guess)

    def cue(text_i):
        sentences = set(sentence_offsets(texts[text_i]))
        phrases = {token.offset for token, before in zip(words[text_i], [None] + words[text_i]) if starts_phrase(token, before)}
        marks, latest = [], 0.0
        for offset in sorted(sentences | phrases):
            seconds = 0.0 if offset == 0 else mark_time(bases[text_i] + offset, offset in sentences, starts[text_i] + latest) - starts[text_i]
            latest = max(latest, min(seconds, ends[text_i] - starts[text_i]))
            marks.append([offset, round(latest, 2), int(offset in sentences)])
        return {"start": round(starts[text_i], 3), "end": round(ends[text_i], 3), "marks": marks}

    unsure = [i for i, gap in enumerate(gaps) if gap is None] + [i for i in range(len(texts)) if ends[i] - starts[i] < 0.15]
    return {"score": round(matcher.ratio(), 3), "heard": heard, "unsure": sorted(set(unsure)), "cues": [cue(i) for i in range(len(texts))]}


def main():
    with open(sys.argv[1], encoding="utf-8") as file:
        jobs = json.load(file)
    with ProcessPoolExecutor(min(WORKERS, max(1, len(jobs)))) as pool:
        for number, (job, result) in enumerate(zip(jobs, pool.map(align, jobs)), 1):
            unfinished = job["result"] + ".part"
            with open(unfinished, "w", encoding="utf-8") as file:
                json.dump(result, file, ensure_ascii=False)
            os.replace(unfinished, job["result"])
            print(f"aligned {number} of {len(jobs)}", flush=True)


if __name__ == "__main__":
    main()
