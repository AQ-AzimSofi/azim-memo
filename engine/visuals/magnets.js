// Magnets.
addVisuals("magnets", draw => {
  const { INK, rad, words, box } = draw;
  const poles = (x, w) => `<path d="M${x} 40H${x + w}V70L${x + w / 2} 98L${x} 70Z" fill="var(--sky)" stroke="${INK}" stroke-width="2"/>` + box(x, 192, w, 36, INK, "var(--sky)");
  const barMagnet = (x, y, degrees, size = 60) => {
    const dx = size * 0.27 * Math.cos(rad(degrees)), dy = size * 0.27 * Math.sin(rad(degrees)), h = size * 0.34;
    const letter = (at, down, name) => size < 40 ? "" : words(at, down + size * 0.09, name, "#fff", size * 0.26);
    return `<g transform="translate(${x} ${y}) rotate(${-degrees})"><rect x="0" y="${-h / 2}" width="${size / 2}" height="${h}" fill="#c1121f"/><rect x="${-size / 2}" y="${-h / 2}" width="${size / 2}" height="${h}" fill="#0b4f8a"/></g>` + letter(x + dx, y - dy, "N") + letter(x - dx, y + dy, "S");
  };
  return { poles, barMagnet };
}, {
  barMagnet: ["A magnet with N and S, at an angle", (d, t) => d.barMagnet(100, 60, 360 * t, 90)],
  poles: ["A big magnet, stronger near its pointed side. Fixed height, for a 640 by 280 picture", d => `<g transform="scale(.5)">${d.poles(155, 90)}</g>`],
});
