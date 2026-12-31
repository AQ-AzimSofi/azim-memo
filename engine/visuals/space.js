// Three-dimensional space in real perspective: near things are bigger and thicker.
// A point is [right, up, front], each from -1 to 1. view() makes the camera: yaw walks around, pitch looks from above, in degrees.
addVisuals("space", draw => {
  const { RED, BLUE, GREEN, INK, LINE, rad, words, stroke, fade, many } = draw;
  const EYE = 3.4;
  const view = ({ x = 320, y = 155, size = 112, yaw = 32, pitch = 24 } = {}) => ([right, up, front]) => {
    const across = right * Math.cos(rad(yaw)) - front * Math.sin(rad(yaw)), toward = right * Math.sin(rad(yaw)) + front * Math.cos(rad(yaw));
    const near = EYE / (EYE - toward * Math.cos(rad(pitch)) - up * Math.sin(rad(pitch)));
    return { x: x + size * across * near, y: y - size * (up * Math.cos(rad(pitch)) - toward * Math.sin(rad(pitch))) * near, near };
  };
  const taper = (a, b, widthA, widthB, colour) => {
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = (a.y - b.y) / length / 2, ny = (b.x - a.x) / length / 2;
    return `<path d="M${a.x + nx * widthA} ${a.y + ny * widthA}L${b.x + nx * widthB} ${b.y + ny * widthB}L${b.x - nx * widthB} ${b.y - ny * widthB}L${a.x - nx * widthA} ${a.y - ny * widthA}Z" fill="${colour}"/>`;
  };
  const thickness = (point, width) => width * point.near ** 3;
  const rod = (see, from, to, colour, width = 4) => { const a = see(from), b = see(to); return taper(a, b, thickness(a, width), thickness(b, width), colour) + `<circle cx="${b.x}" cy="${b.y}" r="${thickness(b, width) / 2}" fill="${colour}"/>`; };
  const spaceArrow = (see, tip, colour = INK, width = 7) => {
    const start = see([0, 0, 0]), end = see(tip), neck = see(tip.map(value => value * 0.7));
    return `<circle cx="${start.x}" cy="${start.y}" r="${width}" fill="${colour}"/>` + taper(start, neck, thickness(start, width), thickness(neck, width), colour) + taper(neck, end, thickness(neck, width * 3), 0, colour)
      + `<circle cx="${neck.x}" cy="${neck.y}" r="${thickness(neck, width) / 2}" fill="${colour}"/>`;
  };
  const ground = see => { const at = (right, front) => { const point = see([right, 0, front]); return `${point.x} ${point.y}`; };
    return `<path d="M${at(-1, -1)}L${at(1, -1)}L${at(1, 1)}L${at(-1, 1)}Z" fill="var(--sky)" opacity=".85"/>` + many(9, i => { const k = i / 4 - 1; return stroke(`M${at(k, -1)}L${at(k, 1)}M${at(-1, k)}L${at(1, k)}`, LINE, 1); }); };
  const label = (see, point, text, colour) => { const { x, y, near } = see(point); return words(x, y + 6, text, colour, 17 * near); };
  // The six directions around a point, with the ground they stand on. depth fades the third pair and the ground in.
  const sixWays = (see, depth = 1) => rod(see, [0, 0, 0], [0, -1, 0], RED) + label(see, [0, -1.2, 0], "down", RED) + fade(depth, ground(see) + rod(see, [0, 0, 0], [0, 0, -1], GREEN) + label(see, [0, 0, -1.25], "back", GREEN))
    + rod(see, [0, 0, 0], [-1, 0, 0], BLUE) + rod(see, [0, 0, 0], [1, 0, 0], BLUE) + label(see, [-1.2, 0, 0], "left", BLUE) + label(see, [1.2, 0, 0], "right", BLUE) + rod(see, [0, 0, 0], [0, 1, 0], RED) + label(see, [0, 1.15, 0], "up", RED)
    + fade(depth, rod(see, [0, 0, 0], [0, 0, 1], GREEN) + label(see, [0, 0, 1.2], "front", GREEN));
  return { view, rod, spaceArrow, ground, sixWays };
}, {
  sixWays: ["Up and down, right and left, front and back, seen in perspective", (d, t) => d.sixWays(d.view({ x: 100, y: 62, size: 42, yaw: 20 + 40 * t }))],
  spaceArrow: ["An arrow in space. It grows as it comes toward you", (d, t) => { const see = d.view({ x: 100, y: 62, size: 48 }); return d.ground(see) + d.spaceArrow(see, [Math.cos(2 * Math.PI * t), 0.25, Math.sin(2 * Math.PI * t)], d.INK, 5); }],
  rod: ["A straight line in space, thicker where it is nearer", (d, t) => { const see = d.view({ x: 100, y: 62, size: 48, yaw: 360 * t }); return d.ground(see) + d.rod(see, [0, 0, -1], [0, 0, 1], d.GREEN); }],
});
