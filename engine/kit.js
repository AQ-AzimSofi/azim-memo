// Ids inside a picture (gradients, clips) must be unique on the page: a copy that is hidden would paint nothing for the others.
window.withOwnIds = (markup, owner) => markup.replace(/(\sid="|url\(#)/g, `$1${owner}-`);
// Drawing and control helpers handed to every lesson script as K.
window.makeKit = (root, onLeave) => {
  const NS = "http://www.w3.org/2000/svg";
  const find = target => (typeof target === "string" ? root.querySelector(target) : target);
  const append = (parent, html) => {
    find(parent).insertAdjacentHTML("beforeend", html);
    return find(parent).lastElementChild;
  };
  const controls = parent => {
    const host = find(parent);
    return host.querySelector(":scope > .controls") || append(host, '<div class="controls"></div>');
  };
  const slider = (parent, options, onInput) => {
    const { label, min, max, step = 1, value, format = v => v } = options;
    const wrap = append(controls(parent), `<label>${Lang.both(label)}: <strong></strong><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`);
    const input = wrap.querySelector("input");
    const show = () => { wrap.querySelector("strong").textContent = format(+input.value); };
    input.addEventListener("input", () => { show(); onInput(+input.value); });
    show();
    return { get value() { return +input.value; }, set(v) { input.value = v; show(); onInput(+input.value); } };
  };
  const button = (parent, label, onClick) => {
    const element = append(controls(parent), `<button type="button">${Lang.both(label)}</button>`);
    element.addEventListener("click", () => onClick(element));
    return element;
  };
  const arrow = (x1, y1, x2, y2, colour = "var(--ink)", width = 4) => {
    const length = Math.hypot(x2 - x1, y2 - y1);
    if (length < 1.5) return `<circle cx="${x1}" cy="${y1}" r="${width}" fill="${colour}"/>`;
    const head = Math.min(width * 3.2, length * 0.6);
    const ux = (x2 - x1) / length, uy = (y2 - y1) / length;
    const bx = x2 - ux * head, by = y2 - uy * head, w = head * 0.5;
    return `<path d="M${x1} ${y1}L${bx} ${by}" stroke="${colour}" stroke-width="${width}" fill="none"/><path d="M${x2} ${y2}L${bx - uy * w} ${by + ux * w}L${bx + uy * w} ${by - ux * w}Z" fill="${colour}"/>`;
  };
  const svg = (parent, width, height, label) => {
    const element = document.createElementNS(NS, "svg");
    element.setAttribute("viewBox", `0 0 ${width} ${height}`);
    element.setAttribute("role", "img");
    element.setAttribute("aria-label", label);
    const host = find(parent);
    host.insertBefore(element, host.querySelector(":scope > .controls, :scope > .readout, :scope > figcaption, :scope > .cover"));
    return element;
  };
  const plot = (parent, options) => {
    const { x, y, xlabel = "", ylabel = "", height = 300, label = `${ylabel} against ${xlabel}` } = options;
    const width = Math.max(320, Math.min(760, find(parent).clientWidth || 700));
    const box = { left: 52, right: width - 14, top: 30, bottom: height - 42 };
    const element = svg(parent, width, height, label);
    const px = v => box.left + ((v - x[0]) / (x[1] - x[0])) * (box.right - box.left);
    const py = v => box.bottom - ((v - y[0]) / (y[1] - y[0])) * (box.bottom - box.top);
    const ticks = ([low, high]) => {
      const raw = (high - low) / 5, power = 10 ** Math.floor(Math.log10(raw));
      const step = [1, 2, 5, 10].map(m => m * power).find(s => s >= raw);
      const first = Math.ceil(low / step - 1e-9);
      return Array.from({ length: Math.floor(high / step + 1e-9) - first + 1 }, (_, i) => +((first + i) * step).toPrecision(8));
    };
    const zeroX = x[0] <= 0 && x[1] >= 0 ? `<path d="M${px(0)} ${box.top}V${box.bottom}" stroke="var(--line)"/>` : "";
    const zeroY = y[0] <= 0 && y[1] >= 0 ? `<path d="M${box.left} ${py(0)}H${box.right}" stroke="var(--line)"/>` : "";
    const clip = `clip${Math.random().toString(36).slice(2)}`;
    element.innerHTML = Lang.svg(`<defs><clipPath id="${clip}"><rect x="${box.left}" y="${box.top}" width="${box.right - box.left}" height="${box.bottom - box.top}"/></clipPath></defs>${zeroX}${zeroY}<path d="M${box.left} ${box.top}V${box.bottom}H${box.right}" stroke="var(--ink)" fill="none"/>`
      + ticks(x).map(v => `<text x="${px(v)}" y="${box.bottom + 18}" text-anchor="middle" style="font-size:13px">${v}</text>`).join("")
      + ticks(y).map(v => `<text x="${box.left - 7}" y="${py(v) + 4}" text-anchor="end" style="font-size:13px">${v}</text>`).join("")
      + `<text x="${box.right}" y="${height - 4}" text-anchor="end">${xlabel}</text><text x="4" y="17">${ylabel}</text><g clip-path="url(#${clip})"></g><g></g>`);
    const [marks, labels] = [...element.children].slice(-2);
    const trace = points => points.filter(([, v]) => Number.isFinite(v)).map(([a, b], i) => `${i ? "L" : "M"}${px(a).toFixed(1)} ${Math.max(-1e4, Math.min(1e4, py(b))).toFixed(1)}`).join("");
    const sample = source => Array.isArray(source) ? source : Array.from({ length: 401 }, (_, i) => {
      const at = x[0] + ((x[1] - x[0]) * i) / 400;
      return [at, source(at)];
    });
    const api = {
      px, py, element,
      clear() { marks.innerHTML = labels.innerHTML = ""; return api; },
      line(source, colour = "var(--red)", width = 3, dash = "") {
        marks.insertAdjacentHTML("beforeend", `<path d="${trace(sample(source))}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-dasharray="${dash}"/>`);
        return api;
      },
      area(source, colour = "var(--red)") {
        const points = sample(source);
        marks.insertAdjacentHTML("beforeend", `<path d="${trace([[points[0][0], 0], ...points, [points.at(-1)[0], 0]])}Z" fill="${colour}" opacity=".25"/>`);
        return api;
      },
      bars(points, colour = "var(--red)", barWidth = 0.7) {
        marks.insertAdjacentHTML("beforeend", points.map(([a, b]) => `<rect x="${px(a - barWidth / 2)}" width="${px(barWidth) - px(0)}" y="${Math.min(py(0), py(b))}" height="${Math.abs(py(b) - py(0))}" fill="${colour}"/>`).join(""));
        return api;
      },
      dots(points, colour = "var(--ink)", radius = 4) {
        marks.insertAdjacentHTML("beforeend", points.map(([a, b]) => `<circle cx="${px(a)}" cy="${py(b)}" r="${radius}" fill="${colour}"/>`).join(""));
        return api;
      },
      vline(at, colour = "var(--ink)", dash = "5 5") {
        marks.insertAdjacentHTML("beforeend", `<path d="M${px(at)} ${box.top}V${box.bottom}" stroke="${colour}" stroke-width="2" stroke-dasharray="${dash}"/>`);
        return api;
      },
      text(a, b, words, colour = "var(--ink)", anchor = "start") {
        labels.insertAdjacentHTML("beforeend", `<text x="${px(a)}" y="${py(b)}" text-anchor="${anchor}" style="fill:${colour}">${words}</text>`);
        return api;
      },
    };
    return api;
  };
  // Calls draw(seconds) while playing; adds a Play/Pause button. Starts paused if the reader prefers less motion.
  const animate = (parent, draw) => {
    const clock = { seconds: 0, last: 0, frame: 0, playing: false };
    const tick = now => {
      clock.seconds += Math.max(0, Math.min(0.05, (now - clock.last) / 1000));
      clock.last = now;
      draw(clock.seconds);
      if (clock.playing) clock.frame = requestAnimationFrame(tick);
    };
    const toggle = button(parent, "Play", () => setPlaying(!clock.playing));
    const setPlaying = playing => {
      clock.playing = playing;
      toggle.innerHTML = Lang.both(playing ? "Pause" : "Play");
      cancelAnimationFrame(clock.frame);
      clock.last = performance.now();
      if (playing) clock.frame = requestAnimationFrame(tick);
    };
    onLeave(() => setPlaying(false));
    draw(0);
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    return { restart() { clock.seconds = 0; draw(0); setPlaying(true); }, setPlaying };
  };
  // Pictures that come into view play one at a time, in reading order. Nothing starts by itself if the reader prefers less motion.
  const waiting = [], autoplay = { isBusy: false };
  const isOnScreen = element => { const { top, bottom } = element.getBoundingClientRect(); return bottom > 0 && top < innerHeight; };
  const playWaiting = () => {
    if (autoplay.isBusy || !waiting.length) return;
    const { element, play } = waiting.shift();
    if (!isOnScreen(element)) { playWaiting(); return; }
    autoplay.isBusy = true;
    play(() => { autoplay.isBusy = false; playWaiting(); });
  };
  // A caption that asks something. The steps after it stay covered until the reader wants the answer.
  const ASKS = /[?？]["”」』]?(<\/\w+>)*$|(でしょうか|ますか)。(<\/\w+>)*$|クイズです/;
  const PLAY_ICON = '<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4V9H9M4.6 9A6.5 6.5 0 1 1 4 12.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // Where a claim comes from, shown beside it: { from: [source ids], own: true, invented: true }.
  const anchor = (url, words) => `<a href="${url.replace(/"/g, "&quot;")}" target="_blank" rel="noopener">${words}</a>`;
  // A page of a book is written "K 42-43": the letter is a key of SUBJECT.books, { name, pages: [English, Japanese] }.
  const bookPage = id => {
    const [, letter, pages] = id.match(/^([A-Z]) ([\d, -]+)$/) ?? [], book = SUBJECT.books?.[letter];
    if (!book) return null;
    return { url: id, isBook: true, english: `Source: ${book.name}, ${book.pages[0]} ${pages}`, japanese: `出典：${book.name}、${book.pages[1]} ${pages}` };
  };
  const sourceName = id => {
    const page = bookPage(id);
    if (page) return page;
    const source = SUBJECT.sources?.[id];
    if (!source) throw new Error(`no source: ${id}`);
    const { who = source.author.replace(/ \(.*\)$/, ""), whoJa = who, date, url, kind } = source;
    const year = /^undated/.test(date) ? "" : date.match(/\d{4}/)?.[0];
    const isVendor = kind === "vendor";
    return { url, english: `Source: ${who}${isVendor ? " (vendor)" : ""}${year ? `, ${year}` : ""} ↗`, japanese: `出典：${whoJa}${isVendor ? "（ベンダー）" : ""}${year ? `、${year}年` : ""} ↗` };
  };
  // Sources that read the same are numbered, so that it never looks like one line shown twice. The same page is listed once.
  const sourceLines = ids => {
    const named = [...new Map(ids.map(id => sourceName(id)).map(source => [source.url, source])).values()];
    return named.map(source => {
      const same = named.filter(({ english }) => english === source.english);
      const part = same.length > 1 ? `${same.indexOf(source) + 1}/${same.length}` : "";
      const [english, japanese] = [source.english, source.japanese].map(words => part ? words.replace(/ ↗$/, ` (${part}) ↗`) : words);
      return source.isBook ? Lang.pair(english, japanese) : anchor(source.url, Lang.pair(english, japanese));
    });
  };
  const originLines = ({ from = [], own, invented } = {}) => [
    ...(invented ? [["invented", from.length ? Lang.pair("The example is made up", "例は作り話です") : Lang.pair("Made-up example, not a study", "作り話の例です。研究の結果ではありません")]] : []),
    ...sourceLines(from).map(line => ["from", line]),
    ...(own ? [["own", Lang.pair("Our own synthesis, not a study result", "このノートのまとめです。研究の結果ではありません")]] : []),
  ].map(([mark, line]) => `<span class="origin" data-mark="${mark}">${line}</span>`).join("");
  // For text that is not a story step: <p data-from="id id" data-own data-invented>.
  const origins = () => root.querySelectorAll("[data-from],[data-own],[data-invented]").forEach(element => {
    const { from, own, invented } = element.dataset;
    element.insertAdjacentHTML("beforeend", originLines({ from: from?.split(" "), own: own !== undefined, invented: invented !== undefined }));
  });
  // An animated scene: every step has its own picture, side by side. Each step: { say, draw(t) returning svg markup for t from 0 to 1, secs, why }.
  // from, own and invented say where the caption comes from; whyOrigin does the same for the reasons.
  // why is optional: [question, answer] rows behind a Why? button, ending with ["So", conclusion].
  // whyPicture { height, secs, draw } is the same reasoning drawn; the rows then sit behind "In words".
  const story = (parent, { label, steps, height = 280 }) => {
    const host = find(parent);
    host.classList.add("story");
    steps.forEach(({ whyPicture }) => { if (whyPicture) Lang.svg(whyPicture.draw(1)); });
    const endOfPart = from => { const asking = steps.findIndex((step, i) => i >= from && ASKS.test(step.say)); return asking < 0 ? steps.length : asking + 1; };
    const scene = { shown: endOfPart(0) };
    const finish = frames => {
      const { onEnd } = frames;
      frames.onEnd = null;
      onEnd();
    };
    const run = ({ canvas, owner }, { draw, secs = 2 }, frames, onEnd = () => {}) => {
      cancelAnimationFrame(frames.at);
      // A restart takes over what was waiting for the end, or the pictures after it would never start.
      const interrupted = frames.onEnd;
      frames.onEnd = () => { interrupted?.(); onEnd(); };
      const start = performance.now();
      const tick = now => {
        const t = Math.max(0, Math.min(1, (now - start) / (secs * 1000)));
        canvas.innerHTML = withOwnIds(Lang.svg(draw(t)), owner);
        if (t < 1) frames.at = requestAnimationFrame(tick);
        else finish(frames);
      };
      tick(start);
    };
    const panels = steps.map((step, i) => {
      const { why, whyPicture, draw } = step;
      const element = append(host, `<div class="panel" data-step="${i}"><div class="picture"><div class="picture-top"><span>${i + 1}</span><button type="button" class="move">${PLAY_ICON}${Lang.both("Animate")}</button></div><div class="cover"><button type="button">${Lang.both("Show the answer")}</button></div></div><p class="caption" tabindex="-1">${Lang.both(step.say)}</p>${originLines(step)}</div>`);
      const canvas = svg(element.querySelector(".picture"), 640, height, `${label}, ${i + 1}`);
      const owner = `${host.id}-${i}`;
      canvas.innerHTML = withOwnIds(Lang.svg(draw(1)), owner);
      const move = element.querySelector(".move");
      move.hidden = draw(0) === draw(1) && draw(0.5) === draw(1);
      move.onclick = () => { show(i); tell(i); };
      element.querySelector(".cover>button").onclick = () => { const first = scene.shown; open(first); playFrom(first, scene.shown); tell(first); element.querySelector(".caption").focus({ preventScroll: true }); };
      const panel = { element, canvas, owner, step, frames: {}, whyFrames: {}, ask: null, reasons: null };
      if (!why) return panel;
      const rows = `<ol>${why.map(([question, answer]) => `<li><strong>${Lang.both(question)}</strong>${Lang.both(answer)}</li>`).join("")}</ol>`;
      const ask = append(element, `<button type="button" class="ask" aria-expanded="false">${Lang.both("Why?")}</button>`);
      const reasons = append(element, `<div class="reasons" hidden>${whyPicture ? `<svg viewBox="0 0 640 ${whyPicture.height}" aria-hidden="true"></svg><details class="ex"><summary>${Lang.both("In words")}</summary>${rows}</details>` : rows}${originLines(step.whyOrigin)}</div>`);
      ask.onclick = () => showReasons(i, reasons.hidden);
      return { ...panel, ask, reasons };
    });
    const paintCovers = () => panels.forEach(({ element }, i) => {
      element.classList.toggle("covered", i >= scene.shown);
      element.classList.toggle("first", i === scene.shown);
    });
    const open = step => {
      if (step < scene.shown) return;
      scene.shown = endOfPart(step);
      paintCovers();
    };
    const show = (step, onEnd) => {
      open(step);
      const { canvas, owner, step: picture, frames } = panels[step];
      run({ canvas, owner }, picture, frames, onEnd);
    };
    const playFrom = (step, end) => { if (step < end) show(step, () => playFrom(step + 1, end)); };
    // Tells the reading voice which step the reader chose.
    const tell = step => host.dispatchEvent(new CustomEvent("story-step", { bubbles: true, detail: step }));
    const showReasons = (step, isOpen) => {
      const { ask, reasons, owner, whyFrames, step: { whyPicture } } = panels[step];
      cancelAnimationFrame(whyFrames.at);
      reasons.hidden = !isOpen;
      ask.setAttribute("aria-expanded", isOpen);
      if (isOpen && whyPicture) run({ canvas: reasons.querySelector("svg"), owner: `${owner}-why` }, whyPicture, whyFrames);
    };
    host.story = { steps, show, showReasons, panelOf: step => panels[step].element, isShown: step => step < scene.shown, areReasonsOpen: step => step < scene.shown && panels[step].reasons?.hidden === false };
    paintCovers();
    const stopAll = () => panels.forEach(({ frames, whyFrames }) => { cancelAnimationFrame(frames.at); cancelAnimationFrame(whyFrames.at); });
    const seen = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
        const step = panels.findIndex(({ canvas }) => canvas === target);
        seen.unobserve(target);
        if (step < scene.shown) waiting.push({ element: target, play: onEnd => show(step, onEnd) });
      });
      playWaiting();
    }, { threshold: 0.6 });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) panels.forEach(({ canvas }) => seen.observe(canvas));
    onLeave(() => { seen.disconnect(); waiting.length = 0; stopAll(); });
  };
  // Where an idea comes from: one card per source, with the saved quotation and a link to the exact page.
  // SUBJECT.sources[id] = { quote?, gistEn?, gistJa?, author, title, date, url, kind, reread: [English, Japanese], note?: [English, Japanese] }.
  // The quotation stays in its own language, so the gist for the other language is marked as one.
  const escaped = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const sourceCard = id => {
    const source = SUBJECT.sources[id];
    if (!source) throw new Error(`no source: ${id}`);
    const { quote, gistEn, gistJa, author, title, date, url, kind, reread, note } = source;
    const [name, japaneseName, meaning, japaneseMeaning] = SUBJECT.sourceKinds[kind];
    const saved = quote
      ? `<blockquote lang="${gistEn ? "ja-JP" : "en-US"}">${escaped(quote.replace(/^"([^"]*)"$/, "$1"))}</blockquote><p class="gist">${Lang.pair(gistEn ? `Gist, not a quotation: ${escaped(gistEn)}` : "", gistJa ? `要旨（引用ではありません）：${escaped(gistJa)}` : "")}</p>`
      : `<p class="gist">${Lang.pair("No quotation saved. Open the page.", "引用文は保存していません。ページを開いて読んでください。")}</p>`;
    return `<article class="source" data-kind="${kind}" data-source="${id}"><p class="kind">${Lang.pair(name, japaneseName)}</p>${saved}`
      + `<p class="by">${escaped(author)}${date && ` · ${escaped(date)}`}<br><a href="${escaped(url)}" target="_blank" rel="noopener">${escaped(title)} ↗</a></p>`
      + `<details class="ex"><summary>${Lang.pair("Why reread it, and how strong", "読み返すポイントと、根拠の強さ")}</summary>`
      + `<p>${Lang.pair(`Reread for: ${escaped(reread[0])}`, `読み返すポイント：${escaped(reread[1])}`)}</p>`
      + `<p>${Lang.pair(`${meaning}${note ? ` ${escaped(note[0])}` : ""}`, `${japaneseMeaning}${note ? escaped(note[1]) : ""}`)}</p></details></article>`;
  };
  const sources = (parent, ids) => {
    const host = find(parent);
    host.classList.add("sources");
    host.insertAdjacentHTML("beforeend", ids.map(sourceCard).join(""));
  };
  // Every pack in engine/visuals adds its shapes to K.draw. See them all in engine/gallery.html.
  const draw = VISUALS.reduce((made, pack) => ({ ...made, ...pack.make(made) }), { arrow });
  // Complex numbers are [real, imaginary].
  const c = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    scale: (a, s) => [a[0] * s, a[1] * s],
    conj: a => [a[0], -a[1]],
    polar: (r, angle) => [r * Math.cos(angle), r * Math.sin(angle)],
    abs2: a => a[0] ** 2 + a[1] ** 2,
  };
  const tex = (target, source, display = false) => katex.render(source, find(target), { displayMode: display, macros: { ...TEX_MACROS } });
  return { root, find, append, slider, button, arrow, svg, plot, animate, story, sources, origins, draw, c, tex };
};
