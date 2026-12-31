// Japanese and English occupy the same grid cell; only visibility changes, so switching never moves the page.
window.Lang = (() => {
  const INTERFACE = {
    So: "だから", Play: "再生", Pause: "一時停止", "Contents": "目次", "Back": "戻る", "Next": "次へ", "Replay": "もう一度", "Why?": "なぜ？", "In words": "ことばで読む", "# of #": "# / #",
    "The story of this chapter": "この章の物語",
    "Tick when you can explain this": "説明できるようになったら押す", "I can explain this": "説明できる",
  };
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
  const pair = (english, japanese) => `<span class="two"><span lang="en">${english}</span><span lang="ja">${withRuby(japanese)}</span></span>`;
  const both = english => {
    const japanese = translate(english);
    return japanese === undefined ? english : pair(english, japanese);
  };
  const svg = markup => markup.replace(/<text([^>]*)>([^<]+)<\/text>/g, (whole, attributes, english) => {
    const japanese = translate(english);
    return japanese === undefined ? whole : `<text${attributes} lang="en">${english}</text><text${attributes} lang="ja">${japanese}</text>`;
  });
  const translatePage = main => {
    if (!page.words) return;
    main.querySelectorAll("h2,h3,p,figcaption,summary,small,li,.eq>div").forEach(element => {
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
    try { localStorage.setItem(KEY, language); } catch { /* storage may be blocked; the choice then lasts until reload */ }
  };
  set(read());
  return { use, both, pair, svg, translatePage, toggle: () => set(root.dataset.lang === "ja" ? "en" : "ja") };
})();
