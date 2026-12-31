addLesson("4-0b", {
html: "<p class=\"lead\">規律、集中、忍耐。ここまでは、ピアノにも大工にも必要なことでした。最後に、愛のために特に大切なことを見ていきます。この本の、いちばん最後の話です。</p>\n\n<h2>話の前に：残りの半分</h2>\n<figure id=\"s0\"></figure>\n<details class=\"ex\"><summary>このページに出てくることば</summary>\n<table>\n<tr><th>ことば</th><th>ここでの意味</th></tr>\n<tr><td>ナルシシズム</td><td>自分の中にあるものだけが本当で、外の世界は、自分の役に立つか、危ないかでしか見えないこと。</td></tr>\n<tr><td>客観</td><td>自分の望みやこわさと分けて、ありのままに見ること。</td></tr>\n<tr><td>信念</td><td>「こうだ」と信じて、よりどころにしている気持ち。</td></tr>\n<tr><td>根拠</td><td>そう言える理由。</td></tr>\n<tr><td>洗脳</td><td>相手の考えを無視して、決まった考えを入れてしまうこと。</td></tr>\n<tr><td>公平</td><td>どちらも損をしないように、同じだけ交換すること。</td></tr>\n</table></details>\n\n<h2>1. 「うちから病院まで、5分なんです」</h2>\n<figure id=\"s1\"></figure>\n\n<h2>2. 見えている相手は、本物の相手？</h2>\n<figure id=\"s2\"></figure>\n<details class=\"ex\"><summary>国と国の間でも</summary><p>フロムは、国どうしでも同じことが起こると言います。敵の国がいいことをしても「だますためだ」と思い、自分の国が悪いことをしても「必要だった」と思う。違う物差しで測っているのです。</p></details>\n\n<h2>3. 「信じる」には、2種類ある</h2>\n<figure id=\"s3\"></figure>\n\n<h2>4. まだ見えないものを、信じる</h2>\n<figure id=\"s4\"></figure>\n\n<h2>5. 本当にこわいのは、どっち？</h2>\n<figure id=\"s5\"></figure>\n\n<h2>6. 愛するときだけ、目をさます？</h2>\n<figure id=\"s6\"></figure>\n\n<h2>7. もらった分だけ、返す</h2>\n<figure id=\"s7\"></figure>\n<details class=\"ex\"><summary>「人にしてもらいたいことを、人にもしなさい」は公平？</summary><p>聖書から来た有名なことばです。今では「公平に交換しよう」という意味で読む人が多い、とフロムは言います。もとの意味は「自分を愛するように、隣の人を愛しなさい」で、相手と自分は1つだと感じることでした。</p></details>\n\n<h2>8. この社会でも、愛せる？</h2>\n<figure id=\"s8\"></figure>\n\n<h2>この本を1枚で</h2>\n<figure id=\"all\"></figure>\n<p class=\"aloud\">愛するとは、何の保証もないのに行動すること。</p>\n\n<h2>本に書いてあることと、足したこと</h2>\n<table>\n<tr><th>本にある</th><td>病院に電話する人の例、客観と謙虚さ、根拠のない信念と理にかなった信念、科学者の例、教育と洗脳の違い、愛することへのこわさ、能動性、公平と愛の違い、社会を変える必要。</td></tr>\n<tr><th>このページで足した</th><td>ゆがんだ鏡の絵、川を飛びこえる絵、4つの明かりの絵、機械と人の上下の絵、本全体をまとめた1枚。</td></tr>\n<tr><th>意見として読むところ</th><td>「愛がただ1つの答えだ」というのは、フロムの結論です。本人は、それを証明しようとしたと書いています。「理にかなった信念」と呼んでいるのは、愛が社会に広がる可能性を信じることのほうです。</td></tr>\n</table>\n\n<h2>自分のことばで</h2>\n<p>第一章の最初のクイズに戻ります。「愛は、運よく落ちるものか、練習する技術か」。最初に読んだときと、答えや理由は変わりましたか。フロムに反対したいところがあれば、それも書いてみてください。</p>",
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, dot, stroke, box, fade, many, part, ease, blend, ring, cross, person, heart, wall, FLOOR, ground, under, ask, me, you, loving, loved, card, bubble, round } = K.draw;
const split = stroke("M320 40V250", LINE, 2);
const FIRST = ["規律", "集中", "忍耐", "関心"], SECOND = ["ありのままに見る", "信じる", "勇気", "目をさます"];
K.story("#s0", { label: "技術の2つの半分", steps: [
  { say: "左の4つは、<strong>どんな技術にも</strong>必要です。前のページで見ました。", draw: t => split + words(160, 40, "どんな技術にも", INK, 19) + FIRST.map((text, i) => fade(ease(t), card(160, 60 + i * 50, 200, text, INK, 40, 18))).join("") },
  { say: "右の4つは、<strong>愛のため</strong>に特に必要です。上から順に見ていきます。", secs: 4, draw: t => split + words(160, 40, "どんな技術にも", INK, 19) + FIRST.map((text, i) => card(160, 60 + i * 50, 200, text, INK, 40, 18)).join("") + words(480, 40, "愛に", RED, 19) + SECOND.map((text, i) => fade(part(t, i * 0.22, i * 0.22 + 0.25), card(480, 60 + i * 50, 200, text, RED, 40, 18))).join("") },
] });

const clinic = x => box(x - 50, 130, 100, 100, INK, "var(--sky)") + stroke(`M${x} 150V186M${x - 18} 168H${x + 18}`, RED, 8);
K.story("#s1", { label: "病院への電話", steps: [
  { say: "ある人が病院に電話します。医者は「今日は<strong>時間がありません</strong>」と答えます。", draw: t => ground + me(150) + under(150, "患者") + clinic(565) + you(400) + under(400, "医者", BLUE) + fade(ease(t), bubble(400, 88, 190, "時間がありません", BLUE)) },
  { say: "その人は言います。「でも先生、うちから病院まで、<strong>たった5分</strong>なんですよ」。ここでクイズです。何がおかしいのでしょうか。", draw: () => ground + me(150) + under(150, "患者") + clinic(565) + you(400) + under(400, "医者", BLUE) + bubble(150, 88, 190, "たった5分ですよ") + ask(275, 170) },
  { say: "近くて時間が節約できるのは、<strong>自分</strong>だけです。この人の世界には、自分しかいません。", secs: 3, draw: t => ground + me(150) + under(150, "患者") + fade(blend(1, 0.12, ease(t)), clinic(565) + you(400) + under(400, "医者", BLUE)) + `<circle cx="150" cy="180" r="${blend(200, 56, ease(t))}" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 7"/>`,
    why: [["ただ、わがままなだけでは？", "わがままな人は、相手の都合を知っていて無視します。この人は、相手に都合があること自体が見えていません（この区別は、このページで足しました）。"], ["自分は大丈夫？", "フロムは、程度は違っても、だれもがこうだと言います。"], ["So", "愛する前に、まず「自分の外に、別の人がいる」と見えなければなりません。"]] },
] });

const wavy = (x, y) => `<path d="M${x - 24} ${y}C${x - 52} ${y - 26} ${x - 6} ${y - 44} ${x - 34} ${y - 70}C${x - 44} ${y - 104} ${x + 40} ${y - 110} ${x + 28} ${y - 74}C${x + 12} ${y - 46} ${x + 50} ${y - 30} ${x + 22} ${y}Z" fill="${SOFT}"/>`;
K.story("#s2", { label: "ゆがんだ鏡と本物", steps: [
  { say: "人は相手を、<strong>ゆがんだ鏡</strong>に映して見ています。鏡をゆがめるのは、自分の望みと、こわさです。", secs: 3, draw: t => ground + me(110) + box(250, 70, 120, 165, INK, "var(--sky)") + fade(ease(t), wavy(310, 226)) + you(520) + under(310, "見えている姿", SOFT) + under(520, "本物", BLUE) },
  { say: "「好きな人のことだけは、ありのままに見る。<strong>ほかの人はどうでもいい</strong>」。ここでクイズです。できるでしょうか。", draw: () => ground + me(110) + you(300) + [395, 475, 555].map(x => wavy(x, 230)).join("") + ask(220, 130) },
  { say: "できません。見る力は1つだけです。<strong>みんな</strong>をありのままに見る練習が、好きな人を見る力になります。", secs: 3, draw: t => ground + me(110) + you(300) + [395, 475, 555].map(x => fade(1 - ease(t), wavy(x, 230)) + fade(ease(t), person(x, FLOOR, SOFT, 0.9))).join(""),
    why: [["何があれば、ゆがみが減る？", "謙虚さです。自分が何でも知っていて、何でもできるという、子どもの夢からさめることです。"], ["「見る力」には名前がある？", "客観的に考える力を、フロムは理性と呼びます。"], ["So", "愛は気持ちの話に見えて、半分は「正しく見る」練習です。"]] },
] });

const CROWD = [80, 125, 170, 215];
K.story("#s3", { label: "2つの信じ方", steps: [
  { say: "「えらい人が言ったから」「みんなが言うから」信じる。フロムはこれを<strong>根拠のない信念</strong>と呼びます。", secs: 3, draw: t => split + ground + CROWD.map((x, i) => fade(part(t, i * 0.15, i * 0.15 + 0.2), person(x, FLOOR, SOFT, 0.7) + stroke(`M${x} 160V130`, SOFT, 2))).join("") + me(265, 0.9) + under(160, "みんなが言うから") + fade(part(t, 0.6, 1), card(150, 84, 190, "これは本当だ", SOFT, 44)) },
  { say: "ここでクイズです。科学者は、証明する前から自分の考えを信じて、何年も実験します。これも、<strong>根拠がない</strong>のでしょうか。", draw: () => split + ground + CROWD.map(x => person(x, FLOOR, SOFT, 0.7)).join("") + me(265, 0.9) + under(160, "みんなが言うから") + card(150, 84, 190, "これは本当だ", SOFT, 44) + me(480) + under(480, "科学者") + ask(570, 150) },
  { say: "いいえ。自分で見て、考えた<strong>経験</strong>から来る信念を、<strong>理にかなった信念</strong>と呼びます。愛に必要なのは、こちらです。", secs: 3, draw: t => split + ground + CROWD.map(x => person(x, FLOOR, SOFT, 0.7)).join("") + me(265, 0.9) + under(160, "みんなが言うから") + under(480, "自分で確かめたから") + many(3, i => fade(part(t, i * 0.2, i * 0.2 + 0.25), box(410, 206 - i * 26, 140, 24, RED, "var(--sky)") + words(480, 223 - i * 26, ["見た", "考えた", "試した"][i], INK, 16))) + me(480, 0.8, blend(230, 152, ease(part(t, 0, 0.6)))),
    why: [["力のある人を信じるのは？", "それは信じているのではなく、従っているだけだと言います。今ある力だけを見て、これから育つものを見ていないからです。"], ["自分を信じるとは？", "気持ちや考えが変わっても、変わらない芯が自分にあると知っていることです。だから約束ができます。"], ["So", "信じることは、考えるのをやめることではありません。考えた先にあるものです。"]] },
] });

const seed = (x, grown, shape) => stroke(`M${x} 230V${230 - 90 * grown}`, BLUE, 6) + (shape === "own" ? [[-26, 60], [24, 74], [0, 96]].map(([dx, h]) => stroke(`M${x} ${230 - (h - 24) * grown}L${x + dx * grown} ${230 - h * grown}`, BLUE, 5) + dot(x + dx * grown, 230 - h * grown, BLUE, 12 * grown)).join("") : `<rect x="${x - 24 * grown}" y="${230 - 118 * grown}" width="${48 * grown}" height="${48 * grown}" fill="${BLUE}"/>`);
K.story("#s4", { label: "種を信じる", steps: [
  { say: "人を信じるとは、その人の中の<strong>種</strong>を信じることでもあります。まだ、だれにも見えません。", draw: t => ground + me(180) + dot(440, 236, BLUE, 8) + fade(ease(t), `<path d="M440 226V120" stroke="${BLUE}" stroke-width="3" stroke-dasharray="4 8" fill="none"/>`) },
  { say: "2人の先生が、子どもを育てています。ここでクイズです。種を<strong>信じている</strong>のは、どちらでしょうか。", secs: 3, draw: t => split + ground + seed(160, ease(t), "mould") + box(130, 108, 60, 60, INK) + seed(480, ease(t), "own") + dot(480, 236, BLUE, 7) + words(160, 60, "型に入れる", INK, 18) + words(480, 60, "水と光をあげる", INK, 18) + ask(320, 60, 44) },
  { say: "右です。可能性を信じて助けるのが<strong>教育</strong>。信じられずに、決まった形を入れるのが<strong>洗脳</strong>だと言います。", secs: 2, draw: t => split + ground + seed(160, 1, "mould") + box(130, 108, 60, 60, INK) + seed(480, 1, "own") + words(160, 60, "洗脳", SOFT, 22) + words(480, 60, "教育", RED, 22) + (t > 0.5 ? ring(480, 168, 82) : ""),
    why: [["2-1の「尊重」と同じ絵？", "はい。相手を自分の形にしないことが尊重でした。その下には、相手の種への信頼があります。"], ["人類全体も信じられる？", "フロムは信じます。いい条件があれば、平等と愛の社会を作れるはずだ、と。人がこれまでにしてきたことが、その根拠です。"], ["So", "愛する人は、今の相手だけでなく、これから育つ相手も見ています。"]] },
] });

const banks = stroke("M20 220H240V270M400 270V220H620", INK, 4);
K.story("#s5", { label: "保証のないジャンプ", steps: [
  { say: "多くの人は、<strong>愛されないこと</strong>をこわがります。ここでクイズです。心の奥で本当にこわいのは、何でしょうか。", draw: () => banks + me(180, 1, 218) + you(480, 1, 218) + bubble(180, 76, 210, "愛されなかったら？") + ask(320, 150) },
  { say: "<strong>愛すること</strong>です。愛するには、相手が応えてくれる保証がないのに、先に動かなければなりません。", secs: 3, draw: t => { const p = ease(part(t, 0.2, 0.9)); return banks + you(520, 1, 218) + me(blend(180, 440, p), 1, 218 - 90 * Math.sin(Math.PI * p)); },
    why: [["なぜ、気づかない？", "「愛されない」こわさは意識に出ています。「愛する」こわさは、心の奥に隠れているからです。"], ["こわければ、守ればいいのでは？", "壁を作って閉じこもれば安全です。でもフロムは、それは自分を囚人にすることだと言います。"], ["So", "愛には勇気がいります。命を軽く見る勇気ではなく、大事なものに賭ける勇気です。"]],
    whyPicture: { height: 260, secs: 4, draw: t => split + ground + me(160) + box(110, 120, 100, 112, SOFT) + many(3, i => stroke(`M${135 + i * 25} 120V232`, SOFT, 4)) + under(160, "安全") + me(blend(380, 410, ease(t))) + you(570) + loving(ease(part(t, 0.5, 1)), 8, 438, 542, 175) + under(490, "勇気", RED) } },
  { say: "練習は、小さなことから始まります。いつ、どこで<strong>足がすくむか</strong>に、まず気づくことです。", secs: 3, draw: t => ground + many(4, i => box(200 + i * 100, 230 - (i + 1) * 16, 60, (i + 1) * 16, SOFT, "var(--sky)")) + me(blend(90, 150, ease(t))) + (t > 0.7 ? ring(230, 214, 34) : "") + fade(part(t, 0.7, 1), words(230, 160, "ここ", RED, 20)) },
] });

const LAMPS = ["仕事", "食事", "会話", "愛"];
const lamps = lit => LAMPS.map((text, i) => { const x = 110 + i * 140; const on = lit(i); return fade(on, `<circle cx="${x}" cy="120" r="54" fill="${RED}" opacity=".2"/>`) + `<circle cx="${x}" cy="120" r="30" fill="var(--sky)" stroke="${on > 0.5 ? RED : SOFT}" stroke-width="4"/>` + stroke(`M${x - 11} 150V164H${x + 11}V150`, SOFT, 4) + words(x, 210, text, INK, 20); }).join("");
K.story("#s6", { label: "生活の4つの明かり", steps: [
  { say: "明かりは、心が<strong>目をさましている</strong>しるしです。仕事も食事も会話も、半分眠ったまますませる人がいます。", draw: () => lamps(() => 0) },
  { say: "ここでクイズです。「愛」の明かりだけを、<strong>つける</strong>ことはできるでしょうか。", draw: () => lamps(() => 0) + ask(530, 60, 40) },
  { say: "できません。<strong>電気は1本</strong>でつながっています。ほかのところで眠っている人は、愛でも眠ってしまいます。", secs: 4, draw: t => stroke("M110 240H530M110 240V222M250 240V222M390 240V222M530 240V222", ease(t) > 0.3 ? RED : SOFT, 4) + lamps(i => ease(part(t, 0.2 + i * 0.12, 0.45 + i * 0.12))),
    why: [["家族は愛し、仕事では冷たい、は無理？", "フロムは、愛に分業はないと言います。知らない人を愛せなければ、身内も愛せない。2-3の友愛と同じ考えです。"], ["いつも緊張していろ、ということ？", "いいえ。目と耳を使い、退屈しないこと、相手を退屈させないことです。"], ["So", "愛の練習は、愛の時間だけではなく、1日の全部が練習です。"]] },
] });

const apple = (x, y, colour) => dot(x, y, colour, 14) + stroke(`M${x} ${y - 14}q2 -9 9 -11`, SOFT, 3);
K.story("#s7", { label: "公平な交換と愛", steps: [
  { say: "1つもらったら、だまさずに1つ返します。これが<strong>公平</strong>です。", secs: 4, draw: t => ground + me(170) + you(470) + apple(blend(205, 435, ease(part(t, 0, 0.5))), 160, INK) + apple(blend(435, 205, ease(part(t, 0.5, 1))), 195, BLUE) },
  { say: "ここでクイズです。相手がくれた分だけ、同じだけ返す。これは<strong>愛</strong>でしょうか。", draw: () => ground + me(170) + you(470) + apple(205, 195, BLUE) + apple(435, 160, INK) + ask(320, 170) },
  { say: "公平は大事ですが、愛とは<strong>別のもの</strong>です。公平なふたりは、離れたままでも交換できます。", secs: 3, draw: t => split + ground + me(70) + you(250) + wall(160, FLOOR, 5) + under(160, "公平") + me(blend(400, 445, ease(t))) + you(blend(560, 515, ease(t))) + under(480, "愛", RED) + fade(part(t, 0.6, 1), heart(480, 175, 0.9)),
    why: [["公平は、悪いこと？", "いいえ。力やうそで取るより、ずっといい。フロムは、資本主義の社会がした大きな貢献だと認めています。"], ["何が足りない？", "相手への責任と、「この人と自分は1つだ」という感じです。"], ["So", "「私はこれだけしたのに」と数えているとき、それは公平の計算で、愛の話ではありません。"]] },
] });

const machine = (x, y) => box(x - 110, y - 50, 220, 50, SOFT, "var(--sky)") + [-60, 0, 60].map(dx => `<circle cx="${x + dx}" cy="${y - 25}" r="14" fill="none" stroke="${SOFT}" stroke-width="5"/>`).join("");
const trio = y => [250, 320, 390].map((x, i) => person(x, y, i === 1 ? INK : SOFT, 0.85)).join("");
K.story("#s8", { label: "経済と人の上下", steps: [
  { say: "愛を動かす力と、市場を動かす力は、<strong>合いません</strong>。ここでクイズです。では、この社会で愛の練習をするのは無理でしょうか。", draw: () => card(180, 100, 200, "もっと得をしたい", SOFT, 60, 19) + card(460, 100, 200, "あげたい", RED, 60, 19) + ask(320, 145, 44) },
  { say: "無理ではありません。今の社会にも、<strong>すきま</strong>があります。先生も、農家も、働く人も、仕事をやめずに練習できます。", secs: 3, draw: t => many(40, i => { const row = Math.floor(i / 10), column = i % 10, open = [14, 23, 27].includes(i); return box(70 + column * 50, 50 + row * 46, 46, 42, open ? RED : SOFT, open ? "none" : "var(--sky)") + (open ? fade(ease(t), heart(93 + column * 50, 71 + row * 46, 0.8)) : ""); }) },
  { say: "でも、それは例外の人たちです。愛がみんなのものになるには、<strong>上下</strong>を変えなければならない、とフロムは言います。", secs: 4, draw: t => { const p = ease(part(t, 0.25, 0.8)); return machine(320, blend(120, 235, p)) + trio(blend(235, 180, p)) + words(320, 268, p > 0.5 ? "経済が、人のために" : "人が、経済のために", p > 0.5 ? RED : SOFT, 18); },
    why: [["具体的に、どう変える？", "この本では少ししか書いていない、とフロム自身が言っています。くわしくは別の本に書きました。"], ["ただの理想では？", "愛は、だれの中にもある本当の望みだ、と彼は答えます。それを育てない社会は、長くはつづかない、とまで言います。"], ["So", "愛の可能性を信じることも、人間を見てきた経験にもとづく、理にかなった信念だ。これが、この本の最後のことばです。"]] },
] });

const CHAPTERS = [["一章", "愛は、技術？"], ["二章", "愛とは、何？"], ["三章", "なぜ、少ない？"], ["四章", "どう、練習する？"]];
const ANSWERS = ["学べる技術", "あげる力", "社会という土", "毎日の全部"];
const chapters = (asked, answered) => CHAPTERS.map(([number, question], i) => { const y = 24 + i * 62; return fade(Math.max(0, Math.min(1, asked - i)), words(52, y + 28, number, SOFT, 18) + card(210, y, 220, question, INK, 44, 19)) + fade(Math.max(0, Math.min(1, answered - i)), arrow(328, y + 22, 366, y + 22, RED, 4) + card(490, y, 220, ANSWERS[i], RED, 44, 19)); }).join("");
K.story("#all", { label: "4つの章の問いと答え", height: 290, steps: [
  { say: "この本は、<strong>4つの問い</strong>でできていました。答えを言えるでしょうか。", secs: 4, draw: t => chapters(4 * t, 0) },
  { say: "それぞれの答えを、<strong>ひとこと</strong>にするとこうなります。", secs: 5, draw: t => chapters(4, 4 * t) },
  { say: "フロムの最後の答えは、愛は「どう生きるか」への<strong>ただ1つの健全な答え</strong>だ、というものです。賛成するかどうかは、読んだ人が決めます。", secs: 2, draw: t => fade(blend(1, 0.15, t), chapters(4, 4)) + fade(part(t, 0.3, 0.8), me(270, 1, 200) + you(370, 1, 200) + heart(320, 150, 1.2)) },
] });
}
}});
