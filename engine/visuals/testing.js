// Code and its tests. The blue block is the program customers use; a gold rod with a lamp is a test that touches it.
addVisuals("testing", draw => {
  const { BLUE, GOLD, GREEN, RED, INK, SOFT, LINE, words, stroke, dot, box } = draw;
  const codeBlock = (x, y, name = "", w = 120, h = 76) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="6" fill="var(--sky)" stroke="${BLUE}" stroke-width="4"/>` + words(x, y + 7, name, BLUE, 20);
  const crack = (x, y, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})">${stroke("M-6 -24L5 -9L-5 2L7 13L-2 26", INK, 5)}</g>`;
  const LAMPS = { off: [LINE, "M0 0"], pass: [GREEN, "M-7 0L-2 6L7 -6"], fail: [RED, "M0 -8V2M0 6V8"] };
  const lamp = (x, y, state = "off", r = 15) => {
    const [colour, sign] = LAMPS[state];
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${state === "off" ? "var(--bg)" : colour}" stroke="${colour}" stroke-width="3"/><g transform="translate(${x} ${y}) scale(${r / 15})">${stroke(sign, "var(--bg)", 4)}</g>`;
  };
  // The lamp stands at (x, y). The rod goes down to the place it touches.
  const probe = (x, y, touchY, state) => stroke(`M${x} ${y + 15}V${touchY}`, GOLD, 5) + dot(x, touchY, GOLD, 6) + lamp(x, y, state);
  const pill = (x, y, text, colour = INK, w = 30 + 10 * text.length) => `<rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="17" fill="var(--bg)" stroke="${colour}" stroke-width="3"/>` + words(x, y + 6, text, INK, 18);
  // A test as a note: what goes in, what we want, what came out.
  const caseNote = (x, y, rows, shown = rows.length, w = 200) => box(x - w / 2, y, w, 16 + 40 * rows.length, SOFT, "var(--bg)") + rows.map(([name, value], i) => i < shown ? words(x - w / 2 + 14, y + 34 + i * 40, name, SOFT, 16, "start") + words(x + w / 2 - 14, y + 34 + i * 40, value, INK, 20, "end") : "").join("");
  return { codeBlock, crack, lamp, probe, pill, caseNote };
}, {
  codeBlock: ["The program customers use", d => d.codeBlock(100, 60, "fee()")],
  crack: ["A bug in it", d => d.codeBlock(100, 60, "") + d.crack(100, 60)],
  lamp: ["What a test says: not run, passes, fails", d => d.lamp(45, 60) + d.lamp(100, 60, "pass") + d.lamp(155, 60, "fail")],
  probe: ["A test: the rod shows which place it touches", (d, t) => d.codeBlock(100, 85, "", 130, 50) + d.probe(70, 25, 70, t > 0.3 ? "pass" : "off") + d.probe(130, 25, 70, t > 0.6 ? "fail" : "off")],
  pill: ["A value that travels", (d, t) => d.stroke("M20 60H180", d.LINE, 3) + d.pill(d.blend(45, 155, t), 60, "220")],
  caseNote: ["What goes in, what we want, what came out", (d, t) => d.caseNote(100, 2, [["in", "0"], ["want", "110"], ["got", "0"]], 1 + Math.floor(t * 2.9), 150)],
});
