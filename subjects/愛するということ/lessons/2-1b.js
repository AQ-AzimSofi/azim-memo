addLesson("2-1b", {
html: "<p class=\"lead\">前のページで、孤立の壁を本当に消せるのは「人と1つになること」だと分かりました。でも、1つになれば何でも「愛」なのでしょうか。</p>\n\n<h2>話の前に：「1つになる」の2つの形</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>共棲</td><td>くっついて、いっしょに生きること。相手がいないと生きられない形。</td></tr>\n<tr><td>服従</td><td>相手の言うとおりにすること。</td></tr>\n<tr><td>支配</td><td>相手を自分の思いどおりに動かすこと。</td></tr>\n<tr><td>成熟</td><td>十分に育って、大人になっていること。</td></tr>\n<tr><td>能動・受動</td><td>自分の力で動くのが能動。何かに動かされるのが受動。</td></tr>\n<tr><td>生命力</td><td>生きる力。生き生きした力。</td></tr>\n</table></details>\n\n<h2>1. 従う人と、従わせる人。強いのはどっち？</h2>\n<figure id=\"s1\"></figure>\n<details class=\"ex\"><summary>本に出てくる心理学のことば</summary><p>フロムは、従うほうをマゾヒズム、従わせるほうをサディズムと呼びます。ここでは性の話だけでなく、人との関係全体の形を指しています。ヒトラーは民衆には支配者としてふるまい、運命や自然には従っていた、という例も出てきます。</p></details>\n\n<h2>2. くっつかずに、1つになれる？</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. 忙しい人と、すわっている人。動いているのはどっち？</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. あげたら、減る？</h2>\n<figure id=\"s4\"></figure>\n\n<h2>5. お金がなくても、あげられるもの？</h2>\n<figure id=\"s5\"></figure>\n\n<h2>6. あげたあと、何が起こる？</h2>\n<figure id=\"s6\"></figure>\n<details class=\"ex\"><summary>でも、愛しても返ってこないことはあるのでは？</summary><p>あります。フロムはここでマルクスのことばを引いています。愛しても相手の心に愛が生まれないなら、その愛は力がなく、不幸だという、きびしい内容です。相手が悪いとも、自分が悪いとも、くわしくは書いていません。第四章では、愛するとは「保証がないのに行動すること」だと言います。</p></details>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">愛では、ふたりがひとりになり、しかもふたりのままでいる。</p>\n<p class=\"aloud\">愛とは、愛を生む力である。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>共棲的な結びつきの2つの形、成熟した愛のパラドックス、能動と受動、与えることの誤解と本当の意味、愛は愛を生む力だという結論。</td></tr>\n<tr><th>このページで足した</th><td>寄りかかる人、糸、2つの丸、ろうそくの絵。ろうそくの火のたとえは、本にはありません。「相手がいなくなっても、自分の足で立っていられる」も、本の説明からこのページが考えたことです。</td></tr>\n<tr><th>省いたこと</th><td>フロムは「与える」の例として、男女の体の話もしています。そのころの見方が強いので、ここでは扱いませんでした。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>「あの人がいないと生きていけない。だから、愛している」と言う人がいます。フロムなら、何と答えるでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, wall, book, FLOOR, ground, under, ask, me, you, pair, loving, loved, card, bubble, round } = K.draw;
const leaning = (x, y, degrees, colour, size = 1) => `<g transform="translate(${x} ${y}) rotate(${degrees})">${person(0, 0, colour, size)}</g>`;
const split = stroke("M320 40V250", LINE, 2);
const disc = (x, y, r, colour) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${colour}" stroke-width="4"/>`;
K.story("#s0", { label: "壁が消えたあとの2つの形", steps: [
  { say: "自分と相手の間の壁が消えました。", secs: 3, draw: t => pair + wall(320, FLOOR, 7 * (1 - ease(part(t, 0.1, 0.8)))) },
  { say: "1つになる形は、2つあります。<strong>片方に入ってしまう</strong>形と、<strong>ふたりのまま</strong>の形です。", secs: 3, draw: t => split + disc(160, 140, 72, BLUE) + disc(160, 165, blend(60, 26, ease(t)), INK) + disc(blend(420, 445, ease(t)), 140, 62, INK) + disc(blend(560, 515, ease(t)), 140, 62, BLUE) },
] });

const nested = (t, inner, outer) => disc(320, 140, blend(60, 96, t), outer) + disc(blend(150, 320, t), 150, blend(50, 30, t), inner);
const propped = (gone, x = 320) => gone ? leaning(x - 30, FLOOR, 90, INK) : leaning(x - 46, FLOOR, 24, INK) + leaning(x + 46, FLOOR, -24, BLUE);
K.story("#s1", { label: "くっついて生きる関係", steps: [
  { say: "お腹の中の赤ちゃんとお母さんは、ふたりで、しかもひとりです。これを<strong>共棲</strong>と呼びます。", draw: t => ground + person(320, FLOOR, BLUE, 1.9) + fade(ease(t), `<circle cx="320" cy="152" r="17" fill="var(--bg)" stroke="${INK}" stroke-width="3"/>` + person(320, 163, INK, 0.27)) + under(320, "母と赤ちゃん") },
  { say: "大人の心にも、似た形があります。1つは<strong>服従</strong>で、相手の一部になり、自分で決めるのをやめます。", secs: 3, draw: t => nested(ease(t), INK, BLUE) + words(320, 268, "服従", INK, 19) },
  { say: "もう1つは<strong>支配</strong>。相手を自分の一部にして、自分を大きくします。", secs: 3, draw: t => nested(ease(t), BLUE, INK) + words(320, 268, "支配", INK, 19) },
  { say: "ここでクイズです。相手がいなくなったとき、平気なのは従う人と従わせる人、どちらでしょうか。", draw: () => split + person(110, FLOOR, INK, 0.7) + person(210, FLOOR, BLUE, 1.3) + person(430, FLOOR, INK, 1.3) + person(530, FLOOR, BLUE, 0.7) + under(160, "従う自分") + under(480, "従わせる自分") + ask(320, 60, 44) },
  { say: "<strong>どちらも平気ではありません</strong>。どちらの自分も、相手に寄りかかって立っていました。", secs: 4, draw: t => split + ground + [[160, INK, BLUE], [480, INK, BLUE]].map(([x, stays, leaves]) => leaning(x - 46, FLOOR - 13 * part(t, 0.55, 0.85), blend(24, 88, ease(part(t, 0.55, 0.85))), stays) + fade(1 - part(t, 0.3, 0.5), leaning(x + 46, FLOOR, -24, leaves))).join("") + under(160, "従う自分") + under(480, "従わせる自分"),
    why: [["支配する人は、強そうに見えるのでは？", "見た目は強そうです。でも、従ってくれる人がいなければ、大きな自分ではいられません。"], ["従う人は？", "命令してくれる人がいなければ、どう生きるか決められません。"], ["So", "見た目は反対でも、ひとりで立てない点は同じです。だからフロムは、これを成熟した愛とは呼びません。"]] },
] });

K.story("#s2", { label: "ふたりのままで1つになる", steps: [
  { say: "ここでクイズです。相手の一部にならず、相手を取りこまずに、1つになれるでしょうか。", draw: () => disc(230, 140, 74, INK) + disc(410, 140, 74, BLUE) + ask(320, 158, 50) },
  { say: "フロムの答えは「できる」です。<strong>成熟した愛</strong>では、結びついても、それぞれが自分のままです。", secs: 3, draw: t => { const move = ease(t); return disc(blend(230, 275, move), 140, 74, INK) + disc(blend(410, 365, move), 140, 74, BLUE) + fade(part(t, 0.7, 1), heart(320, 142, 1.7)); } },
  { say: "1人になるのに、2人のまま。計算なら変ですが、フロムはこれを愛の<strong>パラドックス</strong>と呼びます。", secs: 3, draw: t => words(200, 160, "1 + 1 =", INK, 46) + fade(part(t, 0.2, 0.4), words(370, 160, "1", RED, 60)) + fade(part(t, 0.5, 0.7), words(440, 156, "と", SOFT, 26) + words(510, 160, "2", RED, 60)),
    why: [["共棲と何が違う？", "共棲では、だれかが自分でなくなります。ここでは、だれも消えません。"], ["相手がいなくなったら？", "悲しくても、自分の足で立っていられます。"], ["So", "「1つになる」だけでは足りません。「自分のままでいる」も必要です。"]],
    whyPicture: { height: 270, secs: 4, draw: t => split + words(160, 40, "共棲", INK, 18) + words(480, 40, "成熟した愛", RED, 18) + propped(false, 160) + ground + me(430) + you(530) + stroke("M452 170H508", RED, 6) + (t > 0.7 ? ring(480, 185, 84) : "") } },
] });

const runner = (x, t) => `<g transform="translate(${x} ${FLOOR - Math.abs(Math.sin(t * 22)) * 8}) rotate(9)">${person(0, 0)}</g>`;
const strings = (x, share) => fade(share, stroke(`M${x - 40} 40H${x + 40}`, SOFT, 7) + stroke(`M${x - 28} 42L${x - 14} 185M${x} 42V145M${x + 28} 42L${x + 14} 185`, SOFT, 2));
const chair = x => stroke(`M${x - 22} ${FLOOR}V${FLOOR - 30}H${x + 18}V${FLOOR}M${x - 22} ${FLOOR - 30}V${FLOOR - 78}`, SOFT, 5);
const sitting = x => chair(x) + `<g transform="translate(${x} ${FLOOR - 6})">` + dot(0, -90, INK, 13) + `<path d="M-15 -26V-58Q-15 -73 0 -73Q15 -73 15 -58V-26Z" fill="${INK}"/>` + stroke("M4 -30H26V4", INK, 9) + "</g>";
const workAndRest = t => split + ground + runner(blend(120, 180, (t * 3) % 1), t) + box(225, 60, 50, 60, INK, "var(--sky)") + stroke("M235 78H265M235 92H265M235 106H255", INK, 3) + sitting(480) + under(160, "働きつづける人") + under(480, "すわって考える人");
K.story("#s3", { label: "能動と受動", steps: [
  { say: "左の人は、休まずに働いています。右の人は、静かにすわって、自分の心に耳を傾けています。", secs: 4, draw: workAndRest },
  { say: "ここでクイズです。左の人は、ひとりになる<strong>不安</strong>から逃げたくて働いています。自分の力で動いているのは、どちらでしょうか。", secs: 4, draw: t => workAndRest(t) + ask(320, 60, 44) },
  { say: "フロムの答えは<strong>右</strong>です。左の人は、不安という糸に動かされています。", secs: 4, draw: t => split + ground + strings(160, part(t, 0.1, 0.4)) + `<g transform="translate(160 ${FLOOR - Math.abs(Math.sin(t * 22)) * 8})">${person(0, 0)}</g>` + fade(part(t, 0.1, 0.4), words(160, 30, "不安", SOFT, 17)) + sitting(480) + fade(part(t, 0.5, 0.8), `<circle cx="480" cy="165" r="${blend(10, 74, part(t, 0.5, 0.9))}" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="6 7"/>`) + under(160, "動かされる") + under(480, "自分で動く"),
    why: [["何を見れば分かる？", "体が動いているかではなく、力がどこから来ているかを見ます。"], ["左の人の力は？", "不安や野心から来ています。止まりたくても止まれません。"], ["So", "外から見て忙しくても、心は受動かもしれません。この区別をいちばんはっきり述べたのは哲学者スピノザだ、とフロムは言います。"]] },
  { say: "愛も同じです。急に<strong>「落ちる」</strong>ものではなく、自分から<strong>「踏みこむ」</strong>ものだと言います。", secs: 4, draw: t => { const down = part(t, 0.2, 0.5); return split + stroke("M20 160H130V250H210V160H300", INK, 3) + person(blend(80, 170, part(t, 0, 0.2)), blend(160, 249, down * down), INK, 0.8) + words(160, 50, "落ちる", SOFT, 19) + stroke("M340 235H620", INK, 3) + door2(540) + person(blend(380, 520, ease(part(t, 0.5, 1))), 235, INK, 0.9) + words(480, 50, "踏みこむ", RED, 19); } },
] });
function door2(x) { return box(x - 38, 115, 76, 120, RED, "var(--sky)"); }

const candle = (x, height, lit = 1, colour = INK) => `<rect x="${x - 11}" y="${FLOOR - height}" width="22" height="${height}" fill="var(--sky)" stroke="${colour}" stroke-width="3"/>` + stroke(`M${x} ${FLOOR - height}v-9`, colour, 3) + (lit > 0 ? `<path transform="translate(${x} ${FLOOR - height - 7}) scale(${lit})" d="M0 0C-15 -4 -10 -20 0 -36C10 -20 15 -4 0 0Z" fill="${RED}"/>` : "");
const coins = (x, n, y = FLOOR) => many(n, i => `<ellipse cx="${x}" cy="${y - 7 - i * 11}" rx="25" ry="7" fill="var(--sky)" stroke="${INK}" stroke-width="2"/>`);
K.story("#s4", { label: "与えるとは何か", steps: [
  { say: "愛するとは、もらうことよりも<strong>あげること</strong>だ、とフロムは言います。では、あげたら自分の分は減るのでしょうか。", secs: 3, draw: t => ground + me(150) + you(490) + coins(230, 7 - Math.floor(4.9 * t)) + coins(410, Math.floor(4.9 * t)) + (t > 0.95 ? ask(320, 120) : "") },
  { say: "多くの人は、あげることを<strong>損</strong>や<strong>取引</strong>や<strong>がまん</strong>だと思っています。", secs: 3, draw: t => [["損", "減ってしまう"], ["取引", "お返しがほしい"], ["がまん", "つらいから立派"]].map(([text, more], i) => fade(part(t, i * 0.28, i * 0.28 + 0.3), card(120 + i * 200, 80, 170, text, SOFT, 60, 24) + words(120 + i * 200, 175, more, SOFT, 17))).join("") },
  { say: "ここでクイズです。ろうそくの火を、となりのろうそくに分けます。元の火は、小さくなるでしょうか。", draw: () => ground + candle(260, 90) + candle(380, 90, 0, BLUE) + ask(320, 90, 46) },
  { say: "小さくなりません。フロムの言う「あげる」は、この火に近いものです。あげると、自分の<strong>生命力</strong>があふれているのを感じます。", secs: 4, draw: t => ground + candle(260, 90, blend(1, 1.25, part(t, 0.6, 1))) + candle(380, 90, part(t, 0.3, 0.6), BLUE) + (t < 0.4 ? arrow(285, 118, blend(290, 355, part(t, 0, 0.3)), 118, RED, 4) : ""),
    why: [["なぜ、うれしいのか", "何かをなくすからではありません。自分にそれだけの力があると、実感できるからです。"], ["お金や物なら、本当に減るのでは？", "減ります。生きるために最低限の物しかなければ、あげる喜びは感じられない、とフロムも書いています。"], ["So", "あげるのが喜びになるのは、それが自分の力の表れだと感じられるときです。"]] },
  { say: "もう1つクイズです。<strong>豊か</strong>なのは、どちらの人でしょうか。", draw: () => split + ground + person(100, FLOOR) + coins(170, 11) + coins(225, 11) + coins(280, 11) + under(180, "ためこむ人") + person(420, FLOOR) + coins(490, 3) + arrow(525, 205, 590, 205, RED, 6) + under(490, "あげる人") },
  { say: "フロムの答えは、<strong>たくさんあげる人</strong>です。失うことをいつも恐れている人は、心の中では貧しいと言います。", secs: 3, draw: t => split + ground + person(100, FLOOR) + coins(170, 11) + coins(225, 11) + coins(280, 11) + fade(part(t, 0.1, 0.4), stroke("M65 85V235H310V85", SOFT, 5) + words(187, 72, "なくすのがこわい", SOFT, 16)) + under(180, "ためこむ人") + person(420, FLOOR) + coins(490, 3) + arrow(525, 205, 590, 205, RED, 6) + under(490, "あげる人") + (t > 0.7 ? ring(557, 205, 46) : "") },
] });

const GIFTS = ["喜び", "興味", "理解", "知識", "ユーモア", "悲しみ"];
const gifts = shown => GIFTS.map((text, i) => { const angle = -Math.PI / 2 + (i - 2.5) * 0.52; return fade(Math.max(0, Math.min(1, shown - i)), card(320 + 235 * Math.cos(angle), 205 + 165 * Math.sin(angle), 96, text, RED, 38)); }).join("");
K.story("#s5", { label: "自分の中で生きているもの", steps: [
  { say: "あげるものは、お金や物だけではありません。いちばん大事なものは、もっと近くにあります。何でしょうか。", draw: () => ground + me(320) + ask(420, 150) },
  { say: "<strong>自分の中で生きているもの</strong>です。喜びも、知っていることも、悲しみもあげられます。", secs: 5, draw: t => ground + me(320) + gifts(6 * t) },
  { say: "「命をあげる」と言っても、相手のために<strong>死ぬという意味ではありません</strong>。生きている自分を、分けるということです。", secs: 3, draw: t => ground + me(200) + you(440) + heart(200, 184, 0.8) + heart(blend(200, 440, ease(t)), blend(184, 184, t) - 60 * Math.sin(Math.PI * t), 0.8) },
] });

const passing = t => candle(170, 90) + candle(320, 90, part(t, 0.1, 0.35), BLUE) + candle(470, 90, part(t, 0.5, 0.75), SOFT);
K.story("#s6", { label: "愛は愛を生む", steps: [
  { say: "自分から相手へ、赤い矢印を送りました。ここでクイズです。相手の中では、何が起こるでしょうか。", draw: t => pair + loving(ease(t)) + ask(545, 165, 46) },
  { say: "相手も、<strong>あげる人</strong>になります。お返しではなく、相手の中に生まれた新しい力です。", secs: 4, draw: t => pair + loving(1) + fade(part(t, 0.1, 0.4), heart(470, 186, 0.8)) + loved(ease(part(t, 0.5, 1))),
    why: [["結局、もらうためにあげているのでは？", "フロムは、もらうためにあげるのではない、とはっきり書いています。あげること自体が喜びです。"], ["では、なぜ返ってくる？", "相手が元気になり、相手の中に何かが生まれるからです。"], ["So", "返ってくるのは目的ではなく、結果です。"]] },
  { say: "先生は生徒から、役者はお客さんから、何かを受けとります。相手を<strong>物のように扱わない</strong>ときにだけ、起こることです。", secs: 4, draw: t => ["先生と生徒", "役者と客"].map((text, i) => { const x = 160 + i * 320; return ground + me(x - 65, 0.9) + you(x + 65, 0.9) + under(x, text) + loving(ease(part(t, i * 0.4, i * 0.4 + 0.25)), 5, x - 36, x + 34, 160) + loved(ease(part(t, i * 0.4 + 0.25, i * 0.4 + 0.5)), 5, x + 34, x - 36, 190); }).join("") },
  { say: "だから、愛は<strong>愛を生む力</strong>です。火が、次の火をつけるのと同じです。", secs: 4, draw: t => ground + passing(t) },
] });

const ROWS = [["1つになれば、全部愛", "ふたりのままで、1つ", RED], ["支配する人は強い", "どちらも寄りかかっている", INK], ["忙しい人が能動的", "力がどこから来るかで決まる", INK], ["あげると、損をする", "生きる力があふれている", RED], ["たくさん持つ人が豊か", "たくさんあげる人が豊か", INK]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "では、本当に愛しているかどうかは、何を見れば分かるのでしょうか。次のページで、<strong>4つのしるし</strong>が出てきます。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "愛の4つのしるし？", RED, 24)) },
] });
}
}});
