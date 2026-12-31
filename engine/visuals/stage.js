// The stage of a story about people: the floor, the two of them, what passes between them, and signs to read.
addVisuals("stage", draw => {
  const { RED, BLUE, GOLD, INK, SOFT, LINE, arrow, words, stroke, box, fade, person, part, blend } = draw;
  const FLOOR = 230;
  const ground = stroke(`M20 ${FLOOR + 2}H620`, LINE, 3);
  const under = (x, text, colour = INK, size = 17) => words(x, FLOOR + 26, text, colour, size);
  const ask = (x, y, size = 56, colour = INK) => words(x, y, "？", colour, size);
  const me = (x = 170, size = 1, y = FLOOR) => person(x, y, INK, size);
  const you = (x = 470, size = 1, y = FLOOR) => person(x, y, BLUE, size);
  const pair = ground + me() + you() + under(170, "自分") + under(470, "相手", BLUE);
  // from the one who loves to the one who is loved
  const loving = (grown = 1, width = 6, from = 205, to = 435, y = 150) => grown > 0 ? arrow(from, y, blend(from, to, grown), y, RED, width) : "";
  const loved = (grown = 1, width = 6, from = 435, to = 205, y = 195) => grown > 0 ? arrow(from, y, blend(from, to, grown), y, GOLD, width) : "";
  const card = (x, y, w, text, colour = INK, h = 42, size = 16) => box(x - w / 2, y, w, h, colour, "var(--sky)") + words(x, y + h / 2 + size * 0.36, text, colour === SOFT ? SOFT : INK, size);
  const bubble = (x, y, w, text, colour = INK, size = 16) => box(x - w / 2, y, w, 40, colour, "var(--bg)") + stroke(`M${x - 8} ${y + 41}L${x} ${y + 53}L${x + 8} ${y + 41}`, colour, 2) + words(x, y + 26, text, INK, size);
  const round = (x, y, r, text = "", colour = INK, size = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--sky)" stroke="${colour}" stroke-width="4"/>` + (text ? words(x, y + size * 0.36, text, INK, size) : "");
  const shrink = (x, y, size, markup) => `<g transform="translate(${x} ${y}) scale(${size})">${markup}</g>`;
  // the last picture of a page: rows of [belief, answer, colour] under two headings
  const views = (rows, shown, [left, right] = ["思いこみ", "フロムの考え"]) => words(150, 26, left, SOFT, 17) + words(490, 26, right, INK, 17) + rows.map(([belief, answer, colour], i) => {
    const at = part(shown, i, i + 1), y = 42 + i * 60;
    return fade(blend(part(at, 0, 0.3), 0.6, part(at, 0.5, 0.8)), card(150, y, 280, belief, SOFT)) + fade(part(at, 0.4, 0.8), arrow(300, y + 21, 340, y + 21, colour, 4) + card(490, y, 280, answer, colour));
  }).join("");
  return { FLOOR, ground, under, ask, me, you, pair, loving, loved, card, bubble, round, shrink, views };
}, {
  pair: ["The two of them, with their names", d => d.shrink(0, 5, 0.31, d.pair)],
  loving: ["Love going out, from the one who loves", (d, t) => d.shrink(0, 5, 0.31, d.pair + d.loving(t, 10))],
  loved: ["Love coming in", (d, t) => d.shrink(0, 5, 0.31, d.pair + d.loved(t, 10))],
  card: ["A sign to read", d => d.card(100, 40, 120, "理論")],
  bubble: ["What somebody says", d => d.bubble(100, 20, 120, "好き") + d.person(100, 118, d.INK, 0.5)],
  round: ["An idea or a group", d => d.round(100, 60, 42, "愛", d.RED)],
  views: ["The last picture of a page: what many believe, and what the book answers", (d, t) => d.shrink(0, 20, 0.31, d.views([["愛は落ちるもの", "愛は技術", d.INK], ["愛されたい", "愛する", d.RED]], 2 * t))],
});
