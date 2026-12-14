/* ===== activity log → Minaraverse sheet ("Ziyarətlər") and Telegram. Anonymous id; name / Instagram only when the student typed them. ===== */
const TRACK_ON = () => typeof ADMIN_API === "string" && ADMIN_API && !/claude\.ai|claudeusercontent|localhost|^file:/.test(location.host || location.protocol) && !(typeof SAFI !== "undefined" && SAFI);
const trName = () => { try { const pr = typeof PROFILE === "function" ? PROFILE() : null; return (pr && pr.first ? (pr.first + " " + (pr.last || "")).trim() : "") || NAME || ""; } catch (e) { return NAME || ""; } };
const trIg = () => { try { const pr = typeof PROFILE === "function" ? PROFILE() : null; return (pr && pr.ig) || ""; } catch (e) { return ""; } };
function track(ev, extra) {
  if (!TRACK_ON()) return;
  try { const body = JSON.stringify(Object.assign({ a: "ev", ev, uid: typeof uid === "function" ? uid() : "", name: trName().slice(0, 40), ig: trIg().slice(0, 40), lang: LANG,
      dev: /Mobi|Android|iPhone|iPad/.test(navigator.userAgent) ? "mobile" : "desktop", ref: (document.referrer || "").replace(/^https?:\/\//, "").split("/")[0].slice(0, 60) }, extra || {}));
    fetch(ADMIN_API, { method: "POST", body, keepalive: true, redirect: "follow" }).catch(() => {}); } catch (e) {}
}
/* one "visit" per browser session; pages, stories and chapters once per session each; UI actions once per kind+story per session */
(() => {
  const seen = new Set(), once = (k, fn) => { if (seen.has(k)) return; seen.add(k); fn(); };
  const look = () => { try {
    if (!sessionStorage.getItem("mv-tv")) { sessionStorage.setItem("mv-tv", "1"); track("visit"); }
    const h = location.hash.slice(1) || "home", k = h.split("-")[0], ch = h.split("-")[1];
    if (typeof STORIES === "object" && STORIES[k]) { once("s:" + k, () => track("view", { story: k })); if (ch && /^\d+$/.test(ch)) once("c:" + h, () => track("chapter", { story: k, ch: String(+ch - 1) })); }
    else if (k !== "home" && k !== "admin") once("p:" + k, () => track("page", { story: k })); } catch (e) {} };
  addEventListener("hashchange", look); addEventListener("load", look);
  document.addEventListener("click", e => { try {
    const st = (location.hash.slice(1) || "").split("-")[0] || "home", t = e.target;
    if (t.closest("[data-say]")) once("u:audio:" + st, () => track("ui", { story: st, score: "audio" }));
    else if (t.closest(".trd summary, .trd > summary, details.trd")) once("u:tr:" + st, () => track("ui", { story: st, score: "translate" }));
    else if (t.closest("[data-siteshare]")) once("u:share", () => track("ui", { story: st, score: "share" }));
    else if (t.closest(".h-app, a[href='#app']")) once("u:app", () => track("ui", { story: st, score: "safiverse" }));
    else if (t.closest("a[href='#level'], .h-cta[href='#level']")) once("u:level", () => track("ui", { story: st, score: "level-cta" }));
    else if (t.closest(".qz-opt, .dx-opt, .hl-opt, [data-i]") && st !== "home") once("u:answer:" + st, () => track("ui", { story: st, score: "answer" }));
  } catch (er) {} }, true);
})();

/* ===== one visit, summed up: minutes on the site, where the person went, what they pressed → one sheet row + one Telegram message, updated while they stay ===== */
(() => {
  if (!TRACK_ON()) return;
  let sid = ""; try { sid = sessionStorage.getItem("mv-sid") || ""; if (!sid) { sid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); sessionStorage.setItem("mv-sid", sid); } } catch (e) { sid = Math.random().toString(36).slice(2, 12); }
  const HOME = { "h-level": "Тест уровня (блок)", "h-about": "О преподавателе", "h-stories": "Истории", "h-exam": "Business English", "h-board": "Доска почёта", "h-lead": "Заявка на урок", "h-club": "Клуб недели", "h-formats": "Форматы уроков" };
  const PAGES = { level: "Тест уровня", practice: "Тренировка", app: "Safiverse", club: "Клуб недели", word: "Слово дня", daily: "Слово дня (игра)", errors: "Охотники за ошибками", review: "Повтор ошибок", board: "Доска почёта", lesson: "Заявка на урок", pick: "Выбор курса", exam: "Экзамен", admin: "" };
  const places = [], secs = {}, clicks = {}; let cur = "", active = 0, lastAct = Date.now(), sent = "", nClicks = 0, answers = 0;
  const go = name => { if (!name || name === cur) return; cur = name; if (places[places.length - 1] !== name) places.push(name); if (places.length > 40) places.splice(1, 1); };
  const where = () => { const h = location.hash.slice(1), m = h.match(/^([a-z0-9]+)(?:-(\d+))?(?:\/s(\d))?/); if (!h || !m) return "Главная"; const k = m[1];
    if (typeof STORIES === "object" && STORIES[k] && !STORIES[k].virtual) return STORIES[k].title + (m[2] ? " · гл. " + m[2] : "") + (m[3] ? " · шаг " + m[3] : "");
    return k in PAGES ? PAGES[k] : k; };
  const onRoute = () => go(where());
  addEventListener("hashchange", onRoute); addEventListener("load", () => { onRoute(); watchHome(); });
  /* blocks of the home page the person really stopped at */
  let io = null; const watchHome = () => { if (!("IntersectionObserver" in window)) return; if (io) io.disconnect(); const t = {};
    io = new IntersectionObserver(es => es.forEach(e => { const id = e.target.id; clearTimeout(t[id]); if (e.isIntersecting && HOME[id]) t[id] = setTimeout(() => { if (!location.hash || location.hash === "#") go("Главная: " + HOME[id]); }, 1500); }), { threshold: 0, rootMargin: "-45% 0px -45% 0px" });
    Object.keys(HOME).forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); }); };
  addEventListener("hashchange", () => setTimeout(watchHome, 600));
  const act = () => { lastAct = Date.now(); }; ["pointerdown", "keydown", "scroll", "touchstart"].forEach(ev => addEventListener(ev, act, { passive: true, capture: true }));
  setInterval(() => { if (document.hidden || Date.now() - lastAct > 90000) return; active++; if (cur) secs[cur] = (secs[cur] || 0) + 1; }, 1000);
  document.addEventListener("click", e => { try { const t = e.target; if (t.closest(".qz-opt, .dx-opt, .hl-opt, .lg-card, .lg-chip, .lg-tile, .lg-m, .lg-opt, .lg-oc, .lv-strip, .lv-w, .lw-t, .lw-card, .lv-hid")) { answers++; return; }
      const b = t.closest("a, button, [role=button], summary, .h-card"); if (!b) return;
      let lab = b.classList.contains("h-card") ? "Карточка: " + ((b.querySelector(".h-card-t > b") || {}).textContent || "") : (b.getAttribute("aria-label") || b.textContent || "");
      lab = lab.replace(/[\u{1F000}-\u{1FFFF}☀-➿️←→↑↓▶✓✕]/gu, "").replace(/\s+/g, " ").trim().slice(0, 34); if (lab.length < 2) return;
      clicks[lab] = (clicks[lab] || 0) + 1; nClicks++; } catch (er) {} }, true);
  const text = () => { const path = places.map(p => p + (secs[p] >= 60 ? " (" + Math.round(secs[p] / 60) + " мин)" : "")).join(" → ");
    const top = Object.entries(clicks).sort((a, b) => b[1] - a[1]).slice(0, 12).map(x => x[0] + (x[1] > 1 ? " ×" + x[1] : "")).join(" · ");
    let s = "Путь: " + (path || "Главная"); if (top) s += " | Нажатия: " + top; if (answers) s += " | Ответов в заданиях: " + answers;
    if (s.length > 880) s = "Путь: … " + path.slice(-(560)) + (top ? " | Нажатия: " + top.slice(0, 260) : ""); return s; };
  const send = () => { if (active < 8) return; const tx = text(), sig = Math.floor(active / 60) + "|" + tx; if (sig === sent) return; sent = sig;
    track("sess", { sid, ch: String(Math.floor(active / 60)), story: (location.hash.slice(1) || "home").split("-")[0].slice(0, 24), score: places.length + " разд. · " + (nClicks + answers) + " наж.", text: tx }); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) send(); }); addEventListener("pagehide", send);
  setInterval(send, 75000);
})();
