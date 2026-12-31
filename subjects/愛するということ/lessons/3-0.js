addLesson("3-0", {
html: "<p class=\"lead\">愛する力は、だれの中にも育つ可能性があります。でも、種がよくても、土が悪ければ育ちません。フロムは「今の社会は、愛を育てているか」と問いかけ、はっきり「いいえ」と答えます。</p>\n\n<h2>話の前に：種と土</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>資本主義</td><td>お金を出して人をやとい、物を作って売り、利益を増やしていく社会のしくみ。</td></tr>\n<tr><td>市場</td><td>物や働く力が、売り買いされるところ。</td></tr>\n<tr><td>需要</td><td>「ほしい、買いたい」という人がいること。</td></tr>\n<tr><td>疎外</td><td>自分の心や、ほかの人や、自然が、よそのもののように遠くなること。</td></tr>\n<tr><td>娯楽</td><td>映画や音楽など、楽しむためのもの。</td></tr>\n</table>\n<p>ここでの「今の社会」は、1956年の西洋の社会です。</p></details>\n\n<h2>1. いい靴の値段は、何で決まる？</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. この社会が、ほしがる人</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. みんなで集まれば、さびしくない？</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. さびしさの痛み止め</h2>\n<figure id=\"s4\"></figure>\n<details class=\"ex\"><summary>小説『すばらしき新世界』</summary><p>フロムは、ハクスリーの小説を例に出します。おいしい物を食べ、きれいな服を着て、みんなが「幸福」だと言う未来の話です。ただ、だれも「自分」を持たず、人とは表面でしか触れあいません。フロムは、現代人がこの姿に近いと言います。</p></details>\n\n<h2>5. けんかをしない、いいチーム</h2>\n<figure id=\"s5\"></figure>\n\n<h2>6. 体の技術を学べば、愛が生まれる？</h2>\n<figure id=\"s6\"></figure>\n<details class=\"ex\"><summary>フロイトとサリヴァンも、時代の子</summary><p>フロムは、2人の有名な精神分析家を、それぞれの時代の社会と結びつけます。フロイトの「愛は性の欲望から生まれる」という考えには、19世紀の資本主義が考えた「競争する人間」が映っています。サリヴァンの「愛はふたりの協力だ」という考えには、20世紀の「チームで働く人間」が映っています。</p></details>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>市場と靴の例、社会が必要とする人間、疎外、孤独の鎮痛剤、「チーム」としての結婚、避難所としての愛、技術と愛の順番が逆だという主張。</td></tr>\n<tr><th>このページで足した</th><td>種と土の絵、値札の絵、線路の絵、薬の絵、歯車の絵。</td></tr>\n<tr><th>時代の違い</th><td>70年ほど前の西洋社会の話です。会社のしくみも、結婚の形も変わりました。今の自分のまわりに当てはまるかは、フロムではなく、読む人が確かめることです。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>スマートフォンは、フロムの言う「痛み止め」でしょうか。そうだと言える点と、違うと言える点を、1つずつ考えてみてください。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, wall, FLOOR, ground, under, ask, me, you, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const soil = (x, colour, text) => box(x - 90, 180, 180, 60, colour, "var(--sky)") + words(x, 217, text, INK, 18);
const plant = (x, grown, health) => stroke(`M${x} 180V${180 - 100 * grown}`, health ? RED : SOFT, 6) + (health ? fade(part(grown, 0.6, 1), heart(x, 180 - 104 * grown, 1.2)) : stroke(`M${x} ${180 - 100 * grown}q16 -4 22 12`, SOFT, 6));
K.story("#s0", { label: "種と土", steps: [
  { say: "愛する力を<strong>種</strong>、住んでいる社会を<strong>土</strong>だと考えます。", draw: t => soil(320, INK, "社会") + dot(320, blend(60, 172, ease(t)), RED, 8) },
  { say: "同じ種でも、土が違えば、育ち方が違います。", secs: 3, draw: t => soil(170, INK, "合う土") + soil(470, SOFT, "合わない土") + plant(170, ease(t), true) + plant(470, 0.35 * ease(t), false) },
] });

const shoe = (x, y, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})"><path d="M-40 0V-46H-10V-30Q10 -22 34 -18Q44 -14 42 0Z" fill="var(--sky)" stroke="${INK}" stroke-width="4"/></g>`;
const tag = (x, y, text, colour) => box(x - 40, y - 20, 80, 36, colour, "var(--sky)") + words(x, y + 5, text, colour, 18);
K.story("#s1", { label: "市場での値段", steps: [
  { say: "市場では、ほしい人が多いほど<strong>値段</strong>が上がります。", secs: 3, draw: t => ground + shoe(150, FLOOR) + tag(150, 140, t < 0.4 ? "安い" : "高い", INK) + [360, 430, 500, 570].map((x, i) => fade(part(t, i * 0.2, i * 0.2 + 0.2), person(x, FLOOR, SOFT, 0.8))).join("") },
  { say: "ここでクイズです。じょうぶで役に立つ靴があります。でも、<strong>ほしい人がいません</strong>。市場での値段は、いくらでしょうか。", draw: () => ground + shoe(150, FLOOR) + tag(150, 140, "？", INK) },
  { say: "<strong>0</strong>です。役に立つかどうかではなく、売れるかどうかで決まります。", draw: t => ground + shoe(150, FLOOR) + tag(150, 140, "0", INK) },
  { say: "<strong>人の働く力</strong>も、同じように売り買いされます。いつのまにか、人は自分にも値札をつけるようになります。", secs: 3, draw: t => ground + shoe(150, FLOOR) + tag(150, 140, "0", INK) + me(400) + fade(ease(t), tag(400, 116, "いくら？", INK)),
    why: [["第一章にも似た話が？", "「いい相手を手に入れる」という、買い物のような恋の話がありました。"], ["何が問題？", "自分の価値を、ほかの人がほしがるかどうかで決めるようになることです。"], ["So", "物の売り買いのしくみが、人が自分や相手を見る目にまで入りこんでいる、という考えです。"]] },
] });

const WANTED = ["ぶつからずに協力する", "もっともっと買う", "好みがみんなと同じ", "自分は自由だと思う"];
const rails = stroke("M40 226H600M40 238H600", SOFT, 3) + many(15, i => stroke(`M${50 + i * 38} 222V242`, SOFT, 3));
K.story("#s2", { label: "社会が必要とする人", steps: [
  { say: "大きな会社と市場を動かすには、こんな人がたくさん必要だ、とフロムは言います。", secs: 5, draw: t => WANTED.map((text, i) => fade(part(t, i * 0.22, i * 0.22 + 0.22), card(i % 2 ? 470 : 170, i < 2 ? 70 : 155, 260, text, INK, 54, 18))).join("") },
  { say: "この人は「自分で道を選んだ」と言っています。ここでクイズです。本当に、<strong>自由</strong>に歩いているでしょうか。", secs: 3, draw: t => me(blend(100, 260, t), 1, 224) + bubble(blend(100, 260, t), 84, 170, "自分で選んだ") + (t > 0.9 ? ask(480, 150) : "") },
  { say: "足もとに<strong>線路</strong>がありました。だれにも命令されていないのに、決まった道を進んでいます。", secs: 3, draw: t => fade(ease(part(t, 0, 0.5)), rails) + me(blend(260, 480, t), 1, 224) + bubble(blend(260, 480, t), 84, 170, "自分で選んだ"),
    why: [["命令する人がいないのに？", "「成功せよ」「休まず働け」「前へ進め」という声が、もう自分の中に入っているからです。"], ["前にも似た話が？", "2-1の「みんなと同じ」です。自分で選んだつもりで、まわりに合わせていました。"], ["So", "この社会は、力で押さえつけなくても、人を動かせます。"]] },
] });

const TIGHT = many(9, i => person(200 + i * 30, FLOOR, i === 4 ? INK : SOFT, 0.9));
K.story("#s3", { label: "近くて遠い人たち", steps: [
  { say: "みんなは、できるだけ集まります。同じことを考え、同じ服を着て、<strong>くっついています</strong>。", secs: 3, draw: t => ground + many(9, i => person(blend(40 + i * 70, 200 + i * 30, ease(t)), FLOOR, i === 4 ? INK : SOFT, 0.9)) },
  { say: "ここでクイズです。こんなに近ければ、もうさびしくないでしょうか。", draw: () => ground + TIGHT + ask(320, 110) },
  { say: "それでも<strong>孤独</strong>です。体は近くても、1人ずつ、見えない壁の中にいます。", secs: 3, draw: t => ground + many(9, i => { const x = blend(200 + i * 30, 48 + i * 68, ease(t)); return person(x, FLOOR, i === 4 ? INK : SOFT, 0.9) + fade(ease(t), box(x - 28, 140, 56, 92, SOFT)); }),
    why: [["なぜ、壁が消えない？", "見せあっているのは「売れる自分」で、本当の自分ではないからです。"], ["何から遠くなっている？", "ほかの人からだけでなく、自分自身からも、自然からもです。これを疎外と呼びます。"], ["So", "人数や近さでは、孤立は消えません。"]] },
] });

const PILLS = ["決まった仕事", "同じ娯楽", "買い物"];
const pill = (x, y, share) => `<g transform="translate(${x} ${y})"><rect x="-34" y="-15" width="68" height="30" rx="15" fill="var(--sky)" stroke="${INK}" stroke-width="3"/><path d="M0 -15V15" stroke="${INK}" stroke-width="3"/></g>`;
K.story("#s4", { label: "孤独の痛み止め", steps: [
  { say: "社会は、さびしさに気づかないための<strong>痛み止め</strong>をくれます。", secs: 4, draw: t => PILLS.map((text, i) => fade(part(t, i * 0.3, i * 0.3 + 0.3), pill(130 + i * 190, 110) + words(130 + i * 190, 165, text, INK, 19))).join("") },
  { say: "飲んでいるあいだは、壁が見えません。ここでクイズです。壁は、<strong>なくなった</strong>のでしょうか。", secs: 3, draw: t => ground + me(200) + you(440) + wall(320, FLOOR, 7).replace(/^/, `<g opacity="${blend(1, 0.08, ease(t))}">`) + "</g>" + pill(200, 95) + (t > 0.9 ? ask(320, 90) : "") },
  { say: "<strong>まだあります</strong>。痛みを感じないだけです。だから、次の薬がすぐにほしくなります。", secs: 4, draw: t => ground + me(200) + you(440) + `<g opacity="${blend(0.08, 1, ease(part(t, 0, 0.5)))}">${wall(320, FLOOR, 7)}</g>` + (t > 0.6 ? pill(200, 95) + words(200, 60, "もう1つ", INK, 17) : ""),
    why: [["楽しいことは、悪いこと？", "そうは書いていません。問題は、次々に飲みこむだけで、自分が動いていないことです。"], ["なぜ、満足できない？", "フロムは、世界が1つの大きなリンゴのようだと言います。いくら食べても、いつもがっかりします。"], ["So", "さびしさの元は壁なのに、痛みだけを消しているので、終わりがありません。"]] },
] });

const gear = (x, y, r, angle, colour) => `<g transform="translate(${x} ${y}) rotate(${angle})">` + many(10, i => `<rect x="-7" y="${-r - 10}" width="14" height="16" fill="${colour}" transform="rotate(${i * 36})"/>`) + `<circle r="${r}" fill="var(--bg)" stroke="${colour}" stroke-width="8"/></g>`;
K.story("#s5", { label: "チームのような夫婦", steps: [
  { say: "そのころの結婚の本は、理想の夫婦を<strong>「うまく動くチーム」</strong>だと言いました。ほめて、いたわって、けんかをしない。", secs: 4, draw: t => gear(258, 140, 48, t * 180, INK) + gear(376, 140, 48, -t * 180 + 18, BLUE) },
  { say: "ここでクイズです。礼儀正しくて、何も問題がありません。このふたりに、足りないものはあるでしょうか。", draw: () => ground + me(230) + you(410) + bubble(210, 88, 150, "いつもありがとう") + bubble(430, 88, 150, "おつかれさま", BLUE) + ask(320, 200, 44) },
  { say: "<strong>中心</strong>が、一度も触れあっていません。フロムは、ふたりは死ぬまで他人のままだと言います。", secs: 3, draw: t => [[215, INK], [425, BLUE]].map(([x, colour]) => `<circle cx="${x}" cy="140" r="84" fill="var(--sky)" stroke="${colour}" stroke-width="4"/>` + fade(ease(t), dot(x, 140, RED, 14))).join("") + stroke("M299 140H341", SOFT, 6) + words(320, 256, "表面だけ", SOFT, 18),
    why: [["協力するのは、いいことでは？", "いいことです。でも、会社のチームにもできます。愛だけにあるものの説明にはなりません。"], ["愛だけにあるものは？", "相手が口に出さない求めにも応えることです。2-1の「責任」です。"], ["So", "ふたりは、冷たい世界からの避難所を作っただけです。2-5の「利己主義が2倍」と同じ形です。"]] },
] });

const chain = (y, first, second, colours, share) => card(170, y, 200, first, colours[0], 54, 19) + arrow(280, y + 27, blend(284, 355, share), y + 27, INK, 5) + fade(part(share, 0.6, 1), card(470, y, 200, second, colours[1], 54, 19));
K.story("#s6", { label: "原因と結果の順番", steps: [
  { say: "もう1つ、流行した考えがありました。<strong>体の技術</strong>を学べば、幸せな愛が生まれる、というものです。", secs: 3, draw: t => chain(60, "体の満足", "愛", [SOFT, RED], ease(t)) },
  { say: "ここでクイズです。フロムは、この矢印のどこを直すでしょうか。", draw: () => chain(60, "体の満足", "愛", [SOFT, RED], 1) + ask(320, 200) },
  { say: "<strong>向き</strong>です。愛があるから、体も満たされます。こわさや憎しみがあると、どんな技術も助けになりません。", secs: 3, draw: t => chain(60, "体の満足", "愛", [SOFT, RED], 1) + cross(290, 62, 60, 50) + chain(165, "愛", "体の満足", [RED, SOFT], ease(t)),
    why: [["何から、そう言える？", "精神分析の仕事で出会った人たちです。原因は知識の不足ではなく、相手へのこわさや憎しみにある、と書いています。1956年のフロムの見方で、今の医学の説明と同じとは限りません。"], ["第一章では、愛は「技術」だと言ったのに？", "あの技術は、やり方の知識のことではありません。人格の全体を使って練習する、生き方の技術です。"], ["So", "正しい方法を買えば何でも解決する、という考えも、この時代の社会から来ています。"]] },
] });

const ROWS = [["愛は、社会と関係ない", "土が、育ち方を変える", INK], ["だれも命令しない＝自由", "見えない線路がある", INK], ["人が多ければ、さびしくない", "近くても、壁の中", INK], ["楽しければ、幸福", "痛み止めかもしれない", INK], ["けんかのない夫婦は理想", "中心が触れていない", RED]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "合わない土からは、愛に<strong>そっくりな</strong>別のものが生えてきます。次のページで、見分け方を見ていきます。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "愛に見えて、違うもの", RED, 24)) },
] });
}
}});
