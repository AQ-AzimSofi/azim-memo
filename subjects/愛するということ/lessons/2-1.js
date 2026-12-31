addLesson("2-1", {
html: "<p class=\"lead\">第一章の終わりに、問いが1つ残りました。人はなぜ、愛をやめられないのでしょうか。答えを探すために、まず「人間とは何か」から始めます。</p>\n\n<h2>話の前に：壁と、つながり</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>実存</td><td>人間が、今ここに生きていること。</td></tr>\n<tr><td>孤立</td><td>ほかの人や世界から切り離されて、ひとりでいること。</td></tr>\n<tr><td>合一</td><td>切り離されたものが、1つになること。「一体感」は、そう感じること。</td></tr>\n<tr><td>本能</td><td>習わなくても、生まれつきできる行動。</td></tr>\n<tr><td>理性</td><td>考えて、物事を正しく知る力。</td></tr>\n<tr><td>祝祭</td><td>お祭り。</td></tr>\n<tr><td>同調</td><td>考えや行動を、まわりの人に合わせること。</td></tr>\n</table></details>\n\n<h2>1. 人間は、動物とどこが違う？</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. アダムとイヴは、何が恥ずかしかった？</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. 壁を消す方法は、いくつある？</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. お祭りの熱気は、いつまで続く？</h2>\n<figure id=\"s4\"></figure>\n\n<h2>5. みんなと同じなら、さびしくない？</h2>\n<figure id=\"s5\"></figure>\n<details class=\"ex\"><summary>「平等」の意味も変わった、という話</summary><p>フロムによると、昔の「平等」は、みんなが同じ人間で、しかも一人ひとりがかけがえのない存在だという意味でした。今の「平等」は、同じ仕事をして、同じものを見て、同じように考えることになっている、と彼は言います。フロムのことばでは、「一体」から「同一」に変わりました。</p><p>この部分でフロムは、男女平等が広がって男女の違いまで消えつつある、とも書いています。平等に反対ではないと断っていますが、1956年の見方です。</p></details>\n\n<h2>6. 何かを作れば、つながれる？</h2>\n<figure id=\"s6\"></figure>\n\n<h2>7. 残った答えは？</h2>\n<figure id=\"s7\"></figure>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">人間は、自分を知っている生き物だ。だから、ひとりだということも知っている。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>自然から離れた人間、アダムとイヴの読み方、孤立が不安・恥・罪悪感を生むこと、3つの答えとその弱点、愛が完全な答えだという結論。</td></tr>\n<tr><th>このページで足した</th><td>壁の絵、柵と動物の絵、扉の絵、つながりのグラフ、○と×の表。グラフと表は考え方を表した絵で、測ったデータではありません。表の空いているところは、本に書いていない点です。</td></tr>\n<tr><th>省いたこと</th><td>祝祭の話には、性や麻薬の例もくわしく出てきます。考え方は同じなので、ここでは短くしました。</td></tr>\n<tr><th>時代の違い</th><td>「九時五時」の働き方や、みんなが同じテレビを見る生活は、1950年代のアメリカを見て書いたものです。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>「友だちと同じ服を着て、同じ話をしていれば、さびしくない」と言う人がいます。フロムなら、どこまで賛成して、どこから反対するでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, wall, FLOOR, ground, under, ask, me, you, card, bubble, round } = K.draw;
const others = many(4, i => person(400 + i * 60, FLOOR, SOFT, 0.85));
const alone = rows => ground + me(130) + wall(265, FLOOR, rows) + others + under(130, "自分") + under(490, "ほかの人・世界", SOFT);
K.story("#s0", { label: "自分と世界の間の壁", steps: [
  { say: "自分と、ほかの人たち。間にある壁は、<strong>孤立</strong>を表します。", draw: t => alone(7 * ease(t)) },
  { say: "壁が消えて、つながることを<strong>合一</strong>と言います。", secs: 3, draw: t => alone(7 * (1 - ease(part(t, 0, 0.6)))) + fade(part(t, 0.6, 0.9), stroke("M165 170C230 130 300 130 370 170", INK, 5) + words(268, 120, "合一", INK, 20)) },
] });

const tree = (x, y, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})">` + stroke("M0 0V-40", SOFT, 9) + `<circle cx="0" cy="-66" r="34" fill="${SOFT}" opacity=".55"/></g>`;
const animal = (x, y, flip = 1) => `<g transform="translate(${x} ${y}) scale(${flip} 1)">` + `<path d="M-26 -14V-28Q-26 -38 -14 -38H14L20 -50L26 -44L38 -40L36 -32L24 -28V-14Z" fill="${SOFT}"/>` + stroke("M-20 -16V0M18 -16V0", SOFT, 6) + "</g>";
const fence = stroke("M330 230V120M330 130H345M330 160H345M330 190H345", LINE, 3);
const nature = tree(60, FLOOR) + tree(290, FLOOR, 1.2) + animal(130, FLOOR) + animal(215, FLOOR, -1) + under(170, "自然", SOFT);
const sword = opacity => fade(opacity, stroke(`M330 ${FLOOR}V80`, INK, 6) + stroke("M315 196H345", INK, 6) + many(5, i => `<path d="M330 ${84 + i * 24}q${i % 2 ? 24 : -24} -6 ${i % 2 ? 14 : -14} -30q${i % 2 ? -4 : 4} 16 ${i % 2 ? -14 : 14} 20Z" fill="${INK}" opacity=".45"/>`));
const KNOWN = [["生まれる時を選べない", 60], ["いつか死ぬ", 108], ["ひとりだ", 156]];
K.story("#s1", { label: "自然から離れた人間", steps: [
  { say: "動物は、自然の中で<strong>本能</strong>にしたがって生きています。どうすればいいか、迷いません。", draw: t => ground + nature + fade(part(t, 0.2, 0.6), stroke("M150 175Q172 150 194 175", INK, 3) + words(172, 145, "本能", INK, 18)) },
  { say: "人間は、その世界から外へ出ました。聖書では<strong>楽園</strong>を追い出される話になっています。", secs: 3, draw: t => ground + nature + me(blend(250, 480, ease(t))) + sword(part(t, 0.7, 0.95)),
    why: [["もう戻れない？", "聖書では、燃える剣を持った天使が入り口を守っています。フロムはこの話を、人間が自然と一体だった状態には戻れないことの象徴として使います。"], ["では、どうする？", "理性を育てて、新しいつながり方を見つけるしかありません。"], ["So", "人間に残っているのは、前へ進む道だけです。"]] },
  { say: "人間には<strong>理性</strong>があり、自分のことを知っています。ここでクイズです。それは、いいことだけでしょうか。", draw: t => ground + me(200) + fade(part(t, 0.1, 0.5), box(330, 90, 90, 140, INK, "var(--sky)") + `<g transform="translate(375 218)">${person(0, 0, INK, 0.8)}</g>` + words(375, 78, "鏡", INK, 17)) + ask(510, 180) },
  { say: "いいえ。自分を知ると、こんなことまで分かってしまいます。", secs: 4, draw: t => ground + me(150) + KNOWN.map(([text, y], i) => fade(part(t, i * 0.25, i * 0.25 + 0.25), card(400, y, 260, text))).join("") },
  { say: "フロムはこれを<strong>牢獄</strong>にたとえました。だれともつながれないままなら、人は正気でいられない、とまで言います。", secs: 3, draw: t => ground + me(320) + many(9, i => stroke(`M${200 + i * 30} 90V${blend(90, FLOOR, ease(part(t, 0, 0.6)))}`, INK, 4)) + stroke("M190 90H450", INK, 5) + fade(part(t, 0.7, 0.95), words(320, 66, "孤独の牢獄", INK, 20)) },
] });

