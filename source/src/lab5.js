/* ===== LAB 5 (live since 14 Dec 2026): Baku Café from the inside — living chapter pages ===== */
(() => {
  if (typeof VIEWS === "undefined" || typeof Router === "undefined") return;
  const KEYS = ["cafe"];
  const T = { en: { mist: "Tap a word — wipe the mist and see what it means", all: "Show all" }, az: { mist: "Sözə toxun — dumanı sil və mənasını gör", all: "Hamısını göstər" }, ru: { mist: "Коснитесь слова — сотрите туман и увидите перевод", all: "Показать все" } };
  const t = k => (T[LANG] || T.en)[k];
  const sents = s => (String(s || "").match(/[^.!?…]+[.!?…]+["”’']*|[^.!?…]+$/g) || []).map(x => x.trim()).filter(Boolean);
  const noEmoji = s => s.replace(/[\p{Extended_Pictographic}️‍]/gu, "").replace(/\s{2,}/g, " ").replace(/·\s*·/g, "·").trim();
  let lastStep = "";
  const dress = () => { const m = location.hash.slice(1).match(/^([a-z0-9]+)(?:-(\d+))?(?:\/s(\d))?$/); const XS5 = window.MV_LAB_STORIES || {}; if (!m || !(KEYS.includes(m[1]) || XS5[m[1]])) { lastStep = ""; return; }
    const gw = document.querySelector("#view .gw-" + m[1]); if (!gw || gw.classList.contains("lab-live")) return; gw.classList.add("lab-live"); if (XS5[m[1]] && XS5[m[1]].theme) gw.classList.add(XS5[m[1]].theme);
    /* warm lamps drifting far behind the page */
    const bk = document.createElement("div"); bk.className = "lv-bokeh"; bk.setAttribute("aria-hidden", "true"); bk.innerHTML = "<i></i><i></i><i></i><i></i><i></i>"; gw.insertBefore(bk, gw.firstChild);
    /* a hand wipes the glass between steps */
    const here = location.hash; if (m[2] && lastStep && lastStep !== here) { const w = document.createElement("div"); w.className = "lv-wipe"; document.body.appendChild(w); setTimeout(() => w.remove(), 1100); } lastStep = m[2] ? here : "";
    /* steps: a quiet numbered line, no emoji */
    gw.querySelectorAll(".dp-st").forEach((a, i) => { const sp = a.querySelector("span"); if (sp) sp.textContent = "0" + (i + 1); });
    gw.querySelectorAll(".dp-k, .gw-k").forEach(p => { if (!p.children.length) p.textContent = noEmoji(p.textContent); });
    const body = gw.querySelector(".dp-body"); if (!body) return;
    /* words: translation under mist until you wipe it */
    const ws = [...body.querySelectorAll(".dp-w")];
    if (ws.length) { const hint = document.createElement("p"); hint.className = "lv-hint"; hint.innerHTML = `<span>${t("mist")}</span><button type="button" class="lv-all">${t("all")}</button>`; body.querySelector(".dp-words").before(hint);
      ws.forEach((li, i) => { li.style.setProperty("--i", i); li.classList.add("lv-w"); li.addEventListener("click", e => { if (e.target.closest(".say")) return; li.classList.add("open"); }); });
      hint.querySelector(".lv-all").onclick = () => ws.forEach((li, i) => setTimeout(() => li.classList.add("open"), i * 70)); }
    /* story: sentence by sentence, speech set apart, appears as you read down */
    const note = body.querySelector(".dp-note > p");
    if (note && note.firstChild && note.firstChild.nodeType === 3) { const say = note.querySelector(".say"), ss = sents(note.firstChild.textContent).reduce((o, x) => { if (o.length && /^[a-z]/.test(x)) o[o.length - 1] += " " + x; else o.push(x); return o; }, []), blocks = []; let cur = null;
      let open = false; const nq = x => (x.match(/["“”]/g) || []).length;
      ss.forEach(s => { if (open) { blocks[blocks.length - 1].s.push(s); if (nq(s) % 2) open = false; return; }
        if (/^["“]/.test(s)) { blocks.push({ q: 1, s: [s] }); cur = null; open = nq(s) % 2 === 1; }
        else { if (!cur || cur.s.length >= 3) { cur = { q: 0, s: [] }; blocks.push(cur); } cur.s.push(s); } });
      const art = note.parentNode, box = document.createElement("div"); box.className = "lv-story";
      box.innerHTML = blocks.map((b, i) => `<p class="${b.q ? "lv-q" : "lv-p"}${i === 0 ? " lv-first" : ""}" style="--i:${i}">${b.s.map(x => esc(x)).join(" ")}</p>`).join("");
      note.firstChild.remove(); art.insertBefore(box, note); if (say) { note.classList.add("lv-say"); }
      if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .2, rootMargin: "0px 0px -8% 0px" }); box.querySelectorAll("p").forEach(p => io.observe(p)); }
      else box.querySelectorAll("p").forEach(p => p.classList.add("in")); }
  };
  const mount5 = Router.mount;
  Router.mount = function () { mount5.call(this); try { dress(); } catch (e) {} };
})();
