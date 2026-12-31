// Directions and measurements. Up is red, down is gold, right is blue, left is grey.
addVisuals("arrows", draw => {
  const { RED, BLUE, GOLD, INK, SOFT, arrow, stroke, box, words, rad } = draw;
  const COLOUR_OF = { 0: BLUE, 90: RED, "-90": GOLD, 180: SOFT };
  const ray = (x, y, length, degrees, colour, width = 5) => arrow(x, y, x + length * Math.cos(rad(degrees)), y - length * Math.sin(rad(degrees)), colour, width);
  const sweep = (x, y, r, degrees, colour, width = 3) => { const c = r * Math.cos(rad(degrees)), d = r * Math.sin(rad(degrees)); return stroke(`M${x - c} ${y + d}L${x + c} ${y - d}`, colour, width); };
  const pointer = (x, y, degrees) => { const dx = 9 * Math.cos(rad(degrees)), dy = 12 * Math.sin(rad(degrees)); return arrow(x - dx, y + dy, x + dx, y - dy, COLOUR_OF[degrees] ?? INK, 4); };
  const twoWay = (x, y, sideways) => sideways ? arrow(x, y, x + 14, y, INK, 3) + arrow(x, y, x - 14, y, INK, 3) : arrow(x, y, x, y - 14, INK, 3) + arrow(x, y, x, y + 14, INK, 3);
  const meter = (x, y, sideways, colour) => box(x - 28, y - 28, 56, 56, colour, "var(--sky)") + (sideways ? arrow(x, y, x + 20, y, INK, 3) + arrow(x, y, x - 20, y, INK, 3) : arrow(x, y, x, y - 20, INK, 3) + arrow(x, y, x, y + 20, INK, 3));
  const gauge = (x, y, sideways, share, colour) => twoWay(x, y, sideways) + `<rect x="${x + 22}" y="${y - 11}" width="${100 * share}" height="22" fill="${colour}"/><rect x="${x + 22}" y="${y - 11}" width="100" height="22" fill="none" stroke="${INK}" stroke-width="2"/>` + words(x + 72, y - 18, `${Math.round(100 * share)}%`, INK, 15);
  return { ray, sweep, pointer, twoWay, meter, gauge };
}, {
  ray: ["An arrow given by length and angle", (d, t) => d.ray(100, 60, 50, 360 * t, d.INK)],
  sweep: ["A line through a point, at an angle", (d, t) => d.sweep(100, 60, 50, 180 * t, d.BLUE)],
  pointer: ["One small thing with a direction", d => d.pointer(40, 60, 90) + d.pointer(80, 60, -90) + d.pointer(120, 60, 0) + d.pointer(160, 60, 180)],
  meter: ["A machine that measures up or down, or left or right", d => d.meter(55, 60, false, d.INK) + d.meter(145, 60, true, d.INK)],
  gauge: ["A chance, for one of the two measurements", (d, t) => d.gauge(40, 65, false, t, d.RED)],
});
