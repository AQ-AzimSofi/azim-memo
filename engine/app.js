{
const lessons = {};
window.addLesson = (id, lesson) => { lessons[id] = lesson; };
const main = document.getElementById("main"), nav = document.getElementById("nav"), menu = document.getElementById("menu");
const flat = OUTLINE.flatMap(chapter => chapter.lessons.map(lesson => ({ ...lesson, chapter: chapter.title })));
const leaveTasks = [];
const report = message => { document.documentElement.dataset.error = (document.documentElement.dataset.error || "") + message + " | "; };
addEventListener("error", event => report(event.message || "resource failed"));

const DONE_KEY = `${SUBJECT.storageKey}-done`;
const readDone = () => { try { return JSON.parse(localStorage.getItem(DONE_KEY)) || []; } catch { return []; } };
const writeDone = ids => { try { localStorage.setItem(DONE_KEY, JSON.stringify(ids)); } catch { /* storage may be blocked; the tick is a convenience */ } };

const named = lesson => Lang.japaneseOnly ? Lang.both(`${lesson.number} ${lesson.title}`) : lesson.id.endsWith("-0") ? Lang.pair(`${lesson.number} ${lesson.title}`, `${lesson.number} この章の物語`) : `${lesson.number} ${lesson.title}`;
const link = lesson => `<a href="#${lesson.id}" data-id="${lesson.id}">${named(lesson)}</a>`;
// sections.js is written by the build: the headings of every page. "#1-0/3" is the third heading of page 1-0.
const headingsOf = id => (window.SECTIONS?.[id] ?? []).map(([title, japanese], i) => `<a class="section" href="#${id}/${i + 1}">${japanese ? Lang.pair(title, japanese) : Lang.native(title)}</a>`).join("");
const entry = lesson => {
  const headings = headingsOf(lesson.id);
  return `<div class="entry">${link(lesson)}${headings && `<button type="button" aria-expanded="false" aria-label="${Lang.japaneseOnly ? "見出しを開く" : "Show the sections"}"></button><div class="sections" hidden>${headings}</div>`}</div>`;
};
nav.innerHTML = OUTLINE.map(chapter => `<details><summary>${Lang.native(chapter.title)}</summary>${chapter.lessons.map(entry).join("")}</details>`).join("");
const openSections = (button, open) => {
  button.setAttribute("aria-expanded", open);
  button.nextElementSibling.hidden = !open;
};
nav.querySelectorAll(".section").forEach(a => {
  a.addEventListener("click", () => { if (a.hash === decodeURIComponent(location.hash)) scrollToHeading(a.hash.split("/")[1]); });
});
nav.querySelectorAll(".entry>button").forEach(button => { button.onclick = () => openSections(button, button.nextElementSibling.hidden); });
document.title = document.getElementById("title").textContent = SUBJECT.title;
menu.innerHTML = Lang.both("Contents");
document.getElementById("lang").onclick = Lang.toggle;
document.getElementById("lang").hidden = Lang.japaneseOnly;
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));

const paintNav = id => {
  const done = readDone();
  nav.querySelectorAll("a[data-id]").forEach(a => {
    a.classList.toggle("done", done.includes(a.dataset.id));
    a.toggleAttribute("aria-current", a.dataset.id === id);
    if (a.dataset.id !== id) return;
    a.closest("details").open = true;
    if (a.nextElementSibling) openSections(a.nextElementSibling, true);
  });
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
};

const load = id => lessons[id] ? Promise.resolve() : new Promise((resolve, reject) => {
  const script = document.createElement("script");
  script.src = `lessons/${id}.js`;
  script.onload = resolve;
  script.onerror = reject;
  document.head.append(script);
});

const home = () => {
  const done = readDone();
  main.innerHTML = `<h1>${Lang.native(SUBJECT.homeHeading)}</h1><p class="lead">${Lang.native(SUBJECT.homeLead)}</p><p>${Lang.native(`${done.length} of ${flat.length} lessons ticked.`)}</p>`
    + OUTLINE.map(chapter => `<h2>${Lang.native(chapter.title)}</h2><p>${Lang.native(chapter.about)}</p><p>${chapter.lessons.map(link).join("<br>")}</p>`).join("");
};

const scrollToHeading = number => {
  const heading = main.querySelectorAll("h2")[number - 1];
  if (!heading) return;
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
  heading.scrollIntoView();
};

const show = async () => {
  const requestedHash = location.hash;
  const [id, heading] = (location.hash.slice(1) || "home").split("/");
  const index = flat.findIndex(lesson => lesson.id === id);
  const alreadyOpen = index >= 0 && document.documentElement.dataset.ready === id;
  if (alreadyOpen && heading) { scrollToHeading(heading); return; }
  if (alreadyOpen) { paintNav(id); scrollTo(0, 0); return; }
  document.documentElement.dataset.ready = "";
  leaveTasks.splice(0).forEach(task => task());
  paintNav(id);
  Lang.use(null);
  scrollTo(0, 0);
  if (index < 0) { home(); document.documentElement.dataset.ready = "home"; return; }
  const lesson = flat[index];
  try { await load(id); } catch {
    if (location.hash !== requestedHash) return;
    main.innerHTML = `<h1>${Lang.native(lesson.title)}</h1><p>${Lang.native("This lesson is not written yet.")}</p>`;
    report("missing lesson " + id);
    return;
  }
  if (location.hash !== requestedHash) return;
  const beside = [flat[index - 1], flat[index + 1]].map((other, i) => other ? `<a href="#${other.id}">${Lang.pair(`${i ? "Next" : "Previous"}: ${other.number} ${other.title}`, `${i ? "次" : "前"}：${other.number} ${other.title}`)}</a>` : "<span></span>");
  const { html, ja } = lessons[id];
  const whereEnglish = `${lesson.chapter}${lesson.pages ? `, book pages ${lesson.pages}` : ", not in the book"}`;
  const whereJapanese = lesson.source ?? `${lesson.chapter}、${lesson.pages ? `本の ${lesson.pages.replace("to", "から")} ページ` : "本にはない内容"}${ja || Lang.japaneseOnly ? "" : "（この課の本文はまだ英語だけです）"}`;
  main.innerHTML = `<div id="text">${html}</div>`;
  Lang.use(ja);
  Lang.translatePage(main);
  main.innerHTML = `<p class="where">${Lang.pair(whereEnglish, whereJapanese)}</p><h1>${named(lesson)}</h1>${document.getElementById("text").innerHTML}<p><button id="done"></button></p><div class="next">${beside.join("")}</div>`;
  renderMathInElement(main, { delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }], macros: { ...TEX_MACROS }, throwOnError: false, strict: "ignore" });
  const paintDone = () => { const on = readDone().includes(id); const b = document.getElementById("done"); b.setAttribute("aria-pressed", on); b.innerHTML = Lang.both(on ? "I can explain this" : "Tick when you can explain this"); };
  document.getElementById("done").onclick = () => { const ids = readDone(); writeDone(ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]); paintDone(); paintNav(id); };
  paintDone();
  try { lessons[id].run(main, makeKit(main, task => leaveTasks.push(task))); } catch (error) { report(error.message); }
  document.documentElement.dataset.ready = id;
  Narration.open({ id, main, nextPage: flat[index + 1]?.id, title: lesson.title });
  leaveTasks.push(Narration.close);
  if (heading) scrollToHeading(heading);
};
renderMathInElement(nav, { delimiters: [{ left: "\\(", right: "\\)", display: false }], macros: { ...TEX_MACROS }, throwOnError: false, strict: "ignore" });
addEventListener("hashchange", show);
show();
}
