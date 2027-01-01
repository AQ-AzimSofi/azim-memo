{
const lessons = {};
window.addLesson = (id, lesson) => { lessons[id] = lesson; };
const main = document.getElementById("main"), nav = document.getElementById("nav"), menu = document.getElementById("menu"), chapters = document.getElementById("chapters");
const flat = OUTLINE.flatMap(chapter => chapter.lessons.map(lesson => ({ ...lesson, chapter: chapter.title })));
const leaveTasks = [];
const report = message => { document.documentElement.dataset.error = (document.documentElement.dataset.error || "") + message + " | "; };
addEventListener("error", event => report(event.message || "resource failed"));

const DONE_KEY = `${SUBJECT.storageKey}-done`;
const readDone = () => { try { return JSON.parse(localStorage.getItem(DONE_KEY)) || []; } catch { return []; } };
const writeDone = ids => { try { localStorage.setItem(DONE_KEY, JSON.stringify(ids)); } catch { /* storage may be blocked; the tick is a convenience */ } };

// In a bilingual subject a page can have its own Japanese title, in lesson.japanese.
const japaneseName = lesson => lesson.japanese ?? (lesson.id.endsWith("-0") ? "この章の物語" : lesson.title);
const named = lesson => Lang.japaneseOnly ? Lang.both(`${lesson.number} ${lesson.title}`) : lesson.japanese || lesson.id.endsWith("-0") ? Lang.pair(`${lesson.number} ${lesson.title}`, `${lesson.number} ${japaneseName(lesson)}`) : `${lesson.number} ${lesson.title}`;
const link = lesson => `<a href="#${lesson.id}" data-id="${lesson.id}">${named(lesson)}</a>`;
// sections.js is written by the build: the headings of every page. "#1-0/3" is the third heading of page 1-0.
const headingsOf = id => (window.SECTIONS?.[id] ?? []).map(([title, japanese], i) => `<a class="section" href="#${id}/${i + 1}">${japanese ? Lang.pair(title, japanese) : Lang.native(title)}</a>`).join("");
const entry = lesson => {
  const headings = headingsOf(lesson.id);
  return `<div class="entry">${link(lesson)}${headings && `<button type="button" aria-expanded="false" aria-label="${Lang.japaneseOnly ? "見出しを開く" : "Show the sections"}"></button><div class="sections" hidden>${headings}</div>`}</div>`;
};
const chapterNumber = chapter => chapter.lessons[0].number.split(".")[0];
chapters.innerHTML = OUTLINE.map(chapter => `<a href="#${chapter.lessons[0].id}" title="${chapter.title}" aria-label="${chapter.title}">${chapterNumber(chapter)}</a>`).join("");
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

const THEME_ICON = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 2A8 8 0 0 1 10 18Z" fill="currentColor"/></svg>';
const html = document.documentElement, themeButton = document.getElementById("theme");
const isDark = () => html.dataset.theme ? html.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
themeButton.innerHTML = `${THEME_ICON}<span class="themes"><span data-for="light">${Lang.both("Dark")}</span><span data-for="dark">${Lang.both("Light")}</span></span>`;
const paintTheme = () => {
  themeButton.querySelectorAll("[data-for]").forEach(label => label.classList.toggle("off", label.dataset.for !== (isDark() ? "dark" : "light")));
  themeButton.setAttribute("aria-label", isDark() ? "明るくする / Light" : "暗くする / Dark");
};
themeButton.onclick = () => {
  html.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("visual-learning-theme", html.dataset.theme); } catch { /* storage may be blocked; the choice then lasts until reload */ }
  paintTheme();
};
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paintTheme);
paintTheme();

const memo = document.getElementById("memo"), memoText = memo.querySelector("textarea");
memo.querySelector("label").innerHTML = Lang.both("My notes");
const memoKey = id => `${SUBJECT.storageKey}-memo-${id}`;
const openMemo = id => {
  memo.hidden = false;
  try { memoText.value = localStorage.getItem(memoKey(id)) ?? ""; } catch { memoText.value = ""; }
  memoText.oninput = () => { try { localStorage.setItem(memoKey(id), memoText.value); } catch { /* storage may be blocked; the note then lasts until the page changes */ } };
};

// Every heading starts a section. In a section with a story, the equations after it become one finding,
// and a figure to play with stays together with its heading, so both can stand side by side.
const wrap = (element, className) => {
  const group = document.createElement("div");
  group.className = className;
  element.before(group);
  group.append(element);
};
const arrangeScene = section => {
  section.classList.add("scene");
  [...section.children].forEach(element => {
    const before = element.previousElementSibling;
    if (element.matches("h3")) { wrap(element, "try"); return; }
    if (before?.matches(".try:not(:has(figure))") && !element.matches("figure:empty")) { before.append(element); return; }
    if (!element.matches(".eq,.aloud:not(.belief),.symbols")) return;
    if (before?.matches(".finding")) before.append(element);
    else wrap(element, "finding");
  });
};
const arrange = end => {
  const blocks = [...main.children], firstHeading = blocks.findIndex(block => block.matches("h2"));
  if (firstHeading < 0) return;
  blocks.slice(firstHeading, blocks.indexOf(end)).forEach(block => {
    if (block.matches("h2")) end.before(document.createElement("section"));
    end.previousElementSibling.append(block);
  });
  main.querySelectorAll("section:has(>figure:empty)").forEach(arrangeScene);
};

