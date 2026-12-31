addLesson("2-1c", {
html: "<p class=\"lead\">愛は、自分からあげること。前のページはここまででした。では、口で「愛している」と言う人が、本当に愛しているかどうかは、どこで分かるのでしょうか。</p>\n\n<h2>話の前に：4つのことば</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>配慮</td><td>相手の命と成長を気にかけて、実際に世話をすること。</td></tr>\n<tr><td>責任</td><td>相手の求めに、自分から応えること。</td></tr>\n<tr><td>尊重</td><td>相手をありのままに見て、その人らしく育ってほしいと願うこと。</td></tr>\n<tr><td>知</td><td>相手を、表面だけでなく深く知ること。</td></tr>\n<tr><td>結合</td><td>結びついて、1つになること。</td></tr>\n<tr><td>客観的</td><td>自分の気持ちに引っぱられず、ありのままに見るようす。</td></tr>\n</table></details>\n\n<h2>1. 「花が好き」な人の、枯れた花</h2>\n<figure id=\"s1\"></figure>\n<p class=\"aloud\">配慮のないところに、愛はない。</p>\n<details class=\"ex\"><summary>聖書のヨナの話</summary><p>ヨナは、悪いことをしている町の人に警告しなさい、と神に言われて逃げました。町の人が助かってしまうのが、いやだったからです。あとで神は、自分を日ざしから守ってくれた木が枯れて怒るヨナに言います。自分で育てていない木さえ惜しいのなら、私が大きな町を惜しむのは当たり前ではないか、と。フロムはここから、愛とは何かのために働き、育てることだと読みとります。</p></details>\n\n<h2>2. 責任は、どこから来る？</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. 「あなたのため」が、おかしくなるとき</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. 怒っている人は、怒っているだけ？</h2>\n<figure id=\"s4\"></figure>\n\n<h2>5. 1つ欠けたら、どうなる？</h2>\n<figure id=\"s5\"></figure>\n\n<h2>6. 蝶の秘密は、どうすれば分かる？</h2>\n<figure id=\"s6\"></figure>\n<details class=\"ex\"><summary>愛すれば、本当に全部分かる？</summary><p>「考えて知る」のとは別の知り方だ、とフロムは言います。頭で説明できるようになるわけではなく、結びついた体験の中で分かる、という意味です。証明できる種類の話ではないので、彼の考えとして読むのがよさそうです。</p></details>\n\n<h2>7. 愛は、かゆみと同じ？</h2>\n<figure id=\"s7\"></figure>\n<details class=\"ex\"><summary>この部分は、1956年の見方です</summary><p>フロムは、男と女という「2つの極」が引きあうことを愛と性の土台に置きました。そのため、同性愛をその結びつきの失敗だと書いています。これは当時の見方で、今の医学では同性愛は病気とも失敗とも考えられていません。訳者も「あとがき」で、今の医学から見てまちがっている部分があると断っています。</p></details>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>配慮・責任・尊重・知、水をやらない人と花の例、怒りの下の不安、蝶の羽をむしる子どもの例、フロイトへの反論。</td></tr>\n<tr><th>このページで足した</th><td>型に入れる絵、重なった丸、4つをつなぐ輪、橋の絵。電話の例と、「責任」の英語の話も足しました。</td></tr>\n<tr><th>省いたこと</th><td>詩人ルーミーの長い詩と、神を知ることとの比較。神の話は2.7で出てきます。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>子どもの将来を心配して、学校も仕事も全部決めてあげる親がいます。4つのしるしのうち、どれがあって、どれが足りないでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, FLOOR, ground, under, ask, me, you, pair, loving, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const FOUR = ["配慮", "責任", "尊重", "知"];
const PLACE = [[320, 62], [430, 145], [320, 228], [210, 145]];
const fourth = (i, colour = RED) => round(PLACE[i][0], PLACE[i][1], 38, FOUR[i], colour, 18);
K.story("#s0", { label: "愛の4つのしるし", steps: [
  { say: "愛には、どんな形でも必ず入っているものが<strong>4つ</strong>ある、とフロムは言います。", secs: 4, draw: t => FOUR.map((text, i) => fade(part(t, i * 0.22, i * 0.22 + 0.25), fourth(i))).join("") + heart(320, 145, 1.6) },
  { say: "4つとも、赤い矢印の中身です。順番に見ていきましょう。", draw: t => pair + loving(1, 12) + FOUR.map((text, i) => fade(part(t, i * 0.2, i * 0.2 + 0.25), card(180 + i * 93, 62, 82, text, RED, 38))).join("") },
] });

const flower = (x, health, y = FLOOR) => { const bend = (1 - health) * 46, topX = x + bend, topY = y - 70 + (1 - health) * 38, colour = health > 0.5 ? BLUE : SOFT; return stroke(`M${x} ${y - 24}Q${x} ${y - 64} ${topX} ${topY}`, SOFT, 5) + many(6, i => dot(topX + 13 * Math.cos(i * Math.PI / 3), topY + 13 * Math.sin(i * Math.PI / 3), colour, blend(6, 9, health))) + dot(topX, topY, INK, 6) + box(x - 22, y - 26, 44, 26, INK, "var(--sky)"); };
const can = (x, y) => box(x - 20, y - 14, 40, 30, INK, "var(--sky)") + stroke(`M${x + 20} ${y + 4}L${x + 46} ${y - 12}M${x - 20} ${y - 8}Q${x - 42} ${y} ${x - 20} ${y + 12}`, INK, 4);
K.story("#s1", { label: "花に水をやる人とやらない人", steps: [
  { say: "「私は花が大好き」と言う人がいます。ところが、水をやるのをいつも忘れます。", secs: 3, draw: t => ground + me(200) + flower(400, blend(1, 0.05, ease(part(t, 0.2, 0.9)))) + bubble(200, 88, 130, "花が大好き") },
  { say: "ここでクイズです。この人は、花を愛していると言えるでしょうか。", draw: () => ground + me(200) + flower(400, 0.05) + bubble(200, 88, 130, "花が大好き") + ask(520, 170) },
  { say: "信じられませんね。愛には<strong>配慮</strong>が入っています。相手の命と成長を気にかけて、実際に動くことです。", secs: 4, draw: t => ground + me(200) + can(300, 135) + many(5, i => { const drop = (t * 3 + i / 5) % 1; return dot(350 + i * 9 + drop * 12, 130 + drop * 70, INK, 3, 1 - drop); }) + flower(400, blend(0.05, 1, ease(part(t, 0.2, 0.9)))),
    why: [["「好き」という気持ちは、うそ？", "うそとはかぎりません。でも、気持ちだけでは、花は枯れます。"], ["お母さんと子どもなら？", "食べさせず、お風呂にも入れないのに「愛している」と言われても、信じられません。"], ["So", "ことばではなく、育てようとする行動に愛が見えます。"]] },
] });

K.story("#s2", { label: "義務と応答", steps: [
  { say: "2つ目は<strong>責任</strong>です。ふつうは、上から押しつけられる重い荷物のように聞こえます。", secs: 3, draw: t => ground + me(320) + box(265, blend(20, 88, ease(t)), 110, 52, SOFT, "var(--sky)") + words(320, blend(20, 88, ease(t)) + 33, "義務", SOFT, 19) + arrow(320, 0, 320, blend(4, 20, t), SOFT, 4) },
  { say: "ここでクイズです。だれにも命令されていないのに、友だちの電話に出て話を聞きました。これは責任でしょうか。", draw: () => ground + me(170) + you(470) + bubble(470, 88, 130, "聞いてほしい", BLUE) + ask(290, 170) },
  { say: "フロムにとっては、これこそ責任です。相手の声に、<strong>自分から応える</strong>こと。", secs: 3, draw: t => ground + me(170) + you(470) + bubble(470, 88, 130, "聞いてほしい", BLUE) + fade(part(t, 0.2, 0.5), bubble(170, 88, 130, "聞いているよ")) + loving(ease(part(t, 0.4, 1)), 7, 205, 435, 175),
    why: [["なぜ「応える」が責任？", "英語の責任（responsibility）には、応える（respond）ということばが入っています。フロムも、責任とは応答することだと説明します。"], ["相手が何も言わなかったら？", "口に出さない求めにも応える、と書いてあります。"], ["So", "責任は外から来るのではなく、相手を自分のことのように感じる心から出てきます。"]] },
] });

const plant = (grown, shape) => shape === "own" ? stroke(`M0 0V${-60 * grown}M0 ${-30 * grown}Q-30 ${-40 * grown} -38 ${-74 * grown}M0 ${-45 * grown}Q30 ${-60 * grown} 34 ${-100 * grown}M0 ${-60 * grown}Q-4 ${-90 * grown} -8 ${-116 * grown}`, BLUE, 6) + [[-38, -74], [34, -100], [-8, -116]].map(([x, y]) => dot(x * grown, y * grown, BLUE, 13 * grown)).join("") : stroke(`M0 0V${-80 * grown}`, BLUE, 6) + `<rect x="${-27 * grown}" y="${-114 * grown}" width="${54 * grown}" height="${54 * grown}" fill="${BLUE}"/>`;
const at = (x, markup) => `<g transform="translate(${x} ${FLOOR})">${markup}</g>`;
K.story("#s3", { label: "型に入れることと、その人らしく育つこと", steps: [
  { say: "配慮して、責任も感じています。そして「あなたのために」と、相手を<strong>自分の好きな形</strong>に育てました。", secs: 4, draw: t => ground + me(150) + bubble(150, 88, 150, "あなたのため") + at(430, plant(ease(t), "mould")) + box(398, 111, 64, 64, INK) + words(430, 100, "型", INK, 17) },
  { say: "ここでクイズです。何が足りないのでしょうか。", draw: () => ground + me(150) + at(430, plant(1, "mould")) + box(398, 111, 64, 64, INK) + ask(540, 170) },
  { say: "<strong>尊重</strong>です。ありのままの相手を見て、<strong>その人のために、その人らしく</strong>育ってほしいと願うことです。", secs: 4, draw: t => ground + me(150) + at(430, plant(ease(t), "own")),
    why: [["尊重がないと？", "責任は、かんたんに支配や所有に変わってしまいます。"], ["なぜ、支配したくなる？", "自分の足で立っていないからです。相手に寄りかかっている人は、相手の形が変わると困ります。"], ["So", "人を尊重できるのは、自分が自立しているときだけです。"]],
    whyPicture: { height: 270, secs: 4, draw: t => split + ground + words(160, 40, "尊重がない", SOFT, 18) + words(480, 40, "尊重がある", RED, 18) + at(160, plant(1, "mould")) + box(128, 111, 64, 64, INK) + at(480, plant(ease(part(t, 0.1, 0.6)), "own")) + (t > 0.75 ? ring(480, 165, 84) : "") } },
] });

const LAYERS = [["怒り", 108, INK], ["不安", 74, INK], ["孤独", 40, INK]];
const layers = depth => LAYERS.map(([text, r], i) => fade(Math.max(0, Math.min(1, depth - i)), `<circle cx="430" cy="140" r="${r}" fill="var(--sky)" stroke="${BLUE}" stroke-width="3"/>` + words(430, i === 2 ? 146 : 140 - r + 25, text, INK, 18))).join("");
K.story("#s4", { label: "相手を深く知る", steps: [
  { say: "尊重するには、相手を<strong>知る</strong>必要があります。ここに、怒っている人がいます。", draw: t => ground + me(170) + you(470) + fade(ease(t), bubble(470, 88, 120, "もういい！", BLUE)) },
  { say: "ここでクイズです。この人の中にあるのは、怒りだけでしょうか。", draw: () => me(150) + layers(1) + ask(560, 160) },
  { say: "もっと深く見ると、<strong>不安</strong>や<strong>孤独</strong>が見えることがあります。", secs: 4, draw: t => me(150) + layers(blend(1, 3, t)) + arrow(190, 160, blend(310, 384, ease(t)), 145, RED, 5),
    why: [["どうすれば、下まで見える？", "自分への関心をいったん置いて、相手の立場から見ます。"], ["見えると、何が変わる？", "「怒っている人」が「苦しんでいる人」に変わります。"], ["So", "表面だけを知っていても、正しく応えることはできません。"]] },
] });

const bond = (from, to, share = 1) => { const [ax, ay] = PLACE[from], [bx, by] = PLACE[to], length = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / length, uy = (by - ay) / length; return fade(share, stroke(`M${ax + ux * 42} ${ay + uy * 42}L${bx - ux * 42} ${by - uy * 42}`, RED, 5)); };
const RINGED = [[0, 1], [1, 2], [2, 3], [3, 0]];
const without = missing => FOUR.map((text, i) => i === missing ? `<circle cx="${PLACE[i][0]}" cy="${PLACE[i][1]}" r="38" fill="none" stroke="${SOFT}" stroke-width="3" stroke-dasharray="6 7"/>` : fourth(i)).join("") + RINGED.filter(pairOf => !pairOf.includes(missing)).map(([a, b]) => bond(a, b)).join("");
K.story("#s5", { label: "4つは支えあっている", steps: [
  { say: "4つがそろいました。ばらばらではなく、<strong>たがいに支えあっています</strong>。", secs: 3, draw: t => FOUR.map((text, i) => fourth(i)).join("") + RINGED.map(([a, b], i) => bond(a, b, part(t, i * 0.22, i * 0.22 + 0.25))).join("") },
  { say: "たとえば<strong>尊重</strong>が欠けると、責任は支配に変わります。", secs: 3, draw: t => t < 0.4 ? FOUR.map((text, i) => fourth(i)).join("") + RINGED.map(([a, b]) => bond(a, b)).join("") : without(2) + fade(part(t, 0.5, 0.8), words(420, 234, "責任が支配に", INK, 17)) },
  { say: "<strong>知</strong>が欠けると、どんなに世話をしても、あてずっぽうになります。", secs: 3, draw: t => t < 0.4 ? FOUR.map((text, i) => fourth(i)).join("") + RINGED.map(([a, b]) => bond(a, b)).join("") : without(3) + fade(part(t, 0.5, 0.8), words(88, 151, "あてずっぽう", INK, 17)) },
] });

const butterfly = (x, y, apart, flap = 1) => { const wing = side => `<g transform="translate(${x + side * apart * 70} ${y + apart * (side > 0 ? 34 : 18)}) rotate(${side * apart * 60}) scale(${side * flap} 1)"><path d="M4 -4C20 -50 66 -46 58 -14C54 4 24 4 4 0C24 6 46 14 38 32C28 46 8 26 4 6Z" fill="${BLUE}" opacity=".8"/></g>`; return wing(-1) + wing(1) + stroke(`M${x} ${y - 20}V${y + 24}`, INK, 7) + stroke(`M${x} ${y - 20}l-9 -14M${x} ${y - 20}l9 -14`, INK, 2); };
K.story("#s6", { label: "秘密を知る2つの方法", steps: [
  { say: "人はいつも、相手のいちばん奥の<strong>秘密</strong>を知りたがります。蝶を見つけた子どもと、似ています。", secs: 4, draw: t => ground + me(200, 0.75) + butterfly(410, 130 + Math.sin(t * 9) * 8, 0, 0.7 + 0.3 * Math.cos(t * 26)) },
  { say: "その子は、羽を引っぱって<strong>ばらばら</strong>にしました。ここでクイズです。蝶の命の秘密は、分かったでしょうか。", secs: 3, draw: t => ground + me(200, 0.75) + butterfly(410, 140, ease(part(t, 0.2, 0.7))) + (t > 0.85 ? ask(540, 160) : "") },
  { say: "何も分かりません。残ったのは、こわれた羽だけです。人を<strong>力で</strong>白状させても、同じだと言います。", secs: 3, draw: t => ground + me(200, 0.75) + butterfly(410, 140, 1) + (t > 0.5 ? cross(340, 90, 140, 110) : "") },
  { say: "もう1つの方法が<strong>愛</strong>です。自分をあげて、相手と結びつく。その体験の中で、相手も自分も分かります。", secs: 4, draw: t => { const near = ease(t); return `<circle cx="${blend(220, 275, near)}" cy="140" r="74" fill="${INK}" opacity=".25"/><circle cx="${blend(420, 365, near)}" cy="140" r="74" fill="${BLUE}" opacity=".35"/>` + person(blend(210, 250, near), 178, INK, 0.85) + person(blend(430, 390, near), 178, BLUE, 0.85) + fade(part(t, 0.7, 1), heart(320, 140, 1.5)); },
    why: [["では、頭で考えなくてもいい？", "いいえ。先に、客観的に知ることが必要だとフロムは言います。"], ["なぜ？", "思いこみでゆがんだ相手を見ていたら、結びつく相手が本物ではなくなるからです。"], ["So", "順番は、まず正しく見る。そのうえで、愛する行為の中で奥まで知る。この2段です。"]],
    whyPicture: { height: 200, secs: 4, draw: t => card(130, 78, 170, "正しく見る", INK, 50, 18) + fade(part(t, 0.3, 0.5), arrow(225, 103, 285, 103, SOFT, 5) + card(380, 78, 170, "愛する", RED, 50, 18)) + fade(part(t, 0.6, 0.8), arrow(475, 103, 525, 103, SOFT, 5) + words(575, 110, "奥まで知る", INK, 17)) } },
] });

K.story("#s7", { label: "フロイトとの違い", steps: [
  { say: "精神分析を始めたフロイトは、性の欲望を体の<strong>緊張</strong>と見ました。かゆいからかき、かゆみが消えたら終わり、という形です。", secs: 4, draw: t => ground + me(160) + words(300, 70, "緊張", INK, 17, "end") + box(330, 52, 240, 30, INK) + `<rect x="331" y="53" width="${238 * (t < 0.5 ? part(t, 0, 0.45) : 1 - part(t, 0.6, 0.9))}" height="28" fill="${SOFT}"/>` + fade(part(t, 0.6, 0.9), words(450, 130, "消えたら終わり", INK, 18)) },
  { say: "ここでクイズです。もしそれだけなら、<strong>相手</strong>は必要でしょうか。", draw: () => ground + me(170) + fade(0.35, you(470)) + ask(320, 170) },
  { say: "必要なくなってしまいます。だからフロムは反対します。欲望は、離れた2人に<strong>橋をかけたい</strong>という願いの表れだと考えました。", secs: 4, draw: t => ground + me(150) + you(490) + stroke("M185 175Q320 60 455 175", LINE, 3, "5 7") + `<path d="M185 175Q320 60 455 175" fill="none" stroke="${RED}" stroke-width="7" pathLength="1" stroke-dasharray="${ease(t)} 1"/>` },
] });

const ROWS = [["気持ちがあれば、愛", "配慮：育てるために動く", RED], ["責任は、押しつけられる", "責任：自分から応える", RED], ["いい形に育ててあげる", "尊重：その人らしく", RED], ["見れば分かる", "知：奥まで見る", RED], ["こじ開ければ分かる", "結びついて、はじめて分かる", INK]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "こういう愛する力は、生まれつきあるのでしょうか。次は、<strong>赤ちゃん</strong>から順番に見ていきます。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "愛する力は生まれつき？", RED, 24)) },
] });
}
}});
