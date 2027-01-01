addLesson("1-0", {
html: "<p class=\"lead\"><strong>動かす</strong>を押すと絵が動きます。クイズが出たら、先に自分の答えを考えてみてください。</p>\n\n<h2>話の前に：だれと、何が出てくる？</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>この章に出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>技術</td><td>学んで、練習して、身につけるもの。大工仕事、音楽、医学など。英語の題名 The Art of Loving の art にあたります。</td></tr>\n<tr><td>前提</td><td>話を始めるために、先に「こうだ」と決めておくこと。</td></tr>\n<tr><td>対象</td><td>気持ちや行動が向かう相手。ここでは「愛する相手」。</td></tr>\n<tr><td>習練</td><td>身につくまで、くり返し練習すること。</td></tr>\n<tr><td>直観</td><td>順番に考えなくても、見てすぐに分かる力。</td></tr>\n</table></details>\n\n<h2>1. 愛はどっちに近い？</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. 愛の悩みは、どっちの矢印？</h2>\n<figure id=\"s2\"></figure>\n<p class=\"aloud belief\">思いこみ1「愛の問題とは、どうすれば愛されるかだ」</p>\n\n<h2>3. いい相手さえ見つかれば？</h2>\n<figure id=\"s3\"></figure>\n<p class=\"aloud belief\">思いこみ2「愛するのは簡単で、むずかしいのは相手探しだ」</p>\n<details class=\"ex\"><summary>でも、相手によって愛しやすさは違うのでは？</summary><p>もっともな疑問です。ただ、第一章はそこまで答えていません。言っているのは「多くの人が相手のことばかり考えて、自分の能力を忘れている」ということです。相手と能力の関係は、第二章の3でくわしく出てきます。</p></details>\n\n<h2>4. ときめきは何の大きさ？</h2>\n<figure id=\"s4\"></figure>\n<p class=\"aloud belief\">思いこみ3「恋に落ちることと、愛しつづけることは同じだ」</p>\n<h3>試してみよう：壁の高さを変える</h3>\n<figure id=\"walls\"><p class=\"readout\" aria-live=\"polite\"></p><figcaption>壁を高くしたり低くしたりして、線のいちばん高い所と、右の端を見くらべてください。線の形は考え方を表した絵で、測ったデータではありません。</figcaption></figure>\n\n<h2>5. 失敗したら、どうする？</h2>\n<figure id=\"s5\"></figure>\n\n<h2>6. 技術はどうやって身につく？</h2>\n<figure id=\"s6\"></figure>\n\n<h2>7. それなのに、なぜ学ばない？</h2>\n<figure id=\"s7\"></figure>\n\n<h2>この章を1枚で</h2>\n<figure id=\"all\"></figure>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>「落ちる」と「技術」の対比、3つの思いこみ、結婚の変化、市場のたとえ、医学の例、力を成功などに使ってしまうこと。</td></tr>\n<tr><th>本の別の場所から</th><td>絵を描く人の例は、第二章の3にあります。</td></tr>\n<tr><th>このページで足した</th><td>穴と階段、2本の矢印、星の数、壁の絵、ときめきのグラフ、コップの水。考えを見えるようにするための絵です。5の「同じことを続ける」という扉も足しました。本に出てくるのは、やめることと、原因を調べて学ぶことだけです。</td></tr>\n<tr><th>時代の違い</th><td>もとの本は1956年に出ました。「男は成功、女は見た目を磨く」という部分は、フロムがそのころの社会を見て書いたものです。</td></tr>\n</table>\n<details class=\"ex\"><summary>「はじめに」には何が書いてある？</summary><p>すぐに使えるコツを期待するとがっかりする、とフロムは先に断っています。愛は、だれでも簡単にひたれる感情ではありません。自分の人格全体を育てないと、人を愛そうとしてもうまくいかない、というのがこの本の主張です。人格の話は、第四章の「習練」につながります。</p></details>\n\n<h2>自分のことばで</h2>\n<p>友だちに「愛に技術なんていらないよ」と言われました。3つの思いこみのうち、どれを使って返事をしますか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, GREEN, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, person, heart, wall, book } = K.draw;
const FLOOR = 230;
const ground = stroke(`M20 ${FLOOR + 2}H620`, LINE, 3);
const name = (x, text, colour = INK) => words(x, FLOOR + 26, text, colour, 17);
const me = person(170, FLOOR), you = person(470, FLOOR, BLUE);
const pair = ground + me + you + name(170, "自分") + name(470, "相手", BLUE);
const loving = (grown, width = 6) => grown > 0 ? arrow(205, 150, blend(205, 435, grown), 150, RED, width) : "";
const beingLoved = (grown, width = 6) => grown > 0 ? arrow(435, 195, blend(435, 205, grown), 195, GOLD, width) : "";
const lovingName = words(320, 134, "愛する", RED, 18), belovedName = words(320, 222, "愛される", GOLD, 18);
const question = (x, y, size = 60, colour = INK) => words(x, y, "？", colour, size);
// skew 0 is a good chair, larger is worse
const chair = (x, skew, y = FLOOR) => `<g transform="translate(${x} ${y})">` + box(-32, -60, 64, 9, INK, "var(--sky)") + stroke(`M-28 -51L${-28 - skew} 0M28 -51L${28 + skew} ${-skew * 0.8}M-28 -60L${-28 + skew * 1.4} -118M-28 -88L${-4 + skew} ${-88 + skew}`, INK, 5) + "</g>";

K.story("#s0", { label: "自分、相手、2本の矢印、そして技術", steps: [
  { say: "「自分」と「相手」がいます。", draw: t => ground + me + name(170, "自分") + fade(part(t, 0.4, 0.8), you + name(470, "相手", BLUE)) },
  { say: "赤い矢印は<strong>愛する</strong>。自分から相手へ向かいます。", draw: t => pair + loving(ease(t)) + lovingName },
  { say: "もう1本は<strong>愛される</strong>。相手から自分に届きます。", draw: t => pair + loving(1) + lovingName + beingLoved(ease(t)) + belovedName },
  { say: "<strong>技術</strong>は、学んで練習すると身につくものです。たとえば、椅子を作る大工仕事がそうです。", secs: 4, draw: t => ground + chair(110, 16) + name(110, "はじめ")
    + fade(part(t, 0.3, 0.5), arrow(170, 170, 255, 170, SOFT, 4) + words(212, 155, "練習", SOFT) + chair(320, 7))
    + fade(part(t, 0.6, 0.8), arrow(380, 170, 465, 170, SOFT, 4) + words(422, 155, "練習", SOFT) + chair(530, 0) + name(530, "上手")) },
] });

const PIT = stroke("M20 160H250V252H390V160H620", INK, 3);
const pitScene = t => { const down = part(t, 0.55, 0.75); return PIT + person(blend(70, 320, part(t, 0, 0.55)), 160 + 90 * down * down) + (down === 1 ? heart(365, 190, 1.1) : ""); };
const STAIRS = stroke(`M20 250${many(6, i => `H${110 + i * 85}V${222 - i * 28}`)}H620`, INK, 3);
const stairScene = t => { const walked = t * 6, step = Math.min(6, Math.floor(walked + 0.02)); return STAIRS + person(step === 0 ? 65 : 68 + step * 85, 250 - step * 28, INK, 0.8); };
const half = (x, markup) => `<g transform="translate(${x} 60) scale(.48)">${markup}</g>`;
const both = half(0, pitScene(1)) + half(330, stairScene(0.5)) + stroke("M320 40V240", LINE, 2) + words(155, 50, "落ちる", INK, 18) + words(485, 50, "身につける", INK, 18);
const crowd = many(12, i => person(45 + (i % 6) * 44, 270 - (i < 6 ? 36 : 0), SOFT, 0.36));
K.story("#s1", { label: "愛は穴に落ちるようなものか、階段を上るようなものか", steps: [
  { say: "1つ目は<strong>「落ちる」もの</strong>。運がよければ、急に起こります。", secs: 3, draw: t => pitScene(t) + words(320, 40, "落ちる", INK, 22) },
  { say: "2つ目は<strong>「技術」</strong>。頭と努力を使って、一段ずつ上がります。", secs: 4, draw: t => stairScene(t) + words(170, 40, "身につける", INK, 22) },
  { say: "ここでクイズです。愛は、どちらに近いと思いますか。", draw: () => both + question(320, 270, 46) },
  { say: "多くの人は左を信じています。フロムは<strong>右の立場</strong>で、この本を書きました。", secs: 3, draw: t => both + fade(part(t, 0, 0.3), crowd) + fade(part(t, 0.5, 0.8), person(485, 250, INK, 0.6) + words(520, 236, "フロム", INK, 17, "start")),
    why: [["愛が技術だと証明した？", "まだです。フロムは、これを前提として話を始めています。"], ["では、第一章では何をする？", "多くの人が左を信じてしまう理由を調べます。理由は3つの思いこみです。"], ["So", "次から、思いこみを1つずつ見ていきます。"]] },
  { say: "愛の歌や映画は、数えきれないほどあります。ところが、愛を<strong>学ぼう</strong>とする人はほとんどいません。", secs: 4, draw: t => ground
    + many(Math.floor(blend(0, 30, part(t, 0, 0.6))), i => (i % 3 ? words(50 + (i % 10) * 30, 90 + Math.floor(i / 10) * 45, "♪", SOFT, 30) : heart(50 + (i % 10) * 30, 80 + Math.floor(i / 10) * 45, 0.8)))
    + name(185, "歌や映画") + fade(part(t, 0.7, 0.9), book(500, FLOOR, INK, 80) + name(500, "愛を学ぶ") + question(500, 190, 40, SOFT)) },
] });

const EFFORTS = ["成功", "見た目", "感じのよさ"];
const efforts = shown => EFFORTS.map((text, i) => fade(Math.max(0, Math.min(1, shown - i)), box(18, 60 + i * 52, 104, 36, GOLD, "var(--bg)") + words(70, 84 + i * 52, text, INK, 16))).join("");
const bar = (y, label, share, colour) => words(190, y + 24, label, colour, 18, "end") + `<rect x="210" y="${y}" width="${380 * share}" height="34" fill="${colour}"/>` + box(210, y, 380, 34, INK);
K.story("#s2", { label: "愛すると愛される、2本の矢印のどちらを気にしているか", steps: [
  { say: "ここでクイズです。「愛のことで悩んでいる」と聞いたら、どちらの矢印の話だと思いますか。", draw: () => pair + loving(1) + lovingName + beingLoved(1) + belovedName + question(320, 90, 50) },
  { say: "多くの人は「どうすれば<strong>愛されるか</strong>」を考えます。", draw: t => pair + fade(blend(1, 0.2, t), loving(1) + lovingName) + beingLoved(1, blend(6, 12, t)) + belovedName },
  { say: "そこで、お金や地位を手に入れたり、見た目や話し方を磨いたりします。", secs: 3, draw: t => pair + efforts(3 * t) + beingLoved(1, 12) + belovedName },
  { say: "では、<strong>赤い矢印</strong>のほうは、だれが育てるのでしょうか。", draw: t => pair + efforts(3) + beingLoved(1, 12) + belovedName + stroke("M205 150H425", RED, 4, "7 8") + fade(part(t, 0.3, 0.7), question(320, 135, 50, RED)),
    why: [["何を磨いた？", "成功も見た目も、相手に選んでもらうためのものです。"], ["それで、愛する力も育つ？", "愛する練習はしていないので、育つとは言えません。"], ["So", "愛されることだけを考えていると、愛する力という問題に気づけません。"]],
    whyPicture: { height: 210, secs: 4, draw: t => bar(50, "愛される工夫", blend(0.1, 0.95, part(t, 0, 0.6)), GOLD) + bar(125, "愛する力", 0.1, RED) + (t > 0.75 ? ring(250, 142, 38) : "") } },
] });

const strangers = many(9, i => person(230 + i * 44, FLOOR, SOFT, 0.7));
const lens = (x, y) => `<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${INK}" stroke-width="5"/>` + stroke(`M${x + 21} ${y + 21}L${x + 42} ${y + 44}`, INK, 8);
const mountain = (x, y, size = 1, colour = BLUE) => `<g transform="translate(${x} ${y}) scale(${size})">` + `<path d="M-90 0L-30 -90L5 -40L35 -75L90 0Z" fill="${colour}"/>` + dot(68, -92, SOFT, 13) + "</g>";
const scribble = (x, y) => stroke(`M${x - 34} ${y + 14}L${x - 12} ${y - 20}L${x - 18} ${y + 18}L${x + 8} ${y - 8}L${x + 4} ${y + 16}L${x + 32} ${y - 14}L${x + 20} ${y + 20}`, BLUE, 4);
const easel = (x, picture, y = FLOOR) => stroke(`M${x - 22} ${y - 60}L${x - 38} ${y}M${x + 22} ${y - 60}L${x + 38} ${y}`, INK, 4) + box(x - 50, y - 135, 100, 78, INK, "var(--bg)") + picture;
const goodPicture = (x, y) => mountain(x, y + 28, 0.46);
const link = (y, text, x, colour = INK, w = 130) => box(x, y, w, 46, colour, "var(--bg)") + words(x + w / 2, y + 30, text, INK, 17);
const next = (x, y) => arrow(x, y + 23, x + 40, y + 23, SOFT, 4);
const stars = (x, y, n) => words(x, y, "★".repeat(n), INK, 15);
const SHOP = [[210, 1], [310, 2], [410, 3], [530, 5]];
const levelY = n => 250 - n * 34;
K.story("#s3", { label: "相手を探すことと、能力を育てること", steps: [
  { say: "「愛するのは簡単だ。むずかしいのは<strong>いい相手</strong>を見つけることだ」と考える人も多いです。", secs: 4, draw: t => { const at = Math.floor(ease(t) * 6.99); return ground + person(90, FLOOR) + name(90, "自分") + strangers + (at === 6 && t > 0.95 ? person(230 + 264, FLOOR, BLUE, 0.7) : "") + lens(230 + at * 44, 190); } },
  { say: "ここでクイズです。絵を習ったことがない人が、すばらしい景色を見つけました。うまく描けるでしょうか。", draw: () => ground + person(90, FLOOR) + easel(230, question(230, FLOOR - 80, 44)) + mountain(500, FLOOR, 1.2) + name(500, "景色", BLUE) },
  { say: "描けません。いい景色があっても、<strong>描く技術</strong>がないからです。愛も同じだと、フロムは考えます。", secs: 3, draw: t => ground + person(90, FLOOR) + easel(230, fade(part(t, 0.1, 0.6), scribble(230, FLOOR - 96))) + mountain(500, FLOOR, 1.2) + name(500, "景色", BLUE),
    why: [["もし景色が大事なら？", "同じ景色を見れば、だれでも同じようにうまく描けるはずです。"], ["実際は？", "同じ景色でも、練習した人だけがうまく描けます。"], ["So", "違いを作っているのは、景色ではなく技術です。愛でいえば、相手ではなく能力です。"]],
    whyPicture: { height: 280, secs: 5, draw: t => mountain(320, 105, 0.9) + words(320, 132, "同じ景色", BLUE, 17) + arrow(235, 80, 175, 105, SOFT, 4) + arrow(405, 80, 465, 105, SOFT, 4)
      + easel(120, fade(part(t, 0.1, 0.35), scribble(120, 144)), 240) + words(120, 266, "練習なし", INK, 17) + easel(520, fade(part(t, 0.4, 0.65), goodPicture(520, 144)), 240) + words(520, 266, "練習あり", INK, 17) + (t > 0.8 ? ring(520, 146, 78) : "") } },
  { say: "では、なぜ相手ばかり気になるのでしょう。1つ目の理由は、<strong>結婚の順番</strong>が変わったことです。", secs: 4, draw: t => words(45, 91, "昔", INK, 22) + link(62, "家が決める", 90) + next(230, 62) + link(62, "結婚", 280) + next(420, 62) + link(62, "愛", 470, RED)
    + fade(part(t, 0.4, 0.6), words(45, 191, "今", INK, 22) + link(162, "自分で選ぶ", 90, BLUE) + next(230, 162) + link(162, "愛", 280, RED) + next(420, 162) + link(162, "結婚", 470)) + (t > 0.85 ? ring(155, 185, 74) : "") },
  { say: "2つ目は、<strong>買い物</strong>の見方です。人のことも、商品のように「人気があるか」で見てしまいます。星は人気の高さです。", secs: 3, draw: t => box(140, 50, 470, 205, INK, "var(--sky)") + SHOP.map(([x, n], i) => fade(part(t, i * 0.2, i * 0.2 + 0.2), person(x, 235, SOFT) + stars(x, 130, n))).join("") + person(70, 235) + words(70, 262, "自分", INK, 17) + words(375, 36, "お店の窓", INK, 17) },
  { say: "自分にも星がついています。手が届く中で<strong>いちばんよい相手</strong>を見つけたと思ったとき、人は恋に落ちます。", secs: 4, draw: t => arrow(60, 255, 60, 40, SOFT, 3) + words(60, 28, "人気", SOFT) + person(150, levelY(3) + 30, INK, 0.7) + stars(150, levelY(3) + 52, 3) + stroke(`M190 ${levelY(3) - 38}H600`, INK, 2, "7 7") + words(200, levelY(3) - 46, "ここまで手が届く", INK, 15, "start") + words(150, levelY(3) - 36, "自分", INK, 16)
    + SHOP.map(([x, n]) => fade(n > 3 ? 0.3 : 1, person(x + 40, levelY(n) + 30, n === 3 && t > 0.6 ? BLUE : SOFT, 0.5) + stars(x + 40, levelY(n) + 48, n))).join("") + (t > 0.7 ? ring(450, levelY(3) + 14, 44) : ""),
    why: [["これは何に似ている？", "予算の中で、いちばんお買い得な商品を選ぶ買い物に似ています。"], ["ここに「愛する力」は出てきた？", "出てきません。出てきたのは、自分と相手の人気だけです。"], ["So", "この見方をしているかぎり、愛の問題は、いつも「だれを選ぶか」の問題になります。"]] },
] });

const AXES = { left: 80, right: 610, bottom: 235, top: 40 };
const axes = arrow(AXES.left, AXES.bottom, AXES.right, AXES.bottom, INK, 3) + arrow(AXES.left, AXES.bottom, AXES.left, AXES.top, INK, 3) + words(AXES.right, 262, "いっしょにいる時間", INK, 16, "end") + words(AXES.left, 28, "ときめき", GREEN, 17);
const PEAK = 0.15;
const thrill = time => time / PEAK * Math.exp(1 - time / PEAK);
const spot = (time, height) => [blend(AXES.left, AXES.right - 20, time), AXES.bottom - 170 * height * thrill(time)];
const curve = (until, height = 1) => stroke(`M${Array.from({ length: Math.max(2, Math.ceil(until * 120)) + 1 }, (_, i, all) => spot(until * i / Math.max(2, Math.ceil(until * 120)), height).map(v => v.toFixed(1)).join(" ")).join("L")}`, GREEN, 6);
const [peakX, peakY] = spot(PEAK, 1);
const wallPair = (x, rows, size, scale = 1, gap = 75) => `<g transform="translate(${x} ${FLOOR}) scale(${scale})">` + person(-gap, 0) + person(gap, 0, BLUE) + wall(0, 0, rows) + (size > 0 ? heart(0, -120, size, GREEN) : "") + "</g>";
K.story("#s4", { label: "ふたりの間の壁と、ときめきの変化", steps: [
  { say: "知らない人どうしの間には、心の<strong>壁</strong>があります。", draw: () => ground + wallPair(320, 6, 0) },
  { say: "その壁が急に崩れて、ふたりが近づきます。人生でも特に胸が高鳴る瞬間です。", secs: 3, draw: t => { const fallen = part(t, 0.2, 0.7); return ground + wallPair(320, 6 * (1 - fallen), 1.9 * fallen, 1, 75 - 45 * ease(part(t, 0.5, 0.9))); } },
  { say: "この胸の高鳴りを線にします。<strong>右へ行くほど時間がたち、上へ行くほどときめきが大きい</strong>という絵です。", draw: t => axes + dot(blend(AXES.left, AXES.right - 20, ease(part(t, 0, 0.45))), AXES.bottom, INK, 8) + dot(AXES.left, blend(AXES.bottom, AXES.top + 20, ease(part(t, 0.5, 0.95))), GREEN, 8) },
  { say: "ここでクイズです。このあと、線はどうなるでしょうか。", draw: t => axes + curve(Math.max(0.01, PEAK * ease(t))) + (t > 0.9 ? question(350, 140) : "") },
  { say: "下がります。親しくなると、壁が崩れたときの驚きは消えていくからです。", secs: 4, draw: t => axes + curve(blend(PEAK, 1, t)) },
  { say: "でも人は、はじめの高さを「愛の強さ」だと思いこみます。本当は、<strong>何の高さ</strong>なのでしょうか。", draw: t => axes + curve(1) + stroke(`M${peakX} ${AXES.bottom}V${peakY}`, INK, 3, "6 6") + fade(part(t, 0.3, 0.6), ring(peakX, peakY, 20) + question(peakX + 70, peakY + 20, 46)),
    why: [["高さが愛の強さなら？", "会ったばかりのふたりは、長くいっしょに生きてきたふたりより、強く愛していることになります。"], ["何が高さを変える？", "ずっと殻に閉じこもっていた人ほど、壁が崩れる瞬間をすばらしく感じます。"], ["So", "あの高さは、それまでどれほど孤独だったかを示しているだけかもしれません。フロムも「かもしれない」と書いていて、言い切ってはいません。"]],
    whyPicture: { height: 280, secs: 5, draw: t => { const fallen = part(t, 0.3, 0.7); return ground + wallPair(170, 7 * (1 - fallen), 2.4 * fallen, 0.95) + wallPair(480, 2 * (1 - fallen), 0.7 * fallen, 0.95) + name(170, "とても孤独だった") + name(480, "少し孤独だった") + (t > 0.85 ? ring(170, 116, 48) : ""); } } },
  { say: "<strong>「落ちる」瞬間</strong>と、<strong>いっしょに生きる長い時間</strong>は別のものです。この2つを混ぜてしまうのが、3つ目の思いこみです。", secs: 3, draw: t => axes + curve(1) + fade(part(t, 0.1, 0.4), box(AXES.left + 6, 45, 130, 190, INK) + words(AXES.left + 150, 66, "落ちる瞬間", INK, 17, "start")) + fade(part(t, 0.5, 0.8), box(AXES.left + 144, 120, 366, 115, RED) + words(AXES.left + 327, 146, "いっしょに生きる時間", RED, 17)) },
] });
}
{
const { GREEN, INK, BLUE, arrow, words, stroke, person, wall, heart } = K.draw;
const figure = K.find("#walls"), say = figure.querySelector(".readout");
const picture = K.svg(figure, 640, 260, "壁の高さを変えると、ときめきの線の高さが変わる");
const MAX_ROWS = 8, PEAK = 0.15;
const thrill = time => time / PEAK * Math.exp(1 - time / PEAK);
const show = rows => {
  const line = Array.from({ length: 121 }, (_, i) => `${(300 + 300 * i / 120).toFixed(1)} ${(220 - 170 * rows / MAX_ROWS * thrill(i / 120)).toFixed(1)}`).join("L");
  picture.innerHTML = Lang.svg(person(50, 220) + wall(125, 220, rows) + person(200, 220, BLUE) + arrow(300, 220, 625, 220, INK, 3) + arrow(300, 220, 300, 25, INK, 3) + words(312, 28, "ときめき", GREEN, 16, "start") + words(625, 246, "時間", INK, 16, "end") + stroke(`M${line}`, GREEN, 6));
  say.innerHTML = Lang.both(rows > 5 ? "はじめは大きく高鳴ります。でも、右の端では低くなります。" : rows > 2 ? "はじめの山は中くらいです。右の端では低くなります。" : "はじめの山は小さいです。右の端の低さは、ほとんど変わりません。");
};
K.slider(figure, { label: "はじめの壁の高さ", min: 1, max: MAX_ROWS, value: 6, format: rows => `${rows}段` }, show);
show(6);
}
{
const { RED, GREEN, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, cross, ring, person, heart, book } = K.draw;
const FLOOR = 230;
const ground = stroke(`M20 ${FLOOR + 2}H620`, LINE, 3);
const name = (x, text, colour = INK) => words(x, FLOOR + 26, text, colour, 17);
const question = (x, y, size = 60, colour = INK) => words(x, y, "？", colour, size);
const brokenChair = x => `<g transform="translate(${x} ${FLOOR}) rotate(14)">` + box(-32, -46, 64, 9, INK, "var(--sky)") + stroke("M-28 -37L-34 0M-28 -46L-14 -104", INK, 5) + "</g>" + stroke(`M${x + 30} ${FLOOR - 4}H${x + 78}`, INK, 5);
const brokenHeart = (x, y) => heart(x, y, 2.6) + stroke(`M${x} ${y - 28}L${x - 9} ${y - 10}L${x + 8} ${y + 6}L${x - 2} ${y + 36}`, "var(--bg)", 6);

const DOORS = [["やめる", 290], ["同じことを続ける", 420], ["調べて学ぶ", 550]];
const door = ([text, x], colour = INK) => box(x - 42, 95, 84, 135, colour, "var(--sky)") + dot(x + 28, 168, colour, 5) + words(x, 82, text, INK, 15);
const doors = DOORS.map(one => door(one)).join("");
K.story("#s5", { label: "失敗したあとに選べる道", steps: [
  { say: "椅子作りに失敗しました。ふつうは、原因を調べてやり直すか、椅子作りをやめます。", secs: 3, draw: t => ground + brokenChair(120) + fade(part(t, 0.2, 0.5), arrow(230, 150, 330, 105, SOFT, 4) + words(345, 108, "原因を調べる", INK, 18, "start")) + fade(part(t, 0.5, 0.8), arrow(230, 180, 330, 205, SOFT, 4) + words(345, 211, "やめる", INK, 18, "start")) },
  { say: "愛も、大きな期待で始まって、よく失敗します。ここでクイズです。選べる道はどれでしょうか。", draw: () => ground + person(70, FLOOR) + brokenHeart(150, 130) + doors },
  { say: "残る道は<strong>1つだけ</strong>。失敗の原因を調べて、愛とは何かを学ぶことです。", secs: 3, draw: t => ground + brokenHeart(150, 130) + fade(0.3, door(DOORS[0]) + door(DOORS[1])) + door(DOORS[2], RED) + person(blend(70, 550, ease(t)), FLOOR),
    why: [["やめたら？", "愛することだけは、やめられないとフロムは言います。くわしい理由は第二章に出てきます。"], ["同じことを続けたら？", "原因が分からないままなので、また同じ失敗をします。"], ["So", "残るのは、原因を調べて学ぶ道です。"]],
    whyPicture: { height: 260, secs: 5, draw: t => ground + person(70, FLOOR) + doors + (t > 0.25 ? cross(250, 105, 80, 115) : "") + (t > 0.55 ? cross(380, 105, 80, 115) : "") + (t > 0.8 ? ring(550, 162, 74) : "") } },
] });

const pile = n => many(n, i => book(150, FLOOR - 15 * i, SOFT, 90));
const doing = n => many(n, i => box(430 + (i % 4) * 36, FLOOR - 32 - Math.floor(i / 4) * 36, 28, 28, INK, "var(--sky)") + stroke(`M${444 + (i % 4) * 36} ${FLOOR - 26 - Math.floor(i / 4) * 36}v16m-8 -8h16`, INK, 3));
const blob = (x, text, colour, r = 62) => `<circle cx="${x}" cy="140" r="${r}" fill="var(--sky)" stroke="${colour}" stroke-width="4"/>` + words(x, 146, text, INK, 18);
const pillar = (x, text, colour) => box(x - 58, 120, 116, 110, colour, "var(--sky)") + words(x, 181, text, INK, 17);
K.story("#s6", { label: "医者を例に、技術が身につくまでを見る", steps: [
  { say: "お医者さんになる道で考えます。まず<strong>理論</strong>。体のことや病気のことを、本で学びます。", secs: 3, draw: t => ground + pile(Math.floor(blend(1, 9.9, t))) + name(150, "理論") + person(280, FLOOR) },
  { say: "ここでクイズです。ぜんぶ覚えました。もう、お医者さんと言えるでしょうか。", draw: () => ground + pile(9) + name(150, "理論") + person(280, FLOOR) + question(490, 170) },
  { say: "まだです。次は<strong>習練</strong>。患者さんをみる経験を、たくさん積みます。", secs: 3, draw: t => ground + pile(9) + name(150, "理論") + person(320, FLOOR) + doing(Math.floor(blend(1, 16.9, t))) + name(498, "習練") },
  { say: "理論と経験が溶け合うと、自分の<strong>直観</strong>が生まれます。フロムは、これがどんな技術にも共通する本質だと言います。", secs: 4, draw: t => { const near = ease(part(t, 0.1, 0.6)); return fade(1 - part(t, 0.55, 0.75), blob(blend(150, 320, near), near < 0.5 ? "理論" : "", SOFT) + blob(blend(490, 320, near), near < 0.5 ? "経験" : "", INK)) + fade(part(t, 0.6, 0.85), blob(320, "直観", RED, 78)); } },
  { say: "最後に、もう1つ必要です。その技術を<strong>何よりも大切だ</strong>と思うことです。", secs: 3, draw: t => ground + pillar(160, "理論", SOFT) + pillar(320, "習練", INK) + fade(part(t, 0.2, 0.5), pillar(480, "何より大切", RED)) + `<g transform="rotate(${blend(9, 0, part(t, 0.2, 0.5))} 160 100)">` + box(80, 70, 480, 44, RED, "var(--bg)") + words(320, 98, "技術", RED, 20) + "</g>" },
] });

const CUPS = [["成功", 215], ["名誉", 305], ["富", 395], ["権力", 485], ["愛を学ぶ", 580]];
const cup = (x, share, w, h) => `<path d="M${x - w / 2} ${FLOOR}V${FLOOR - h * share}H${x + w / 2}V${FLOOR}Z" fill="${SOFT}" opacity=".6"/>` + stroke(`M${x - w / 2} ${FLOOR - h}V${FLOOR}H${x + w / 2}V${FLOOR - h}`, INK, 4);
const cups = filled => CUPS.map(([text, x], i) => cup(x, i < 4 ? Math.max(0, Math.min(1, filled - i)) * 0.8 : 0, 62, 80) + name(x, text, i < 4 ? INK : RED)).join("");
const mine = share => cup(85, share, 100, 160) + name(85, "自分の力");
K.story("#s7", { label: "自分の力を何に使っているか", steps: [
  { say: "人が使える力には限りがあります。それを<strong>コップの水</strong>だとします。", draw: t => ground + mine(blend(0, 0.95, ease(t))) },
  { say: "ここでクイズです。心の奥では、みんな愛を求めています。では、水をどこに注いでいるでしょうか。", draw: () => ground + mine(0.95) + cups(0) + question(395, 110) },
  { say: "成功、名誉、富、権力です。愛を学ぶ分は<strong>残っていません</strong>。", secs: 5, draw: t => ground + mine(0.95 * (1 - part(t, 0, 0.8))) + cups(4 * part(t, 0, 0.8)) + (t > 0.9 ? ring(580, 186, 50) : ""),
    why: [["何を学ぶ価値があると思っている？", "お金や名誉のように、手に入ると分かりやすいものです。"], ["愛は？", "心の役に立つだけなので、力を使うのは贅沢だと思われています。"], ["So", "愛を求めているのに、学ぶのは後回しになります。フロムは「おそらく」と書いていて、言い切ってはいません。愛が本当に贅沢なのかも、この章ではまだ答えていません。"]],
    whyPicture: { height: 240, secs: 4, draw: t => box(40, 40, 250, 150, INK, "var(--sky)") + words(165, 80, "成功・名誉・富・権力", INK, 17) + fade(part(t, 0.1, 0.3), many(5, i => dot(95 + i * 35, 135, INK, 14)) + words(165, 178, "利益が見える", INK, 16)) + box(350, 40, 250, 150, RED, "var(--sky)") + words(475, 80, "愛", RED, 20) + fade(part(t, 0.4, 0.6), heart(475, 130, 1.5) + words(475, 178, "心の利益だけ", INK, 16)) + fade(part(t, 0.7, 0.9), words(475, 222, "だから贅沢？", INK, 18)) } },
] });

const VIEWS = [["愛は「落ちる」もの", "愛は技術（前提）", INK], ["問題は「愛される」こと", "問題は「愛する」力", RED], ["むずかしいのは相手探し", "足りないのは能力", RED], ["恋に落ちれば、愛は続く", "瞬間と長い時間は別", GREEN], ["愛に学ぶことはない", "理論・習練・何より大切", INK]];
const views = shown => words(150, 26, "思いこみ", SOFT, 17) + words(490, 26, "フロムの考え", INK, 17) + VIEWS.map(([belief, fromm, colour], i) => {
  const at = part(shown, i, i + 1), y = 42 + i * 60;
  return fade(blend(part(at, 0, 0.3), 0.55, part(at, 0.5, 0.8)), box(10, y, 280, 42, SOFT) + words(150, y + 27, belief, SOFT, 17)) + fade(part(at, 0.4, 0.8), arrow(300, y + 21, 340, y + 21, colour, 4) + box(350, y, 280, 42, colour, "var(--sky)") + words(490, y + 27, fromm, INK, 17));
}).join("");
K.story("#all", { label: "左は思いこみ、右はフロムの考え", height: 344, steps: [
  { say: "左が多くの人の<strong>思いこみ</strong>、右が<strong>フロムの考え</strong>です。", secs: 7, draw: t => views(5 * t) },
  { say: "次は第二章、愛の<strong>理論</strong>です。そもそも、人はなぜ愛を求めるのでしょうか。", draw: t => fade(blend(1, 0.2, t), views(5)) + fade(part(t, 0.4, 0.9), box(170, 125, 300, 90, RED, "var(--bg)") + words(320, 180, "なぜ愛を求める？", RED, 24)) },
] });
}
}});