// The contents list is also a map: each heading of the open page shows one of its pictures, small: never one that is still covered.
const sectionLinks = id => [...nav.querySelectorAll(".section")].filter(a => a.getAttribute("href").startsWith(`#${id}/`));
const drawMap = id => {
  const links = sectionLinks(id);
  main.querySelectorAll("h2").forEach((heading, i) => {
    const picture = [...heading.parentElement.querySelectorAll(".panel:not(.covered) .picture>svg,figure>svg")].at(heading.parentElement.matches(".scene") ? -1 : 0);
    if (!picture || !links[i]) return;
    links[i].insertAdjacentHTML("afterbegin", `<svg class="thumb" viewBox="${picture.getAttribute("viewBox")}" aria-hidden="true">${withOwnIds(picture.innerHTML, "map")}</svg>`);
  });
  leaveTasks.push(() => links.forEach(a => a.querySelector(".thumb")?.remove()));
};
const HEADING_LINE_PX = 140;
const markPlace = () => {
  const links = sectionLinks(html.dataset.ready);
  const here = [...main.querySelectorAll("h2")].findLastIndex(heading => heading.getBoundingClientRect().top < HEADING_LINE_PX);
  links.forEach((a, i) => a.toggleAttribute("aria-current", i === here));
};
addEventListener("scroll", markPlace, { passive: true });

const paintNav = id => {
  const done = readDone();
  nav.querySelectorAll("a[data-id]").forEach(a => {
    a.classList.toggle("done", done.includes(a.dataset.id));
    a.toggleAttribute("aria-current", a.dataset.id === id);
    if (a.dataset.id !== id) return;
    const chapter = a.closest("details");
    chapter.open = true;
    nav.querySelectorAll("details").forEach((details, i) => {
      details.classList.toggle("here", details === chapter);
      chapters.children[i].toggleAttribute("aria-current", details === chapter);
    });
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
  memo.hidden = true;
  nav.querySelectorAll("details").forEach((details, i) => { details.classList.add("here"); chapters.children[i].removeAttribute("aria-current"); });
  main.innerHTML = `<h1>${Lang.native(SUBJECT.homeHeading)}</h1><p class="lead">${Lang.native(SUBJECT.homeLead)}</p><p>${Lang.native(`${done.length} of ${flat.length} lessons ticked.`)}</p>`
    + `<div class="shelf">${OUTLINE.map(chapter => `<section><h2>${Lang.native(chapter.title)}</h2><p>${Lang.native(chapter.about)}</p><p>${chapter.lessons.map(link).join("")}</p></section>`).join("")}</div>`;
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
    memo.hidden = true;
    report("missing lesson " + id);
    return;
  }
  if (location.hash !== requestedHash) return;
  const beside = [flat[index - 1], flat[index + 1]].map((other, i) => other ? `<a href="#${other.id}">${Lang.pair(`${i ? "Next" : "Previous"}: ${other.number} ${other.title}`, `${i ? "次" : "前"}：${other.number} ${other.japanese ?? other.title}`)}</a>` : "<span></span>");
  const { html: text, ja } = lessons[id];
  const whereEnglish = lesson.where ?? `${lesson.chapter}${lesson.pages ? `, book pages ${lesson.pages}` : ", not in the book"}`;
  const whereJapanese = lesson.source ?? `${lesson.chapter}、${lesson.pages ? `本の ${lesson.pages.replace("to", "から")} ページ` : "本にはない内容"}${ja || Lang.japaneseOnly ? "" : "（この課の本文はまだ英語だけです）"}`;
  main.innerHTML = `<div id="text">${text}</div>`;
  Lang.use(ja);
  Lang.translatePage(main);
  main.innerHTML = `<p class="where">${Lang.pair(whereEnglish, whereJapanese)}</p><h1>${named(lesson)}</h1>${document.getElementById("text").innerHTML}<p><button id="done"></button></p><div class="next">${beside.join("")}</div>`;
  renderMathInElement(main, { delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }], macros: { ...TEX_MACROS }, throwOnError: false, strict: "ignore" });
  const paintDone = () => { const on = readDone().includes(id); const b = document.getElementById("done"); b.setAttribute("aria-pressed", on); b.innerHTML = Lang.both(on ? "I can explain this" : "Tick when you can explain this"); };
  document.getElementById("done").onclick = () => { const ids = readDone(); writeDone(ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]); paintDone(); paintNav(id); };
  paintDone();
  openMemo(id);
  arrange(document.getElementById("done").parentElement);
  CodeBlocks.open(main);
  try { lessons[id].run(main, makeKit(main, task => leaveTasks.push(task))); } catch (error) { report(error.message); }
  document.documentElement.dataset.ready = id;
  drawMap(id);
  markPlace();
  Narration.open({ id, main, nextPage: flat[index + 1]?.id, title: lesson.title });
  leaveTasks.push(Narration.close);
  if (heading) scrollToHeading(heading);
};
renderMathInElement(nav, { delimiters: [{ left: "\\(", right: "\\)", display: false }], macros: { ...TEX_MACROS }, throwOnError: false, strict: "ignore" });
addEventListener("hashchange", show);
show();
}
