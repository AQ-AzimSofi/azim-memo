// The one script a page includes. Order matters: each part uses the ones before it.
// A subject page has subject.js, macros.js and outline.js beside it. data-parts="kit" leaves out the course player.
{
  const { src, dataset } = document.currentScript;
  const engine = src.slice(0, src.lastIndexOf("/"));
  const visuals = ["basics", "reasoning", "arrows", "magnets", "space", "people", "stage"].map(name => `${engine}/visuals/${name}.js`);
  const kit = [`${engine}/vendor/katex.min.js`, `${engine}/vendor/auto-render.min.js`, ...(window.SUBJECT ? [] : ["subject.js", "macros.js"]), `${engine}/lang.js`, `${engine}/visuals/registry.js`, ...visuals, `${engine}/kit.js`];
  const player = ["outline.js", "sections.js", `${engine}/narration.js`, `${engine}/app.js`];
  document.write([...kit, ...(dataset.parts === "kit" ? [] : player)].map(file => `<script src="${file}"><\/script>`).join(""));
}
