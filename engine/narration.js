// Reads a page aloud: a player bar, a click on a sentence to start there, and a mark on the phrase being read.
// tools/narrate.mjs writes narration/<id>.js: for each text, its recording and the marks [offset, seconds, startsSentence].
// Offsets count visible characters: no furigana and no spaces.
window.Narration = (() => {
  const SPEED = { min: 0.5, max: 2, step: 0.05, normal: 1 };
  const MODES = [["main", "本文"], ["all", "なぜ？も"]];
  const BLOCKED = ".where,.controls,.reasons,.next,button,.readout:not(.captions)";
  const HEADER_PX = 72;
  const KEY_HELP = "キーボードで操作（↑ 再生・一時停止　→ 次の文　← 前の文　↓ もう一度　Esc 終わり）";
  const recordings = {};
  window.addNarration = (id, clips) => { recordings[id] = clips; };

  const shownNodes = node => node instanceof Text ? [node] : node instanceof Element && node.matches("rt,rp") ? [] : [...node.childNodes].flatMap(shownNodes);
  const lettersOf = element => shownNodes(element).flatMap(node => [...node.data.matchAll(/\S/gu)].map(({ 0: letter, index }) => ({ node, letter, index })));
  // text finds the recording; spoken keeps the spaces, for the voice.
  const textsOf = element => {
    const spoken = shownNodes(element).map(node => node.data).join("").replace(/\s+/g, " ").trim();
    return { text: spoken.replaceAll(" ", ""), spoken };
  };
  const rangesOf = (element, from, to) => [...Map.groupBy(lettersOf(element).slice(from, to), ({ node }) => node)].map(([node, letters]) => {
    const range = document.createRange(), last = letters.at(-1);
    range.setStart(node, letters[0].index);
    range.setEnd(node, last.index + last.letter.length);
    return range;
  });
  const mark = (name, ranges) => {
    if (!CSS.highlights) return;
    if (ranges.length) CSS.highlights.set(name, new Highlight(...ranges));
    else CSS.highlights.delete(name);
  };

  // An entry is one block of text. panel names the hidden part it belongs to, if any.
  const reasonEntries = (figure, step) => (figure.story.steps[step].why ?? []).flat().map((reason, row) => {
    const holder = document.createElement("div");
    holder.innerHTML = Lang.both(reason);
    const isShown = () => figure.story.step === step && figure.story.reasonsOpen && figure.querySelector(".reasons details")?.open !== false;
    return {
      figure, step, panel: `${figure.id} ${step}`, ...textsOf(holder.querySelector("[lang=ja]")), isShown,
      find: () => isShown() ? figure.querySelectorAll(".reasons ol span[lang=ja]")[row] : undefined,
      reveal: () => {
        if (figure.story.step !== step) figure.story.show(step);
        if (!figure.story.reasonsOpen) figure.story.showReasons(true);
        const words = figure.querySelector(".reasons details");
        if (words) words.open = true;
      },
    };
  });
  const captionEntry = (figure, element, step) => {
    const isShown = () => figure.story.step === step;
    return { figure, step, panel: null, ...textsOf(element), isShown, find: () => isShown() ? element : undefined, reveal: () => { if (!isShown() || !figure.story.reasonsOpen) figure.story.show(step); } };
  };
  const blockEntry = element => {
    const panel = element.closest("details");
    return { panel, isHeading: Boolean(element.closest("h1,h2,h3")), ...textsOf(element), isShown: () => !panel || panel.open, find: () => element, reveal: () => { if (panel) panel.open = true; } };
  };
  const entriesOf = main => [...main.querySelectorAll("span[lang=ja]")].filter(element => !element.closest(BLOCKED)).flatMap(element => {
    const captions = element.closest(".captions");
    if (!captions) return [blockEntry(element)];
    const figure = captions.parentElement, step = [...captions.children].indexOf(element.closest("p"));
    return [captionEntry(figure, element, step), ...reasonEntries(figure, step)];
  }).filter(entry => entry.text);

  // A line is one sentence of an entry.
  const linesOf = (entries, clips) => entries.filter(entry => clips[entry.text]).flatMap(entry => {
    const [file, marks] = clips[entry.text];
    const sentences = marks.filter(([, , startsSentence]) => startsSentence);
    return sentences.map(([from, start], i) => ({ entry, file, marks, from, start, to: sentences[i + 1]?.[0] ?? Infinity }));
  });

  const PREFIX = "visual-learning-narration-";
  const stored = (key, fallback) => { try { return localStorage.getItem(PREFIX + key) ?? fallback; } catch { return fallback; } };
  const store = (key, value) => { try { localStorage.setItem(PREFIX + key, value); } catch { /* storage may be blocked; the choice then lasts until reload */ } };

  const root = document.documentElement;
  const audio = new Audio(), nextAudio = new Audio();
  audio.preload = nextAudio.preload = "auto";
  const state = {
    main: null, page: null, nextPage: null, lines: [], at: -1, status: "idle", error: "", loaded: null, request: 0, frame: 0, phrase: null,
    isSingle: false, continuesOn: null, keyboard: false,
    isOn: stored("on", "") === "yes", mode: stored("mode", "main"), speed: +stored("speed", SPEED.normal),
  };
  const current = () => state.lines[state.at];

  const icon = (body, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    play: icon('<path d="M8 5v14l11-7z"/>', 22),
    pause: icon('<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>', 22),
    previous: icon('<rect x="5" y="6" width="2.5" height="12" rx="1"/><path d="M20 6v12L9.5 12z"/>'),
    next: icon('<rect x="16.5" y="6" width="2.5" height="12" rx="1"/><path d="M4 6v12l10.5-6z"/>'),
    replay: icon('<path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>'),
    keyboard: icon('<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></g>'),
    close: icon('<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', 18),
  };
  const bar = document.createElement("section");
  bar.className = "player";
  bar.setAttribute("aria-label", "朗読");
  bar.innerHTML = `<div class="progress"><div></div></div><div class="row">
    <div class="moves"><button data-do="previous" aria-label="前の文">${ICONS.previous}</button><button data-do="toggle"></button><button data-do="next" aria-label="次の文">${ICONS.next}</button><button data-do="replay" aria-label="この文をもう一度" title="この文をもう一度">${ICONS.replay}</button></div>
    <div class="modes">${MODES.map(([mode, label]) => `<button data-mode="${mode}">${label}</button>`).join("")}</div><span class="error" role="status"></span>
    <div class="settings"><span class="count"></span><div class="speed"><button data-do="speed" aria-label="再生速度" aria-expanded="false"></button><div hidden><input type="range" min="${SPEED.min}" max="${SPEED.max}" step="${SPEED.step}" aria-label="再生速度"><span></span></div></div><button data-do="keyboard" aria-label="キーボード操作モード" title="${KEY_HELP}">${ICONS.keyboard}</button><button data-do="close" aria-label="プレーヤーを閉じる">${ICONS.close}</button></div></div>`;
  const part = selector => bar.querySelector(selector);
  const speedPanel = part(".speed>div"), speedInput = part("input");

  // Hidden parts are read when asked for, or when the reader started inside one and it is still open.
  const isRead = ({ entry }) => state.mode === "all" || !entry.panel || (entry.panel === current()?.entry.panel && entry.isShown());
  const nextAt = () => state.lines.findIndex((line, i) => i > state.at && isRead(line));
  const previousAt = () => state.lines.findLastIndex((line, i) => i < state.at && isRead(line));
  // With nothing chosen, reading starts at the first text on the screen.
  const firstAt = () => {
    const onScreen = state.lines.findIndex(line => isRead(line) && line.entry.isShown() && line.entry.find().getBoundingClientRect().bottom > HEADER_PX);
    return scrollY > 0 && onScreen >= 0 ? onScreen : state.lines.findIndex(isRead);
  };

  const paint = () => {
    const isVisible = state.isOn && state.lines.length > 0;
    bar.hidden = !isVisible;
    root.dataset.narration = isVisible ? "on" : "off";
    listen?.setAttribute("aria-pressed", state.isOn);
    if (listen) listen.style.visibility = state.lines.length ? "" : "hidden";
    const read = state.lines.filter(isRead), position = read.indexOf(current()) + 1;
    part(".progress>div").style.width = `${read.length ? 100 * position / read.length : 0}%`;
    part(".count").textContent = `${position} / ${read.length}`;
    const isPlaying = state.status === "playing" || state.status === "loading";
    const toggleButton = part("[data-do=toggle]");
    if (toggleButton.dataset.shows !== String(isPlaying)) {
      toggleButton.dataset.shows = isPlaying;
      toggleButton.innerHTML = isPlaying ? ICONS.pause : ICONS.play;
      toggleButton.setAttribute("aria-label", isPlaying ? "一時停止" : "再生");
    }
    bar.querySelectorAll("[data-mode]").forEach(button => button.setAttribute("aria-pressed", button.dataset.mode === state.mode));
    part("[data-do=keyboard]").setAttribute("aria-pressed", state.keyboard);
    part(".error").textContent = state.error;
    part("[data-do=speed]").textContent = speedPanel.querySelector("span").textContent = `${state.speed.toFixed(2)}x`;
    speedInput.value = state.speed;
    if (navigator.mediaSession) navigator.mediaSession.playbackState = isPlaying ? "playing" : state.status === "paused" ? "paused" : "none";
    const spoken = state.status === "idle" ? undefined : current()?.entry.find();
    state.main?.querySelectorAll(".speaking").forEach(element => element.classList.toggle("speaking", element === spoken));
    spoken?.classList.add("speaking");
  };

  const markPhrase = () => {
    const line = current(), element = state.status === "idle" ? undefined : line?.entry.find();
    if (!element) { state.phrase = null; mark("spoken-text", []); return; }
    const time = state.loaded === line.entry ? audio.currentTime : line.start;
    const spokenAt = Math.max(line.marks.findLastIndex(([from, seconds]) => from <= line.from || seconds <= time), 0);
    const [from] = line.marks[spokenAt];
    if (state.phrase?.element === element && state.phrase.from === from) return;
    state.phrase = { element, from };
    mark("spoken-text", rangesOf(element, from, line.marks[spokenAt + 1]?.[0]));
  };

  const follow = () => {
    const { entry } = current(), element = entry.find();
    if (!element) return;
    const isCaption = entry.figure && !entry.panel;
    const target = isCaption ? entry.figure : element;
    const { top, bottom, height } = target.getBoundingClientRect();
    const floor = innerHeight - bar.offsetHeight;
    if (top >= HEADER_PX && bottom <= floor) return;
    const room = floor - HEADER_PX;
    scrollBy({ top: height < room ? top - HEADER_PX - (room - height) / 2 : top - HEADER_PX, behavior: "smooth" });
  };

  const setStatus = status => {
    state.status = status;
    cancelAnimationFrame(state.frame);
    if (status === "playing") state.frame = requestAnimationFrame(watch);
    paint();
    markPhrase();
  };
  const pause = () => {
    state.request++;
    audio.pause();
    setStatus("paused");
  };
  const fail = error => {
    console.error(error);
    audio.pause();
    state.loaded = null;
    state.error = "音声を再生できません";
    setStatus("paused");
  };

  // The recording runs on into the next sentence of the same block by itself.
  const keepUp = () => {
    if (state.status !== "playing") return;
    const at = state.lines.findLastIndex(line => line.entry === current().entry && line.start <= audio.currentTime + 0.02);
    if (at > state.at && state.isSingle) { pause(); return; }
    if (at > state.at) { state.at = at; paint(); }
    markPhrase();
  };
  const watch = () => {
    keepUp();
    if (state.status === "playing") state.frame = requestAnimationFrame(watch);
  };

  const fileUrl = line => `narration/${line.file}`;
  const start = async () => {
    const request = ++state.request;
    setStatus("loading");
    try { await audio.play(); } catch (error) {
      if (request === state.request) fail(error);
      return;
    }
    if (request !== state.request) return;
    state.error = "";
    setStatus("playing");
  };
  const play = (at, isSingle = false) => {
    const line = state.lines[at];
    if (!line) return;
    const isSameBlock = current()?.entry === line.entry && state.status !== "idle";
    state.at = at;
    state.isSingle = isSingle;
    if (!isSameBlock || !line.entry.isShown()) line.entry.reveal();
    if (state.loaded !== line.entry) audio.src = fileUrl(line);
    state.loaded = line.entry;
    audio.defaultPlaybackRate = audio.playbackRate = state.speed;
    audio.currentTime = line.start;
    follow();
    start();
    const following = state.lines[nextAt()];
    if (following && following.entry !== line.entry) nextAudio.src = fileUrl(following);
  };

  const finishPage = () => {
    state.at = -1;
    state.loaded = null;
    state.continuesOn = state.nextPage;
    setStatus("idle");
    if (state.nextPage) location.hash = `#${state.nextPage}`;
  };
  const isPlaying = () => state.status === "playing" || state.status === "loading";
  const actions = {
    toggle: () => {
      if (isPlaying()) { pause(); return; }
      const canResume = state.status === "paused" && state.loaded === current()?.entry;
      if (!canResume) { play(state.at < 0 ? firstAt() : state.at); return; }
      state.isSingle = false;
      if (!audio.ended) { start(); return; }
      if (nextAt() < 0) finishPage();
      else play(nextAt());
    },
    // As in yomi-sapo: while paused, a step reads that one sentence and stops.
    next: () => play(state.at < 0 ? firstAt() : nextAt(), state.status === "paused"),
    previous: () => play(state.at < 0 ? firstAt() : previousAt(), state.status === "paused"),
    replay: () => play(state.at < 0 ? firstAt() : state.at),
    speed: () => showSpeed(speedPanel.hidden),
    keyboard: () => { state.keyboard = !state.keyboard; paint(); },
    close: () => turn(false),
  };
  const showSpeed = isOpen => {
    speedPanel.hidden = !isOpen;
    part("[data-do=speed]").setAttribute("aria-expanded", isOpen);
  };
  const stop = () => {
    state.request++;
    audio.pause();
    state.at = -1;
    state.loaded = null;
    state.error = "";
    setStatus("idle");
  };
  const turn = isOn => {
    state.isOn = isOn;
    store("on", isOn ? "yes" : "no");
    mark("pointed-text", []);
    if (isOn) { paint(); return; }
    state.keyboard = false;
    showSpeed(false);
    stop();
  };

  audio.addEventListener("ended", () => {
    if (state.status !== "playing") return;
    if (state.isSingle) { setStatus("paused"); return; }
    if (nextAt() < 0) finishPage();
    else play(nextAt());
  });
  audio.addEventListener("timeupdate", keepUp);
  // A pause that did not come from here, such as another app taking the sound.
  audio.addEventListener("pause", () => { if (state.status === "playing" && !audio.ended) setStatus("paused"); });

  const KEYS = { ArrowUp: actions.toggle, ArrowRight: actions.next, ArrowLeft: actions.previous, ArrowDown: actions.replay, Escape: actions.keyboard };
  addEventListener("keydown", event => {
    if (!state.keyboard || bar.hidden || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.target.matches?.("input,textarea,[contenteditable]")) return;
    const action = KEYS[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  });
  addEventListener("pointerdown", event => { if (!event.target.closest?.(".speed")) showSpeed(false); });
  bar.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (button?.dataset.do) actions[button.dataset.do]();
    if (!button?.dataset.mode) return;
    state.mode = button.dataset.mode;
    store("mode", state.mode);
    paint();
  });
  speedInput.addEventListener("input", () => {
    state.speed = +speedInput.value;
    store("speed", state.speed);
    audio.defaultPlaybackRate = audio.playbackRate = state.speed;
    paint();
  });

  // Otherwise the slider keeps the arrow keys.
  speedInput.addEventListener("change", () => { if (state.keyboard) speedInput.blur(); });

  const distance = ({ left, right, top, bottom }, x, y) => Math.hypot(Math.max(left - x, 0, x - right), Math.max(top - y, 0, y - bottom));
  const lineUnder = event => {
    if (bar.hidden || event.target.closest?.("a,button,input,summary,svg")) return -1;
    const element = event.target.closest?.("span[lang=ja]");
    if (!element) return -1;
    const reach = line => Math.min(...rangesOf(element, line.from, line.to).flatMap(range => [...range.getClientRects()]).map(box => distance(box, event.clientX, event.clientY)));
    const found = state.lines.map((line, at) => ({ line, at })).filter(({ line }) => line.entry.isShown() && line.entry.find() === element).map(({ line, at }) => ({ at, reach: reach(line) }));
    return found.length ? found.reduce((best, one) => one.reach < best.reach ? one : best).at : -1;
  };
  const point = event => {
    const at = lineUnder(event), line = state.lines[at];
    mark("pointed-text", line ? rangesOf(line.entry.find(), line.from, line.to) : []);
  };
  const choose = event => {
    const at = lineUnder(event);
    if (at < 0 || !getSelection().isCollapsed) return;
    play(at);
  };
  // The reader turned the figure to another step: the reading goes along.
  const followStep = event => {
    const entry = current()?.entry;
    if (entry?.figure !== event.target || entry.step === event.detail) return;
    const at = state.lines.findIndex(line => line.entry.figure === entry.figure && line.entry.step === event.detail);
    if (at < 0) return;
    if (isPlaying()) play(at);
    else { state.at = at; paint(); markPhrase(); }
  };

  const load = id => recordings[id] ? Promise.resolve() : new Promise(resolve => {
    const script = document.createElement("script");
    script.src = `narration/${id}.js`;
    script.onload = script.onerror = resolve;
    document.head.append(script);
  });
  const open = async ({ id, main, nextPage, title }) => {
    if (!SUBJECT.narration) return;
    const page = {};
    state.page = page;
    main.addEventListener("click", choose);
    main.addEventListener("pointermove", point);
    main.addEventListener("pointerleave", point);
    main.addEventListener("story-step", followStep);
    await load(id);
    if (state.page !== page) return;
    Object.assign(state, { main, nextPage, lines: linesOf(entriesOf(main), recordings[id] ?? {}) });
    if (navigator.mediaSession) navigator.mediaSession.metadata = new MediaMetadata({ title, artist: SUBJECT.title });
    const continues = state.continuesOn === id && state.isOn;
    state.continuesOn = null;
    paint();
    if (continues) play(firstAt());
  };
  const close = () => {
    stop();
    mark("pointed-text", []);
    Object.assign(state, { page: null, lines: [] });
    paint();
  };

  const makeListenButton = () => {
    const button = document.createElement("button");
    button.type = "button";
    button.id = "listen";
    button.textContent = "朗読";
    button.onclick = () => turn(!state.isOn);
    document.querySelector(".tools").prepend(button);
    return button;
  };
  const listen = SUBJECT.narration ? makeListenButton() : null;
  if (SUBJECT.narration) {
    bar.querySelectorAll("button").forEach(button => { button.type = "button"; });
    document.body.append(bar);
    Object.entries({ play: () => { if (!isPlaying()) actions.toggle(); }, pause: () => { if (isPlaying()) pause(); }, nexttrack: actions.next, previoustrack: actions.previous })
      .forEach(([action, run]) => navigator.mediaSession?.setActionHandler(action, () => { if (!bar.hidden) run(); }));
    paint();
  }
  return { open, close, entriesOf };
})();
