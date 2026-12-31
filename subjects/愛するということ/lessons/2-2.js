addLesson("2-2", {
html: "<p class=\"lead\">愛する力は、いつ、どうやって育つのでしょうか。生まれたばかりの赤ちゃんから大人になるまでを追いかけます。</p>\n\n<h2>話の前に：子どもと、お母さんと、お父さん</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>無条件</td><td>「〜したら」という条件がないこと。</td></tr>\n<tr><td>条件つき</td><td>「〜したら愛する」というように、条件があること。</td></tr>\n<tr><td>理想型</td><td>考えるために、特徴だけをはっきりさせた形。本物の人とは違う。</td></tr>\n<tr><td>良心</td><td>いいことと悪いことを教えてくれる、心の中の声。</td></tr>\n<tr><td>ナルシシズム</td><td>自分の中にあるものだけが、本当の世界だと感じる状態。</td></tr>\n</table>\n<p>このページの「お母さんの愛」「お父さんの愛」は、<strong>理想型</strong>です。フロムは、すべての母親や父親がこうだという意味ではない、と断っています。女の人が両方の愛をあげることも、男の人が両方の愛をあげることもあります（この最後の一文は、このページで足した説明です）。</p></details>\n\n<h2>1. 赤ちゃんに、お母さんは見えている？</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. どうして愛してもらえるの？</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. 初めてのプレゼント</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. 「だから」の向き</h2>\n<figure id=\"s4\"></figure>\n\n<h2>5. お父さんの愛は、どう違う？</h2>\n<figure id=\"s5\"></figure>\n\n<h2>6. いい親のゴールは？</h2>\n<figure id=\"s6\"></figure>\n\n<h2>7. 大人の心の中には、だれがいる？</h2>\n<figure id=\"s7\"></figure>\n<details class=\"ex\"><summary>育ち方がうまくいかなかったら？</summary><p>フロムは、母のほうだけ、または父のほうだけにとどまることが、心の病気の原因になると説明します。たとえば、ずっとだれかに守ってほしいと願う人や、決まりには従うのに、無条件に愛されることを信じられない人です。ただし、どの病気がどちらの親のせいか、という説明は1956年の精神分析の考えで、今の医学の説明とは違います。</p></details>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">幼い愛は「愛されているから、愛する」。成熟した愛は「愛するから、愛される」。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>赤ちゃんの世界、無条件の愛とその裏側、8歳半から10歳ごろの変化、母の愛と父の愛の違い、心の中の2つの良心。</td></tr>\n<tr><th>このページで足した</th><td>門と星の絵、年齢の線、2つの矢印の順番の絵。</td></tr>\n<tr><th>時代の違い</th><td>母は守る人、父は世界へ導く人という分け方は、当時の家族の形をもとにしています。父の愛が条件つきなのは、財産を継がせる息子を選んだ歴史と関係がある、とフロムは説明します。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>「あなたが必要だから、あなたを愛している」と「あなたを愛しているから、あなたが必要だ」。同じことばを使っているのに、何が違うのでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, FLOOR, ground, under, ask, me, you, loving, loved, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const MOTHER = 110, FATHER = 530, CHILD = 320;
const mother = you(MOTHER) + under(MOTHER, "母", BLUE), father = you(FATHER) + under(FATHER, "父", BLUE);
const child = (size = 0.6, x = CHILD) => me(x, size);
const fromMother = (grown = 1, width = 6) => loved(grown, width, MOTHER + 35, CHILD - 35, 185);
const fromFather = (grown = 1, width = 6) => loved(grown, width, FATHER - 35, CHILD + 35, 185);
K.story("#s0", { label: "子どもと母と父", steps: [
  { say: "このページの「自分」は、<strong>子ども</strong>です。左にお母さん、右にお父さんがいます。", draw: t => ground + child() + under(CHILD, "自分（子ども）") + fade(part(t, 0.3, 0.6), mother) + fade(part(t, 0.5, 0.8), father) },
  { say: "親から届く愛は、子どもから見ると<strong>愛される</strong>ことです。これから見る母と父はフロムが考えた<strong>型</strong>で、本物の親がみなこうだという話ではありません。", draw: t => ground + child() + under(CHILD, "自分（子ども）") + mother + father + fromMother(ease(t)) + fromFather(ease(t)) + words(320, 110, "愛される", GOLD, 18) },
] });

const baby = person(320, FLOOR, INK, 0.45);
const glow = share => `<circle cx="320" cy="205" r="${blend(40, 110, share)}" fill="${GOLD}" opacity="${0.25 * share}"/>`;
const THINGS = [["母", "温かい", 110], ["火", "熱い", 250], ["木", "固い", 390], ["紙", "軽い", 530]];
K.story("#s1", { label: "赤ちゃんの世界", steps: [
  { say: "赤ちゃんは、おなかがいっぱいで、温かいと感じています。ここでクイズです。「お母さんがいる」と分かっているでしょうか。", draw: t => ground + glow(ease(t)) + baby + ask(500, 160) },
  { say: "まだ分かりません。<strong>お母さんと温かさの区別</strong>がないのです。自分の感じだけが、世界の全部です。", secs: 3, draw: t => ground + glow(0.75 + 0.25 * Math.sin(t * 9)) + baby + words(320, 85, "温かい", GOLD, 18) },
  { say: "育つにつれて、世界は<strong>別々のもの</strong>に分かれていきます。名前も、さわった感じも覚えます。", secs: 5, draw: t => ground + child(0.6, 320) + THINGS.map(([text, feel, x], i) => fade(part(t, i * 0.2, i * 0.2 + 0.2), round(x, 80, 36, text, i ? SOFT : BLUE, 20) + words(x, 140, feel, INK, 17))).join("") },
] });

K.story("#s2", { label: "無条件の愛", steps: [
  { say: "笑えば喜ばれ、泣けば抱いてもらえます。たくさんの経験が、1つの感じにまとまります。「私は<strong>愛されている</strong>」。", secs: 3, draw: t => ground + mother + child() + fromMother(ease(t), 9) + fade(part(t, 0.6, 1), bubble(CHILD, 110, 150, "愛されている")) },
  { say: "ここでクイズです。愛されるために、この子は何をしたのでしょうか。", draw: () => ground + mother + child() + fromMother(1, 9) + ask(450, 170) },
  { say: "何もしていません。<strong>自分だから</strong>愛されます。お母さんの愛には、条件がありません。", draw: t => ground + mother + child() + fromMother(1, 9) + fade(ease(t), card(480, 130, 180, "条件なし", GOLD, 50, 20)) },
  { say: "でも、裏側もあります。もしこの愛がなかったら、<strong>がんばって手に入れることはできません</strong>。", secs: 3, draw: t => ground + mother + child() + fade(1 - part(t, 0, 0.4), fromMother(1, 9)) + (t > 0.4 ? stroke(`M${CHILD - 35} 185H${MOTHER + 40}`, SOFT, 3, "6 8") : "") + fade(part(t, 0.5, 0.9), card(480, 100, 190, "いい子にする", SOFT) + card(480, 160, 190, "がんばる", SOFT) + cross(405, 95, 150, 112)),
    why: [["なぜ、手に入れられない？", "条件がないからです。「〜したら愛する」がないので、することもありません。"], ["だれでも無条件の愛がほしい？", "はい。子どもだけでなく、すべての人が心の奥で憧れている、とフロムは言います。"], ["So", "いちばん安心できる愛は、自分ではどうにもできない愛でもあります。"]] },
] });

const LINE_OF_AGE = arrow(50, 190, 600, 190, INK, 3);
const AGES = [["0歳", 80, 0.35], ["8歳半〜10歳", 290, 0.62], ["思春期", 500, 0.85]];
const picture = (x, y, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})">` + box(-26, -20, 52, 40, INK, "var(--bg)") + heart(0, 2, 0.75) + "</g>";
K.story("#s3", { label: "愛されることから愛することへ", steps: [
  { say: "8歳半から10歳ごろまで、子どもにとって大事なのは<strong>愛されること</strong>です。愛されれば喜びますが、まだ自分からは愛しません。", secs: 3, draw: t => LINE_OF_AGE + AGES.slice(0, 2).map(([text, x, size]) => person(x, 184, INK, size) + words(x, 218, text, INK, 16)).join("") + many(4, i => fade(part(t, i * 0.2, i * 0.2 + 0.2), arrow(100 + i * 45, 50, 100 + i * 45, 85, GOLD, 5))) },
  { say: "そのころ、初めてのことが起こります。お母さんのために、<strong>絵をかく</strong>のです。ここでクイズです。何が変わったのでしょうか。", secs: 3, draw: t => ground + mother + child(0.7) + picture(CHILD + 55, 180) + (t > 0.7 ? ask(480, 160) : "") },
  { say: "矢印の向きです。<strong>愛される</strong>から、<strong>愛する</strong>へ。自分の力で愛を生み出せると知ります。", secs: 3, draw: t => ground + mother + child(0.7) + fade(blend(1, 0.3, t), loved(1, 6, MOTHER + 35, CHILD - 35, 195)) + loving(ease(t), 8, CHILD - 35, MOTHER + 35, 155) + picture(blend(CHILD, MOTHER + 60, ease(t)), 110, 0.8) },
  { say: "思春期になると、相手の望みが、自分の望みと同じくらい大事になります。あげるほうが、もらうより<strong>うれしく</strong>なってきます。", secs: 4, draw: t => LINE_OF_AGE + AGES.map(([text, x, size]) => person(x, 184, INK, size) + words(x, 218, text, INK, 16)).join("") + many(3, i => arrow(80 + i * 60, 50, 80 + i * 60, 85, GOLD, 5)) + many(4, i => fade(part(t, i * 0.2, i * 0.2 + 0.2), arrow(blend(330, 560, i / 3), 90, blend(330, 560, i / 3), blend(75, 40, i / 3), RED, 5))),
    why: [["愛されるだけでは、なぜ足りない？", "愛されるには、小さくて、弱くて、いい子でいなければなりません。それは、相手に頼った状態です。"], ["愛することができると？", "ほかの人とつながれます。自分だけの部屋から出られます。"], ["So", "愛することは、孤立の壁から自分の力で出る方法です。"]] },
] });

const because = (y, first, second, firstColour, secondColour, share = 1) => fade(share, card(200, y, 178, first, firstColour, 52, 19) + words(320, y + 32, "だから", SOFT, 17) + card(450, y, 178, second, secondColour, 52, 19));
K.story("#s4", { label: "だからの向き", steps: [
  { say: "幼い愛は、こう言います。「愛されている。<strong>だから</strong>、愛する」。", draw: t => words(60, 105, "幼い", SOFT, 18) + because(72, "愛されている", "愛する", GOLD, RED, ease(t)) },
  { say: "ここでクイズです。成熟した愛では、この2枚の札はどう並ぶでしょうか。", draw: () => words(60, 105, "幼い", SOFT, 18) + because(72, "愛されている", "愛する", GOLD, RED) + words(60, 195, "成熟", INK, 18) + because(162, "？", "？", INK, INK) },
  { say: "<strong>逆になります</strong>。「愛する。だから、愛される」。先に動くのは、自分です。", secs: 3, draw: t => { const p = ease(part(t, 0.1, 0.7)), lift = Math.sin(Math.PI * p) * 26; return words(60, 105, "幼い", SOFT, 18) + because(72, "愛されている", "愛する", GOLD, RED) + words(60, 195, "成熟", INK, 18) + words(320, 194, "だから", SOFT, 17) + card(blend(200, 450, p), 162 + lift, 178, "愛される", GOLD, 52, 19) + card(blend(450, 200, p), 162 - lift * 0.3, 178, "愛する", RED, 52, 19); } },
  { say: "「必要」ということばも同じです。必要だから愛するのか、<strong>愛しているから必要なのか</strong>。", secs: 3, draw: t => words(60, 105, "幼い", SOFT, 18) + because(72, "必要だ", "愛する", INK, RED) + words(60, 195, "成熟", INK, 18) + because(162, "愛する", "必要だ", RED, INK, ease(part(t, 0.3, 0.8))) },
] });

const gate = open => fade(1 - open, `<rect x="409" y="122" width="32" height="108" fill="${SOFT}"/>` + dot(434, 178, "var(--bg)", 4)) + stroke("M406 232V120H444V232", INK, 5);
const star = (x, y, colour = INK) => words(x, y, "★", colour, 24);
const TABLE = [["", "母の愛", "父の愛"], ["いい面", "いつもある", "がんばれば届く"], ["困る面", "作り出せない", "なくすことがある"]];
K.story("#s5", { label: "母の愛と父の愛", steps: [
  { say: "お父さんの愛には、<strong>条件</strong>があります。期待に応えたら届きます。", secs: 4, draw: t => ground + child(0.75) + father + fade(part(t, 0.1, 0.35), star(CHILD, 145)) + gate(part(t, 0.4, 0.6)) + (t > 0.6 ? fromFather(ease(part(t, 0.6, 1)), 8) : "") },
  { say: "期待に応えなければ、<strong>なくなります</strong>。この愛では、いちばんの罪は言うことを聞かないことだ、とフロムは言います。", secs: 3, draw: t => ground + child(0.75) + father + gate(1 - ease(part(t, 0.1, 0.5))) + fade(1 - part(t, 0, 0.4), fromFather(1, 8)) },
  { say: "ここでクイズです。お父さんの愛には、悪いところしかないのでしょうか。", draw: () => ground + child(0.75) + father + gate(0) + ask(210, 160) },
  { say: "いいえ。条件があるから、<strong>自分の力で手に入れられます</strong>。2つの愛は、いい面と困る面がちょうど反対です。", secs: 5, draw: t => TABLE.map((row, i) => fade(part(t, i * 0.28, i * 0.28 + 0.3), row.map((text, j) => words([110, 290, 500][j], 70 + i * 68, text, i && j ? INK : SOFT, 20)).join("") + (i ? stroke(`M50 ${28 + i * 68}H600`, LINE, 2) : ""))).join(""),
    why: [["なぜ、両方いる？", "小さいうちは、無条件に守られる安心が必要です。6歳をすぎると、世界への出方を教えてくれる人も必要になります。"], ["父の愛だけだと？", "ありのままの自分が愛されているのか、いつも疑いが残ります。"], ["So", "子どもの育つ順番に、2つの愛が合っています。"]] },
] });

K.story("#s6", { label: "親のゴール", steps: [
  { say: "お母さんは子どもを守り、お父さんは道を教えます。ここでクイズです。それがうまくいったら、最後はどうなるでしょうか。", draw: () => ground + mother + father + child(0.75) + fromMother() + fromFather() + ask(CHILD, 110) },
  { say: "子どもは<strong>離れていきます</strong>。いいお母さんはそれを願い、いいお父さんは、自分がいらなくなるように育てます。", secs: 4, draw: t => ground + you(90) + you(160) + under(125, "母と父", BLUE) + me(blend(230, 560, ease(t)), blend(0.75, 1, t)) + stroke(`M200 180H${blend(205, 525, ease(t))}`, SOFT, 2, "5 8") },
] });

const inside = (motherShare, fatherShare) => `<path d="M230 262V150Q230 40 320 40Q410 40 410 150V262Z" fill="var(--sky)" stroke="${INK}" stroke-width="4"/>` + fade(motherShare, round(285, 130, 36, "母", BLUE, 20)) + fade(fatherShare, round(358, 130, 36, "父", BLUE, 20));
K.story("#s7", { label: "心の中の母と父", steps: [
  { say: "大人になると、外にいる親は必要なくなります。そのかわり、<strong>心の中に</strong>母と父を作ります。", secs: 3, draw: t => inside(part(t, 0.4, 0.7), part(t, 0.6, 0.9)) + fade(1 - part(t, 0.2, 0.5), you(90) + you(550)) },
  { say: "母の声は「何をしても、あなたを愛している」。父の声は「<strong>まちがえたなら、責任をとりなさい</strong>」。", secs: 3, draw: t => inside(1, 1) + fade(part(t, 0, 0.3), card(118, 110, 200, "いつも愛しているよ", BLUE)) + fade(part(t, 0.5, 0.8), card(522, 110, 200, "責任をとりなさい", BLUE)) },
  { say: "ここでクイズです。2つの声は反対のことを言っています。どちらか1つに決めたほうがいいでしょうか。", draw: () => inside(1, 1) + ask(320, 230, 50) },
  { say: "<strong>両方いります</strong>。成熟した人は、2つの声を持ったまま人を愛します。", secs: 5, draw: t => [["父だけ", 0, 1, "冷たくなる"], ["母だけ", 1, 0, "判断できない"], ["両方", 1, 1, "成熟"]].map(([text, m, f, result], i) => fade(part(t, i * 0.28, i * 0.28 + 0.3), `<g transform="translate(${i * 210 - 60} 40) scale(.55)">${inside(m, f)}</g>` + words(116 + i * 210, 36, text, i === 2 ? RED : INK, 18) + words(116 + i * 210, 215, result, i === 2 ? RED : INK, 18))).join("") + (t > 0.9 ? ring(536, 122, 72) : ""),
    why: [["父の声だけだと？", "まちがいを許せない、冷たい人になります。"], ["母の声だけだと？", "何でも許してしまい、自分も相手も育ちません。"], ["So", "反対の声があるから、許しながら、育つこともできます。"]] },
] });

const ROWS = [["赤ちゃんは母を知っている", "まだ、温かさと同じ", INK], ["愛とは、愛されること", "絵をかいた日に、向きが変わる", RED], ["愛されるから、愛する", "愛するから、愛される", RED], ["条件のない愛だけがいい", "2つの愛に、別の役目がある", GOLD], ["親は、いつも必要", "親は、心の中に作る", BLUE]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "こうして愛する力が育ちました。では、その力は<strong>だれに</strong>向かうのでしょうか。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "だれを愛する？", RED, 24)) },
] });
}
}});
