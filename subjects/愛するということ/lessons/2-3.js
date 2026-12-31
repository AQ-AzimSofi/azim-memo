addLesson("2-3", {
html: "<p class=\"lead\">愛する力は育ちました。では、その力はだれに向かうのでしょうか。「あなただけを愛している」は、いちばん強い愛のように聞こえます。</p>\n\n<h2>話の前に：1人への愛と、みんなへの愛</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>対象</td><td>愛が向かう相手。</td></tr>\n<tr><td>友愛</td><td>すべての人に向かう愛。友だちだけの話ではありません。</td></tr>\n<tr><td>対等</td><td>どちらが上でも下でもないこと。</td></tr>\n<tr><td>核</td><td>いちばん中心にあるもの。</td></tr>\n<tr><td>身内</td><td>家族や親せき。</td></tr>\n</table></details>\n\n<h2>1. 「あなた以外は、どうでもいい」</h2>\n<figure id=\"s1\"></figure>\n<details class=\"ex\"><summary>でも、全員を同じように愛するなんて無理では？</summary><p>全員と同じ時間をすごす、という意味ではありません。フロムが言っているのは、世界にどう向きあうかという<strong>態度</strong>のことです。相手によって愛の種類が違うことも、認めています。母性愛や恋愛は、次のページから出てきます。</p></details>\n\n<h2>2. 表面を見るか、中心を見るか</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. 助ける人のほうが、上？</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. 愛は、だれから始まる？</h2>\n<figure id=\"s4\"></figure>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">自分の役に立たない人を愛するとき、愛は花開きはじめる。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>愛は態度であって対象の問題ではないこと、友愛がすべての愛の土台であること、表面と核、助けあう対等な関係、よそ者への愛。</td></tr>\n<tr><th>このページで足した</th><td>明かりの絵、丸・三角・四角の絵、助けあう絵。明かりのたとえは、本にはありません。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>「君だけがいればいい。ほかの人はきらいだ」と言う恋人がいます。フロムは、なぜこれを愛と呼ばないのでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, wall, FLOOR, ground, under, ask, me, you, loving, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const CROWD = [[260, 1], [350, 0.7], [420, 0.7], [490, 0.7], [560, 0.7]];
const crowd = (lit = 1) => CROWD.map(([x, size], i) => i === 0 ? you(x) : fade(lit, person(x, FLOOR, SOFT, size))).join("");
const beam = (share, opacity = 0.25) => `<path d="M120 120L${blend(300, 615, share)} ${blend(135, 60, share)}V232H${blend(300, 175, share)}Z" fill="${RED}" opacity="${opacity}"/>`;
K.story("#s0", { label: "1人とみんな", steps: [
  { say: "自分がいて、<strong>好きな相手</strong>がいて、ほかの人たちがいます。", draw: t => ground + me(110) + under(110, "自分") + crowd(ease(t)) + under(260, "相手", BLUE) },
  { say: "愛する力を、自分の持つ<strong>明かり</strong>だと考えます。相手のほうへ向けると、相手が照らされます。", secs: 3, draw: t => fade(ease(t), beam(0)) + ground + me(110) + heart(120, 120, 0.9) + under(110, "自分") + crowd() + under(260, "相手", BLUE) },
] });

K.story("#s1", { label: "1人だけを照らす明かり", steps: [
  { say: "相手だけを照らし、ほかの人には背を向ける人がいます。「あなた以外は、どうでもいい」。", secs: 3, draw: t => beam(0) + ground + me(110) + heart(120, 120, 0.9) + crowd(blend(1, 0.2, ease(t))) + bubble(130, 42, 200, "あなた以外は、いらない") },
  { say: "ここでクイズです。これは、とても強い愛でしょうか。", draw: () => beam(0) + ground + me(110) + heart(120, 120, 0.9) + crowd(0.2) + ask(450, 110) },
  { say: "フロムの答えは「いいえ」です。それは愛ではなく、<strong>ふたり分に広がった自己中心</strong>だと言います。", secs: 3, draw: t => ground + me(270) + you(370) + stroke("M215 232V120H425V232", SOFT, 6) + [70, 140, 500, 570].map(x => person(x, FLOOR, SOFT, 0.7)).join("") + fade(part(t, 0.3, 0.7), words(320, 105, "ふたりだけ", INK, 18)),
    why: [["愛が「力」なら？", "力は、相手が変わっても消えません。目の前の人にも、ほかの人にも向かうはずです。"], ["1人にしか向かないなら？", "その人が特別に必要なだけで、愛する力があるとは言えません。"], ["So", "だれを愛するかより、愛する力があるかどうかが先です。第一章の、絵を習わずに景色を探す人と同じ話です。"]] },
  { say: "本当に愛する力があれば、明かりは<strong>まわり全体</strong>に広がります。1人を通して、世界を愛することになります。", secs: 3, draw: t => beam(ease(t)) + ground + me(110) + heart(120, 120, 0.9) + crowd(blend(0.2, 1, ease(t))) },
  { say: "すべての人に向かうこの愛が<strong>友愛</strong>です。ほかのどんな愛も、友愛の上に立っています。", secs: 4, draw: t => box(100, 200, 440, 50, RED, "var(--sky)") + words(320, 232, "友愛", INK, 22) + ["母性愛", "恋愛", "自己愛", "神への愛"].map((text, i) => fade(part(t, 0.2 + i * 0.18, 0.4 + i * 0.18), card(155 + i * 110, 130, 100, text, RED, 60, 17))).join("") },
] });

const SHAPES = [
  (x, y) => `<circle cx="${x}" cy="${y}" r="58" fill="var(--sky)" stroke="${SOFT}" stroke-width="4"/>`,
  (x, y) => `<path d="M${x} ${y - 78}L${x + 72} ${y + 48}H${x - 72}Z" fill="var(--sky)" stroke="${SOFT}" stroke-width="4"/>`,
  (x, y) => box(x - 54, y - 54, 108, 108, SOFT, "var(--sky)"),
];
const shapes = core => SHAPES.map((shape, i) => { const x = 130 + i * 190; return shape(x, 130) + fade(core, dot(x, 135, RED, 17)) + words(x, 220, ["才能", "知識", "性格"][i], SOFT, 17); }).join("");
K.story("#s2", { label: "表面の違いと同じ核", steps: [
  { say: "3人の人がいます。才能も、知識も、性格も違います。<strong>表面</strong>だけを見ると、違うところばかりです。", secs: 3, draw: t => fade(ease(t), shapes(0)) },
  { say: "ここでクイズです。もっと中まで見ると、何が見えるでしょうか。", draw: () => shapes(0) + many(3, i => ask(130 + i * 190, 148, 36)) },
  { say: "人間としての<strong>同じ核</strong>です。それに比べれば、才能や知識の違いは小さい、とフロムは言います。", secs: 3, draw: t => shapes(ease(t)) },
  { say: "表面どうしではなく、<strong>中心と中心</strong>でつながる。これを「中心的関係」と呼びます。", secs: 4, draw: t => split + round(100, 130, 48, "", SOFT) + round(225, 130, 48, "", SOFT) + stroke("M148 130H177", SOFT, 5) + words(160, 215, "表面と表面", SOFT, 18) + round(415, 130, 48, "", SOFT) + round(545, 130, 48, "", SOFT) + dot(415, 130, RED, 14) + dot(545, 130, RED, 14) + stroke(`M415 130H${blend(415, 545, ease(t))}`, RED, 6) + words(480, 215, "中心と中心", RED, 18),
    why: [["「愛しているよ」は、いつも同じ意味？", "同じことばでも、口先だけのこともあれば、深く届くこともあります。"], ["何が違う？", "ことばが、心のどれくらい深いところから出てきたかです。フロムは思想家ヴェイユの文章を引いて説明します。"], ["So", "深いところから出たことばは、相手の同じ深さに届く、という考えです。"]] },
] });

const lift = (standing, fallen, t) => { const angle = blend(82, 0, ease(t)); return (standing === INK ? me(240) : you(400)) + (fallen === INK ? `<g transform="translate(240 ${FLOOR - blend(13, 0, ease(t))}) rotate(${-angle})">${person(0, 0, INK)}</g>` : `<g transform="translate(400 ${FLOOR - blend(13, 0, ease(t))}) rotate(${angle})">${person(0, 0, BLUE)}</g>`); };
K.story("#s3", { label: "助けあう対等な関係", steps: [
  { say: "今日は、相手がころびました。自分が手を貸します。", secs: 3, draw: t => ground + lift(INK, BLUE, part(t, 0.3, 0.9)) + words(320, 70, "今日", INK, 20) + loving(part(t, 0.1, 0.3), 5, 272, 365, 175) },
  { say: "ここでクイズです。助けた自分のほうが、上なのでしょうか。", draw: () => ground + me(240, 1.2) + you(400, 0.8) + ask(320, 90) },
  { say: "明日は、<strong>自分がころぶ</strong>かもしれません。弱いのは、そのときだけです。", secs: 3, draw: t => ground + lift(BLUE, INK, part(t, 0.3, 0.9)) + words(320, 70, "明日", INK, 20),
    why: [["いつも変わらないものは？", "自分の足で立って歩く力です。これは、だれもが持っています。"], ["変わるものは？", "今、助けがいるかどうかです。それは順番に回ってきます。"], ["So", "助ける人と助けられる人は、上下ではなく対等です。"]] },
] });

const DOORS = [["家族", 130], ["強い人", 320], ["役に立たない人", 510]];
const reasons = ["動物もする", "頼っている", ""];
const trio = t => DOORS.map(([text, x], i) => person(x, 190, i === 0 ? SOFT : i === 1 ? SOFT : BLUE, i === 1 ? 1.35 : i === 2 ? 0.8 : 1) + words(x, 222, text, INK, 18)).join("");
const sprout = (x, y, t) => stroke(`M${x} ${y}V${y - 34 * t}`, RED, 4) + many(6, i => dot(x + 12 * t * Math.cos(i * Math.PI / 3), y - 34 * t + 12 * t * Math.sin(i * Math.PI / 3), RED, 8 * t)) + dot(x, y - 34 * t, INK, 5 * t);
K.story("#s4", { label: "愛はだれから始まるか", steps: [
  { say: "ここでクイズです。愛する力が育ちはじめるのは、<strong>だれを</strong>愛したときでしょうか。", draw: () => trio(1) },
  { say: "家族を愛するのは、動物もします。弱い人が強い人を愛するのは、その人が<strong>必要だから</strong>だ、とフロムは言います。", secs: 3, draw: t => trio(1) + reasons.map((text, i) => text ? fade(part(t, i * 0.4, i * 0.4 + 0.4), words(DOORS[i][1], 256, text, SOFT, 17)) : "").join("") },
  { say: "<strong>自分の役に立たない人</strong>を愛したときです。貧しい人や、知らない土地から来た人です。", secs: 3, draw: t => fade(0.4, trio(1)) + person(510, 190, BLUE, 0.8) + sprout(560, 190, ease(part(t, 0.2, 0.8))) + words(510, 222, "役に立たない人", INK, 18) + (t > 0.85 ? ring(528, 146, 54) : ""),
    why: [["なぜ、その人なのか", "何ももらえないのに愛するなら、それは必要だからでも、得だからでもありません。"], ["聖書の例は？", "旧約聖書は、よそ者を愛しなさいと言います。自分たちも昔、エジプトでよそ者だったからです。"], ["So", "自分を愛することも、助けがいる弱い人間を愛することです。だから、弱い人への愛と自分への愛はつながっています。"]] },
] });

const ROWS = [["1人だけを愛するのが強い愛", "力があれば、みんなに向かう", RED], ["人は、みんな違う", "違いの下に、同じ核", RED], ["助ける人が上", "順番が回るだけで、対等", INK], ["愛は家族から始まる", "役に立たない人から始まる", RED]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 290, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 6, draw: t => K.draw.views(ROWS, 4 * t, HEADS) },
  { say: "友愛は、対等な人どうしの愛でした。では、<strong>まったく対等でないふたり</strong>の愛は、どうなるのでしょうか。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 4, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 95, 320, 90, RED, "var(--bg)") + words(320, 149, "母と、小さな子ども？", RED, 24)) },
] });
}
}});
