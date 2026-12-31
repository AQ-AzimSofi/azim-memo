// Reusable pictures. Each file in this folder adds one pack:
//   addVisuals("name", make, show)
// make(draw) gets everything the earlier packs made and returns new functions that return svg markup.
// show describes each function for the gallery: { name: [what it is for, (draw, t) => markup for a 200 by 120 picture] }.
// Pages use the functions by name, so improving one here improves every page that uses it.
window.VISUALS = [];
window.addVisuals = (name, make, show) => VISUALS.push({ name, make, show });
