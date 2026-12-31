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
    host.insertBefore(element, host.querySelector(":scope > .controls, :scope > .readout, :scope > figcaption"));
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
      toggle.textContent = playing ? "Pause" : "Play";
      cancelAnimationFrame(clock.frame);
      clock.last = performance.now();
      if (playing) clock.frame = requestAnimationFrame(tick);
    };
    onLeave(() => setPlaying(false));
    draw(0);
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    return { restart() { clock.seconds = 0; draw(0); setPlaying(true); }, setPlaying };
  };
  // A step-by-step animated scene. Each step: { say, draw(t) returning svg markup for t from 0 to 1, secs, why }.
  // why is optional: [question, answer] rows behind a Why? button, ending with ["So", conclusion].
  // whyPicture { height, secs, draw } is the same reasoning drawn; the rows then sit behind "In words".
  // Plays even with reduced motion set, because the reader starts every step.
  const story = (parent, { label, steps, height = 280 }) => {
    const host = find(parent);
    const picture = svg(host, 640, height, label);
    const captions = append(host, `<div class="readout captions" aria-live="polite">${steps.map(step => `<p>${Lang.both(step.say)}</p>`).join("")}</div>`);
    steps.flatMap(step => [step, step.whyPicture ?? []].flat()).forEach(({ draw }) => Lang.svg(draw(1)));
    const scene = { step: 0, frame: 0, whyFrame: 0 };
    const play = step => {
      cancelAnimationFrame(scene.frame);
      scene.step = step;
      const { draw, secs = 2, why, whyPicture } = steps[step];
      showReasons(false);
      ask.classList.toggle("absent", !why);
      const rows = `<ol>${(why ?? []).map(([question, answer]) => `<li><strong>${Lang.both(question)}</strong>${Lang.both(answer)}</li>`).join("")}</ol>`;
      reasons.innerHTML = whyPicture ? `<svg viewBox="0 0 640 ${whyPicture.height}" aria-hidden="true"></svg><details class="ex"><summary>${Lang.both("In words")}</summary>${rows}</details>` : rows;
      [...captions.children].forEach((caption, i) => caption.classList.toggle("now", i === step));
      count.innerHTML = Lang.both(`${step + 1} of ${steps.length}`);
      back.disabled = step === 0;
      next.disabled = step === steps.length - 1;
      const start = performance.now();
      const tick = now => {
        const t = Math.max(0, Math.min(1, (now - start) / (secs * 1000)));
        picture.innerHTML = Lang.svg(draw(t));
        if (t < 1) scene.frame = requestAnimationFrame(tick);
      };
      tick(start);
    };
    const back = button(host, "Back", () => play(scene.step - 1));
    const next = button(host, "Next", () => play(scene.step + 1));
    next.classList.add("main");
    button(host, "Replay", () => play(scene.step));
    const count = append(controls(host), '<span class="where"></span>');
    const ask = button(host, "Why?", () => showReasons(reasons.hidden));
    ask.classList.add("ask");
    const reasons = append(host, '<div class="reasons" hidden></div>');
    const showReasons = open => {
      cancelAnimationFrame(scene.whyFrame);
      reasons.hidden = !open;
      ask.setAttribute("aria-expanded", open);
      const { whyPicture } = steps[scene.step];
      if (!open || !whyPicture) return;
      const canvas = reasons.querySelector("svg"), start = performance.now();
      const tick = now => {
        const t = Math.max(0, Math.min(1, (now - start) / (whyPicture.secs * 1000)));
        canvas.innerHTML = Lang.svg(whyPicture.draw(t));
        if (t < 1) scene.whyFrame = requestAnimationFrame(tick);
      };
      tick(start);
    };
    play(0);
    const seen = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      seen.disconnect();
      if (scene.step === 0) play(0);
    }, { threshold: 0.6 });
    seen.observe(picture);
    onLeave(() => { seen.disconnect(); cancelAnimationFrame(scene.frame); cancelAnimationFrame(scene.whyFrame); });
  };
  // The visual vocabulary of the story pages. Same thing, same look, in every chapter.
  // Each function returns svg markup; pictures are 640 wide.
  const draw = (() => {
    const RED = "var(--red)", BLUE = "var(--blue)", GOLD = "var(--gold)", INK = "var(--ink)", SOFT = "var(--soft)", LINE = "var(--line)";
    const part = (t, from, to) => Math.max(0, Math.min(1, (t - from) / (to - from)));
    const ease = t => t * t * (3 - 2 * t);
    const blend = (a, b, t) => a + (b - a) * t;
    const noise = seed => { const v = Math.sin(seed * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
    const words = (x, y, text, colour = INK, size = 16, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${colour};font-size:${size}px">${text}</text>`;
    const dot = (x, y, colour, r = 4, opacity = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}" opacity="${opacity}"/>`;
    const stroke = (d, colour = INK, width = 2, dash = "") => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
    const box = (x, y, w, h, colour = INK, fill = "none") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${colour}" stroke-width="2"/>`;
    const fade = (opacity, markup) => `<g opacity="${opacity}">${markup}</g>`;
    const many = (n, make) => Array.from({ length: n }, (_, i) => make(i)).join("");
    const rad = degrees => degrees * Math.PI / 180;
    const COLOUR_OF = { 0: BLUE, 90: RED, "-90": GOLD, 180: SOFT };
    const pointer = (x, y, degrees) => { const dx = 9 * Math.cos(rad(degrees)), dy = 12 * Math.sin(rad(degrees)); return arrow(x - dx, y + dy, x + dx, y - dy, COLOUR_OF[degrees] ?? INK, 4); };
    const meter = (x, y, sideways, colour) => box(x - 28, y - 28, 56, 56, colour, "var(--sky)") + (sideways ? arrow(x, y, x + 20, y, INK, 3) + arrow(x, y, x - 20, y, INK, 3) : arrow(x, y, x, y - 20, INK, 3) + arrow(x, y, x, y + 20, INK, 3));
    const cross = (x, y, w, h) => stroke(`M${x} ${y}L${x + w} ${y + h}M${x} ${y + h}L${x + w} ${y}`, RED, 5);
    const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${RED}" stroke-width="5"/>`;
    const ray = (x, y, length, degrees, colour, width = 5) => arrow(x, y, x + length * Math.cos(rad(degrees)), y - length * Math.sin(rad(degrees)), colour, width);
    const sweep = (x, y, r, degrees, colour, width = 3) => { const c = r * Math.cos(rad(degrees)), d = r * Math.sin(rad(degrees)); return stroke(`M${x - c} ${y + d}L${x + c} ${y - d}`, colour, width); };
    const twoWay = (x, y, sideways) => sideways ? arrow(x, y, x + 14, y, INK, 3) + arrow(x, y, x - 14, y, INK, 3) : arrow(x, y, x, y - 14, INK, 3) + arrow(x, y, x, y + 14, INK, 3);
    const gauge = (x, y, sideways, share, colour) => twoWay(x, y, sideways) + `<rect x="${x + 22}" y="${y - 11}" width="${100 * share}" height="22" fill="${colour}"/><rect x="${x + 22}" y="${y - 11}" width="100" height="22" fill="none" stroke="${INK}" stroke-width="2"/>` + words(x + 72, y - 18, `${Math.round(100 * share)}%`, INK, 15);
    const poles = (x, w) => `<path d="M${x} 40H${x + w}V70L${x + w / 2} 98L${x} 70Z" fill="var(--sky)" stroke="${INK}" stroke-width="2"/>` + box(x, 192, w, 36, INK, "var(--sky)");
    const barMagnet = (x, y, degrees, size = 60) => {
      const dx = size * 0.27 * Math.cos(rad(degrees)), dy = size * 0.27 * Math.sin(rad(degrees)), h = size * 0.34;
      const letter = (at, down, name) => size < 40 ? "" : words(at, down + size * 0.09, name, "#fff", size * 0.26);
      return `<g transform="translate(${x} ${y}) rotate(${-degrees})"><rect x="0" y="${-h / 2}" width="${size / 2}" height="${h}" fill="#c1121f"/><rect x="${-size / 2}" y="${-h / 2}" width="${size / 2}" height="${h}" fill="#0b4f8a"/></g>` + letter(x + dx, y - dy, "N") + letter(x - dx, y + dy, "S");
    };
    const jitter = (i, size) => (noise(i) - 0.5) * size;
    return { RED, BLUE, GOLD, INK, SOFT, LINE, part, ease, blend, noise, jitter, words, dot, stroke, box, fade, many, rad, pointer, meter, cross, ring, ray, sweep, twoWay, gauge, poles, barMagnet };
  })();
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
  return { root, find, append, slider, button, arrow, svg, plot, animate, story, draw, c, tex };
};
