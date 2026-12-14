/* ===== LIVE HOME: sea hero, continue card, chapter title card (approved 2 Dec 2026). ?lab=1 switches on the test-only extras in lab4 ===== */
(() => {
  try { const q = new URLSearchParams(location.search).get("lab"); if (q === "1") localStorage.setItem("mv-lab", "1"); else if (q === "0") localStorage.removeItem("mv-lab"); } catch (e) {}
  let TEST = false; try { TEST = localStorage.getItem("mv-lab") === "1"; } catch (e) {}
  if (typeof VIEWS === "undefined" || typeof LIVE_SEG === "undefined" || !VIEWS.home) return;
  document.documentElement.classList.add("mv-lab"); if (TEST) document.documentElement.classList.add("mv-test");
  const T = { en: { cont: "Continue where you left off", first: "Your first story is waiting", skip: "Tap to skip", ch: "Chapter" },
    az: { cont: "Qaldığın yerdən davam et", first: "İlk hekayən səni gözləyir", skip: "Keçmək üçün toxun", ch: "Fəsil" },
    ru: { cont: "Продолжить с того места", first: "Ваша первая история ждёт", skip: "Нажмите, чтобы пропустить", ch: "Глава" } };
  const t = k => (T[LANG] || T.en)[k];
  const lk = k => k === "voyage" ? "sea" : k;
  const SPECIAL = ["tapes", "voyage", "wild", "travel", "mystery"];
  const art = k => k === "voyage" ? `<div class="gw-svg gw-ph lvc" data-lv="sea">${livePoster("sea")}${liveVideo("sea")}</div>`
    : k === "wild" ? `<img src="img/elephant-hero.jpg" alt="">` : k === "mystery" ? `<img src="img/m-library.jpg" alt="">`
    : (typeof WART !== "undefined" && WART[k] ? WART[k]() : "");
  /* remember the story the learner opened last */
  const note = () => { const k = (location.hash.slice(1) || "").split("-")[0]; if (k && STORIES[k] && WORLD_ORDER.includes(k)) { try { localStorage.setItem("mv-lab-last", k); } catch (e) {} } };
  const pick = () => { let k = null; try { k = localStorage.getItem("mv-lab-last"); } catch (e) {}
    const part = WORLD_ORDER.filter(s => { const d = doneCount(s); return d > 0 && d < STORIES[s].units.length; });
    if (k && STORIES[k] && doneCount(k) < STORIES[k].units.length) return k;
    if (part.length) return part.sort((a, b) => doneCount(b) - doneCount(a))[0];
    const lv = typeof myLevel === "function" ? myLevel() : null;
    return WORLD_ORDER.find(s => s !== "kids" && lv && typeof fitsLevel === "function" && fitsLevel(STORIES[s].level, lv)) || (STORIES.cafe ? "cafe" : WORLD_ORDER[0]); };
  /* 6 + 9: home */
  const home0 = VIEWS.home;
  VIEWS.home = root => { const r = home0(root);
    try {
      const wrap = root.querySelector(".h-wrap"), hero = root.querySelector(".h-hero"); if (!wrap || !hero) return r;
      const bg = document.createElement("div"); bg.className = "lab-herobg lvc"; bg.dataset.lv = "sea"; bg.setAttribute("aria-hidden", "true"); bg.innerHTML = livePoster("sea") + liveVideo("sea") + `<i class="lab-moon"></i><i class="lab-glow"></i><i class="lab-beam"></i>`;
      root.insertBefore(bg, root.firstChild); root.classList.add("lab-home");
      const hb = root.querySelector(".h-bg");
      if (hb) { const sky = document.createElement("div"); sky.className = "lab-sky";
        let h = ""; for (let q = 0; q < 46; q++) { const x = (q * 61.8 + 7) % 100, y = (q * 37.3 + 11) % 100, z = 1 + (q % 3) * .6;
          h += `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${z}px;height:${z}px;animation-delay:${(q % 9) * -.7}s;animation-duration:${3.4 + (q % 5)}s"></i>`; }
        sky.innerHTML = h; hb.appendChild(sky);
        let lastY = scrollY, lastT = 0, n = 0;
        const add = (cls, css) => { const e = document.createElement("b"); e.className = cls; Object.keys(css).forEach(k => k[0] === "-" ? e.style.setProperty(k, css[k]) : e.style[k] = css[k]); sky.appendChild(e); setTimeout(() => e.remove(), 2600); };
        /* a real meteor: thin, far away, gone in under a second; about once every two minutes */
        const meteor = () => { if (!sky.isConnected) return; if (!document.hidden) { const l = Math.random() < .5, len = 70 + Math.random() * 90;
          add("lab-star", { left: (12 + Math.random() * 70) + "%", top: (5 + Math.random() * 38) + "%", width: len + "px", "--r": (l ? 180 - (16 + Math.random() * 22) : 16 + Math.random() * 22) + "deg", "--d": (len * 2.3) + "px", animationDuration: (.55 + Math.random() * .3) + "s", opacity: String(.55 + Math.random() * .4) }); }
          setTimeout(meteor, 105000 + Math.random() * 40000); };
        setTimeout(meteor, 18000);
        const glint = () => { const l = n++ % 2 === 0; add("lab-glint", { left: (l ? 3 + Math.random() * 9 : 88 + Math.random() * 8) + "%", top: (18 + Math.random() * 60) + "%" }); };
        const onS = () => { if (!sky.isConnected) { removeEventListener("scroll", onS); return; }
          const now = Date.now(); if (Math.abs(scrollY - lastY) > 1500 && now - lastT > 9000) { lastY = scrollY; lastT = now; glint(); } };
        addEventListener("scroll", onS, { passive: true }); }
      const k = pick(), S = STORIES[k], n = S.units.length, d = doneCount(k), i = Math.min(nextIndex(k), n - 1), u = S.units[i] || {};
      const a = document.createElement("a"); a.className = "lab-cont"; a.href = "#" + (SPECIAL.includes(k) ? k : k + "-" + (i + 1));
      a.innerHTML = `<span class="lab-cont-art">${art(k)}</span><span class="lab-cont-t"><small>${d ? t("cont") : t("first")}</small><b>${esc(S.title)}</b><em>${esc(S.unit || t("ch"))} ${i + 1}/${n}${u.name ? " · " + esc(u.name) : ""}</em><span class="lab-cont-bar"><i style="width:${Math.max(4, d / n * 100)}%"></i></span></span><span class="lab-cont-go">${d ? L("cont") : L("start")} →</span>`;
      hero.parentNode.insertBefore(a, hero);
    } catch (e) {}
    return r; };
  /* 3: live title card when a chapter opens */
  let shown = "";
  const intro = () => { const m = location.hash.slice(1).match(/^([a-z0-9]+)-(\d+)(?:\/.*)?$/); if (!m) { shown = ""; return; }
    const k = m[1], ci = +m[2] - 1, S = STORIES[k]; const live = !!LIVE_SEG[lk(k)], still = live ? "" : art(k); if (!S || !S.units[ci] || (!live && !still) || shown === k + "-" + ci) return;
    if (document.body.dataset.view !== k) return; shown = k + "-" + ci;
    const u = S.units[ci], ov = document.createElement("div"); ov.className = "lab-in"; ov.setAttribute("role", "presentation");
    ov.innerHTML = `<div class="lab-in-bg">${live ? livePoster(lk(k)) : still}</div><div class="lab-in-c"><p class="lab-in-k">minara<i>verse</i></p>${live ? `<div class="lab-in-v lvc" data-lv="${lk(k)}">${livePoster(lk(k))}${liveVideo(lk(k))}</div>` : `<div class="lab-in-v still">${still}</div>`}<p class="lab-in-s">${esc(S.title)}</p><h2 class="lab-in-h"><small>${esc(S.unit || t("ch"))} ${ci + 1}</small>${esc(u.name || "")}</h2><span class="lab-in-line"><i></i></span><span class="lab-in-skip">${t("skip")}</span></div>`;
    const close = () => { if (ov.dataset.x) return; ov.dataset.x = "1"; ov.classList.add("out"); setTimeout(() => ov.remove(), 600); };
    ov.addEventListener("click", close); document.body.appendChild(ov); setTimeout(close, 4200);
    addEventListener("hashchange", () => ov.remove(), { once: true }); };
  const mount0 = Router.mount;
  Router.mount = function () { mount0.call(this); try { note(); intro(); } catch (e) {} };
  /* small badge so it is clear this is the test view */
  if (!TEST) return;
  const b = document.createElement("a"); b.className = "lab-badge"; b.href = location.pathname + "?lab=0"; b.textContent = "TEST · @@LABV@@ · ✕";
  (document.body ? Promise.resolve() : new Promise(r => addEventListener("DOMContentLoaded", r))).then(() => document.body.appendChild(b));
})();
