/* ===== LAB 2 (live since 2 Dec 2026): living cards, cursor light, seals, sky by Baku time, sea sound, fly-in transition ===== */
(() => {
  if (typeof VIEWS === "undefined" || typeof LIVE_SEG === "undefined" || !VIEWS.home) return;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  let calm = false; try { calm = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  const T = { en: { done: "Chapter complete", sea: "Sea sound" }, az: { done: "Fəsil tamamlandı", sea: "Dəniz səsi" }, ru: { done: "Глава пройдена", sea: "Звук моря" } };
  const t = k => (T[LANG] || T.en)[k];
  /* ---- 4: sky follows the hour in Baku (preview any with ?sky=night|dawn|day|dusk) ---- */
  const phase = () => { let f = null; try { f = new URLSearchParams(location.search).get("sky"); } catch (e) {}
    if (["night", "dawn", "day", "dusk"].includes(f)) return f;
    let h = new Date().getHours(); try { h = +new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Baku" }).format(new Date()) % 24; } catch (e) {}
    return h >= 5 && h < 8 ? "dawn" : h >= 8 && h < 17 ? "day" : h >= 17 && h < 20 ? "dusk" : "night"; };
  /* ---- 3: seal ---- */
  let sealN = 0;
  const sealSVG = (mid, ring) => { const id = "ls" + (++sealN); let d = ""; const N = 28;
    for (let i = 0; i <= N * 2; i++) { const a = i / (N * 2) * Math.PI * 2, r = i % 2 ? 94 : 100, x = 110 + Math.cos(a) * r, y = 110 + Math.sin(a) * r; d += (i ? "Q" + (110 + Math.cos(a - Math.PI / (N * 2)) * (i % 2 ? 101 : 93)).toFixed(1) + " " + (110 + Math.sin(a - Math.PI / (N * 2)) * (i % 2 ? 101 : 93)).toFixed(1) + " " : "M") + x.toFixed(1) + " " + y.toFixed(1) + " "; }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" aria-hidden="true"><defs>
      <radialGradient id="${id}g" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#f6e2a8"/><stop offset=".42" stop-color="#cfa456"/><stop offset=".8" stop-color="#96692a"/><stop offset="1" stop-color="#6b4718"/></radialGradient>
      <filter id="${id}f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b"/><feSpecularLighting in="b" surfaceScale="5" specularConstant=".85" specularExponent="22" lighting-color="#fff3cf" result="s"><feDistantLight azimuth="225" elevation="52"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".75" k4="0"/></filter>
      <path id="${id}p" d="M110 110 m-66 0 a66 66 0 1 1 132 0 a66 66 0 1 1 -132 0"/></defs>
      <g filter="url(#${id}f)"><path d="${d}Z" fill="url(#${id}g)"/><circle cx="110" cy="110" r="80" fill="none" stroke="#7a5320" stroke-opacity=".55" stroke-width="2.2"/><circle cx="110" cy="110" r="52" fill="none" stroke="#7a5320" stroke-opacity=".5" stroke-width="1.6"/>
      <text font-family="Bricolage Grotesque,Arial,sans-serif" font-size="11.5" font-weight="700" letter-spacing="3.1" fill="#5c3d12" fill-opacity=".9"><textPath href="#${id}p" textLength="404" lengthAdjust="spacing">${ring}</textPath></text>
      <text x="110" y="${mid.length > 3 ? 119 : 126}" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-size="${mid.length > 3 ? 30 : 46}" fill="#5c3d12" fill-opacity=".92">${mid}</text></g></svg>`; };
  const ringText = s => ({ done: "MINARAVERSE ✦ CHAPTER COMPLETE ✦ ", full: "MINARAVERSE ✦ STORY COMPLETE ✦ ", part: "MINARAVERSE ✦ IN PROGRESS ✦ ✦ " })[s];
  const ACC = { en: { more: (n, s) => `${n} more ${n === 1 ? "chapter" : "chapters"} — and the ${s} medal is yours`, ready: s => `Medal earned: ${s}`, of: "chapters", cert: (lv, d, n, p) => `Level ${lv} certificate: ${d} of ${n} stories · ${p}% — it opens at 80%`, certOk: lv => `Your Level ${lv} certificate is open` },
    az: { more: (n, s) => `Daha ${n} fəsil — və ${s} medalı sənindir`, ready: s => `Medal qazanıldı: ${s}`, of: "fəsil", cert: (lv, d, n, p) => `${lv} səviyyə sertifikatı: ${n} hekayədən ${d} · ${p}% — 80%-də açılır`, certOk: lv => `${lv} səviyyə sertifikatın açıqdır` },
    ru: { more: (n, s) => `Осталось глав: ${n} — и медаль «${s}» ваша`, ready: s => `Медаль получена: ${s}`, of: "глав", cert: (lv, d, n, p) => `Сертификат уровня ${lv}: ${d} из ${n} историй · ${p}% — открывается на 80%`, certOk: lv => `Ваш сертификат уровня ${lv} открыт` } };
  const stamp = (key, ci, fake) => { const S = STORIES[key]; if (!S) return; let test = false; try { test = localStorage.getItem("mv-lab") === "1"; } catch (e) {}
    document.querySelectorAll(".lab-stamp").forEach(o => o.remove()); const ov = document.createElement("div"); ov.className = "lab-stamp";
    if (!test) { ov.innerHTML = `<div class="lab-stamp-s">${sealSVG(String(ci + 1), ringText("done"))}</div><p>${t("done")}</p><b>${esc(S.title)}</b>`;
      document.body.appendChild(ov); setTimeout(() => ov.classList.add("out"), 2500); setTimeout(() => ov.remove(), 3300); return; }
    /* test: an accomplishment card that counts the way to the certificate */
    const n = S.units.length, d = Math.min(n, fake != null ? fake : doneCount(key)), a = ACC[LANG] || ACC.en, full = d >= n; ov.classList.add("acc"); if (full && fake != null) window.MV_FAKE_MEDAL = key; let lv = null; try { lv = typeof labLevel === "function" ? labLevel() : null; } catch (e) {}
    ov.innerHTML = `<div class="lab-acc"><div class="lab-stamp-s">${sealSVG(full ? "mv" : String(ci + 1), ringText(full ? "full" : "done"))}</div><p>${full ? ({ en: "Story complete", az: "Hekayə tamamlandı", ru: "История пройдена" })[LANG] || "Story complete" : t("done")}</p><b>${esc(S.title)}</b>
      <div class="lab-acc-path">${S.units.map((_, k) => `<i class="${k < d ? "on" : ""}" style="--i:${k}"></i>`).join("")}<span class="lab-acc-cert${full ? " on" : ""}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3l-2 7M16 3l2 7M7 3h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="15" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></span></div>
      <small>${d}/${n} ${a.of}</small><em>${esc(full ? a.ready(S.title) : a.more(n - d, S.title))}</em>${full && lv ? `<span class="lab-acc-lv">${esc(lv.pct >= 80 ? a.certOk(lv.lv) : a.cert(lv.lv, lv.done, lv.total, lv.pct))}</span>` : ""}</div>`;
    document.body.appendChild(ov); const close = () => { ov.classList.add("out"); setTimeout(() => ov.remove(), 700); };
    ov.addEventListener("click", close); if (!full) setTimeout(close, 6500); if (typeof labShelf === "function") setTimeout(labShelf, 400); };
  let watch = null;
  const arm = () => { clearInterval(watch); const m = location.hash.slice(1).match(/^([a-z0-9]+)-(\d+)(?:\/.*)?$/); if (!m || !STORIES[m[1]] || !STORIES[m[1]].units[+m[2] - 1]) return;
    const k = m[1], ci = +m[2] - 1; if (solved(k, ci)) return; const h = location.hash;
    watch = setInterval(() => { if (location.hash !== h) { clearInterval(watch); return; } if (solved(k, ci)) { clearInterval(watch); setTimeout(() => stamp(k, ci), 500); } }, 700); };
  /* ---- 5: sea sound, made in the browser (no file) ---- */
  let AC = null, master = null, seaOn = false;
  const sea = on => { seaOn = on;
    if (on && !AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; AC = new C(); master = AC.createGain(); master.gain.value = 0; master.connect(AC.destination);
      const len = AC.sampleRate * 6, buf = AC.createBuffer(2, len, AC.sampleRate);
      for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.4; }
        for (let i = 0; i < 4000; i++) { const f = i / 4000; d[i] = d[i] * f + d[len - 4000 + i] * (1 - f); } }
      const mk = (freq, q, lfoHz, depth, base, type) => { const src = AC.createBufferSource(); src.buffer = buf; src.loop = true; src.playbackRate.value = .85 + Math.random() * .3;
        const f = AC.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = AC.createGain(); g.gain.value = base;
        const l = AC.createOscillator(); l.frequency.value = lfoHz; const lg = AC.createGain(); lg.gain.value = depth; l.connect(lg); lg.connect(g.gain); l.start();
        src.connect(f); f.connect(g); g.connect(master); src.start(0, Math.random() * 4); };
      mk(380, .4, .085, .5, .62, "lowpass"); mk(900, .5, .061, .3, .32, "bandpass"); mk(2600, .7, .12, .07, .08, "bandpass"); }
    if (!AC) return; if (on && AC.state === "suspended") AC.resume();
    master.gain.cancelScheduledValues(AC.currentTime); master.gain.setTargetAtTime(on ? .5 : 0, AC.currentTime, on ? 1.1 : .35); };
  const seaBtn = document.createElement("button"); seaBtn.type = "button"; seaBtn.className = "lab-sea"; seaBtn.setAttribute("aria-pressed", "false");
  const seaPaint = () => { seaBtn.setAttribute("aria-pressed", String(seaOn)); seaBtn.setAttribute("aria-label", t("sea")); seaBtn.title = t("sea");
    seaBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2M2 14c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2M2 19c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>${seaOn ? "" : `<i></i>`}`; };
  seaBtn.addEventListener("click", () => { sea(!seaOn); seaPaint(); });
  document.addEventListener("visibilitychange", () => { if (AC && master) master.gain.setTargetAtTime(document.hidden || !seaOn ? 0 : .5, AC.currentTime, .4); });
  /* ---- 2: light that follows the cursor ---- */
  let glow = null, gx = 0, gy = 0, tx = 0, ty = 0, raf = 0;
  const tick = () => { gx += (tx - gx) * .09; gy += (ty - gy) * .09; if (glow) glow.style.transform = `translate3d(${gx - 300}px,${gy - 300}px,0)`; raf = Math.abs(tx - gx) + Math.abs(ty - gy) > .4 ? requestAnimationFrame(tick) : 0; };
  if (fine && !calm) addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; if (glow && glow.isConnected) { glow.style.opacity = "1"; if (!raf) raf = requestAnimationFrame(tick); }
    const c = e.target.closest && e.target.closest(".h-card,.lab-cont"); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%"); c.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%"); } }, { passive: true });
  /* ---- 1: cards wake up under a finger ---- */
  addEventListener("touchstart", e => { const c = e.target.closest && e.target.closest(".h-card"); if (!c) return; c.classList.add("lab-touch"); setTimeout(() => c.classList.remove("lab-touch"), 1300); }, { passive: true });
  /* ---- 6: the cover opens into the story ---- */
  let flying = false;
  addEventListener("click", e => { if (calm || flying || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest(".lab-home a.h-card, .lab-home a.lab-cont"); if (!a || e.target.closest("[data-cert]")) return;
    const art = a.querySelector(".h-card-art, .lab-cont-art"), href = a.getAttribute("href"); if (!art || !href || href[0] !== "#") return;
    e.preventDefault(); flying = true; const r = art.getBoundingClientRect(), f = document.createElement("div"); f.className = "lab-fly";
    const cl = art.cloneNode(true); cl.querySelectorAll("video").forEach(v => v.remove()); cl.className = "lab-fly-in"; f.appendChild(cl);
    f.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:14px`; document.body.appendChild(f);
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.cssText = "left:0;top:0;width:100vw;height:100vh;border-radius:0"; f.classList.add("go"); }));
    setTimeout(() => { location.hash = href; setTimeout(() => { f.classList.add("out"); setTimeout(() => { f.remove(); flying = false; }, 520); }, 160); }, 620); }, true);
  /* ---- home ---- */
  const home1 = VIEWS.home;
  VIEWS.home = root => { const r = home1(root);
    try { root.classList.add("lab-" + phase());
      const hb = root.querySelector(".h-bg"); if (hb && fine && !calm) { glow = document.createElement("div"); glow.className = "lab-cursor"; hb.appendChild(glow); }
      const bgv = root.querySelector(".lab-herobg"); if (bgv) { const s = document.createElement("i"); s.className = "lab-sun"; bgv.appendChild(s); }
      root.querySelectorAll("a.h-card").forEach(c => { const art = c.querySelector(".h-card-art"); if (!art) return; const sh = document.createElement("i"); sh.className = "lab-sheen"; art.appendChild(sh);
        const k = (c.getAttribute("href") || "").slice(1), S = STORIES[k]; if (!S) return; const d = doneCount(k), n = S.units.length; if (!d) return;
        const m = document.createElement("span"); m.className = "lab-seal-mini" + (d === n ? " full" : ""); m.innerHTML = sealSVG(d === n ? "✓" : d + "/" + n, ringText(d === n ? "full" : "part")); art.appendChild(m); });
    } catch (e) {}
    return r; };
  const mount1 = Router.mount;
  Router.mount = function () { mount1.call(this); try { arm(); seaPaint(); } catch (e) {} };
  (document.body ? Promise.resolve() : new Promise(r => addEventListener("DOMContentLoaded", r))).then(() => {});
  window.labStamp = stamp; window.labSeal = sealSVG;
})();
