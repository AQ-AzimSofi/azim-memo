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
  // A break planted on purpose: a crack with a flag.
  const plantedCrack = (x, y, size = 1) => crack(x, y, size) + `<g transform="translate(${x} ${y}) scale(${size})">${stroke("M-6 -24V-50", INK, 3)}<path d="M-6 -50L18 -42L-6 -34Z" fill="${INK}"/></g>`;
  // Things outside the program. standIn draws the same shape with a dashed line and the tag "stand-in": something that takes its place in a test.
  const outline = standIn => `fill="var(--bg)" stroke="${SOFT}" stroke-width="4" ${standIn ? 'stroke-dasharray="7 6"' : ""}`;
  const standInTag = (x, y, standIn) => standIn ? words(x, y, "stand-in", SOFT, 14) : "";
  const clock = (x, y, hour = 10, standIn = false, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})"><circle r="28" ${outline(standIn)}/>${stroke("M0 0V-19", SOFT, 4)}<path transform="rotate(${hour * 30})" d="M0 0V-13" stroke="${SOFT}" stroke-width="5"/>${standInTag(0, 48, standIn)}</g>`;
  const store = (x, y, standIn = false, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})"><path d="M-28 -20V22Q-28 32 0 32Q28 32 28 22V-20" ${outline(standIn)}/><ellipse cy="-20" rx="28" ry="10" ${outline(standIn)}/>${standInTag(0, 52, standIn)}</g>`;
  const envelope = (x, y, standIn = false, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})"><rect x="-32" y="-22" width="64" height="44" rx="4" ${outline(standIn)}/><path d="M-32 -18L0 6L32 -18" ${outline(standIn).replace("var(--bg)", "none")}/>${standInTag(0, 44, standIn)}</g>`;
  // A place in a wire where what is behind it can be exchanged. open from 0 (joined) to 1 (apart).
  const socket = (x, y, open = 1) => stroke(`M${x - 8 - 10 * open} ${y - 13}h10v26h-10`, INK, 4) + stroke(`M${x + 8 + 10 * open} ${y - 7}h-10M${x + 8 + 10 * open} ${y + 7}h-10M${x + 8 + 10 * open} ${y - 13}v26`, INK, 4);
  // Where an expected value came from: "promise" is the rule sheet, "today" is what the program does now.
  const originTag = (x, y, text, w = 24 + 9 * text.length) => `<path d="M${x - w / 2} ${y}l10 -13h${w - 10}v26h${10 - w}Z" fill="var(--bg)" stroke="${INK}" stroke-width="2"/>` + words(x + 4, y + 5, text, INK, 14);
  // The four shapes of the course in one row, for the first step of a page. 640 wide, 96 high.
  const fourShapes = (y = 50) => codeBlock(90, y, "", 90, 50) + words(90, y + 52, "program", BLUE, 15) + codeBlock(240, y, "", 90, 50) + crack(240, y, 0.8) + words(240, y + 52, "bug", INK, 15) + probe(390, y - 22, y + 24, "off") + words(390, y + 52, "test", GOLD, 15) + lamp(510, y, "pass") + lamp(570, y, "fail") + words(510, y + 52, "agrees", INK, 15) + words(570, y + 52, "differs", INK, 15);
  return { codeBlock, crack, plantedCrack, lamp, probe, pill, caseNote, clock, store, envelope, socket, originTag, fourShapes };
}, {
  codeBlock: ["The program customers use", d => d.codeBlock(100, 60, "fee()")],
  crack: ["A bug in it", d => d.codeBlock(100, 60, "") + d.crack(100, 60)],
  lamp: ["What a test says: not run, passes, fails", d => d.lamp(45, 60) + d.lamp(100, 60, "pass") + d.lamp(155, 60, "fail")],
  probe: ["A test: the rod shows which place it touches", (d, t) => d.codeBlock(100, 85, "", 130, 50) + d.probe(70, 25, 70, t > 0.3 ? "pass" : "off") + d.probe(130, 25, 70, t > 0.6 ? "fail" : "off")],
  pill: ["A value that travels", (d, t) => d.stroke("M20 60H180", d.LINE, 3) + d.pill(d.blend(45, 155, t), 60, "220")],
  plantedCrack: ["A break planted on purpose", d => d.codeBlock(100, 75, "") + d.plantedCrack(100, 75)],
  clock: ["The clock, and its stand-in", d => d.clock(60, 50) + d.clock(140, 50, 10, true)],
  store: ["The database, and its stand-in", d => d.store(60, 50) + d.store(140, 50, true)],
  envelope: ["Mail, and its stand-in", d => d.envelope(60, 50) + d.envelope(140, 50, true)],
  socket: ["A place where something can be exchanged", (d, t) => d.stroke("M20 60H80M120 60H180", d.LINE, 4) + d.socket(100, 60, t)],
  originTag: ["Where an expected value came from", d => d.originTag(100, 40, "promise") + d.originTag(100, 84, "today")],
  fourShapes: ["The shapes of the testing course", d => `<g transform="translate(0 30) scale(.31)">${d.fourShapes()}</g>`],
  caseNote: ["What goes in, what we want, what came out", (d, t) => d.caseNote(100, 2, [["in", "0"], ["want", "110"], ["got", "0"]], 1 + Math.floor(t * 2.9), 150)],
});
