// Software work with an AI agent: the agent, a page of text, and one fixed icon and colour for each weakness of a language model.
addVisuals("agents", draw => {
  const { INK, SOFT, words, stroke, box, dot, noise, person } = draw;
  const agent = (x, y, size = 1, colour = draw.BLUE) => `<g transform="translate(${x} ${y}) scale(${size})">` + stroke("M0 -44V-30", colour, 4) + dot(0, -48, colour, 6) + box(-38, -30, 76, 60, colour, "var(--sky)") + dot(-15, -6, colour, 7) + dot(15, -6, colour, 7) + stroke("M-14 14H14", colour, 4) + "</g>";
  const doc = (x, y, marks, colour = INK) => box(x - 34, y - 44, 68, 88, colour, "var(--bg)") + marks.map((mark, mark_i) => stroke(`M${x - 24} ${y - 28 + mark_i * 13}h${18 + 30 * noise(mark_i + x)}`, mark, 4)).join("");
  // C1 to C8 are weaknesses of the model; T is a problem of the team around it.
  const WEAK = { C1: "var(--w1)", C2: "var(--w2)", C3: "var(--w3)", C4: "var(--w4)", C5: "var(--w5)", C6: "var(--w6)", C7: "var(--w7)", C8: "var(--w8)", T: SOFT };
  const ICONS = {
    C1: c => `<rect x="-15" y="-13" width="30" height="26" fill="none" stroke="${c}" stroke-width="4"/>` + stroke("M-15 -5H15", c, 3) + dot(20, 8, c, 3) + dot(22, 16, c, 3),
    C2: c => `<circle r="15" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="6 6"/>`,
    C3: c => stroke("M-17 0H-4L14 -12M-4 0L14 12", c, 4) + dot(16, -13, c, 4) + dot(16, 13, c, 4),
    C4: c => `<rect x="-15" y="-15" width="30" height="30" rx="6" fill="none" stroke="${c}" stroke-width="4"/>` + stroke("M-6 -5C-6 -12 7 -12 7 -4C7 1 0 0 0 5", c, 4) + dot(0, 10, c, 2.5),
    C5: c => stroke("M-13 2L-4 11L13 -10", c, 5) + `<circle r="18" fill="none" stroke="${c}" stroke-width="3"/>`,
    C6: c => stroke("M-14 16V-16H14L7 -8L14 0H-14", c, 4) + stroke("M-4 5L16 20M16 5L-4 20", c, 3),
    C7: c => `<rect x="-16" y="-16" width="14" height="14" fill="${c}"/><rect x="2" y="-16" width="14" height="14" fill="${c}"/><rect x="-16" y="2" width="14" height="14" fill="${c}"/><rect x="2" y="2" width="14" height="14" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="4 3"/>`,
    C8: c => `<rect x="-17" y="4" width="10" height="12" fill="${c}"/><rect x="-5" y="-5" width="10" height="21" fill="${c}"/><rect x="7" y="-17" width="10" height="33" fill="${c}"/>`,
    T: c => person(0, 18, c, 0.5),
  };
  const weak = (id, x, y, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})">${ICONS[id](WEAK[id])}</g>`;
  // icon on the left, name beside it
  const weakName = (id, x, y, name, size = 17) => weak(id, x, y) + words(x + 30, y + 6, name, WEAK[id], size, "start");
  // A why-chain drawn in four rungs: the third rung carries the weakness the chain goes down to.
  const ladder = (t, rungs, ids) => rungs.map(([label, scene], rung_i) => {
    const x = 80 + rung_i * 160, root = rung_i === 2, colour = root ? WEAK[ids[0]] : INK;
    const picture = box(x - 72, 20, 144, 170, root ? colour : draw.LINE, "var(--bg)") + scene(x, 112, draw.ease(draw.part(t, rung_i * 0.22, rung_i * 0.22 + 0.3)))
      + (root ? ids.map((id, id_i) => weak(id, x - 50 + id_i * 36, 44, 0.8)).join("") : "") + words(x, 214, label, colour, 14) + (rung_i < 3 ? draw.arrow(x + 73, 112, x + 87, 112, SOFT, 3) : "");
    return draw.fade(draw.part(t, rung_i * 0.22, rung_i * 0.22 + 0.06), picture);
  }).join("");
  return { agent, doc, WEAK, weak, weakName, ladder };
}, {
  agent: ["An AI coding agent", d => d.agent(100, 66, 1.3)],
  doc: ["A page of text or code", d => d.doc(100, 60, [d.SOFT, d.SOFT, d.SOFT, d.SOFT])],
  weak: ["The fixed icon of each weakness", d => ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"].map((id, id_i) => d.weak(id, 30 + (id_i % 4) * 47, 35 + Math.floor(id_i / 4) * 55)).join("")],
  weakName: ["A weakness with its name", d => d.weakName("C4", 50, 60, "guesses")],
  ladder: ["A drawn why-chain down to one weakness", (d, t) => `<g transform="scale(.31)">${d.ladder(t, [0, 1, 2, 3].map(() => ["", (x, y) => d.agent(x, y)]), ["C2"])}</g>`],
});
