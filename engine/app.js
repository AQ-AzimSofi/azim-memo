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
nav.innerHTML = OUTLINE.map(chapter => `<details><summary>${Lang.native(chapter.title)}</summary>${chapter.lessons.map(link).join("")}</details>`).join("");
document.title = document.getElementById("title").textContent = SUBJECT.title;
menu.innerHTML = Lang.both("Contents");
document.getElementById("lang").onclick = Lang.toggle;
document.getElementById("lang").hidden = Lang.japaneseOnly;
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));

const paintNav = id => {
  const done = readDone();
  nav.querySelectorAll("a").forEach(a => {
    a.classList.toggle("done", done.includes(a.dataset.id));
    a.toggleAttribute("aria-current", a.dataset.id === id);
    if (a.dataset.id === id) a.closest("details").open = true;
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

const show = async () => {
  leaveTasks.splice(0).forEach(task => task());
  const id = location.hash.slice(1) || "home";
  const index = flat.findIndex(lesson => lesson.id === id);
  paintNav(id);
  Lang.use(null);
  scrollTo(0, 0);
  if (index < 0) { home(); document.documentElement.dataset.ready = "home"; return; }
  const lesson = flat[index];
  try { await load(id); } catch {
    main.innerHTML = `<h1>${Lang.native(lesson.title)}</h1><p>${Lang.native("This lesson is not written yet.")}</p>`;
    report("missing lesson " + id);
    return;
  }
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
};
addEventListener("hashchange", show);
show();
}