const pairOf = (gap, rows = 0) => me(320 - gap) + you(320 + gap) + (rows ? wall(320, FLOOR, rows) : "");
const apple = `<circle cx="320" cy="96" r="11" fill="${SOFT}"/>` + stroke("M320 86q3 -9 9 -10", SOFT, 3);
K.story("#s2", { label: "アダムとイヴの話", steps: [
  { say: "聖書のアダムとイヴは、知恵の木の実を食べました。そのあと、裸でいることが急に恥ずかしくなります。", secs: 3, draw: t => ground + tree(320, FLOOR, 2.1) + apple + pairOf(110) + under(210, "アダム") + under(430, "イヴ", BLUE) + fade(part(t, 0.5, 0.9), bubble(210, 95, 100, "恥ずかしい", INK, 15) + bubble(430, 95, 100, "恥ずかしい", INK, 15)) },
  { say: "ここでクイズです。恥ずかしかったのは、裸を見られたからでしょうか。", draw: () => ground + pairOf(110) + under(210, "アダム") + under(430, "イヴ", BLUE) + ask(320, 130) },
  { say: "フロムは違う読み方をします。ふたりは、<strong>別々の存在</strong>だと知ったのです。しかも、まだ愛しあうことを知りません。", secs: 3, draw: t => ground + pairOf(110, 7 * ease(part(t, 0.1, 0.7))) + under(210, "アダム") + under(430, "イヴ", BLUE),
    why: [["まだ愛していない、となぜ分かる？", "アダムは、イヴをかばいませんでした。自分を守るために、イヴのせいにしました。"], ["もし裸が理由なら？", "この話は、体を見せるなという教えになります。フロムは、それでは大事な点を見落とすと言います。"], ["So", "離れていると知っているのに、愛で結ばれていない。恥はそこから生まれる、という読み方です。"]],
    whyPicture: { height: 270, secs: 4, draw: t => ground + pairOf(150, 7) + under(170, "アダム") + under(470, "イヴ", BLUE) + fade(part(t, 0.2, 0.5), bubble(170, 90, 150, "イヴのせいだ")) + (t > 0.75 ? ring(320, 180, 72) : "") } },
  { say: "恥だけではありません。<strong>不安</strong>も<strong>罪悪感</strong>も、同じ壁から出てくると言います。", secs: 3, draw: t => wall(130, 200, 8) + words(130, 232, "孤立", INK, 19) + ["不安", "恥", "罪悪感"].map((text, i) => fade(part(t, i * 0.25, i * 0.25 + 0.3), arrow(165, 145, 330, 72 + i * 72, SOFT, 4) + card(420, 50 + i * 72, 160, text, INK, 44, 19))).join("") },
] });

