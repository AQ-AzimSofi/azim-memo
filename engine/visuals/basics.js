// Colours, timing and plain shapes. Times run from 0 to 1.
addVisuals("basics", draw => {
  const RED = "var(--red)", BLUE = "var(--blue)", GOLD = "var(--gold)", GREEN = "var(--green)", INK = "var(--ink)", SOFT = "var(--soft)", LINE = "var(--line)";
  const part = (t, from, to) => Math.max(0, Math.min(1, (t - from) / (to - from)));
  const ease = t => t * t * (3 - 2 * t);
  const blend = (a, b, t) => a + (b - a) * t;
  const noise = seed => { const v = Math.sin(seed * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  const jitter = (i, size) => (noise(i) - 0.5) * size;
  const rad = degrees => degrees * Math.PI / 180;
  const words = (x, y, text, colour = INK, size = 16, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${colour};font-size:${size}px">${text}</text>`;
  const dot = (x, y, colour, r = 4, opacity = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}" opacity="${opacity}"/>`;
  const stroke = (d, colour = INK, width = 2, dash = "") => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
  const box = (x, y, w, h, colour = INK, fill = "none") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${colour}" stroke-width="2"/>`;
  const fade = (opacity, markup) => `<g opacity="${opacity}">${markup}</g>`;
  const many = (n, make) => Array.from({ length: n }, (_, i) => make(i)).join("");
  return { RED, BLUE, GOLD, GREEN, INK, SOFT, LINE, part, ease, blend, noise, jitter, rad, words, dot, stroke, box, fade, many };
}, {
  part: ["Turns a slice of the time into its own 0 to 1: part(t, from, to)", (d, t) => d.stroke("M20 60H180", d.LINE, 3) + d.dot(d.blend(20, 180, d.part(t, 0.3, 0.7)), 60, d.RED, 9)],
  ease: ["Starts and stops gently instead of at full speed", (d, t) => d.dot(d.blend(20, 180, t), 40, d.SOFT, 8) + d.dot(d.blend(20, 180, d.ease(t)), 85, d.RED, 8)],
  noise: ["The same random-looking number for the same seed, so a picture does not flicker", d => d.many(40, i => d.dot(20 + 160 * d.noise(i), 15 + 90 * d.noise(i + 90), d.BLUE))],
  words: ["A label. Translated automatically", d => d.words(100, 68, "so", d.INK, 24)],
  box: ["A machine or a container", d => d.box(55, 30, 90, 60)],
  fade: ["Shows markup at an opacity from 0 to 1", (d, t) => d.fade(t, d.dot(100, 60, d.GOLD, 28))],
});
