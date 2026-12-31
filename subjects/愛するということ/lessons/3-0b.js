addLesson("3-0b", {
html: "<p class=\"lead\">涙が出るほど感動した。毎日、相手のことばかり考えている。一度もけんかをしたことがない。どれも愛のように見えます。フロムは、1つずつ中を開けて見せます。</p>\n\n<h2>話の前に：外は同じ、中は違う</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>偽り</td><td>本物のように見せた、本物ではないもの。</td></tr>\n<tr><td>偶像崇拝</td><td>人や物を神のように拝むこと。</td></tr>\n<tr><td>感傷的</td><td>悲しさや感動に、ひたりやすいようす。</td></tr>\n<tr><td>投射</td><td>自分の中にあるものを、相手の中にあると思いこむこと。</td></tr>\n<tr><td>対立</td><td>考えや気持ちが、ぶつかること。</td></tr>\n</table></details>\n\n<h2>1. 大人の中にいる、小さな子ども</h2>\n<figure id=\"s1\"></figure>\n<details class=\"ex\"><summary>ほかにもある、子どものころの形</summary><p>フロムは、ほめてくれる「父」をいつまでも探す人や、けんかはしないが冷たい両親のもとで育ち、自分の中に閉じこもった人の例も書いています。母にとどまる人の例は、本では男の人の話です。病気の原因を親に求めるこの説明は、1956年の精神分析の考えです。</p></details>\n\n<h2>2. 相手を、高い台の上にのせると</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. 同じ映画で泣いたふたり</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. 相手の欠点ばかり、目につくとき</h2>\n<figure id=\"s4\"></figure>\n<details class=\"ex\"><summary>「子どものために別れない」について</summary><p>フロムは、子どもを理由にするのも投射の1つになりうる、と書いています。緊張した家の空気のほうが、離婚よりも子どもに悪い、という意見です。これは彼の経験からの意見で、どの家にも当てはまる答えではありません。</p></details>\n\n<h2>5. 愛があれば、ぶつからない？</h2>\n<figure id=\"s5\"></figure>\n\n<h2>6. 愛は、休む場所？</h2>\n<figure id=\"s6\"></figure>\n<p class=\"aloud\">愛は、安らぎの場ではない。活動であり、成長であり、共同作業である。</p>\n<details class=\"ex\"><summary>神への愛にも、偽物がある？</summary><p>フロムは、そう考えます。仕事で成功するために神に祈るのは、神を「ビジネスの相手」にすることだと言います。愛や正義を生きるという、2-7の話とは反対の向きです。</p></details>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>母への愛着から抜け出せない人、偶像崇拝的な愛、映画や思い出の中の感傷的な愛、投射、対立は起こらないという幻想、中心と中心の愛。</td></tr>\n<tr><th>このページで足した</th><td>箱の絵、台の絵、しみのついた眼鏡の絵、海の表面と底の絵。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>「うちは一度もけんかをしたことがない」。このことばだけでは、ふたりの愛について何も分かりません。フロムなら、次に何を聞くでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, GREEN, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, wall, FLOOR, ground, under, ask, me, you, pair, loving, loved, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const gift = (x, open, inside) => fade(open, inside) + box(x - 60, 130, 120, 90, RED, open > 0 ? "none" : "var(--sky)") + `<g transform="translate(${x - 64} 130) rotate(${-50 * open})">` + box(0, -20, 128, 20, RED, "var(--sky)") + "</g>" + fade(1 - open, heart(x, 178, 1.2));
K.story("#s0", { label: "2つの箱", steps: [
  { say: "ここに、箱が2つあります。どちらにも<strong>「愛」</strong>のしるしがついています。", draw: () => gift(190, 0, "") + gift(450, 0, "") },
  { say: "開けてみると、中身が違います。このページでは、<strong>右の箱</strong>ばかりを開けていきます。", secs: 3, draw: t => gift(190, ease(t), heart(190, 178, 1.3)) + gift(450, ease(t), words(450, 188, "？", SOFT, 40)) },
] });

const holding = (x, inner) => person(x, FLOOR, INK, 1.5) + fade(inner, `<circle cx="${x}" cy="168" r="19" fill="var(--bg)" stroke="${INK}" stroke-width="3"/>` + person(x, 181, INK, 0.3));
K.story("#s1", { label: "大人の中の子ども", steps: [
  { say: "恋人にとても<strong>優しくて、魅力的</strong>な人がいます。自分は愛情が豊かだと信じています。", draw: t => ground + me(190, 1.5) + you(450) + under(190, "自分") + under(450, "相手", BLUE) + fade(ease(t), heart(320, 120, 1.4)) },
  { say: "ある日、相手が「<strong>私のことも大事にして</strong>」と言いました。この人は、ひどく怒ります。ここでクイズです。なぜでしょうか。", draw: () => ground + me(190, 1.5) + you(450) + under(190, "自分") + under(450, "相手", BLUE) + bubble(450, 88, 180, "私も大事にして", BLUE) + ask(320, 170) },
  { say: "心の中に、<strong>お母さんを待つ子ども</strong>がいるからです。ほしいのは「愛すること」ではなく、「愛されること」でした。", secs: 4, draw: t => ground + holding(190, ease(part(t, 0, 0.4))) + you(450) + under(190, "自分") + under(450, "母のかわり", BLUE) + loved(ease(part(t, 0.5, 1)), 8, 415, 235, 170),
    why: [["優しかったのは、うそ？", "うそとは言えません。ただ、好かれるための優しさを、愛とまちがえていました。"], ["どうして「愛されていない」と思う？", "お母さんなら、子どもに何も求めないからです。相手が少しでも求めると、愛が足りないと感じます。"], ["So", "体は大人でも、矢印の向きは2-2の幼い愛のままです。"]] },
] });

const stand = (x, height, colour) => box(x - 34, FLOOR - height, 68, height, SOFT, "var(--sky)") + person(x, FLOOR - height, colour);
const rays = (x, y) => many(8, i => { const angle = Math.PI + (i + 0.5) * Math.PI / 8; return stroke(`M${x + 34 * Math.cos(angle)} ${y + 34 * Math.sin(angle)}L${x + 54 * Math.cos(angle)} ${y + 54 * Math.sin(angle)}`, GREEN, 3); });
K.story("#s2", { label: "台の上の相手", steps: [
  { say: "会った瞬間、相手が<strong>完璧</strong>に見えます。いいものは全部、相手が持っているように感じます。", secs: 3, draw: t => ground + stand(440, 90 * ease(t), BLUE) + me(190, blend(1, 0.55, ease(t))) + fade(part(t, 0.6, 1), rays(440, 62)) },
  { say: "映画なら「大恋愛」です。ここでクイズです。小さくなった自分は、<strong>何をなくした</strong>のでしょうか。", draw: () => ground + stand(440, 90, BLUE) + me(190, 0.55) + rays(440, 62) + ask(190, 140) },
  { say: "<strong>自分の力</strong>です。自分の中のいいものを、全部相手にわたしてしまったので、自分が空っぽに見えます。", secs: 3, draw: t => ground + stand(440, 90, BLUE) + me(190, 0.55) + many(5, i => { const p = part(t, i * 0.12, i * 0.12 + 0.45); return p > 0 && p < 1 ? dot(blend(200, 430, p), blend(195, 90, p) - 40 * Math.sin(Math.PI * p), RED, 7) : ""; }) + fade(part(t, 0.7, 1), rays(440, 62)) },
  { say: "でも、本物の人は完璧ではありません。<strong>がっかりして</strong>、また新しい人を台にのせます。", secs: 5, draw: t => ground + stand(blend(320, 340, 0), 90 * (1 - ease(part(t, 0.1, 0.4))), BLUE) + stand(520, 90 * ease(part(t, 0.6, 1)), BLUE) + me(130, 0.55) + words(320, 256, "1人目", SOFT, 17) + words(520, 256, "次の人", INK, 17),
    why: [["気持ちが激しいのは、愛が深いから？", "フロムは違うと言います。それだけ、もとの孤独と渇きが深いからです。"], ["2-7の話と似ている？", "はい。自分の作った像に自分の力を移して拝む、偶像と同じ形です。"], ["So", "相手を高く見ることと、相手を本当に見ることは、別のことです。"]] },
] });

const screen = share => box(170, 30, 300, 110, INK, "var(--sky)") + person(280, 128, SOFT, 0.8) + person(360, 128, SOFT, 0.8) + fade(share, heart(320, 72, 1.1));
K.story("#s3", { label: "映画の中の愛", steps: [
  { say: "ふたりで恋愛映画を見ています。愛しあうふたりの話に、<strong>どちらも泣きました</strong>。", secs: 2, draw: t => screen(ease(t)) + me(250, 0.8, 250) + you(390, 0.8, 250) + fade(part(t, 0.6, 1), dot(262, 196, INK, 3) + dot(378, 196, BLUE, 3)) },
  { say: "ここでクイズです。ふたりは今、<strong>だれの愛</strong>を感じているのでしょうか。", draw: () => screen(1) + me(250, 0.8, 250) + you(390, 0.8, 250) + ask(540, 170) },
  { say: "<strong>画面の中の人の愛</strong>です。となりの人との間には、壁が残ったままかもしれません。", secs: 3, draw: t => screen(1) + me(250, 0.8, 250) + you(390, 0.8, 250) + stroke(`M256 180L${blend(256, 305, ease(t))} ${blend(180, 92, ease(t))}M384 180L${blend(384, 335, ease(t))} ${blend(180, 92, ease(t))}`, RED, 4) + wall(320, 252, 5 * ease(part(t, 0.5, 1))) },
  { say: "思い出や将来の夢の中にだけある愛も、同じです。<strong>今ここ</strong>が、空っぽになっています。", secs: 3, draw: t => [["昔", 130], ["今", 320], ["いつか", 510]].map(([text, x], i) => `<circle cx="${x}" cy="125" r="56" fill="var(--sky)" stroke="${i === 1 ? INK : SOFT}" stroke-width="4" ${i === 1 ? 'stroke-dasharray="8 7"' : ""}/>` + words(x, 215, text, INK, 20) + (i === 1 ? "" : fade(ease(t), heart(x, 125, 1.5)))).join(""),
    why: [["映画を見て泣くのは、だめ？", "だめではありません。となりの人に向かうはずの気持ちの、かわりになっているときが問題です。"], ["どうして、かわりにする？", "画面の中の人は、自分に何も求めてこないので、楽だからです（この理由は、このページで足しました）。"], ["So", "フロムはこれを、今の苦しさや孤独を軽くする麻薬のようなものだと言います。"]] },
] });

const glasses = (x, y, spot) => [-9, 9].map(dx => `<circle cx="${x + dx}" cy="${y}" r="8" fill="var(--bg)" stroke="${SOFT}" stroke-width="2.5"/>`).join("") + fade(spot, dot(x + 9, y, SOFT, 6));
K.story("#s4", { label: "眼鏡のしみ", steps: [
  { say: "「あなたは、けちだ」「あなたは、いばっている」。相手に、<strong>しみ</strong>が見えます。", secs: 2, draw: t => ground + me(170) + glasses(170, 153, 0) + you(470) + fade(ease(t), dot(470, 186, SOFT, 12)) + bubble(170, 88, 170, "あなたは、けちだ") },
  { say: "ここでクイズです。このしみは、本当に<strong>相手</strong>についているのでしょうか。", draw: () => ground + me(170) + glasses(170, 153, 0) + you(470) + dot(470, 186, SOFT, 12) + ask(320, 170) },
  { say: "<strong>自分の眼鏡</strong>についていました。自分の問題を相手の中に見ることを、<strong>投射</strong>と呼びます。", secs: 3, draw: t => ground + me(170) + glasses(170, 153, 1) + you(470) + fade(1 - ease(part(t, 0.3, 0.8)), dot(470, 186, SOFT, 12)) + (t > 0.6 ? ring(170, 153, 30) : ""),
    why: [["相手に欠点があることも、あるのでは？", "もちろんあります。相手を責めるのに忙しくて、自分のしみに気づかないことが問題です。"], ["ふたりとも、これをすると？", "どちらも自分を直さないので、ふたりとも育ちません。"], ["So", "自分のかなえられなかった夢を子どもに背負わせるのも、同じ投射だと言います。"]] },
] });

const surface = (t, rough) => stroke("M" + many(33, i => `${i ? "L" : ""}${i * 20} ${(80 + rough * 9 * Math.sin(i * 1.3 + t * 12)).toFixed(1)}`), INK, 4);
const deep = `<rect x="0" y="84" width="640" height="196" fill="var(--sky)"/>`;
K.story("#s5", { label: "表面のけんかと深いところの対立", steps: [
  { say: "「愛があれば、<strong>ぶつからない</strong>」。多くの人が、そう信じています。まわりのけんかが、いい結果にならないからです。", draw: () => ground + me(230) + you(410) + heart(320, 170, 1.2) },
  { say: "よくあるけんかを、海の<strong>表面の波</strong>だと考えます。小さなことで、何度も荒れます。", secs: 3, draw: t => deep + surface(t, 1) + words(150, 52, "お皿のこと", SOFT, 17) + words(330, 52, "時間のこと", SOFT, 17) + words(510, 52, "ことばづかい", SOFT, 17) },
  { say: "ここでクイズです。何度けんかしても終わらないのは、なぜでしょうか。", draw: () => deep + surface(0.3, 1) + ask(320, 200) },
  { say: "<strong>底にある本当の問題</strong>を、避けているからです。表面のけんかは、そのための目かくしです。", secs: 3, draw: t => deep + surface(t, 1) + fade(ease(t), box(230, 180, 180, 60, RED, "var(--bg)") + words(320, 217, "本当の対立", RED, 20)) },
  { say: "底でぶつかる対立は、ふたりを<strong>こわしません</strong>。解決して、すっきりして、前より深く知りあえます。", secs: 3, draw: t => deep + surface(t, blend(1, 0.1, ease(t))) + person(blend(180, 280, ease(t)), 235, INK) + person(blend(460, 360, ease(t)), 235, BLUE) + fade(part(t, 0.6, 1), heart(320, 190, 0.9)),
    why: [["けんかは、たくさんするほどいい？", "いいえ。大事なのは回数ではなく、どの深さでぶつかっているかです。"], ["けんかがないのは、悪いこと？", "それだけでは分かりません。避けているだけのこともあります。"], ["So", "対立があるかどうかは、愛があるかどうかのしるしになりません。"]] },
] });

const centres = (x, t, joined) => [[-62, INK], [62, BLUE]].map(([dx, colour]) => `<circle cx="${x + dx}" cy="140" r="52" fill="var(--sky)" stroke="${colour}" stroke-width="4"/>` + dot(x + dx, 140, RED, 11)).join("") + stroke(`M${x - 62} 140H${blend(x - 62, x + 62, joined)}`, RED, 6);
K.story("#s6", { label: "中心と中心", steps: [
  { say: "では、本物の箱には何が入っているのでしょうか。それぞれが<strong>自分の中心</strong>にいて、中心と中心で通じあうことです。", secs: 3, draw: t => centres(320, t, ease(t)) },
  { say: "ここでクイズです。そこにたどり着いたら、愛は<strong>休める場所</strong>になるでしょうか。", draw: () => centres(320, 1, 1) + ask(320, 250, 44) },
  { say: "なりません。フロムは、愛は<strong>たえまない挑戦</strong>だと言います。いっしょに動き、育ちつづけます。", secs: 4, draw: t => stroke("M40 240L600 90", INK, 4) + [[0, INK], [58, BLUE]].map(([dx, colour]) => { const x = blend(110, 470, t) + dx; return person(x, 240 - (x - 40) * 150 / 560, colour, 0.9); }).join("") + heart(blend(139, 499, t), 240 - (blend(139, 499, t) - 40) * 150 / 560 - 96, 0.8),
    why: [["安心できなければ、つらいだけでは？", "安心がいらない、という話ではありません。安心だけを目的にすると、避難所になってしまいます。"], ["喜びと悲しみ、どちらが多ければ愛？", "それは大事ではないと言います。中心で触れあっているかどうかが先です。"], ["So", "愛は、手に入れたら終わりの物ではなく、毎日する活動です。"]] },
] });

const ROWS = [["優しい人は、愛している", "愛されたいだけかも", GOLD], ["完璧な相手への大恋愛", "自分の力をわたしただけ", GREEN], ["いっしょに泣いた", "画面の中の愛だった", INK], ["あの人の欠点が問題", "自分の眼鏡のしみかも", INK], ["愛があれば、ぶつからない", "深くぶつかると、近づく", RED]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "愛とは何か、何が愛でないかは分かりました。残るのは、いちばん知りたいこと。<strong>どうすれば</strong>愛せるようになるのでしょうか。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "どうやって練習する？", RED, 24)) },
] });
}
}});