const PEOPLE = ["原始人", "農民", "兵士", "サムライ", "会社員"];
const door = (x, y, w, h, text = "", colour = INK) => box(x - w / 2, y, w, h, colour, "var(--sky)") + dot(x + w / 2 - 12, y + h / 2, colour, 5) + (text ? words(x, y - 10, text, INK, 17) : "");
K.story("#s3", { label: "どの時代の人も同じ問いに答えてきた", steps: [
  { say: "原始人も、サムライも、今の会社員も、<strong>同じ壁</strong>の前に立っています。", secs: 4, draw: t => ground + PEOPLE.map((text, i) => fade(part(t, i * 0.17, i * 0.17 + 0.2), me(75 + i * 122, 0.9) + wall(75 + i * 122 + 42, FLOOR, 6) + under(75 + i * 122, text, INK, 15))).join("") },
  { say: "ここでクイズです。人類は、壁を消す方法をいくつくらい思いついたでしょうか。", draw: () => ground + me(100) + wall(180, FLOOR, 7) + ask(400, 180, 90) },
  { say: "細かい違いを除くと、<strong>数は限られています</strong>。ここでは大きく4つの扉にして、1つずつ開けます。", secs: 3, draw: t => ground + me(70) + many(4, i => fade(part(t, i * 0.2, i * 0.2 + 0.25), door(200 + i * 120, 110, 80, 120, String(i + 1)))) },
] });

const AXES = { left: 90, right: 600, bottom: 225, top: 50 };
const axes = arrow(AXES.left, AXES.bottom, AXES.right + 15, AXES.bottom, INK, 3) + arrow(AXES.left, AXES.bottom, AXES.left, AXES.top - 15, INK, 3) + words(AXES.right + 10, 252, "時間", INK, 16, "end") + words(AXES.left + 12, 42, "つながっている感じ", INK, 16, "start");
const FESTIVALS = [0.12, 0.45, 0.78];
const heat = time => FESTIVALS.reduce((sum, at) => sum + Math.exp(-(((time - at) / 0.035) ** 2)), 0);
const graph = (f, until, colour, width = 5) => stroke("M" + Array.from({ length: 200 }, (_, i) => `${blend(AXES.left, AXES.right, until * i / 199).toFixed(1)} ${(AXES.bottom - 160 * f(until * i / 199)).toFixed(1)}`).join("L"), colour, width);
const flame = `<path d="M0 0C-34 -8 -26 -44 -6 -62C-8 -44 6 -46 6 -72C30 -46 34 -8 0 0Z" fill="${INK}" opacity=".6"/>`;
const dance = t => `<g transform="translate(320 ${FLOOR})">${flame}</g>` + many(6, i => { const angle = i / 6 * 2 * Math.PI + t * 5; return person(320 + 190 * Math.cos(angle), FLOOR + 8 * Math.sin(angle) - Math.abs(Math.sin(t * 20 + i)) * 10, i ? SOFT : INK, 0.85); });
K.story("#s4", { label: "お祭りの熱気でつながる", steps: [
  { say: "扉1は<strong>祝祭</strong>です。みんなで踊って夢中になると、自分と世界の境目が消えます。", secs: 5, draw: t => ground + dance(t) },
  { say: "これを線にします。<strong>右へ行くほど時間がたち、上へ行くほど強くつながっている</strong>という絵です。", draw: t => axes + dot(blend(AXES.left, AXES.right, ease(part(t, 0, 0.45))), AXES.bottom, INK, 8) + dot(AXES.left, blend(AXES.bottom, AXES.top, ease(part(t, 0.5, 0.95))), INK, 8) },
  { say: "ここでクイズです。お祭りが終わったら、線はどうなるでしょうか。", draw: t => axes + graph(heat, 0.12 * ease(t) + 0.001, INK) + (t > 0.9 ? ask(300, 150) : "") },
  { say: "すぐに下がるので、人はまた次のお祭りをします。<strong>強いけれど、続かない</strong>のです。", secs: 5, draw: t => axes + graph(heat, blend(0.12, 1, t), INK) + FESTIVALS.map((at, i) => fade(part(t, i * 0.35, i * 0.35 + 0.15), words(blend(AXES.left, AXES.right, at) + 34, 80, "祭り", SOFT, 15, "start"))).join("") },
  { say: "お祭りをなくした社会では、ひとりで<strong>酒や麻薬</strong>に頼る人が出ます。さめたあと、壁は前より高くなります。", secs: 5, draw: t => ground + me(200) + others + wall(320, FLOOR, t < 0.2 ? 5 : t < 0.5 ? 5 * (1 - part(t, 0.2, 0.4)) : 9 * part(t, 0.55, 0.9)) + box(136, 196, 16, 34, INK, "var(--sky)") + stroke("M144 196V182", INK, 7),
    why: [["同じ「夢中」なのに、何が違う？", "部族のお祭りは、全員が正しいことだと認めて、いっしょにしていました。だから、うしろめたさがありません。"], ["ひとりで酒に逃げると？", "罪悪感が残ります。さめたとき、まわりとの距離は縮まっていません。"], ["So", "ひとりでいる感じが前より強くなり、また酒がほしくなります。"]] },
] });

