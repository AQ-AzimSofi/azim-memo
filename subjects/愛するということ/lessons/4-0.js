addLesson("4-0", {
html: "<p class=\"lead\">愛は技術だ。だから練習できる。この本はそう言いつづけてきました。では、明日から何をすればいいのでしょうか。</p>\n\n<h2>話の前に：答えを書いた紙は、もらえる？</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>処方箋</td><td>医者が書く、薬の紙。ここでは「こうすればいい」と全部書いた答え。</td></tr>\n<tr><td>規律</td><td>自分で決めたことを、決めたとおりに続けること。</td></tr>\n<tr><td>集中</td><td>今していることだけに、心を全部向けること。</td></tr>\n<tr><td>忍耐</td><td>急がずに、続けること。</td></tr>\n<tr><td>敏感</td><td>小さな変化にも、すぐ気づくこと。</td></tr>\n</table></details>\n\n<h2>1. 気分が乗った日だけの練習</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. 毎日8時間、きちんと働く人</h2>\n<figure id=\"s2\"></figure>\n\n<h2>3. 何もしないで、すわっていられる？</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. 朝と夜の20分</h2>\n<figure id=\"s4\"></figure>\n<details class=\"ex\"><summary>これをしないと、愛せない？</summary><p>フロムは「いくつかの簡単な練習をしてみるといい」とすすめているだけです。この20分で愛せるようになる、とも書いていません。はじめは落ち着かず、やめる理由を探したくなるものだ、とも書いています。</p></details>\n\n<h2>5. パンの話と、政治の話</h2>\n<figure id=\"s5\"></figure>\n<details class=\"ex\"><summary>「悪い仲間を避ける」という話</summary><p>フロムは、くだらない話ばかりする人や、心が死んでいるような人も避けたほうがいい、と書いています。かなりきびしい言い方です。ただ、すぐあとで、いつも避ける必要はなく、こちらが率直に話せば相手が変わることもある、とも書いています。</p></details>\n\n<h2>6. 何度ころべば、歩ける？</h2>\n<figure id=\"s6\"></figure>\n\n<h2>7. どの音で、目がさめる？</h2>\n<figure id=\"s7\"></figure>\n<details class=\"ex\"><summary>「いい心の状態」は、どうやって知る？</summary><p>体の調子なら、健康なときを知っているので、変化に気づけます。心のほうは、成熟した人に会ったことがないと、くらべるものがありません。だからフロムは、知識だけでなく、人としての手本を伝えることが教育の大事な役目だと言います。</p></details>\n\n<h2>このページを1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">ひとりでいられる力こそ、愛する力の前提である。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>処方箋は出せないこと、規律・集中・忍耐・関心の4つ、大工とピアノと弓道の例、ひとりでいられる力、20分の練習、本当の会話、歩く練習をする幼児、運転する人と母親の敏感さ、「何が起きたのか」という問い。</td></tr>\n<tr><th>このページで足した</th><td>カレンダーの絵、ばねの絵、ころぶ回数、雷の例。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>今日、だれかと話した場面を1つ思い出してください。そのとき、自分は「そこに」いたでしょうか。何が、心をよそへ連れて行ったでしょうか。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, wall, FLOOR, ground, under, ask, me, you, loving, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const stairs = (shown, lastColour = SOFT) => many(5, i => fade(Math.max(0, Math.min(1, shown - i)), i === 4 ? `<rect x="${120 + i * 80}" y="${210 - i * 34}" width="80" height="${40 + i * 34}" fill="none" stroke="${lastColour}" stroke-width="3" stroke-dasharray="7 7"/>` : box(120 + i * 80, 210 - i * 34, 80, 40 + i * 34, INK, "var(--sky)")));
K.story("#s0", { label: "自分で上る階段", steps: [
  { say: "多くの人は、「こうすれば愛せる」と書いた<strong>答えの紙</strong>を待っています。ここでクイズです。フロムは、それを書いてくれるでしょうか。", secs: 2, draw: t => ground + me(200) + box(380, 90, 120, 150, INK, "var(--sky)") + words(440, 125, "愛し方", INK, 19) + many(3, i => stroke(`M400 ${150 + i * 24}H480`, SOFT, 3)) + ask(560, 170) },
  { say: "書いてくれません。愛は、<strong>自分で経験する</strong>しかないからです。教えられるのは、手前の階段までです。", secs: 4, draw: t => stairs(5 * ease(part(t, 0, 0.6))) + me(blend(60, 160, ease(part(t, 0.6, 1))), 0.7, blend(250, 210, ease(part(t, 0.6, 1)))) + fade(part(t, 0.5, 0.8), heart(480, 48, 1.1)) },
] });

const calendar = (x, filled, colour) => many(28, i => box(x + (i % 7) * 34, 70 + Math.floor(i / 7) * 34, 28, 28, LINE, filled(i) ? colour : "none"));
const NEEDS = ["規律", "集中", "忍耐", "関心"];
K.story("#s1", { label: "2人の練習カレンダー", steps: [
  { say: "2人がピアノを習っています。マスは<strong>1日</strong>、色のついた日は練習した日です。", secs: 3, draw: t => split + calendar(45, i => [1, 2, 9, 17, 18, 25].includes(i) && i < 28 * t, SOFT) + calendar(365, i => i < 28 * t, INK) + words(160, 40, "気分が乗った日", SOFT, 18) + words(480, 40, "毎日", INK, 18) },
  { say: "ここでクイズです。左の人は、楽しく弾いています。いつか、<strong>達人</strong>になれるでしょうか。", draw: () => split + calendar(45, i => [1, 2, 9, 17, 18, 25].includes(i), SOFT) + calendar(365, () => true, INK) + words(160, 40, "気分が乗った日", SOFT, 18) + words(480, 40, "毎日", INK, 18) + ask(160, 254, 40) },
  { say: "なれません。どんな技術にも、<strong>4つ</strong>のことがいります。続けること、心を向けること、急がないこと、何より大事に思うことです。", secs: 4, draw: t => NEEDS.map((text, i) => fade(part(t, i * 0.22, i * 0.22 + 0.25), round(110 + i * 140, 125, 50, text, i === 3 ? RED : INK, 22))).join(""),
    why: [["愛にも、同じことが言える？", "愛が技術なら、同じです。大工にも、医者にも、愛する人にも、同じ4つがいります。"], ["愛を練習する時間なんて、いつ取る？", "大工は、まず木を平らにけずります。ピアノは音階から、弓道は呼吸から始めます。関係がなさそうなことからです。"], ["So", "愛の練習も、愛とは関係がなさそうな、毎日の生活の中で始まります。"]] },
] });

const spring = (x, bottom, squeeze) => stroke("M" + many(9, i => `${i ? "L" : ""}${x + (i % 2 ? 26 : -26)} ${bottom - i * blend(16, 5, squeeze)}`), INK, 5);
K.story("#s2", { label: "押さえられたばね", steps: [
  { say: "毎日8時間、決まった仕事をきちんとする人がいます。ここでクイズです。この人には<strong>規律</strong>がある、と言えるでしょうか。", draw: () => ground + me(200) + `<circle cx="430" cy="140" r="58" fill="var(--sky)" stroke="${INK}" stroke-width="4"/>` + stroke("M430 140V98M430 140H462", INK, 5) + words(430, 226, "8時間", INK, 18) + ask(560, 160) },
  { say: "まだ分かりません。外から押さえられているだけかもしれません。手が離れると、<strong>反対側にはねます</strong>。", secs: 4, draw: t => { const squeeze = t < 0.5 ? 1 : 1 - ease(part(t, 0.5, 0.65)); const top = 230 - 8 * blend(16, 5, squeeze); return ground + spring(320, 230, squeeze) + box(250, blend(top - 34, 20, ease(part(t, 0.5, 0.7))), 140, 30, SOFT, "var(--sky)") + words(320, blend(top - 34, 20, ease(part(t, 0.5, 0.7))) + 21, "仕事", SOFT, 17) + fade(part(t, 0.7, 0.9), words(470, 150, "だらだら", INK, 20)); },
    why: [["休むのは悪いこと？", "そうではありません。フロムが見ているのは、休むことではなく、自分で決める力がなくなっていることです。"], ["なぜ、はねる？", "8時間、自分のものではない目標のために動いていたからです。"], ["So", "外からの決まりは、なくなると消えます。自分の規律とは、別のものです。"]] },
  { say: "本物の規律は、<strong>自分の中</strong>から出てきます。だんだん楽しくなり、やめると物足りなくなるものです。", secs: 3, draw: t => ground + me(320) + `<circle cx="320" cy="184" r="10" fill="${RED}"/>` + many(3, i => `<circle cx="320" cy="184" r="${30 + ((t * 2 + i / 3) % 1) * 80}" fill="none" stroke="${RED}" stroke-width="3" opacity="${1 - ((t * 2 + i / 3) % 1)}"/>`) + [["読む", 90, 90], ["歩く", 90, 180], ["音楽", 550, 90], ["考える", 550, 180]].map(([text, x, y], i) => fade(part(t, i * 0.2, i * 0.2 + 0.2), words(x, y, text, INK, 20))).join("") },
] });

const chair = x => stroke(`M${x - 22} ${FLOOR}V${FLOOR - 30}H${x + 18}V${FLOOR}M${x - 22} ${FLOOR - 30}V${FLOOR - 78}`, SOFT, 5);
const sitting = x => chair(x) + `<g transform="translate(${x} ${FLOOR - 6})">` + dot(0, -90, INK, 13) + `<path d="M-15 -26V-58Q-15 -73 0 -73Q15 -73 15 -58V-26Z" fill="${INK}"/>` + stroke("M4 -30H26V4", INK, 9) + "</g>";
const THOUGHTS = [["予定", 170, 80], ["電話", 470, 70], ["晩ごはん", 500, 150], ["仕事", 130, 160]];
const leaning = (x, degrees, colour) => `<g transform="translate(${x} ${FLOOR}) rotate(${degrees})">${person(0, 0, colour)}</g>`;
K.story("#s3", { label: "ひとりですわる", steps: [
  { say: "本も、音楽も、お酒もなしで、<strong>1人ですわります</strong>。ここでクイズです。何分、じっとしていられるでしょうか。", draw: () => ground + sitting(320) + ask(480, 150) },
  { say: "たいていの人は、すぐに<strong>そわそわ</strong>します。頭の中に、次々と考えが飛びこんできます。", secs: 4, draw: t => ground + sitting(320 + 3 * Math.sin(t * 40)) + THOUGHTS.map(([text, x, y], i) => fade(part(t, i * 0.2, i * 0.2 + 0.2), card(x, y - 20, 100, text, SOFT, 38, 17))).join("") },
  { say: "これは、愛と関係があります。1人で立てない人は、<strong>寄りかかる</strong>ために相手を必要とするからです。", secs: 3, draw: t => split + ground + leaning(114, 24, INK) + leaning(206, -24, BLUE) + under(160, "1人でいられない") + fade(ease(t), me(430) + you(530) + stroke("M452 170H508", RED, 6) + under(480, "1人でいられる")),
    why: [["1人でいる練習が、なぜ愛の練習？", "1人で立てれば、相手は支えの棒ではなくなります。相手を、相手として見られます。"], ["寄りかかるのは、いけない？", "命を助けてもらうことはあります。フロムは、それを愛とは呼ばない、と言っています。"], ["So", "反対に見えますが、1人でいられる人だけが、人と1つになれます。"]] },
] });

const breath = t => 0.5 - 0.5 * Math.cos(t * 2 * Math.PI * 2);
K.story("#s4", { label: "呼吸を感じる練習", steps: [
  { say: "フロムは、簡単な練習を1つすすめています。楽にすわって、<strong>目を閉じます</strong>。", draw: t => ground + sitting(200) + fade(ease(t), words(450, 130, "力を抜く", INK, 20) + words(450, 175, "目を閉じる", INK, 20)) },
  { say: "頭の中に、<strong>白い画面</strong>を思いうかべます。飛びこんでくる考えは、そっと外へ出します。", secs: 4, draw: t => ground + sitting(150) + box(290, 50, 240, 140, INK, "var(--bg)") + THOUGHTS.slice(0, 3).map(([text], i) => { const p = part(t, i * 0.25, i * 0.25 + 0.45); return p > 0 && p < 1 ? fade(Math.min(1, 2 - 2 * p), card(blend(410, 590, p), 75 + i * 32, 84, text, SOFT, 30, 15)) : ""; }).join("") },
  { say: "呼吸を変えようとせず、ただ<strong>感じます</strong>。円は息が出入りするようすの絵で、合わせる必要はありません。", secs: 9, draw: t => `<circle cx="320" cy="140" r="${blend(42, 104, breath(t))}" fill="${RED}" opacity=".18"/><circle cx="320" cy="140" r="${blend(42, 104, breath(t))}" fill="none" stroke="${RED}" stroke-width="4"/>` + words(320, 147, Math.sin(t * 4 * Math.PI) >= 0 && t < 1 ? "吸う" : "吐く", INK, 22) },
  { say: "これを、<strong>朝20分、寝る前にも</strong>。そのあとは、1日の中で、していること1つだけに心を向けます。", secs: 4, draw: t => { const x = blend(70, 570, t); return arrow(60, 170, 590, 170, INK, 3) + box(80, 150, 70, 40, RED, "var(--sky)") + box(490, 150, 70, 40, RED, "var(--sky)") + words(115, 220, "朝", INK, 19) + words(525, 220, "寝る前", INK, 19) + ["食べる", "聞く", "見る"].map((text, i) => words(230 + i * 95, 220, text, SOFT, 18)).join("") + dot(x, 170, RED, 9); } },
] });

const TALKS = [["このパン、おいしいね", 160], ["政治は難しいね", 480]];
const talkers = (x, here) => person(x - 45, FLOOR, INK, 0.95) + person(x + 45, FLOOR, BLUE, 0.95) + (here ? heart(x, 180, 0.9) : fade(0.8, `<circle cx="${x - 45}" cy="65" r="13" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="4 5"/><circle cx="${x + 45}" cy="65" r="13" fill="none" stroke="${BLUE}" stroke-width="3" stroke-dasharray="4 5"/>`));
K.story("#s5", { label: "2つの会話", steps: [
  { say: "2組の人が話しています。左は<strong>パン</strong>の話、右は<strong>政治</strong>の話です。", draw: () => split + ground + TALKS.map(([text, x]) => person(x - 45, FLOOR, INK, 0.95) + person(x + 45, FLOOR, BLUE, 0.95) + card(x, 88, 230, text, INK, 44, 17)).join("") },
  { say: "ここでクイズです。フロムが「<strong>くだらない会話</strong>」と呼ぶのは、どちらでしょうか。", draw: () => split + ground + TALKS.map(([text, x]) => person(x - 45, FLOOR, INK, 0.95) + person(x + 45, FLOOR, BLUE, 0.95) + card(x, 88, 230, text, INK, 44, 17)).join("") + ask(320, 60, 44) },
  { say: "話題では決まりません。ふたりが同じパンを味わっていれば本物です。どこかで聞いたことばを並べるだけなら、心は<strong>るす</strong>です。", secs: 2, draw: t => split + ground + TALKS.map(([text, x], i) => talkers(x, i === 0) + card(x, 88, 230, text, i ? SOFT : INK, 44, 17)).join("") },
  { say: "人といるときの集中は、まず<strong>聞くこと</strong>です。聞くふりをしたり、すぐに助言したりせず、相手の話を真剣に受けとります。", secs: 4, draw: t => ground + me(170) + you(470) + many(3, i => { const p = (t * 2 + i / 3) % 1; return `<path d="M${blend(430, 225, p)} 135Q${blend(430, 225, p) - 14} 155 ${blend(430, 225, p)} 175" fill="none" stroke="${BLUE}" stroke-width="4" opacity="${1 - p * 0.4}"/>`; }) + bubble(470, 88, 130, "実はね…", BLUE),
    why: [["真剣に聞くと、疲れない？", "逆だとフロムは言います。集中すると目がさめ、そのあとに気持ちのいい疲れが来ます。"], ["上の空で聞くと？", "どちらも疲れて、眠くなります。"], ["So", "「集中する」とは、今ここを、体全部で生きることです。"]] },
] });

const toddler = (x, fallen) => `<g transform="translate(${x} ${FLOOR - 8 * fallen}) rotate(${84 * fallen})">${person(0, 0, INK, 0.6)}</g>`;
const falls = [0.18, 0.4, 0.6];
const fallenAt = t => Math.max(0, ...falls.map(f => 1 - Math.min(1, Math.abs(t - f) / 0.06)));
K.story("#s6", { label: "歩く練習をする子ども", steps: [
  { say: "今の社会では、<strong>速い</strong>機械ほどいい機械です。だから人も、速く結果を出したくなります。", secs: 3, draw: t => ground + box(blend(40, 520, (t * 2) % 1), 180, 90, 34, INK, "var(--sky)") + dot(blend(60, 540, (t * 2) % 1), 220, INK, 10) + dot(blend(110, 590, (t * 2) % 1), 220, INK, 10) + words(320, 90, "速い＝いい", INK, 22) },
  { say: "小さな子どもが、歩く練習をしています。ころびます。ここでクイズです。この子は、いつ<strong>あきらめる</strong>でしょうか。", secs: 3, draw: t => ground + toddler(blend(120, 260, Math.min(t, 0.7) / 0.7), ease(part(t, 0.7, 0.85))) + (t > 0.95 ? ask(420, 150) : "") },
  { say: "<strong>あきらめません</strong>。ころんで、立って、またころんで、ある日、歩いています。", secs: 6, draw: t => ground + falls.map(f => t > f ? cross(blend(80, 560, f) - 8, 242, 16, 16) : "").join("") + toddler(blend(80, 560, t), fallenAt(t)),
    why: [["子どもは、なぜ続けられる？", "速さをだれともくらべず、歩くことだけに夢中だからです（この理由は、このページで足しました）。"], ["大人が急ぐと？", "何事にも、ちょうどいい時があります。それを知らずに急ぐと、集中も愛も身につかない、と言います。"], ["So", "必要なのは特別な才能ではなく、だれもが一度は持っていた忍耐です。"]] },
] });

const baby = (x, crying) => box(x - 34, 196, 68, 34, BLUE, "var(--sky)") + dot(x - 14, 190, BLUE, 10) + (crying ? stroke(`M${x - 34} 172l-9 -8M${x - 16} 168v-11M${x + 2} 172l9 -8`, BLUE, 3) : "");
const sleeping = awake => awake ? me(170) : `<g transform="translate(120 222) rotate(90)">${person(0, 0)}</g>`.replace("rotate(90)", "rotate(-90) translate(0 78)");
const bolt = `<path d="M330 30L300 84H324L306 132L352 70H326L346 30Z" fill="${SOFT}"/>`;
K.story("#s7", { label: "眠っている母と2つの音", steps: [
  { say: "お母さんが眠っています。大きな<strong>雷</strong>と、赤ちゃんの小さな<strong>声</strong>。ここでクイズです。目がさめるのは、どちらの音でしょうか。", draw: () => ground + sleeping(false) + bolt + baby(480, true) + ask(570, 130) },
  { say: "<strong>赤ちゃんの声</strong>です。ぴりぴりしているのではなく、安心したまま、大事な合図だけに心を開いています。", secs: 3, draw: t => ground + sleeping(t > 0.4) + fade(0.3, bolt) + baby(480, true) + arrow(440, 175, blend(436, 225, ease(part(t, 0, 0.4))), 175, BLUE, 4) },
  { say: "この敏感さを、<strong>自分</strong>にも向けます。いらいらしたら、理由をつけて流さずに「何が起きたのか」と聞きます。", secs: 3, draw: t => ground + me(320) + fade(ease(t), bubble(320, 88, 180, "何が起きたのか")) + stroke("M" + many(12, i => `${i ? "L" : ""}${60 + i * 16} ${180 + (i % 2 ? 12 : -12)}`), SOFT, 4) + words(140, 225, "いらいら", SOFT, 18),
    why: [["一日じゅう、自分のことを考えるの？", "いいえ。運転している人は、車のことをずっと考えてはいません。でも、変な音がすればすぐ気づきます。"], ["聞いたら、答えは出る？", "心の声は、たいていすぐに教えてくれる、とフロムは言います。"], ["So", "自分の変化に気づけることが、集中を続ける力になります。"]] },
] });

const ROWS = [["愛し方の答えがほしい", "階段は、自分で上る", INK], ["気分が乗ったら練習する", "規律は、自分の中から", INK], ["1人でいるのは、さびしい人", "1人でいられることが、愛の前提", RED], ["深い話題が、いい会話", "そこに、心がいるかどうか", INK], ["早く結果を出したい", "ころんで、また立つ", INK]];
const HEADS = ["よくある考え", "フロムの答え"];
K.story("#all", { label: "左はよくある考え、右はフロムの答え", height: 344, steps: [
  { say: "左が<strong>よくある考え</strong>、右が<strong>フロムの答え</strong>です。", secs: 7, draw: t => K.draw.views(ROWS, 5 * t, HEADS) },
  { say: "ここまでは、どんな技術にも必要なことでした。最後のページは、<strong>愛のために特に</strong>大切なことです。", draw: t => fade(blend(1, 0.15, t), K.draw.views(ROWS, 5, HEADS)) + fade(part(t, 0.4, 0.9), box(160, 125, 320, 90, RED, "var(--bg)") + words(320, 179, "愛に特に大切なこと？", RED, 24)) },
] });
}
}});
