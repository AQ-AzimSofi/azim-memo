addLesson("1-0", {
html: "<p class=\"lead\">Press <strong>Animate</strong> to play a picture. When a scene asks you something, guess first.</p>\n\n<h2>1. How far does paper go?</h2>\n<figure id=\"s1\"></figure>\n<div class=\"eq\"><div>\\[ 0.1\\,\\text{mm}\\times 2^{42}\\approx 440{,}000\\,\\text{km} \\]</div><small>42 folds</small></div>\n<p class=\"aloud\">\"Start with one sheet, and double it 42 times.\"</p>",
ja: {"Press <strong>Animate</strong> to play a picture. When a scene asks you something, guess first.":"<strong>動かす</strong>を押すと絵が動きます。クイズが出たら、先に自分で考えてみてください。","1. How far does paper go?":"1. 紙はどこまで届く？","42 folds":"42回折る","\"Start with one sheet, and double it 42 times.\"":"「1枚から始めて、42回、2倍にする。」","A folded sheet of paper grows until it passes the Moon":"折った紙が厚くなり、月を越える","Fold a sheet of paper. Each fold doubles its thickness.":"紙を折ります。1回折るたびに、厚さは2倍になります。","Quiz: how many folds until it reaches the Moon?":"ここでクイズです。何回折ったら、月に届くでしょうか。","<strong>42.</strong> At 41 it is a little over half way.":"<strong>42回です。</strong>41回では、まだ半分を少し過ぎたところです。","Earth":"地球","Moon":"月","add one sheet each time":"1枚ずつ足す","double each time":"毎回2倍にする","What would we expect?":"普通はどう考える？","Each fold adds a little, so the Moon needs countless folds.":"1回で少ししか厚くならないので、月までは数えきれないほど折ることになりそうです。","What really happens?":"実際は？","Each fold adds as much as everything before it.":"1回折るだけで、それまでの厚さと同じ分が増えます。","the last fold alone covers half of the distance.":"最後の1回だけで、距離の半分くらいを進みます。"},
run(root, K) {
{
const { RED, BLUE, GOLD, INK, SOFT, words, dot, stroke, box, many, part, blend, cross, ring } = K.draw;
const MOON_KM = 384400, SHEET_KM = 1e-7;
const thickness = folds => SHEET_KM * 2 ** folds;
const FLOOR = 240, TOP = 50;
const sky = dot(320, FLOOR + 10, BLUE, 14) + dot(320, TOP, SOFT, 9) + words(345, FLOOR + 14, "Earth", INK, 16, "start") + words(345, TOP + 6, "Moon", INK, 16, "start");
const heightOf = folds => Math.min(1.05, thickness(folds) / MOON_KM) * (FLOOR - TOP);
const tower = folds => stroke(`M320 ${FLOOR}V${FLOOR - heightOf(folds)}`, RED, 8) + words(120, 150, `2<tspan dy="-10" font-size="18">${folds}</tspan>`, RED, 34);
const stack = folds => many(2 ** folds, i => box(240, 200 - i * 9, 160, 7, INK, "var(--sky)"));
const bars = (x, title, heightAt, colour) => words(x + 110, 34, title, INK, 16) + many(8, i => `<rect x="${x + i * 27}" y="${220 - heightAt(i)}" width="20" height="${heightAt(i)}" fill="${colour}"/>`);
const whyDoubling = t => bars(50, "add one sheet each time", i => 1.3 * (i + 1), GOLD) + (t > 0.3 ? bars(350, "double each time", i => 2 ** i * part(t, 0.3, 0.7), RED) : "")
  + (t > 0.8 ? cross(50, 60, 210, 165) + ring(549, 156, 72) : "");

K.story("#s1", { label: "A folded sheet of paper grows until it passes the Moon", steps: [
  { say: "Fold a sheet of paper. Each fold doubles its thickness.", secs: 4, draw: t => stack(Math.floor(blend(0, 4.99, t))) },
  { say: "Quiz: how many folds until it reaches the Moon?", draw: () => sky + words(120, 150, "?", RED, 60) },
  { say: "<strong>42.</strong> At 41 it is a little over half way.", secs: 6, draw: t => sky + tower(Math.floor(blend(30, 42.99, t))),
    why: [["What would we expect?", "Each fold adds a little, so the Moon needs countless folds."], ["What really happens?", "Each fold adds as much as everything before it."], ["So", "the last fold alone covers half of the distance."]],
    whyPicture: { height: 280, secs: 5, draw: whyDoubling } },
] });
}
}});