const same = n => many(n, i => person(75 + (i % 9) * 61, FLOOR - 8 - Math.floor(i / 9) * 58, SOFT, 0.62));
const flat = () => 0.28;
K.story("#s5", { label: "集団に合わせてつながる", steps: [
  { say: "扉2は<strong>同調</strong>です。服も、好みも、考えも、みんなと同じにします。", secs: 4, draw: t => ground + same(27) + person(75 + 4 * 61, FLOOR - 66, t < 0.6 ? INK : SOFT, 0.62) + fade(1 - part(t, 0.5, 0.7), ring(319, 142, 32)) },
  { say: "ここでクイズです。お祭りの線にくらべて、この線はどんな形でしょうか。", draw: () => axes + fade(0.35, graph(heat, 1, INK, 3)) + ask(350, 150) },
  { say: "低いけれど、<strong>ずっと続く</strong>線です。3歳か4歳で合わせ方を覚えて、お葬式まで続きます。", secs: 4, draw: t => axes + fade(0.35, graph(heat, 1, INK, 3)) + graph(flat, Math.max(0.01, ease(t)), INK) + words(AXES.left + 26, 172, "3歳", SOFT, 15) + fade(part(t, 0.85, 1), words(AXES.right - 25, 172, "葬式", SOFT, 15)) },
  { say: "しかも多くの人は、合わせていることに気づきません。「<strong>自分で考えたら</strong>、たまたまみんなと同じだった」と思っています。", secs: 4, draw: t => ground + many(4, i => fade(part(t, i * 0.18, i * 0.18 + 0.2), person(100 + i * 146, FLOOR, i ? SOFT : INK) + bubble(100 + i * 146, 85, 134, "自分の意見です", INK, 16))) },
  { say: "これで、さびしさは消えたのでしょうか。フロムは<strong>偽りの一体感</strong>だと言います。", secs: 3, draw: t => ground + many(5, i => person(100 + i * 110, FLOOR, i === 2 ? INK : SOFT)) + many(4, i => wall(155 + i * 110, FLOOR, 5 * ease(part(t, 0.3, 0.9)), SOFT)),
    why: [["もし本当に効いているなら？", "みんなに合わせている社会では、孤立に苦しむ人が少ないはずです。"], ["実際は？", "お酒や薬物への依存、自殺がなくなりません。フロムはこれを、同調が必ずしもうまくいっていないしるしと見ます。"], ["So", "おだやかで長く続いても、不安をいやすには足りません。"], ],
    whyPicture: { height: 270, secs: 4, draw: t => words(150, 40, "もし効いていれば", SOFT, 17) + words(490, 40, "実際", INK, 17) + stroke("M320 25V245", LINE, 2) + many(3, i => person(80 + i * 70, 220, SOFT, 0.9)) + many(3, i => person(420 + i * 70, 220, i === 1 ? INK : SOFT, 0.9)) + many(2, i => wall(455 + i * 70, 220, 5)) + (t > 0.35 ? cross(60, 110, 180, 110) : "") + (t > 0.7 ? ring(490, 170, 68) : "") } },
] });

