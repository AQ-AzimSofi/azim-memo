// People, what they feel, and what stands between them. A person's feet are at (x, y).
addVisuals("people", draw => {
  const { RED, BLUE, INK, SOFT, stroke, dot, box, many } = draw;
  const person = (x, y, colour = INK, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})">` + dot(0, -74, colour, 13) + `<path d="M-17 -26V-42Q-17 -57 0 -57Q17 -57 17 -42V-26Z" fill="${colour}"/>` + stroke("M-8 -28V0M8 -28V0", colour, 9) + "</g>";
  const heart = (x, y, size = 1, colour = RED, opacity = 1) => `<path transform="translate(${x} ${y}) scale(${size})" d="M0 14C-26 -4 -14 -22 0 -10C14 -22 26 -4 0 14Z" fill="${colour}" opacity="${opacity}"/>`;
  // rows of bricks, from the ground up; a fraction leaves the top row half faded
  const wall = (x, y, rows, colour = SOFT) => many(Math.ceil(rows), i => `<g opacity="${Math.min(1, rows - i)}">${box(x - 11, y - 14 * (i + 1), 22, 12, colour, "var(--sky)")}</g>`);
  const book = (x, y, colour = BLUE, w = 54) => box(x - w / 2, y - 13, w, 13, colour, "var(--sky)") + stroke(`M${x - w / 2 + 8} ${y - 12}V${y - 1}`, colour, 3);
  return { person, heart, wall, book };
}, {
  person: ["Somebody. Colour says who", d => d.person(70, 105, d.INK) + d.person(130, 105, d.BLUE)],
  heart: ["A feeling, with a size", (d, t) => d.heart(100, 62, 1 + 1.5 * t)],
  wall: ["What keeps two people apart", (d, t) => d.person(50, 110, d.INK) + d.wall(100, 110, 6 * (1 - t)) + d.person(150, 110, d.BLUE)],
  book: ["Knowledge that can be piled up", (d, t) => d.many(Math.floor(1 + 5 * t), i => d.book(100, 105 - 15 * i))],
});
