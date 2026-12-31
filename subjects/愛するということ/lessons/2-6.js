addLesson("2-6", {
html: "<p class=\"lead\">人を愛するのは、いいこと。自分を愛するのは、わがまま。そう思っている人は多いのではないでしょうか。フロムは、この考えをひっくり返します。</p>\n\n<h2>話の前に：自分に向かう矢印</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>自己愛</td><td>自分を大切にし、自分の成長と幸せを願うこと。</td></tr>\n<tr><td>利己主義</td><td>自分の得だけを考えること。わがまま。</td></tr>\n<tr><td>非利己主義</td><td>「自分は何もいらない」と、人のためだけに生きようとすること。</td></tr>\n<tr><td>リビドー</td><td>フロイトのことばで、愛や欲望のもとになる心のエネルギー。</td></tr>\n<tr><td>隣人</td><td>まわりにいる人。聖書のことば。</td></tr>\n</table></details>\n\n<h2>1. 愛は、分けると減る水？</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. 「人間を愛しなさい」の「人間」に、だれが入る？</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. 他人だけを愛せる人はいる？</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. わがままな人は、自分が大好き？</h2>\n<figure id=\"s4\"></figure>\n\n<h2>5. 「私のことはいいの」と言うお母さん</h2>\n<figure id=\"s5\"></figure>\n<details class=\"ex\"><summary>この説明は、どこまで確か？</summary><p>フロムは精神分析の仕事で出会った人たちをもとに書いています。数を数えた研究ではありません。また、フロムは、子どもをかまいすぎる別の母親の例も出して、じつは子どもを「まったく愛せない」のだと言います。これは、とても強い言い方です。すべての人に当てはまる事実ではなく、フロムの見方として読んでください。</p></details>\n\n<h2>6. 愛を子どもに教えられるのは、だれ？</h2>\n<figure id=\"s6\"></figure>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">他人しか愛せない人は、愛することがまったくできない。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>カルヴァンとフロイトの考え、「自分も人間だ」という反論、自分への愛と他人への愛のつながり、利己主義は自己愛の反対だという主張、「非利己的な」母親の影響。</td></tr>\n<tr><th>このページで足した</th><td>水とコップの絵、明かりの絵、穴のあいたコップの絵。穴のたとえは、本の「空虚感から抜け出せない」という文から作りました。</td></tr>\n<tr><th>省いたこと</th><td>中世ドイツの宗教思想家エックハルトのことば。フロムはこの節の最後に、まとめとして引用しています。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>「自分を大切にする人」と「わがままな人」は、外から見ると似ていることがあります。どこを見れば、違いが分かるでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, FLOOR, ground, under, ask, me, you, pair, loving, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const selfLoving = (x, share, y = 118) => `<path d="M${x - 14} ${y}C${x - 90} ${y - 80} ${x + 90} ${y - 80} ${x + 20} ${y - 8}" fill="none" stroke="${RED}" stroke-width="6" pathLength="1" stroke-dasharray="${share} 1"/>` + (share > 0.95 ? `<path d="M${x + 8} ${y + 4}L${x + 34} ${y - 4}L${x + 14} ${y - 22}Z" fill="${RED}"/>` : "");
K.story("#s0", { label: "相手への愛と自分への愛", steps: [
  { say: "今までの赤い矢印は、自分から<strong>相手</strong>へ向かっていました。", draw: t => pair + loving(ease(t)) },
  { say: "このページでは、矢印が<strong>自分</strong>へ戻ってきます。これを<strong>自己愛</strong>と呼びます。", secs: 3, draw: t => pair + fade(0.3, loving(1)) + selfLoving(170, ease(t)) },
] });

const glass = (x, share, colour, text) => `<rect x="${x - 38}" y="${210 - 110 * share}" width="76" height="${110 * share}" fill="${RED}" opacity=".5"/>` + stroke(`M${x - 40} 90V210H${x + 40}V90`, colour, 4) + words(x, 240, text, colour, 18);
K.story("#s1", { label: "量が決まった水", steps: [
  { say: "精神分析を始めたフロイトは、愛を<strong>量の決まった水</strong>のように考えました。水は、自分か相手のコップに入ります。", secs: 3, draw: t => glass(210, 0.5 * ease(t), INK, "自分") + glass(430, 0.5 * ease(t), BLUE, "相手") },
  { say: "この考えだと、自分に入れた分だけ、<strong>相手の分が減ります</strong>。だから、自己愛は悪いものになります。", secs: 4, draw: t => { const p = blend(0.5, 0.88, ease(t)); return glass(210, p, INK, "自分") + glass(430, 1 - p, BLUE, "相手"); } },
  { say: "ここでクイズです。愛は、本当に<strong>水</strong>のようなものでしょうか。", draw: () => glass(210, 0.5, INK, "自分") + glass(430, 0.5, BLUE, "相手") + ask(320, 165) },
  { say: "フロムは、<strong>水ではなく力</strong>だと考えます。明かりのように、両方を同時に照らせます。", secs: 3, draw: t => `<path d="M320 60L${blend(320, 40, ease(t))} 232H${blend(320, 600, ease(t))}Z" fill="${RED}" opacity=".25"/>` + ground + heart(320, 56, 1.3) + me(210) + you(430) + under(210, "自分") + under(430, "相手", BLUE),
    why: [["力だと、何が変わる？", "水は使えば減りますが、力は使っても減りません。2-1のろうそくの火と同じです。"], ["自己愛を悪いと考えたのは、フロイトだけ？", "いいえ。16世紀の宗教家カルヴァンも、自己愛を「疫病」と呼びました。"], ["So", "「自分か、相手か」という問いの立て方が、まちがっていたことになります。"]] },
] });

const peopleInside = [[250, 150], [320, 120], [390, 150], [285, 205], [355, 205]];
const mankind = `<ellipse cx="320" cy="150" rx="140" ry="98" fill="var(--sky)" stroke="${RED}" stroke-width="4"/>` + words(320, 40, "人間", RED, 20) + peopleInside.map(([x, y]) => person(x, y, SOFT, 0.55)).join("");
K.story("#s2", { label: "人間という輪", steps: [
  { say: "「人間を愛するのは、いいことだ」。これには、多くの人が賛成します。", draw: t => fade(ease(t), mankind) },
  { say: "ここでクイズです。<strong>自分</strong>は、この輪のどこにいるでしょうか。", draw: () => mankind + person(80, 200, INK, 0.75) + ask(80, 110, 40) },
  { say: "輪の<strong>中</strong>です。自分も人間だからです。自分だけを外す理由は、ありません。", secs: 3, draw: t => mankind + person(blend(80, 320, ease(t)), blend(200, 182, ease(t)), INK, blend(0.75, 0.6, t)),
    why: [["聖書のことばは？", "「自分を愛するように、隣の人を愛しなさい」です。自分への愛が、先に入っています。"], ["もし自分を外したら？", "「人間を愛しなさい。ただし、この1人を除く」という変な決まりになります。"], ["So", "人を愛することがいいことなら、自分を愛することも、少なくとも悪いことではありません。"]] },
] });

K.story("#s3", { label: "自分だけ照らさない明かり", steps: [
  { say: "「私は、人のことはみんな愛せる。自分のことだけは愛せない」と言う人がいます。", draw: () => ground + me(170) + bubble(170, 88, 200, "自分だけは無理") + [350, 430, 510].map(x => person(x, FLOOR, BLUE, 0.85)).join("") },
  { say: "ここでクイズです。愛する力があるのに、<strong>1人だけ</strong>照らせないことがあるでしょうか。", draw: () => `<path d="M340 60L290 232H570Z" fill="${RED}" opacity=".25"/>` + ground + heart(340, 56, 1.2) + me(170) + [350, 430, 510].map(x => person(x, FLOOR, BLUE, 0.85)).join("") + ask(170, 110, 44) },
  { say: "フロムの答えは「ない」です。愛する力がある人なら、<strong>自分のことも</strong>配慮し、尊重し、知ろうとします。", secs: 3, draw: t => `<path d="M340 60L${blend(290, 50, ease(t))} 232H570Z" fill="${RED}" opacity=".25"/>` + ground + heart(340, 56, 1.2) + me(170) + [350, 430, 510].map(x => person(x, FLOOR, BLUE, 0.85)).join(""),
    why: [["愛の4つのしるしは？", "配慮、責任、尊重、知です。相手が他人でも自分でも、使う力は同じです。"], ["家族だけを愛する人は？", "それも同じ問題です。ある人にだけ使えない力は、まだ力になっていないと考えます。"], ["So", "自分を愛せないなら、人への愛のほうも、一度見直す必要があります。"]] },
] });

const leaky = (level, holes, t) => `<rect x="282" y="${220 - 130 * level}" width="76" height="${130 * level}" fill="${GOLD}" opacity=".5"/>` + stroke("M280 80V220H" + (holes ? "306M334 220H" : "") + "360V80", INK, 5) + (holes ? many(4, i => { const p = (t * 4 + i / 4) % 1; return dot(320 + (i % 2) * 6 - 3, 222 + p * 40, GOLD, 5, 1 - p); }) : "");
const pouring = t => many(6, i => { const p = (t * 4 + i / 6) % 1; return dot(306 + (i * 13) % 30, 20 + p * 90, GOLD, 6, 1 - p * 0.5); });
K.story("#s4", { label: "いつまでもいっぱいにならないコップ", steps: [
  { say: "<strong>利己的</strong>な人は、もらうことばかり考えます。何でも、自分のものにしたがります。", secs: 3, draw: t => pouring(t) + leaky(0.3, false, t) + person(150, 220, INK) + bubble(150, 78, 130, "もっと、もっと") },
  { say: "ここでクイズです。この人は、自分を<strong>愛しすぎている</strong>のでしょうか。", draw: () => leaky(0.3, false, 0) + person(150, 220, INK) + bubble(150, 78, 130, "もっと、もっと") + ask(480, 170) },
  { say: "逆です。<strong>愛さなすぎる</strong>のです。心のコップに穴があいていて、いくら入れても、いっぱいになりません。", secs: 4, draw: t => pouring(t) + leaky(0.18 + 0.05 * Math.sin(t * 12), true, t) + person(150, 220, INK) + words(450, 226, "空っぽ", INK, 18),
    why: [["なぜ、愛さなすぎると分かる？", "本当に満足しているなら、次から次へと取る必要がないからです。"], ["では、なぜ自分ばかり見ている？", "自分を愛せないことを、うめあわせて、ごまかそうとしているからだと言います。自分を憎んでいる、とまで書いています。"], ["So", "利己主義と自己愛は、同じどころか正反対です。"]],
    whyPicture: { height: 250, secs: 4, draw: t => split + words(160, 40, "利己主義", SOFT, 19) + words(480, 40, "自己愛", RED, 19) + person(160, 210, INK) + [[70, 90], [250, 90], [60, 170], [260, 170]].map(([x, y]) => arrow(x, y, blend(x, 160, 0.55), blend(y, 160, 0.55), GOLD, 5)).join("") + words(160, 240, "取る", GOLD, 18) + person(480, 210, INK) + fade(part(t, 0.2, 0.5), heart(480, 165, 0.9)) + fade(part(t, 0.5, 0.9), arrow(510, 160, 590, 160, RED, 6) + words(480, 240, "あげられる", RED, 18)) } },
] });

const MUM = 180, KID = 440;
K.story("#s5", { label: "自分はいらないと言う母", steps: [
  { say: "反対の人もいます。「私のことはいいの。<strong>あなたのためだけ</strong>に生きているのよ」。", secs: 2, draw: t => ground + you(MUM) + under(MUM, "母", BLUE) + me(KID, 0.65) + under(KID, "自分（子ども）") + fade(ease(t), bubble(MUM, 88, 170, "あなたのためだけ", BLUE)) },
  { say: "お母さんは、これを見て子どもが愛を学ぶと信じています。ここでクイズです。子どもは、何を感じるでしょうか。", draw: () => ground + you(MUM) + under(MUM, "母", BLUE) + me(KID, 0.65) + under(KID, "自分（子ども）") + bubble(MUM, 88, 170, "あなたのためだけ", BLUE) + ask(KID, 150) },
  { say: "<strong>重さ</strong>です。がっかりさせてはいけないと、いつも緊張しています。", secs: 3, draw: t => ground + you(MUM) + under(MUM, "母", BLUE) + me(KID, 0.65) + under(KID, "自分（子ども）") + box(KID - 70, blend(20, 118, ease(t)), 140, 48, SOFT, "var(--sky)") + words(KID, blend(20, 118, ease(t)) + 31, "期待", SOFT, 20),
    why: [["いやだと言えばいいのでは？", "言えません。相手は「いいこと」をしているので、批判できないのです。"], ["わがままな母親となら？", "そちらのほうが、まだ文句を言えます。だから、もっと悪いこともあると言います。"], ["So", "「自分を大切にしない」ことは、美しく見えて、相手に重い荷物をわたすことがあります。"]] },
] });

K.story("#s6", { label: "自分を愛する母から子へ", steps: [
  { say: "ここでクイズです。愛や喜びがどんなものか、子どもに伝えられるのは、<strong>どちらのお母さん</strong>でしょうか。", draw: () => split + ground + you(100) + me(220, 0.6) + under(160, "自分は後回し") + you(420) + heart(420, 186, 0.8) + me(540, 0.6) + under(480, "自分も好き") + ask(320, 60, 44) },
  { say: "<strong>自分自身を愛しているお母さん</strong>です。持っていないものは、あげられません。", secs: 4, draw: t => ground + you(MUM) + heart(MUM, 186, 0.8) + under(MUM, "母", BLUE) + me(KID, 0.65) + under(KID, "自分（子ども）") + K.draw.loved(ease(part(t, 0, 0.6)), 7, MUM + 35, KID - 30, 180) + fade(part(t, 0.7, 1), heart(KID, 202, 0.55)),
    why: [["前にも似た話が？", "2-4の蜜です。蜜をあげられるのは、お母さん自身が幸せなときでした。"], ["自分を愛すると、人への愛が減るのでは？", "水ではなく力なので、減りません。"], ["So", "自分を愛することは、人を愛することの敵ではなく、同じ力の表れです。"]] },
] });

const ROWS = [["愛は、分けると減る", "水ではなく、力", RED], ["愛するべきなのは他人", "自分も人間の1人", INK], ["自分だけ愛せない人もいる", "それなら、人も愛せていない", RED], ["わがまま＝自分が大好き", "自分を愛せていない", INK], ["「私はいいの」は美しい", "子どもには、重い", GOLD]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "友、子ども、恋人、自分。残っている相手は、目に見えない<strong>神</strong>です。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "見えない相手への愛？", RED, 24)) },
] });
}
}});
