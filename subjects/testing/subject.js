// Everything the engine needs to know about this subject.
window.SUBJECT = {
  title: "How do I know that code works?",
  storageKey: "testing",
  // Every page is a story, so equations and Python are not required here.
  lessonParts: ['class="lead"', "<figure"],
  // A step names its page with from: ["K 42-43"]. tools/check.mjs fails on a step with no source and no mark.
  books: {
    K: { name: "Khorikov, Unit Testing", pages: ["p.", "p."] },
    F: { name: "Feathers, Working Effectively with Legacy Code", pages: ["p.", "p."] },
    O: { name: "Osmani, Beyond Vibe Coding", pages: ["p.", "p."] },
    C: { name: "Ford, Agentic Engineering at Scale (early release)", pages: ["PDF p.", "PDF p."] },
  },
  homeHeading: "そのコード、正しいと言える？",
  homeLead: "テストの本を2冊、AIと開発する本を2冊読み、「コードが正しいとどうやって分かるのか」を絵で追います。自分で書いていないコードも対象です。",
  // Furigana, used on every page of the subject: word, then reading.
  ruby: { 傘: "かさ", 料金: "りょうきん", 領収書: "りょうしゅうしょ", 上限: "じょうげん", 修理: "しゅうり", 仕様: "しよう", 比: "くら", 並: "なら", 黙: "だま", 捨: "す", 棒: "ぼう", 触: "ふ", 輪: "わ", 範囲: "はんい", 損: "そん" },
};
