// Japanese and English occupy the same grid cell; only visibility changes, so switching never moves the page.
// A subject with language: "ja" is written in Japanese only: its text gets furigana, and nothing is translated or switched.
window.Lang = (() => {
  const INTERFACE = {
    So: "だから", "# of # lessons ticked.": "#ページ読み終わりました（全部で#ページ）。", "This lesson is not written yet.": "このページは、まだ書いていません。", Play: "再生", Pause: "一時停止", "Contents": "目次", "Animate": "動かす", "Show the answer": "答えを見る", "My notes": "自分のメモ", "Dark": "暗くする", "Light": "明るくする", "Why?": "なぜ？", "In words": "ことばで読む",
    "The story of this chapter": "この章の物語",
    "Tick when you can explain this": "説明できるようになったら押す", "I can explain this": "説明できる",
  };
  const JAPANESE_ONLY = SUBJECT.language === "ja";
  const RUBY = SUBJECT.ruby;
  const NUMBER = /\d+(?:\.\d+)?/g;
  const targetsOf = ruby => new RegExp(String.raw`\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|<[^>]*>|${Object.keys(ruby).sort((a, b) => b.length - a.length).join("|")}`, "g");
  const page = { words: null, ruby: RUBY, targets: targetsOf(RUBY) };
  const withRuby = text => text.replace(page.targets, hit => page.ruby[hit] ? `<ruby>${hit}<rt>${page.ruby[hit]}</rt></ruby>` : hit);

  const needsWords = english => /[a-z]{2,}/i.test(english.replace(/<[^>]*>|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, ""));
  const translate = english => {
    const words = { ...INTERFACE, ...page.words };
    if (Object.hasOwn(words, english)) return words[english];
    const pattern = words[english.replace(NUMBER, "#")];
    if (pattern) {
      const numbers = english.match(NUMBER);
      return pattern.split("#").map((piece, i) => (i ? numbers[i - 1] : "") + piece).join("");
    }
    if (page.words && needsWords(english)) reportError(new Error(`no Japanese for: ${english}`));
    return undefined;
  };
  const pair = (english, japanese) => `<span class="two">${JAPANESE_ONLY ? "" : `<span lang="en">${english}</span>`}<span lang="ja">${withRuby(japanese)}</span></span>`;
  const both = english => {
    const japanese = translate(english) ?? (JAPANESE_ONLY ? english : undefined);
    return japanese === undefined ? english : pair(english, japanese);
  };
  const svg = markup => markup.replace(/<text([^>]*)>([^<]+)<\/text>/g, (whole, attributes, english) => {
    const japanese = translate(english);
    if (JAPANESE_ONLY) return `<text${attributes} lang="ja">${japanese ?? english}</text>`;
    return japanese === undefined ? whole : `<text${attributes} lang="en">${english}</text><text${attributes} lang="ja">${japanese}</text>`;
  });
  // Titles and messages around a lesson: bilingual subjects keep them as they are written.
  const native = text => JAPANESE_ONLY ? both(text) : text;
  const translatePage = main => {
    if (!page.words && !JAPANESE_ONLY) return;
    main.querySelectorAll(`h2,h3,p,figcaption,summary,small,li,.eq>div${JAPANESE_ONLY ? ",th,td,dt,dd" : ""}`).forEach(element => {
      const english = element.innerHTML.trim();
      if (english) element.innerHTML = both(english);
    });
  };

  // A page can add its own furigana with the entry "@ruby": 語:よみ pairs separated by spaces.
  const use = words => {
    page.words = words ?? null;
    page.ruby = { ...RUBY, ...Object.fromEntries((words?.["@ruby"] ?? "").split(" ").filter(Boolean).map(pair => pair.split(":"))) };
    page.targets = targetsOf(page.ruby);
  };

  const KEY = "visual-learning-language", root = document.documentElement;
  const read = () => { try { return localStorage.getItem(KEY) || "ja"; } catch { return "ja"; } };
  const set = language => {
    root.dataset.lang = root.lang = language;
    if (JAPANESE_ONLY) return;
    try { localStorage.setItem(KEY, language); } catch { /* storage may be blocked; the choice then lasts until reload */ }
  };
  set(JAPANESE_ONLY ? "ja" : read());
  return { use, both, pair, svg, native, translatePage, japaneseOnly: JAPANESE_ONLY, toggle: () => set(JAPANESE_ONLY || root.dataset.lang === "en" ? "ja" : "en") };
})();
