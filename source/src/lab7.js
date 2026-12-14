/* ===== LAB 7 (live since 14 Dec 2026): a medal for every finished story, always on the side; the certificate opens at 80% of the stories of your level ===== */
(() => {
  if (typeof VIEWS === "undefined" || typeof labSeal !== "function") return;
  const T = { en: { my: "My medals", none: "Finish a whole story — its medal stays here.", cert: "Certificate", lvl: "Level", st: "stories", need: "The certificate opens at 80% of the stories", more: n => `${n} more ${n === 1 ? "story" : "stories"} to go`, open: "Open my certificate", prog: "Level programme" },
    az: { my: "Medallarım", none: "Bütöv bir hekayəni bitir — medalı burada qalır.", cert: "Sertifikat", lvl: "Səviyyə", st: "hekayə", need: "Sertifikat 80%-də açılır", more: n => `Daha ${n} hekayə qalıb`, open: "Sertifikatımı aç", prog: "Səviyyə proqramı" },
    ru: { my: "Мои медали", none: "Пройдите историю целиком — её медаль останется здесь.", cert: "Сертификат", lvl: "Уровень", st: "историй", need: "Сертификат открывается на 80%", more: n => `Осталось историй: ${n}`, open: "Открыть мой сертификат", prog: "Программа уровня" } };
  const t = k => (T[LANG] || T.en)[k];
  const all = () => Object.keys(STORIES).filter(k => { const S = STORIES[k]; return S && !S.virtual && !S.levelCert && S.units && S.units.length && S.level && (WORLD_ORDER.includes(k) || ["interview", "client", "contract", "call"].includes(k)); });
  const fin = k => window.MV_FAKE_MEDAL === k || doneCount(k) === STORIES[k].units.length;
  const medals = () => all().filter(fin);
  const level = () => { const ks = all(); let lv = typeof myLevel === "function" ? myLevel() : null;
    if (!lv) { const f = medals()[0]; lv = f ? rangeOf(STORIES[f].level)[0] : "A1"; }
    const anyKid = ks.some(k => STORIES[k].kids && fin(k)), list = ks.filter(k => fitsLevel(STORIES[k].level, lv) && (anyKid || !STORIES[k].kids)), done = list.filter(fin);
    return { lv, name: (typeof LVL_NAME !== "undefined" && LVL_NAME.en[lv]) || "", list, total: list.length, done: done.length, pct: list.length ? Math.round(done.length / list.length * 100) : 0, need: list.length <= 4 ? Math.max(1, list.length - 1) : Math.ceil(list.length * .8), open: list.length > 0 && done.length >= (list.length <= 4 ? Math.max(1, list.length - 1) : Math.ceil(list.length * .8)), ch: done.reduce((a, k) => a + STORIES[k].units.length, 0) }; };
  window.labLevel = level;
  const ini = k => STORIES[k].title.replace(/^(The|A)\s+/i, "").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const rail = document.createElement("aside"); rail.className = "lab-medals"; rail.setAttribute("aria-label", "Medals");
  const panel = document.createElement("div"); panel.className = "lab-mp"; panel.hidden = true;
  const ring = p => `<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke="rgba(232,201,138,.22)" stroke-width="3"/><circle cx="22" cy="22" r="18" fill="none" stroke="#e8c98a" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(113.1 * Math.min(100, p) / 100).toFixed(1)} 113.1" transform="rotate(-90 22 22)"/><text x="22" y="26" text-anchor="middle" font-family="Bricolage Grotesque,Arial,sans-serif" font-size="11" font-weight="700" fill="#f4e3bd">${p}%</text></svg>`;
  const shelf = () => { const ms = medals(), L7 = level();
    rail.innerHTML = `<button type="button" class="lab-md-b" aria-label="${esc(t("my"))}">${ms.slice(0, 4).map(k => `<span class="lab-md" title="${esc(STORIES[k].title)}">${labSeal(ini(k), "MINARAVERSE ✦ STORY COMPLETE ✦ ")}</span>`).join("") || `<span class="lab-md empty"></span>`}${ms.length > 4 ? `<span class="lab-md-n">+${ms.length - 4}</span>` : ""}<span class="lab-md-c${L7.open ? " on" : ""}">${ring(L7.pct)}</span></button>`;
    panel.innerHTML = `<div class="lab-mp-in"><button type="button" class="lab-mp-x" aria-label="Close">✕</button><p class="lab-mp-k">${esc(t("my"))} · ${ms.length}</p>
      ${ms.length ? `<ul class="lab-mp-m">${ms.map(k => `<li><span class="lab-md">${labSeal(ini(k), "MINARAVERSE ✦ STORY COMPLETE ✦ ")}</span><b>${esc(STORIES[k].title)}</b><small>${esc(STORIES[k].level)}</small></li>`).join("")}</ul>` : `<p class="lab-mp-e">${esc(t("none"))}</p>`}
      <div class="lab-mp-c"><span class="lab-md-c big${L7.open ? " on" : ""}">${ring(L7.pct)}</span><div><p class="lab-mp-k">${esc(t("cert"))} · ${esc(t("lvl"))} ${L7.lv}</p><b>${L7.done}/${L7.total} ${esc(t("st"))} · ${L7.pct}%</b><small>${esc(L7.open ? "" : t("more")(Math.max(0, L7.need - L7.done)) + ` (${L7.need}/${L7.total})`)}</small></div></div>
      <ol class="lab-mp-l">${L7.list.map(k => `<li class="${fin(k) ? "on" : ""}"><i></i><a href="#${k}">${esc(STORIES[k].title)}</a><small>${doneCount(k)}/${STORIES[k].units.length}</small></li>`).join("")}</ol>
      ${L7.open ? `<button type="button" class="lab-acc-btn lab-mp-open">${esc(t("open"))} →</button>` : ""}</div>`; };
  window.labShelf = shelf;
  rail.addEventListener("click", () => { shelf(); panel.hidden = false; });
  panel.addEventListener("click", e => { if (e.target === panel || e.target.closest(".lab-mp-x") || e.target.closest("a")) panel.hidden = true;
    if (e.target.closest(".lab-mp-open")) { panel.hidden = true; const L7 = level(); STORIES.lvcert = { title: `${t("prog")} ${L7.lv}`, level: L7.lv, unit: "", units: [], virtual: true, levelCert: L7 }; try { Certificate("lvcert"); } catch (x) {} } });
  const mount7 = Router.mount;
  Router.mount = function () { mount7.call(this); try { shelf(); panel.hidden = true; } catch (e) {} };
  (document.body ? Promise.resolve() : new Promise(r => addEventListener("DOMContentLoaded", r))).then(() => { document.body.appendChild(rail); document.body.appendChild(panel); try { shelf(); } catch (e) {} });
})();
