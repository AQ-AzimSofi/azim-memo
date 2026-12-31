// How a conclusion is reached: the idea that fails, the one that stays, and the chain of a whole chapter.
addVisuals("reasoning", draw => {
  const { RED, INK, SOFT, LINE, arrow, stroke, box, words, fade } = draw;
  const cross = (x, y, w, h) => stroke(`M${x} ${y}L${x + w} ${y + h}M${x} ${y + h}L${x + w} ${y}`, RED, 5);
  const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${RED}" stroke-width="5"/>`;
  const chain = (links, shown) => links.map(([problem, repair, colour], i) => fade(i < shown ? 1 : i === Math.floor(shown) ? shown % 1 : 0, box(8, 12 + i * 66, 282, 42, LINE) + words(149, 38 + i * 66, problem, INK, 15) + arrow(294, 33 + i * 66, 344, 33 + i * 66, colour, 4) + words(319, 22 + i * 66, "so", colour, 14) + box(350, 12 + i * 66, 282, 42, colour) + words(491, 38 + i * 66, repair, INK, 16) + (i < links.length - 1 ? arrow(491, 56 + i * 66, 200, 76 + i * 66, SOFT, 2) : ""))).join("");
  return { cross, ring, chain };
}, {
  cross: ["An idea that does not survive", (d, t) => d.words(100, 68, "100%?", d.INK, 26) + d.fade(d.part(t, 0.4, 0.6), d.cross(40, 32, 120, 56))],
  ring: ["The conclusion, or the place where it happened", (d, t) => d.words(100, 68, "50%", d.INK, 26) + d.fade(d.part(t, 0.4, 0.6), d.ring(100, 60, 44))],
  chain: ["The last picture of a story: rows of [problem, repair, colour], shown one after another", (d, t) => `<g transform="scale(.31)">${d.chain([["two spots, and answers that vanish", "the state is an arrow", d.RED], ["shadows do not add to 100%", "chance = shadow squared", d.GOLD]], 2 * t)}</g>`],
});
