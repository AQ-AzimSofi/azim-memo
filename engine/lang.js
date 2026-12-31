// Japanese and English occupy the same grid cell; only visibility changes, so switching never moves the page.
window.Lang = (() => {
  const INTERFACE = {
    "Contents": "目次", "Back": "戻る", "Next": "次へ", "Replay": "もう一度", "Why?": "なぜ？", "In words": "ことばで読む", "# of #": "# / #",
    "The story of this chapter": "この章の物語",
    "Tick when you can explain this": "説明できるようになったら押す", "I can explain this": "説明できる",
  };
  const RUBY = {
    磁石: "じしゃく", 銀: "ぎん", 炉: "ろ", 板: "いた", 跡: "あと", 帯: "おび", 捨: "す", 謎: "なぞ", 影: "かげ", 軸: "じく", 矢印: "やじるし",
    状態: "じょうたい", 確率: "かくりつ", 確実: "かくじつ", 成分: "せいぶん", 行列: "ぎょうれつ", 粒子: "りゅうし", 運動量: "うんどうりょう",
    質量: "しつりょう", 位置: "いち", 面積: "めんせき", 正方形: "せいほうけい", 三平方: "さんへいほう", 定理: "ていり", 曲線: "きょくせん",
    固有値: "こゆうち", 固有: "こゆう", 波動関数: "はどうかんすう", 微分: "びぶん", 積: "せき", 項: "こう", 定数: "ていすう", 角度: "かくど",
    下限: "かげん", 瞬間: "しゅんかん", 北東: "ほくとう", 狭: "せま", 隠: "かく", 余分: "よぶん", 限: "かぎ", 単位: "たんい", 逆: "ぎゃく", 半々: "はんはん", 金属: "きんぞく", 指輪: "ゆびわ", 粒: "つぶ", 溶: "と", 蒸発: "じょうはつ", 沸: "わ", 水蒸気: "すいじょうき", 穴: "あな", 原子核: "げんしかく", 無視: "むし", 反発: "はんぱつ", 真上: "まうえ", 真下: "ました", 乱: "みだ", 否定: "ひてい", 不等式: "ふとうしき", 直角三角形: "ちょっかくさんかくけい", 直角: "ちょっかく", 一致: "いっち", 装置: "そうち", 共通: "きょうつう", 不確定性原理: "ふかくていせいげんり", 極: "きょく", 測定: "そくてい", 測: "はか", 虚数: "きょすう", 距離: "きょり", 一瞬: "いっしゅん", 埋: "う", 超: "こ", 振幅: "しんぷく", 目盛: "めも", 閉: "と", 互: "たが",
  };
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

  const KEY = "qm-course-language", root = document.documentElement;
  const read = () => { try { return localStorage.getItem(KEY) || "ja"; } catch { return "ja"; } };
  const set = language => {
    root.dataset.lang = root.lang = language;
    try { localStorage.setItem(KEY, language); } catch { /* storage may be blocked; the choice then lasts until reload */ }
  };
  set(read());
  return { use, both, pair, svg, translatePage, toggle: () => set(root.dataset.lang === "ja" ? "en" : "ja") };
})();
