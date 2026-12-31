addLesson("2-4", {
html: "<p class=\"lead\">友愛は、対等な人どうしの愛でした。母と小さな子どもは、対等ではありません。片方が助けを求め、片方がひたすらあげます。この愛のいちばんむずかしい場面は、いつ来るのでしょうか。</p>\n\n<h2>話の前に：今度の「自分」は、お母さん</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>母性愛</td><td>無力な子どもへの愛。ここでは「お母さんの愛」として書かれています。</td></tr>\n<tr><td>約束の地</td><td>聖書で、神が人々にあげると約束した土地。「乳と蜜が流れる地」と言われます。</td></tr>\n<tr><td>蜜</td><td>はちみつのような、甘いもの。</td></tr>\n<tr><td>ナルシシズム</td><td>自分にしか関心が向かないこと。</td></tr>\n<tr><td>超越</td><td>今の自分をこえて、それ以上のものになること。</td></tr>\n</table></details>\n\n<h2>1. お世話をすれば、十分？</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. 赤ちゃんを愛するのは、なぜやさしい？</h2>\n<figure id=\"s2\"></figure>\n<details class=\"ex\"><summary>男の人は物を作る、という話</summary><p>フロムは、女の人は子どもを産んで「作る人」になれるが、男の人にはそれができないので、物や思想を作るのだと書いています。これは1956年の見方です。女の人が物や思想を作ることも、母になりたくないことも、ここでは考えられていません。</p></details>\n\n<h2>3. 恋愛と母の愛は、同じ動き？</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. いちばんむずかしい日</h2>\n<figure id=\"s4\"></figure>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">母の愛がためされるのは、子どもが離れていくとき。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>乳と蜜、神の「これでよし」、赤ちゃんを愛しやすい理由、恋愛との向きの違い、離れていくことを望む愛のむずかしさ。</td></tr>\n<tr><th>このページで足した</th><td>2つのびん、重なった丸が分かれる絵、2本の道の絵。</td></tr>\n<tr><th>時代の違い</th><td>フロムは「蜜をあげられる母親は、とても少ない」「失敗する母親が多い」と言い切っています。数えたデータはありません。母親だけに重い役目を負わせる書き方も、この時代のものです。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>「子どもが家を出ていくのがさびしくて、毎日電話をかけてしまう」という親がいます。フロムなら、さびしいと感じること自体を責めるでしょうか。それとも、別のところを見るでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, FLOOR, ground, under, ask, me, you, loving, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const kid = (x, size = 0.5) => you(x, size);
const home = ground + me(200) + under(200, "母") + kid(420) + under(420, "子", BLUE);
K.story("#s0", { label: "母から見た絵", steps: [
  { say: "このページでは、「自分」が<strong>お母さん</strong>で、相手は小さな子どもです。「親子の愛」のページ（2.2）とは、立場が逆になります。", draw: t => ground + me(200) + under(200, "母") + fade(ease(t), kid(420) + under(420, "子", BLUE)) },
  { say: "愛は、ほとんど<strong>一方通行</strong>です。子どもから返ってくるのは、笑顔くらいです。", secs: 3, draw: t => home + loving(ease(part(t, 0, 0.6)), 9, 235, 390, 185) + fade(part(t, 0.7, 1), stroke("M405 158Q420 172 435 158", GOLD, 4) + words(420, 145, "笑顔", GOLD, 17)) },
] });

const jar = (x, share, colour, text) => `<path d="M${x - 42} ${220 - 110 * share}H${x + 42}V212Q${x + 42} 220 ${x + 34} 220H${x - 34}Q${x - 42} 220 ${x - 42} 212Z" fill="${colour}" opacity=".55"/>` + stroke(`M${x - 42} 92V212Q${x - 42} 220 ${x - 34} 220H${x + 34}Q${x + 42} 220 ${x + 42} 212V92M${x - 50} 92H${x + 50}`, INK, 4) + words(x, 252, text, INK, 20);
K.story("#s1", { label: "乳と蜜", steps: [
  { say: "お母さんの愛は、まず<strong>乳</strong>です。食べさせて、守って、世話をします。", secs: 3, draw: t => jar(200, 0.85 * ease(t), SOFT, "乳") + fade(part(t, 0.5, 0.9), words(200, 70, "世話と安全", INK, 17)) },
  { say: "ここでクイズです。これで、子どもに必要なものは全部でしょうか。", draw: () => jar(200, 0.85, SOFT, "乳") + words(200, 70, "世話と安全", INK, 17) + jar(440, 0, RED, "？") },
  { say: "もう1つは<strong>蜜</strong>です。「生まれてきてよかった」と感じられること。生きることが好きになる気持ちです。", secs: 3, draw: t => jar(200, 0.85, SOFT, "乳") + words(200, 70, "世話と安全", INK, 17) + jar(440, 0.85 * ease(t), RED, "蜜") + fade(part(t, 0.5, 0.9), words(440, 70, "生まれてよかった", INK, 17)),
    why: [["聖書では？", "約束の地は「乳と蜜の流れる地」です。神は世界を作るだけでなく、毎日「これでよし」と言います。フロムはこれを、蜜の部分だと読みます。"], ["世話があれば、生きられるのでは？", "生きられます。でも、生きるのが好きになるとはかぎりません。"], ["So", "体を育てる愛と、生きる喜びを伝える愛は、別のものです。"]] },
  { say: "では、蜜はどうすればあげられるのでしょうか。フロムの答えは、お母さん自身が<strong>幸せであること</strong>です。", secs: 3, draw: t => ground + me(180) + heart(180, 184, blend(0.2, 0.9, ease(part(t, 0, 0.4)))) + under(180, "母") + many(5, i => { const p = part(t, 0.35 + i * 0.08, 0.7 + i * 0.07); return p > 0 && p < 1 ? dot(blend(210, 410, p), 170 - 26 * Math.sin(Math.PI * p), RED, 6) : ""; }) + kid(440, 0.6) + fade(part(t, 0.7, 1), heart(440, 203, 0.55)) + under(440, "子", BLUE) },
] });

const REASONS = [["本能", 86], ["自分の一部だから", 242], ["思いどおりになる", 398], ["作り手になれる", 554]];
K.story("#s2", { label: "小さい子どもを愛しやすい理由", steps: [
  { say: "赤ちゃんは夜中に泣き、お返しもくれません。それでも、多くのお母さんは深く愛します。ここでクイズです。なぜでしょうか。", draw: () => home + loving(1, 9, 235, 390, 185) + ask(530, 170) },
  { say: "フロムは、愛のほかにも理由があると考えます。どれも、赤ちゃんが<strong>小さいあいだ</strong>の理由です。", secs: 5, draw: t => REASONS.map(([text, x], i) => fade(part(t, i * 0.22, i * 0.22 + 0.22), card(x, 90, 144, text, i === 3 ? INK : SOFT, 60, 16))).join("") + kid(320, 0.6) },
  { say: "フロムが<strong>おそらく</strong>いちばん大事だと見るのは、最後の1つです。人は、ただ作られただけの存在で終わらず、<strong>作る側</strong>になりたがります。", secs: 3, draw: t => ground + me(250) + under(250, "母") + kid(390, blend(0.05, 0.55, ease(t))) + fade(part(t, 0.4, 0.8), bubble(250, 88, 150, "私が生み出した")),
    why: [["なぜ、作る側になりたい？", "人は自分を知っています。たまたま生まれて、いつか消えるだけの存在だと思うと、たえられません。"], ["子どもを育てると？", "自分をこえて、先につづくものを生み出したと感じられます。"], ["So", "子どもへの愛は、お母さんの人生にも意味をくれる、とフロムは考えます。"]] },
] });

const pairOfDiscs = (gap, y) => [[-gap, INK], [gap, BLUE]].map(([dx, colour]) => `<circle cx="${320 + dx}" cy="${y}" r="42" fill="${colour}" opacity=".35"/><circle cx="${320 + dx}" cy="${y}" r="42" fill="none" stroke="${colour}" stroke-width="4"/>`).join("");
K.story("#s3", { label: "1つになる愛と、2つになる愛", steps: [
  { say: "恋愛では、離れていたふたりが<strong>1つになります</strong>。", secs: 3, draw: t => words(70, 86, "恋愛", INK, 20) + pairOfDiscs(blend(170, 26, ease(t)), 80) },
  { say: "ここでクイズです。お母さんと子どもは、どう動くでしょうか。", draw: () => words(70, 86, "恋愛", INK, 20) + pairOfDiscs(26, 80) + words(70, 206, "母と子", INK, 20) + pairOfDiscs(12, 200) + ask(500, 215) },
  { say: "逆です。はじめは1つだったふたりが、<strong>離れていきます</strong>。", secs: 4, draw: t => words(70, 86, "恋愛", INK, 20) + pairOfDiscs(26, 80) + words(70, 206, "母と子", INK, 20) + pairOfDiscs(blend(12, 150, ease(t)), 200),
    why: [["はじめに1つだったのは？", "お腹の中にいるときです。生まれて、乳を離れて、最後は別の大人になります。"], ["それは失敗？", "いいえ。育つとは、離れていくことです。"], ["So", "お母さんは、離れていくのをがまんするだけでは足りません。望んで、後押しする必要があります。"]] },
] });

const road = stroke("M60 150H300", INK, 4) + stroke("M300 150L610 66.5", RED, 4) + stroke("M300 150L610 233.5", SOFT, 4);
const walkers = (x, y, gap) => me(x, 0.75, y) + you(x + gap, blend(0.4, 0.75, part(x, 90, 320)), y);
K.story("#s4", { label: "子どもが離れるとき", steps: [
  { say: "子どもが小さいあいだは、ほとんどのお母さんが優しくできます。", secs: 3, draw: t => road + walkers(blend(80, 220, ease(t)), 146, 36) + words(180, 182, "小さいころ", SOFT, 17) },
  { say: "ここでクイズです。子どもが<strong>離れていく日</strong>、道は2つに分かれます。何が分かれ目になるのでしょうか。", draw: () => road + walkers(240, 146, 60) + ask(320, 250, 50) + words(180, 182, "小さいころ", SOFT, 17) },
  { say: "「あげること」が喜びだった人は、離れても愛しつづけます。<strong>自分のもの</strong>だと思っていた人は、手を離せません。", secs: 4, draw: t => { const p = ease(t); return road + me(blend(300, 430, p), 0.7, blend(146, 110, p)) + you(blend(330, 575, p), 0.7, blend(140, 72, p)) + (p > 0.7 ? arrow(455, 76, 545, 52, RED, 4) : "") + me(blend(300, 440, p), 0.7, blend(154, 184, p)) + you(blend(330, 486, p), 0.7, blend(160, 196, p)) + stroke(`M${blend(308, 448, p)} ${blend(120, 152, p)}H${blend(326, 480, p)}`, SOFT, 6) + words(520, 262, "手を離せない", SOFT, 17); } },
  { say: "だから、小さい子を愛せるだけでは分かりません。<strong>ほかの人も愛せる人</strong>だけが、最後まで愛せるお母さんになれる、とフロムは言います。", secs: 4, draw: t => ground + me(130) + under(130, "母") + kid(560, 0.95) + under(560, "子", BLUE) + loving(ease(part(t, 0.4, 1)), 6, 165, 525, 110) + [[250, "夫"], [345, "他人"], [440, "人類"]].map(([x, text], i) => fade(part(t, i * 0.12, i * 0.12 + 0.2), person(x, FLOOR, SOFT, 0.75) + under(x, text, SOFT))).join(""),
    why: [["子どもだけを愛する人は？", "子どもが離れると、愛する相手がいなくなります。だから、離したくなくなります。"], ["ほかの人も愛せる人は？", "愛が力として自分の中にあります。相手が離れても、その力は残ります。"], ["So", "分かれ目は、前のページの友愛です。土台があるから、離れることを望めます。"]] },
] });

const ROWS = [["世話をすれば十分", "乳と、蜜もいる", RED], ["赤ちゃんを愛せれば本物", "愛のほかにも理由がある", INK], ["愛は、1つになること", "母と子は、2つになる", BLUE], ["むずかしいのは小さいとき", "むずかしいのは、離れるとき", RED]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 290, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 6, draw: t => K.draw.views(ROWS, 4 * t, HEADS) },
  { say: "友愛も母性愛も、相手は1人に限りません。では、<strong>たった1人</strong>を選ぶ恋愛は、愛なのでしょうか。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 4, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 95, 320, 90, RED, "var(--bg)") + words(320, 149, "1人だけを選ぶ愛？", RED, 24)) },
] });
}
}});
