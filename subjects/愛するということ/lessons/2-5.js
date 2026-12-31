addLesson("2-5", {
html: "<p class=\"lead\">友愛も母性愛も、相手は1人に限りません。恋愛だけは、たった1人を選びます。フロムは、これを「おそらくもっとも誤解されやすい愛」と呼びました。どこを誤解しやすいのでしょうか。</p>\n\n<h2>話の前に：3つの愛をならべてみる</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>恋愛</td><td>ある1人と、完全に1つになりたいという強い願い。</td></tr>\n<tr><td>排他的</td><td>ほかの人を入れないこと。</td></tr>\n<tr><td>征服</td><td>力で自分のものにすること。</td></tr>\n<tr><td>虚栄心</td><td>自分をよく見せたい気持ち。</td></tr>\n<tr><td>意志</td><td>こうする、と自分で決める心。</td></tr>\n</table></details>\n\n<h2>1. 壁がくずれた、その次の日</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. 相手のことは、もう全部知っている？</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. 親しくなるために、人がすること</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. 求めあっているなら、愛？</h2>\n<figure id=\"s4\"></figure>\n\n<h2>5. 「1人だけ」の、本当の意味</h2>\n<figure id=\"s5\"></figure>\n\n<h2>6. 「永遠に愛します」と言えるのは、なぜ？</h2>\n<figure id=\"s6\"></figure>\n\n<h2>7. では、相手はだれでもいい？</h2>\n<figure id=\"s7\"></figure>\n<details class=\"ex\"><summary>結局、うまくいかなくなったら別れていいの？</summary><p>フロムは「うまくいかなければ解消すればいい」も「どんなことがあっても解消してはならない」も、まちがいだと書いています。では、どんなときに別れるべきか。それは、この本には書いてありません。</p></details>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">愛はただの激しい感情ではない。決意であり、決断であり、約束である。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>恋に落ちる体験との混同、知りつくしたという思いこみ、打ち明け話や怒りによる親しさ、欲望のいろいろな元、排他性の2つの意味、決意としての愛、最後のパラドックス。</td></tr>\n<tr><th>このページで足した</th><td>地図の絵、気持ちの波のグラフ、2枚の札の絵。グラフの形は説明のための絵で、だれかの気持ちを測ったものではありません。</td></tr>\n<tr><th>時代の違い</th><td>この節は、男の人と女の人の恋愛だけを考えて書かれています。1956年の書き方です。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>「もうドキドキしないから、愛は終わった」と言う人がいます。このページの絵を1枚使って、フロムの考えを説明してみてください。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, GREEN, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, wall, FLOOR, ground, under, ask, me, you, pair, loving, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const third = (i, title, others, sizes, t) => { const x = 110 + i * 210; return words(x, 45, title, INK, 19) + person(x - 62, 200, INK, 0.75) + others.map(([dx, dy, colour], j) => person(x + dx, dy, colour, sizes) + fade(part(t, 0.1, 0.8), arrow(x - 40, 170, x + dx - 20, dy - 40 * sizes, RED, 4))).join(""); };
K.story("#s0", { label: "友愛と母性愛と恋愛", steps: [
  { say: "友愛はすべての人に、母性愛は助けがいる子どもみんなに向かいます。恋愛は、<strong>1人だけ</strong>です。", secs: 3, draw: t => third(0, "友愛", [[60, 125, SOFT], [68, 190, SOFT], [60, 250, SOFT]], 0.6, t) + third(1, "母性愛", [[60, 145, BLUE], [66, 225, BLUE]], 0.45, t) + third(2, "恋愛", [[62, 200, BLUE]], 0.75, t) },
  { say: "恋愛は、この1人と<strong>完全に1つになりたい</strong>という願いです。", secs: 3, draw: t => [[blend(-150, -38, ease(t)), INK], [blend(150, 38, ease(t)), BLUE]].map(([dx, colour]) => `<circle cx="${320 + dx}" cy="140" r="66" fill="${colour}" opacity=".35"/><circle cx="${320 + dx}" cy="140" r="66" fill="none" stroke="${colour}" stroke-width="4"/>`).join("") },
] });

const sparks = (x, y, share) => many(10, i => { const angle = i * Math.PI / 5; return stroke(`M${x + 22 * Math.cos(angle)} ${y + 22 * Math.sin(angle)}L${x + (22 + 34 * share) * Math.cos(angle)} ${y + (22 + 34 * share) * Math.sin(angle)}`, GREEN, 4); });
K.story("#s1", { label: "壁がくずれる体験", steps: [
  { say: "他人だったふたりの間で壁が急にくずれるのが、恋に「落ちる」体験です。緑は<strong>ときめき</strong>です。", secs: 3, draw: t => ground + me(blend(170, 270, ease(part(t, 0.5, 1)))) + you(blend(470, 370, ease(part(t, 0.5, 1)))) + wall(320, FLOOR, 7 * (1 - ease(part(t, 0.1, 0.5)))) + (t > 0.5 ? sparks(320, 100, part(t, 0.5, 1)) : "") },
  { say: "ここでクイズです。次の日も、同じときめきは起こるでしょうか。", draw: () => ground + me(270) + you(370) + ask(320, 110) },
  { say: "起こりません。<strong>くずれる壁が、もうない</strong>からです。", secs: 3, draw: t => ground + me(270) + you(370) + fade(1 - ease(t), sparks(320, 100, 1)),
    why: [["ときめきは、どこから来た？", "壁がくずれる、その瞬間からです。"], ["壁がなくなったら？", "同じ瞬間は、もう来ません。ふたりの仲が悪くなったからではありません。"], ["So", "ときめきが消えたことは、愛が消えた証拠にはなりません。第一章の「落ちる」と「落ちている」の違いと、同じ話です。"]] },
] });

const LANDS = [[-52, -30, 26], [10, -48, 20], [48, 6, 28], [-20, 34, 30]];
const map = (x, known) => box(x - 100, 60, 200, 150, BLUE, "var(--sky)") + LANDS.map(([dx, dy, r], i) => fade(Math.max(0, Math.min(1, known - i)), `<circle cx="${x + dx}" cy="${135 + dy}" r="${r}" fill="${BLUE}" opacity=".6"/>`)).join("");
K.story("#s2", { label: "相手の地図", steps: [
  { say: "相手のことを、1枚の地図だと考えます。いっしょにいるうちに、だんだん埋まっていきます。", secs: 3, draw: t => me(110) + map(400, 4 * t) },
  { say: "ここでクイズです。全部埋まりました。もう、新しいことは何も見つからないのでしょうか。", draw: () => me(110) + map(400, 4) + ask(560, 150) },
  { say: "地図の外に、<strong>まだ終わりのない世界</strong>があります。知りつくしたと思うのは、浅いところしか見ていないからです。", secs: 4, draw: t => me(110) + many(24, i => { const row = Math.floor(i / 6), column = i % 6; return fade(part(t, 0.1 + (i % 7) * 0.08, 0.4 + (i % 7) * 0.08), `<circle cx="${215 + column * 76 + (row % 2) * 20}" cy="${40 + row * 66}" r="${14 + (i * 7) % 14}" fill="${BLUE}" opacity=".35"/>`); }) + map(400, 4),
    why: [["なぜ、終わりがない？", "人の人格は無限だ、とフロムは考えるからです。"], ["深く知ると、どうなる？", "壁を乗りこえる奇跡が、毎日新しく起こるかもしれない、と書いています。"], ["So", "あきるのは相手が小さいからではなく、自分の見方が浅いからかもしれません。"]] },
] });

const TRIES = ["打ち明け話", "けんか", "体の関係"];
K.story("#s3", { label: "急いで親しくなる方法", steps: [
  { say: "孤立を消すために、人はいろいろなことをします。どれも、<strong>近くなった感じ</strong>がします。", secs: 4, draw: t => ground + me(270) + you(370) + TRIES.map((text, i) => fade(part(t, i * 0.28, i * 0.28 + 0.28), card(130 + i * 190, 60, 160, text, SOFT, 44, 18))).join("") },
  { say: "ここでクイズです。その親しさは、長くつづくでしょうか。", draw: () => ground + me(270) + you(370) + TRIES.map((text, i) => card(130 + i * 190, 60, 160, text, SOFT, 44, 18)).join("") + ask(500, 175) },
  { say: "だんだん薄れます。すると、<strong>新しい人</strong>を探します。「今度の恋は、前と違う」と思いながら。", secs: 5, draw: t => { const turn = Math.min(2, Math.floor(t * 3)), p = t * 3 - turn, high = Math.sin(Math.PI * Math.min(1, p)); return ground + me(200) + you(blend(470, 270, ease(part(p, 0, 0.4)))) + fade(high, sparks(235, 90, 1)) + words(540, 70, `${turn + 1}人目`, INK, 20); },
    why: [["なぜ、くり返す？", "「今度は違う」という思いこみがあるからです。体を求める気持ちは愛とまちがえやすいので、その思いこみが続く、とフロムは言います。"], ["相手を替えれば、終わる？", "終わりません。新しい人も、やがて「よく知っている人」になるからです。"], ["So", "相手を替えるだけでは、孤立は消えません。2の絵のように、同じ人をもっと深く知る道もあります。"]] },
] });

const SOURCES = [["孤独", SOFT], ["征服", SOFT], ["虚栄心", SOFT], ["愛", RED]];
K.story("#s4", { label: "欲望の元", steps: [
  { say: "体を求める気持ちは、愛から生まれることがあります。ここでクイズです。ほかのものからは、生まれないでしょうか。", secs: 2, draw: t => card(130, 116, 130, "愛", RED, 46) + arrow(205, 139, blend(210, 420, ease(t)), 139, RED, 5) + round(490, 139, 54, "欲望", INK, 20) + ask(320, 230, 44) },
  { say: "生まれます。<strong>さびしさ</strong>や、相手に勝ちたい気持ちや、見栄からも、同じ欲望が生まれます。", secs: 4, draw: t => SOURCES.map(([text, colour], i) => { const y = 50 + i * 58, p = ease(part(t, i * 0.2, i * 0.2 + 0.35)); return fade(p, card(130, y - 22, 130, text, colour, 44)) + (p > 0.1 ? arrow(205, y, blend(210, 424, p), blend(y, 116 + i * 15, p), colour, 4) : ""); }).join("") + round(490, 139, 54, "欲望", INK, 20) },
  { say: "だから、求めあっていても、愛しているとは限りません。愛から生まれたときには、<strong>優しさ</strong>があります。", secs: 3, draw: t => split + ground + me(110) + you(210) + under(160, "欲望だけ") + me(430) + you(530) + under(480, "愛から") + fade(ease(t), heart(480, 175, 1.1) + words(480, 90, "優しさ", RED, 20)),
    why: [["愛がないと、どうなる？", "ほんの短いあいだだけ、1つになった気がします。そのあと、他人だということを前よりも強く感じます。"], ["フロイトは何と言った？", "愛は、性の欲望が形を変えたものだと言いました。フロムは反対に、愛は友愛から直接生まれると言います。"], ["So", "欲望は、愛があるかどうかを測る道具になりません。"]] },
] });

const CROWD = [380, 440, 500, 560];
K.story("#s5", { label: "1人だけの2つの意味", steps: [
  { say: "ふたりだけの世界に入って、ほかの人を見ないカップルがいます。フロムはこれを<strong>「利己主義が2倍」</strong>になっただけだと言います。", secs: 3, draw: t => ground + me(130) + you(230) + CROWD.map(x => fade(blend(1, 0.25, ease(t)), person(x, FLOOR, SOFT, 0.7))).join("") + stroke("M80 232V105H285V232", SOFT, 6) },
  { say: "ここでクイズです。それでも恋愛は1人だけを選びます。では、<strong>何が</strong>1人だけなのでしょうか。", draw: () => ground + me(130) + you(230) + CROWD.map(x => person(x, FLOOR, SOFT, 0.7)).join("") + ask(320, 100) },
  { say: "<strong>人生の全部でかかわること</strong>で、それは1人としかできません。でも、ほかの人への友愛は消えません。", secs: 4, draw: t => ground + me(130) + you(230) + CROWD.map(x => person(x, FLOOR, SOFT, 0.7)).join("") + loving(ease(part(t, 0, 0.4)), 12, 152, 212, 178) + CROWD.map((x, i) => { const p = ease(part(t, 0.4 + i * 0.1, 0.7 + i * 0.1)); return p > 0 ? `<path d="M140 125Q${(140 + x) / 2} ${40 - i * 6} ${x} 160" fill="none" stroke="${RED}" stroke-width="3" pathLength="1" stroke-dasharray="${p} 1"/>` : ""; }).join(""),
    why: [["ふたりだけの世界の、何が問題？", "ほかのすべての人から離れているので、孤立は消えていません。1人分の部屋が、2人分になっただけです。"], ["1人を深く愛すると？", "その人を通して、人類全体を愛することになる、とフロムは言います。"], ["So", "「1人だけ」は、かかわりの深さのことです。ほかの人をきらうことではありません。"]] },
] });

const AXES = arrow(70, 230, 600, 230, INK, 3) + arrow(70, 230, 70, 40, INK, 3) + words(560, 256, "時間", INK, 17) + words(70, 28, "気持ちの強さ", INK, 17, "start");
const feeling = x => 135 - 62 * Math.sin((x - 70) / 42) * Math.exp(-(x - 70) / 700) + (x - 70) * 0.06;
const wave = share => stroke("M" + Array.from({ length: Math.max(2, Math.round(100 * share)) }, (_, i) => `${70 + i * 5} ${feeling(70 + i * 5).toFixed(1)}`).join("L"), GREEN, 4);
K.story("#s6", { label: "気持ちと決意", steps: [
  { say: "新しい絵です。右に行くほど<strong>時間</strong>がたち、上に行くほど<strong>気持ちが強く</strong>なります。", secs: 2, draw: t => fade(ease(t), AXES) },
  { say: "気持ちは急に生まれて、上がったり下がったりします。", secs: 3, draw: t => AXES + wave(t) },
  { say: "ここでクイズです。愛がこの波だけなら、「<strong>永遠に</strong>愛します」と約束できるでしょうか。", draw: () => AXES + wave(1) + ask(420, 90) },
  { say: "できません。明日の波は、だれにも分からないからです。約束できるのは、<strong>自分で決めたこと</strong>だけです。", secs: 3, draw: t => AXES + fade(0.45, wave(1)) + stroke(`M70 100H${blend(72, 570, ease(t))}`, RED, 7) + fade(part(t, 0.6, 1), words(500, 86, "決意", RED, 20)),
    why: [["気持ちは、いらない？", "いらないとは言っていません。気持ち「だけ」では足りないという話です。"], ["昔の結婚は？", "相手を親が決めても、愛しあうことを求められました。愛は意志の行為だ、という考えが後ろにあったからです。"], ["So", "愛は「なってしまう」ものではなく、「する」と決めるものです。だから、技術として練習できます。"]] },
] });

const scale = (left, right, share) => [[170, left, "意志だけ"], [470, right, "感情だけ"]].map(([x, text, head]) => words(x, 50, head, INK, 20) + card(x, 80, 240, text, SOFT, 58, 18) + fade(share, cross(x + 74, 86, 42, 46))).join("");
K.story("#s7", { label: "意志と感情のどちらも足りない", steps: [
  { say: "決意が大事なら、相手はだれでもよくなりそうです。ここでクイズです。本当に、だれでもいいのでしょうか。", draw: () => ground + me(130) + [300, 380, 460, 540].map(x => person(x, FLOOR, BLUE, 0.9)).join("") + ask(420, 100) },
  { say: "人は、深いところではみんな同じです。それなのに、<strong>1人ひとりは、ほかにいない人</strong>です。", secs: 3, draw: t => ["M-40 0A40 40 0 1 0 40 0A40 40 0 1 0 -40 0", "M0 -48L44 34H-44Z", "M-37 -37H37V37H-37Z", "M0 -48L46 0L0 48L-46 0Z"].map((shape, i) => `<g transform="translate(${125 + i * 130} 135)"><path d="${shape}" fill="var(--sky)" stroke="${i === 2 ? BLUE : SOFT}" stroke-width="${i === 2 ? 6 : 4}"/></g>` + fade(ease(t), dot(125 + i * 130, 138, RED, 13))).join("") + words(320, 225, "同じ核、違う形", INK, 18) },
  { say: "だから「決めた以上、<strong>絶対に別れるな</strong>」も、「冷めたら<strong>すぐ別れよう</strong>」も、まちがいだとフロムは言います。", secs: 3, draw: t => scale("絶対に別れるな", "冷めたら別れよう", part(t, 0.5, 0.8)) + fade(part(t, 0.7, 1), card(320, 180, 300, "同じで、違う", RED, 52, 20)),
    why: [["意志だけの考えが見落としているのは？", "この人でなければ、という個人の違いです。"], ["感情だけの考えが見落としているのは？", "だれの中にもある同じ核と、自分で決める力です。"], ["So", "恋愛には両方が入っています。フロムはこれも、愛のパラドックスだと言います。"]] },
] });

const ROWS = [["恋に落ちた感じが、愛", "それは、壁がくずれた瞬間", GREEN], ["もう全部知っている", "人には、終わりがない", BLUE], ["求めあうのは、愛だから", "さびしさからも生まれる", INK], ["ほかの人は見ないのが愛", "1人を通して、みんなへ", RED], ["愛は、自然に生まれる感情", "決意と、約束も入っている", RED]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "人を愛する話が、つづきました。では、<strong>自分</strong>を愛するのは、わがままなのでしょうか。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "自分を愛するのは？", RED, 24)) },
] });
}
}});
