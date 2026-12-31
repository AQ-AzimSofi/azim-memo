addLesson("2-7", {
html: "<p class=\"lead\">人は昔から、目に見えない神を愛してきました。フロムは心理学者として、神がいるかどうかではなく、「神を愛する人の心」を見ます。人への愛と、何が違うのでしょうか。</p>\n\n<h2>話の前に：この絵の「神」</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>偶像</td><td>神として拝むために、人が作った像。</td></tr>\n<tr><td>一神教</td><td>神はただ1つだと考える宗教。ユダヤ教、キリスト教、イスラム教など。</td></tr>\n<tr><td>象徴</td><td>目に見えない考えを、形で表したもの。</td></tr>\n<tr><td>教義</td><td>その宗教で「正しい」とされる考え。</td></tr>\n<tr><td>寛容</td><td>自分と違う考えを受け入れること。</td></tr>\n<tr><td>水ギセル</td><td>長い管のついた、たばこを吸う道具。象の話に出てきます。</td></tr>\n<tr><td>逆説論理</td><td>「AであってAでない」も本当になりうる、という考え方。</td></tr>\n</table></details>\n<details class=\"ex\"><summary>フロム自身は、神を信じていた？</summary><p>本の中で、自分は神がいるという考えを使っていない、と書いています。フロムにとって「神」は、人間が真理や1つになることへの願いを、ある時代に表したことばでした。同時に、神を信じる人と争う必要はない、とも書いています。</p></details>\n\n<h2>1. なぜ、神を愛する？</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. 神の姿は、変わってきた</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. お母さんのような神、お父さんのような神</h2>\n<figure id=\"s3\"></figure>\n<details class=\"ex\"><summary>母のような神が先だった、というのは本当？</summary><p>フロムは、19世紀の学者バッハオーフェンとモーガンの説をもとに、少なくとも多くの文化では、母を中心とする宗教が父を中心とする宗教より先にあったことは「まちがいない」と書いています。当時の学会では受け入れられなかった、とも書いています。今の研究でも、広く受け入れられているわけではありません（最後の一文は、このページで足しました）。</p></details>\n\n<h2>4. 聖書の中で、神が育つ</h2>\n<figure id=\"s4\"></figure>\n\n<h2>5. 暗やみの象。正しいのはだれ？</h2>\n<figure id=\"s5\"></figure>\n\n<h2>6. 考えて知るか、して知るか</h2>\n<figure id=\"s6\"></figure>\n<details class=\"ex\"><summary>東洋と西洋を、きれいに2つに分けられる？</summary><p>フロム自身、西洋にもヘラクレイトスやエックハルトやスピノザのような例外を挙げています。東と西に分けるのは、大きな流れを見るための分け方です。</p></details>\n\n<h2>7. 子どもの育ち方と、くらべてみる</h2>\n<figure id=\"s7\"></figure>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">神への愛は、その人の、人への愛に似ている。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>神への愛も孤立から始まること、自然から偶像、人の姿の神への変化、母と父の面、ノア・アブラハム・モーセの話、象の話、ヘラクレイトスの川、正しい考えと正しい行い、親への愛との比較。</td></tr>\n<tr><th>このページで足した</th><td>階段の絵、2本の道の絵、点線の丸で描いた神、本を読む人と愛する人のクイズ、第一章の「技術」とのつながり。</td></tr>\n<tr><th>省いたこと</th><td>老子、インド哲学、エックハルトのことばの細かい説明。ルターについては、父の姿の下に母の愛が隠れている、という話が本にあります。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>願いがかなうように神に祈る人と、正しく生きようとする人がいます。フロムの階段では、それぞれどのあたりにいるでしょうか。また、その見方に反対するとしたら、何と言えるでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, wall, FLOOR, ground, under, ask, me, you, loving, loved, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const god = (x = 470, y = 130, r = 44, text = "神") => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--sky)" stroke="${BLUE}" stroke-width="4" stroke-dasharray="8 7"/>` + words(x, y + 8, text, BLUE, 22);
K.story("#s0", { label: "見えない相手", steps: [
  { say: "今度の相手は、<strong>神</strong>です。目に見えないので、点線の丸で描きます。", draw: t => ground + me(170) + under(170, "自分") + fade(ease(t), god()) },
  { say: "矢印は、いつもと同じです。赤が<strong>愛する</strong>、金が<strong>愛される</strong>。", secs: 3, draw: t => ground + me(170) + under(170, "自分") + god() + loving(ease(part(t, 0, 0.5)), 6, 205, 415, 125) + loved(ease(part(t, 0.5, 1)), 6, 415, 205, 165) },
] });

K.story("#s1", { label: "同じ壁", steps: [
  { say: "人を愛したくなる理由を思い出します。<strong>孤立の壁</strong>があるからでした。", secs: 2, draw: t => ground + me(170) + you(470) + wall(320, FLOOR, 7 * ease(t)) },
  { say: "ここでクイズです。神を愛したくなる理由は、これとは別でしょうか。", draw: () => ground + me(170) + god() + ask(320, 160) },
  { say: "<strong>同じ</strong>です。孤立の不安をこえて1つになりたいので、神への愛にも、人への愛と同じだけの形があります。", secs: 3, draw: t => ground + me(170) + god() + wall(320, FLOOR, 7 * (1 - ease(part(t, 0.4, 0.9)))) + loving(ease(part(t, 0.7, 1)), 6, 205, 415, 130) },
] });

const tree = (x, y) => stroke(`M${x} ${y}V${y - 46}`, SOFT, 8) + dot(x, y - 66, SOFT, 28);
const idol = (x, y) => box(x - 30, y - 16, 60, 16, INK, "var(--sky)") + `<path d="M${x - 20} ${y - 18}V${y - 62}L${x} ${y - 88}L${x + 20} ${y - 62}V${y - 18}Z" fill="${SOFT}"/>`;
const human = (x, y) => person(x, y, BLUE, 1.15);
const STAGES = [["自然", tree], ["作った像", idol], ["人の姿", human]];
K.story("#s2", { label: "神の姿の移り変わり", steps: [
  { say: "大昔、人は<strong>木や動物</strong>を神としました。まだ、自然の一部でいたかったからです。", draw: t => ground + tree(480, FLOOR) + me(200) + loving(ease(t), 5, 235, 440, 170) },
  { say: "やがて道具を使い、物を作れるようになります。ここでクイズです。次に神としたのは、何だったでしょうか。", draw: () => STAGES.map(([text], i) => (i ? ask(120 + i * 200, 160, 44) : tree(120, 190)) + (i ? "" : words(120, 230, text, INK, 18))).join("") },
  { say: "<strong>自分で作った像</strong>です。次は<strong>人の姿</strong>をした神で、人が自分をどう見ているかが映っています。", secs: 4, draw: t => STAGES.map(([text, draw], i) => fade(part(t, i * 0.3, i * 0.3 + 0.3), draw(120 + i * 200, 190) + words(120 + i * 200, 230, text, INK, 18)) + (i < 2 ? fade(part(t, i * 0.3 + 0.2, i * 0.3 + 0.35), arrow(180 + i * 200, 150, 255 + i * 200, 150, SOFT, 4)) : "")).join(""),
    why: [["なぜ、作った像を拝む？", "自分の力や技術を、像の中に移して拝んでいるのだと、フロムは言います。"], ["人の姿になったのは？", "人間こそ、この世でいちばん高いものだと気づいたからです。"], ["So", "どんな神を思い描くかは、その人が何をいちばん大事だと思うかを表します。"]] },
] });

const TABLE = [["", "母のような神", "父のような神"], ["愛", "条件なし", "言いつけを守れば"], ["子ども", "みんな平等", "お気に入りがいる"], ["私は", "包まれる", "ほめられたい"]];
K.story("#s3", { label: "母の面と父の面", steps: [
  { say: "人の姿の神には、<strong>お母さん</strong>のような面と、<strong>お父さん</strong>のような面があります。", draw: t => split + god(160, 100, 44, "母") + god(480, 100, 44, "父") + me(160, 0.7) + me(480, 0.7) + ground + fade(ease(t), under(160, "包む") + under(480, "命じる")) },
  { say: "ここでクイズです。2-2の親の愛を思い出してください。<strong>条件がある</strong>のは、どちらの神でしょうか。", draw: () => split + god(160, 100, 44, "母") + god(480, 100, 44, "父") + me(160, 0.7) + me(480, 0.7) + ground + ask(320, 60, 44) },
  { say: "<strong>父のような神</strong>です。言いつけを守る人を愛します。母のような神は、だれでも同じように包みます。", secs: 5, draw: t => TABLE.map((row, i) => fade(part(t, i * 0.22, i * 0.22 + 0.25), row.map((text, j) => words([90, 270, 490][j], 55 + i * 56, text, i && j ? INK : SOFT, 19)).join("") + (i ? stroke(`M40 ${19 + i * 56}H600`, LINE, 2) : ""))).join(""),
    why: [["どの宗教がどちら？", "きれいには分けられません。1つの宗教の中に、両方の面があります。カトリックでは、マリアが母の面を持っています。"], ["私の愛し方は？", "神を父と思えば父のように、母と思えば母のように愛します。"], ["So", "神への愛の形は、どちらの面が強いかで変わります。"]] },
] });

const STEPS = [["支配者", "楽園から追放"], ["約束する", "ノア"], ["交渉できる", "アブラハム"], ["名前がない", "モーセ"]];
const stairs = shown => STEPS.map(([text, who], i) => fade(Math.max(0, Math.min(1, shown - i)), box(30 + i * 148, 190 - i * 38, 140, 62 + i * 38, i === 3 ? RED : SOFT, "var(--sky)") + words(100 + i * 148, 216 - i * 38, text, i === 3 ? RED : INK, 18) + words(100 + i * 148, 240 - i * 38, who, SOFT, 15))).join("");
K.story("#s4", { label: "神の階段", steps: [
  { say: "聖書の初めの神は、<strong>支配者</strong>です。人を楽園から追い出し、怒って洪水を起こします。", draw: t => stairs(ease(t)) },
  { say: "次に、ノアと<strong>約束</strong>します。二度と人を滅ぼさない、と。ここでクイズです。約束すると、神はどう変わるでしょうか。", draw: t => stairs(1 + ease(t)) + ask(440, 110) },
  { say: "神も<strong>約束に縛られます</strong>。だからアブラハムは神と交渉し、「正しい人が10人いたら町を救う」と認めさせます。", secs: 3, draw: t => stairs(2 + ease(t)) },
  { say: "最後に、名前を聞くモーセに、神は「私は<strong>『私はある』</strong>という者だ」と答えます。名前がない、ということです。", secs: 3, draw: t => stairs(3 + ease(t)),
    why: [["なぜ、名前がないほうが上？", "名前をつけられるのは、物や人のように、形が限られたものだからです。"], ["名前がない神とは、何？", "人でも父でもなく、正義、真理、愛そのものを表す象徴です。"], ["So", "この段階で「神を愛する」とは、お願いをすることではなく、愛と正義を生きることになります。ただ、ほとんどの人はまだ子どもの段階にいる、とフロムは書いています。"]] },
] });

const elephant = opacity => fade(opacity, `<g fill="${SOFT}"><ellipse cx="340" cy="125" rx="105" ry="62"/><circle cx="218" cy="105" r="44"/><rect x="262" y="160" width="32" height="70"/><rect x="390" y="160" width="32" height="70"/></g>` + `<path d="M188 118Q160 160 168 215" fill="none" stroke="${SOFT}" stroke-width="20" stroke-linecap="round"/><ellipse cx="244" cy="102" rx="24" ry="34" fill="var(--sky)" stroke="${SOFT}" stroke-width="3"/>`);
const TOUCH = [[110, "水ギセル"], [250, "扇"], [470, "柱"]];
const touching = shown => TOUCH.map(([x, text], i) => fade(Math.max(0, Math.min(1, shown - i)), (i === 1 ? "" : person(x, FLOOR, INK, 0.8)) + (i === 0 ? stroke("M124 185H156", INK, 6) : i === 2 ? stroke("M456 185H424", INK, 6) : person(250, 270, INK, 0.8) + stroke("M250 212V140", INK, 6)) + words([90, 340, 530][i], [130, 264, 130][i], `「${text}」`, INK, 18))).join("");
K.story("#s5", { label: "暗やみの象", steps: [
  { say: "暗やみで、3人が何かにさわります。鼻をさわった人は「水ギセル」、耳の人は「扇」、足の人は「柱」だと言います。", secs: 5, draw: t => elephant(0.08) + touching(3 * t) },
  { say: "ここでクイズです。<strong>正しい</strong>のは、だれでしょうか。", draw: () => elephant(0.08) + touching(3) + ask(560, 200, 44) },
  { say: "みんな一部だけ正しく、だれも<strong>全体</strong>を知りません。だから、ほかの人と争う理由がありません。", secs: 3, draw: t => elephant(blend(0.08, 0.75, ease(t))) + touching(3),
    why: [["「AであってAでない」とは？", "哲学者ヘラクレイトスは、同じ川に入るとも、入らないとも言えると言いました。川は同じでも、水はいつも新しいからです（水の説明は、このページで足しました）。"], ["神について言うと？", "考えだけでは、神の全体をつかめません。"], ["So", "この考え方からは、違う信じ方を許す寛容が生まれる、とフロムは言います。"]] },
] });

const ROADS = [["正しく考える", ["教義", "科学"], 85, SOFT], ["正しく行う", ["寛容", "自分を変える"], 195, RED]];
K.story("#s6", { label: "2つの道", steps: [
  { say: "西洋の主な流れは、<strong>正しく考える</strong>ことを大事にしました。そこから教義が生まれ、科学も生まれました。", secs: 3, draw: t => ROADS.slice(0, 1).map(([text, results, y, colour]) => card(120, y - 25, 180, text, INK, 50, 19) + results.map((r, i) => fade(part(t, 0.3 + i * 0.3, 0.6 + i * 0.3), arrow(i ? 420 : 215, y, i ? 450 : 255, y, colour, 4) + card(i ? 530 : 335, y - 22, 150, r, colour, 44))).join("")).join("") },
  { say: "東洋の宗教は、<strong>正しく行う</strong>ことを大事にしました。考えて分かるのではなく、生き方の中で体験します。", secs: 3, draw: t => ROADS.map(([text, results, y, colour], row) => card(120, y - 25, 180, text, INK, 50, 19) + results.map((r, i) => fade(row ? part(t, 0.3 + i * 0.3, 0.6 + i * 0.3) : 1, arrow(i ? 420 : 215, y, i ? 450 : 255, y, colour, 4) + card(i ? 530 : 335, y - 22, 150, r, colour, 44))).join("")).join("") },
  { say: "ここでクイズです。愛について本をたくさん読んだ人と、毎日だれかを愛している人。愛を<strong>知っている</strong>のは、どちらでしょうか。", draw: () => split + ground + me(110) + many(6, i => box(190, 212 - i * 18, 70, 16, INK, "var(--sky)")) + me(430) + you(550) + loving(1, 6, 460, 520, 175) + ask(320, 60, 44) },
  { say: "これが、この本の最初の話につながります。愛は技術なので、<strong>知るだけでなく、すること</strong>で身につきます。", secs: 3, draw: t => ground + me(110) + many(6, i => box(190, 212 - i * 18, 70, 16, INK, "var(--sky)")) + arrow(285, 170, blend(290, 385, ease(t)), 170, SOFT, 5) + fade(part(t, 0.4, 0.8), me(430) + you(550) + loving(1, 6, 460, 520, 175)) },
] });

const LINES = [["子ども", ["母", "父", "自分の中"], 85], ["人類", ["母なる神", "父なる神", "愛と正義"], 195]];
const row = ([head, cells, y], shown) => words(60, y + 6, head, INK, 19) + cells.map((text, i) => fade(Math.max(0, Math.min(1, shown - i)), card(190 + i * 170, y - 25, 130, text, i === 2 ? RED : BLUE, 50, 18) + (i ? arrow(262 + (i - 1) * 170, y, 288 + (i - 1) * 170, y, SOFT, 4) : ""))).join("");
K.story("#s7", { label: "子どもの育ち方と人類の歴史", steps: [
  { say: "子どもは、まず母を求め、次に父を求め、最後に2人を<strong>自分の中</strong>に作りました。", secs: 4, draw: t => row(LINES[0], 3 * t) },
  { say: "ここでクイズです。人類の神への愛は、どんな順番で育ってきたでしょうか。", draw: () => row(LINES[0], 3) + words(60, 201, "人類", INK, 19) + ask(360, 212, 44) },
  { say: "<strong>同じ順番</strong>です。最後には、神は外にいる力ではなく、自分の中の愛と正義になります。", secs: 4, draw: t => row(LINES[0], 3) + row(LINES[1], 3 * t),
    why: [["これは証明された歴史？", "いいえ。子どもの発達と人類の歴史を重ねた、フロムの解釈です。"], ["今の人は、どの段階？", "いろいろな段階が、今もいっしょにあります。1人の心の中にも、前の段階が残っています。"], ["So", "人への愛が子どものままなら、神への愛も子どものままになりやすい、という考えです。"]] },
] });

const ROWS = [["神への愛は、特別", "孤立から始まる点は同じ", RED], ["神の姿は、いつも同じ", "人が育つと、神も変わる", INK], ["神には、お願いするもの", "愛と正義を生きること", RED], ["正しい考えは1つ", "だれも、一部しか知らない", INK], ["愛は、考えれば分かる", "することで分かる", RED]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "人への愛も神への愛も、結局は<strong>住んでいる社会</strong>の影響を受けます。では、今の社会は、愛を育てているでしょうか。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "今の社会で、愛は育つ？", RED, 24)) },
] });
}
}});