const table = (x, share) => fade(share, box(x - 60, FLOOR - 62, 120, 12, INK, "var(--sky)") + stroke(`M${x - 48} ${FLOOR - 50}V${FLOOR}M${x + 48} ${FLOOR - 50}V${FLOOR}`, INK, 6));
K.story("#s6", { label: "物を作ってつながる", steps: [
  { say: "扉3は<strong>創造的活動</strong>です。大工さんが机を作るとき、大工さんと木は1つになります。", secs: 3, draw: t => ground + me(220) + table(360, blend(0.15, 1, t)) + `<ellipse cx="300" cy="175" rx="${blend(0, 175, ease(part(t, 0.4, 0.9)))}" ry="${blend(0, 84, ease(part(t, 0.4, 0.9)))}" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 7"/>` },
  { say: "ただし、自分で計画して、作って、できあがりを見る仕事に限ります。流れ作業では、この感じはほとんど生まれません。", secs: 4, draw: t => stroke("M40 200H600", INK, 5) + many(5, i => box(40 + ((i * 120 + t * 200) % 540), 172, 40, 26, SOFT, "var(--sky)")) + many(5, i => person(100 + i * 110, 172 - 6, i === 2 ? INK : SOFT, 0.8)) },
  { say: "ここでクイズです。いい机ができました。これで、壁は消えたでしょうか。", draw: () => ground + me(110) + table(215, 1) + wall(330, FLOOR, 7) + you(470) + under(470, "相手", BLUE) + ask(330, 95, 46) },
  { say: "まだあります。つながったのは<strong>物</strong>とで、<strong>人</strong>とではないからです。", draw: t => ground + me(110) + table(215, 1) + wall(330, FLOOR, 7) + you(470) + under(470, "相手", BLUE) + `<ellipse cx="165" cy="180" rx="118" ry="78" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 7"/>` + (t > 0.5 ? ring(330, 180, 64) : "") },
] });

const RESULTS = [["祝祭", "続かない"], ["同調", "偽り"], ["創造", "相手が物"]];
const tried = shown => RESULTS.map(([text, weak], i) => door(110 + i * 140, 70, 90, 120, text) + fade(part(shown, i, i + 0.6), cross(70 + i * 140, 80, 80, 100) + words(110 + i * 140, 222, weak, INK, 18))).join("");
K.story("#s7", { label: "4つ目の扉", steps: [
  { say: "3つの扉には、それぞれ足りないところがありました。どれも、答えの<strong>一部分</strong>です。", secs: 4, draw: t => tried(3 * t) + door(540, 70, 90, 120, "4") },
  { say: "残った扉は、人と人が1つになること。フロムはこれを<strong>愛</strong>と呼びます。", secs: 3, draw: t => fade(blend(1, 0.35, t), tried(3)) + door(540, 70, 90, 120, "愛", RED) + (t > 0.7 ? ring(540, 128, 78) : ""),
    why: [["壁は何と何の間にあった？", "自分と、ほかの人の間です。"], ["ほかの3つは？", "一瞬で終わるか、本物でないか、相手が人ではありませんでした。"], ["So", "人と本当につながる方法だけが、完全な答えになります。ただしこれは、フロムの考えの筋道です。実験で確かめた結果ではありません。"]],
    whyPicture: { height: 200, secs: 4, draw: t => [["", "続く", "本物", "人と"], ["祝祭", "×", "○", "○"], ["同調", "○", "×", "○"], ["創造", "", "○", "×"], ["愛", "○", "○", "○"]].map((row, i) => fade(part(t, i * 0.17, i * 0.17 + 0.17), row.map((text, j) => words(130 + j * 130, 34 + i * 37, text, i === 4 ? RED : i && j ? INK : SOFT, 19)).join(""))).join("") } },
] });

const ROWS = [["さびしいのは、自分が弱いから", "人間なら、だれでも壁がある", INK], ["裸だから恥ずかしい", "愛なしに離れているから", INK], ["盛り上がれば、つながれる", "強いけれど、続かない", INK], ["みんなと同じなら安心", "続くけれど、偽り", INK], ["作ることに打ちこめばいい", "人とは、つながっていない", INK]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "でも、人と1つになれば、それは全部「愛」なのでしょうか。<strong>次のページ</strong>で、よく似た偽物が出てきます。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "1つになれば愛？", RED, 24)) },
] });
}
}});
