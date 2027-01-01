// The invented shop of the testing course: it rents umbrellas by the night. One night is 110 yen, and nobody pays for more than five nights.
addVisuals("umbrella-shop", draw => {
  const { BLUE, INK, SOFT, LINE, part, ease, blend, words, dot, stroke, box, fade, many, codeBlock, pill } = draw;
  const LAST_NIGHT = 8, PRICE = 110, LIMIT = 550;
  const umbrella = (x, y, size = 1, colour = SOFT) => `<g transform="translate(${x} ${y}) scale(${size})"><path d="M-30 0A30 30 0 0 1 30 0Q20 -8 10 0Q0 -8 -10 0Q-20 -8 -30 0Z" fill="${colour}"/>${stroke("M0 -30V28Q0 38 9 38Q17 38 17 29", colour, 4)}</g>`;
  const moon = (x, y, size = 1, colour = INK) => `<path transform="translate(${x} ${y}) scale(${size})" d="M4 -14A14 14 0 1 0 13 7A12 12 0 0 1 4 -14Z" fill="${colour}"/>`;
  const sun = (x, y, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})">${dot(0, 0, INK, 9)}${many(8, i => `<path transform="rotate(${45 * i})" d="M0 -13V-19" stroke="${INK}" stroke-width="3"/>`)}</g>`;
  const shop = (x, y, name = "") => box(x - 60, y - 74, 120, 74, INK, "var(--bg)") + stroke(`M${x - 70} ${y - 74}H${x + 70}`, INK, 8) + umbrella(x - 26, y - 34, 0.6) + umbrella(x + 22, y - 34, 0.6) + (name ? words(x, y - 88, name, INK, 17) : "");
  const street = stroke("M20 232H620", LINE, 3);
  const ruleSheet = (x, y, w = 250, h = 190) => box(x - w / 2, y, w, h, INK, "var(--bg)") + words(x, y + 28, "Rule sheet", INK, 17);

  // Every stay from 0 to 8 nights. A filled circle is a stay that somebody has run; unknown shows a question mark in the others.
  const nightX = (night, from = 64, gap = 64) => from + night * gap;
  const nightLine = (y, lit, unknown = 0) => stroke(`M${nightX(0)} ${y}H${nightX(LAST_NIGHT)}`, LINE, 3) + many(LAST_NIGHT + 1, night => {
    const isLit = lit.includes(night);
    return `<circle cx="${nightX(night)}" cy="${y}" r="20" fill="${isLit ? INK : "var(--bg)"}" stroke="${isLit ? INK : LINE}" stroke-width="3"/>` + (isLit ? moon(nightX(night), y, 0.7, "var(--bg)") : fade(unknown, words(nightX(night), y + 7, "?", SOFT, 20))) + words(nightX(night), y + 46, String(night), INK, 17);
  });

  // The fee graph, 640 by 290: the ring is the fee the sheet wants, the dot is the fee the program gives. Both are functions of the nights.
  const feeX = night => nightX(night, 76, 62);
  const feeY = yen => 236 - yen * 0.21;
  const feeAxes = (marks = [0, PRICE, LIMIT]) => stroke(`M44 20V236H${nightX(LAST_NIGHT) + 34}`, INK, 2) + marks.map(yen => stroke(`M44 ${feeY(yen)}H${nightX(LAST_NIGHT) + 34}`, LINE, 1, "4 5") + words(38, feeY(yen) + 5, String(yen), INK, 13, "end")).join("") + many(LAST_NIGHT + 1, night => words(feeX(night), 258, String(night), INK, 15)) + words(50, 14, "yen", SOFT, 14, "start") + words(620, 282, "nights", SOFT, 14, "end");
  const feeRing = (wanted, night, opacity = 1) => `<circle cx="${feeX(night)}" cy="${feeY(wanted(night))}" r="11" fill="none" stroke="${INK}" stroke-width="3" opacity="${opacity}"/>`;
  const feeDot = (program, night, opacity = 1) => dot(feeX(night), feeY(program(night)), BLUE, 6, opacity);
  const feeGap = (wanted, program, night) => program(night) === wanted(night) ? "" : stroke(`M${feeX(night)} ${feeY(wanted(night)) + (program(night) < wanted(night) ? 11 : -11)}V${feeY(program(night))}`, INK, 3, "4 4");
  const feeCompare = ({ wanted, program, rings = 1, dots = 1, gaps = 1 }) => feeAxes() + many(LAST_NIGHT + 1, night => feeRing(wanted, night, part(rings * (LAST_NIGHT + 1), night, night + 1)) + feeDot(program, night, part(dots * (LAST_NIGHT + 1), night, night + 1)) + fade(gaps, feeGap(wanted, program, night)));
  const feeKey = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${INK}" stroke-width="3"/>` + words(x + 18, y + 5, "sheet", INK, 15, "start") + dot(x + 86, y, BLUE, 6) + words(x + 100, y + 5, "program", BLUE, 15, "start");

  // A number goes into the program on the left, and another comes out on the right.
  const through = ({ t, input, output, x = 320, y = 130, reach = 190, name = "fee()" }) => stroke(`M${x - reach} ${y}H${x + reach}`, LINE, 4) + codeBlock(x, y, name, 130, 84) + (t < 0.5 ? pill(blend(x - reach, x - 92, ease(part(t, 0, 0.45))), y, input) : pill(blend(x + 94, x + reach, ease(part(t, 0.55, 1))), y, output));
  return { LAST_NIGHT, umbrella, moon, sun, shop, street, ruleSheet, nightX, nightLine, feeX, feeY, feeAxes, feeRing, feeDot, feeGap, feeCompare, feeKey, through };
}, {
  umbrella: ["What the shop rents out", d => d.umbrella(100, 60, 1.3)],
  moon: ["One night", d => d.moon(100, 60, 2)],
  sun: ["A return on the same day", d => d.sun(100, 60, 1.6)],
  shop: ["The shop", d => d.shop(100, 105)],
  ruleSheet: ["What the shop promised", d => d.ruleSheet(100, 10, 130, 100)],
  nightLine: ["Every stay, and the ones somebody has run", d => d.shrink(0, 40, 0.31, d.nightLine(30, [2], 1))],
  feeCompare: ["The fee wanted and the fee given", (d, t) => d.shrink(0, 10, 0.31, d.feeCompare({ wanted: n => Math.min(Math.max(n, 1) * 110, 550), program: n => Math.min(n * 110, 550), dots: t }))],
  through: ["A value goes in and another comes out", (d, t) => d.shrink(0, 20, 0.31, d.through({ t, input: "2", output: "220" }))],
});
