/* ===== LAB 3 (live since 2 Dec 2026): word of the day on a live frame, next-chapter teaser, certificate as a real document ===== */
(() => {
  if (typeof VIEWS === "undefined" || typeof LIVE_SEG === "undefined" || !VIEWS.home) return;
  const T = { en: { wod: "Word of the day", from: "From the story", next: "Next chapter", last: "Final chapter done" },
    az: { wod: "Günün sözü", from: "Hekayədən", next: "Növbəti fəsil", last: "Son fəsil tamamlandı" },
    ru: { wod: "Слово дня", from: "Из истории", next: "Следующая глава", last: "Последняя глава пройдена" } };
  const t = k => (T[LANG] || T.en)[k];
  const lk = k => k === "voyage" ? "sea" : k;
  const frame = k => LIVE_SEG[lk(k)] ? `<div class="gw-svg gw-ph lvc" data-lv="${lk(k)}">${livePoster(lk(k))}${liveVideo(lk(k))}</div>` : (typeof WART !== "undefined" && WART[k] ? WART[k]() : "");
  const sentences = s => (String(s || "").match(/[^.!?…]+[.!?…]+["”’']*|[^.!?…]+$/g) || []).map(x => x.trim()).filter(Boolean); window.labSentences = sentences;
  /* ---- 5: word of the day (every word really occurs in that story) ---- */
  const WOD = [["customer", "cafe", "müştəri", "клиент, посетитель"], ["meeting", "business", "görüş, iclas", "встреча, совещание"], ["flat", "firstweek", "mənzil", "квартира"], ["scene", "movie", "səhnə", "сцена"],
    ["experience", "interview", "təcrübə", "опыт"], ["guard", "palace", "gözətçi", "страж, охранник"], ["describe", "ielts", "təsvir etmək", "описывать"], ["solution", "client", "həll", "решение"],
    ["tent", "camp", "çadır", "палатка"], ["headline", "editor", "başlıq", "заголовок"], ["connection", "call", "bağlantı", "связь, соединение"], ["witness", "trial", "şahid", "свидетель"],
    ["menu", "cafe", "menyu", "меню"], ["sign", "contract", "imzalamaq", "подписывать"], ["fridge", "roommates", "soyuducu", "холодильник"], ["audience", "movie", "tamaşaçılar", "зрители"],
    ["salary", "interview", "maaş", "зарплата"], ["examiner", "ielts", "imtahan aparan", "экзаменатор"], ["torch", "camp", "fənər", "фонарик"], ["article", "editor", "məqalə", "статья"],
    ["mute", "call", "səssiz rejim", "без звука"], ["judge", "trial", "hakim", "судья"], ["director", "movie", "rejissor", "режиссёр"], ["plot", "movie", "süjet", "сюжет"],
    ["whistle", "camp", "fit", "свисток"], ["ending", "movie", "sonluq", "концовка, финал"]].filter(w => STORIES[w[1]]);
  const dayNo = () => { let d = new Date(); try { const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Baku", year: "numeric", month: "2-digit", day: "2-digit" }).format(d); d = new Date(p + "T00:00:00Z"); } catch (e) {} return Math.floor(d.getTime() / 864e5); };
  const wodHTML = () => { if (!WOD.length) return ""; let q = null; try { q = new URLSearchParams(location.search).get("word"); } catch (e) {}
    const [w, k, az, ru] = WOD[((q !== null && !isNaN(+q) ? +q : dayNo()) % WOD.length + WOD.length) % WOD.length], S = STORIES[k], re = new RegExp("\\b(" + w + "[a-z]*)\\b", "i");
    let ex = ""; for (const u of S.units) { ex = sentences(u.note).find(s => re.test(s) && s.length > 24 && s.length < 150) || ""; if (ex) break; }
    const exH = ex ? esc(ex).replace(new RegExp("\\b(" + w + "[a-z]*)\\b", "i"), "<mark>$1</mark>") : "";
    const date = new Date().toLocaleDateString(LANG === "ru" ? "ru-RU" : LANG === "az" ? "az-AZ" : "en-GB", { day: "numeric", month: "long", timeZone: "Asia/Baku" });
    return `<section class="lab-wod" aria-label="${t("wod")}"><div class="lab-wod-art">${frame(k)}<b class="lab-wod-w">${esc(w)}</b></div>
      <div class="lab-wod-t"><p class="lab-wod-k">✦ ${t("wod")} · ${esc(date)}</p><h3>${esc(w)} ${typeof sayBtn === "function" ? sayBtn(w) : ""}</h3>
      <dl><div><dt>AZ</dt><dd>${esc(az)}</dd></div><div><dt>RU</dt><dd>${esc(ru)}</dd></div></dl>
      ${exH ? `<blockquote>${exH}</blockquote>` : ""}<a class="lab-wod-go" href="#${k}">${t("from")} · <i>${esc(S.title)}</i> →</a></div></section>`; };
  const home2 = VIEWS.home;
  VIEWS.home = root => { const r = home2(root);
    try { const at = root.querySelector(".h-today"); if (at) at.insertAdjacentHTML("beforebegin", wodHTML()); } catch (e) {}
    return r; };
  /* ---- 7: the chapter ends on a hook for the next one ---- */
  const hook = note => { const ss = sentences(note), q = ss.find(s => /[?][”"]?$/.test(s) && s.length > 14 && s.length < 110) || ss.find(s => /[!…][”"]?$/.test(s) && s.length > 20 && s.length < 110) || ss[0] || "";
    return q.length > 118 ? q.slice(0, 112).replace(/\s+\S*$/, "") + "…" : q; };
  let tw = null;
  const teaser = () => { clearInterval(tw); const m = location.hash.slice(1).match(/^([a-z0-9]+)-(\d+)(?:\/.*)?$/); if (!m || !STORIES[m[1]]) return;
    const k = m[1], ci = +m[2] - 1, S = STORIES[k], nx = S.units[ci + 1], h = location.hash; if (!S.units[ci] || !nx) return;
    tw = setInterval(() => { if (location.hash !== h) { clearInterval(tw); return; }
      const q = document.querySelector(".qz-done"); if (!q || !solved(k, ci)) { const o = document.querySelector(".lab-next"); if (o && !q) o.remove(); return; }
      if (document.querySelector(".lab-next")) return;
      const a = document.createElement("a"); a.className = "lab-next"; a.href = `#${k}-${ci + 2}`;
      a.innerHTML = `<span class="lab-next-art">${frame(k)}</span><span class="lab-next-t"><small>${t("next")} · ${esc(S.unit || "")} ${ci + 2}</small><b>${esc(nx.name || "")}</b><em>${esc(hook(nx.note))}</em></span><span class="lab-next-go">→</span>`;
      q.parentNode.appendChild(a); }, 600); };
  const mount2 = Router.mount;
  Router.mount = function () { mount2.call(this); try { teaser(); } catch (e) {} };
  /* ---- 8: certificate that looks like a real document ---- */
  let sealImg = null;
  const loadSeal = () => { if (sealImg || typeof labSeal !== "function") return; try { const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"); c.width = c.height = 8; const g = c.getContext("2d"); g.drawImage(im, 0, 0, 8, 8); g.getImageData(0, 0, 1, 1); sealImg = im; } catch (e) {} };
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(labSeal("mv", "MINARAVERSE ✦ STORY COMPLETE ✦ ")); } catch (e) {} };
  setTimeout(loadSeal, 1200);
  const drawCert0 = typeof drawCert === "function" ? drawCert : null;
  if (drawCert0) drawCert = function (story, name) { try {
    const W = 1240, H = 1754, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
    const S = STORIES[story], n = S.units.length, total = S.units.reduce((a, _, k) => a + (best(story, k) || 0), 0), max = n * 6;
    const gold = "#B8924A", goldL = "#D9BC7C", ink = "#221C16", soft = "#6A5F50", navy = "#1E2A4A", cx = W / 2;
    /* paper: warm cream, soft fibres, darker edges */
    const bg = g.createRadialGradient(cx, H * .42, 120, cx, H / 2, 1150); bg.addColorStop(0, "#FCF8EE"); bg.addColorStop(.7, "#F5EEDD"); bg.addColorStop(1, "#E9DEC5"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 2600; i++) { const x = rnd() * W, y = rnd() * H, a = rnd() * 6.3, l = 4 + rnd() * 16; g.strokeStyle = `rgba(${rnd() < .5 ? "120,96,60" : "255,255,255"},${.025 + rnd() * .035})`; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    /* frame */
    g.strokeStyle = gold; g.lineWidth = 3; g.strokeRect(52, 52, W - 104, H - 104);
    g.lineWidth = 1; g.strokeRect(66, 66, W - 132, H - 132); g.strokeStyle = goldL; g.strokeRect(74, 74, W - 148, H - 148);
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sy]) => { g.save(); g.translate(sx > 0 ? 74 : W - 74, sy > 0 ? 74 : H - 74); g.scale(sx, sy); g.strokeStyle = gold; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(0, 92); g.quadraticCurveTo(8, 8, 92, 0); g.stroke(); g.beginPath(); g.moveTo(0, 62); g.quadraticCurveTo(26, 26, 62, 0); g.stroke();
      g.fillStyle = gold; g.beginPath(); g.arc(30, 30, 4, 0, 7); g.fill(); g.restore(); });
    const rule = (y, w) => { const gr = g.createLinearGradient(cx - w, 0, cx + w, 0); gr.addColorStop(0, "rgba(184,146,74,0)"); gr.addColorStop(.5, gold); gr.addColorStop(1, "rgba(184,146,74,0)"); g.strokeStyle = gr; g.lineWidth = 1.4; g.beginPath(); g.moveTo(cx - w, y); g.lineTo(cx + w, y); g.stroke();
      g.fillStyle = gold; g.save(); g.translate(cx, y); g.rotate(Math.PI / 4); g.fillRect(-5, -5, 10, 10); g.restore(); };
    g.textAlign = "center";
    g.fillStyle = navy; g.font = "400 96px 'Great Vibes', Fraunces, Georgia, serif"; g.fillText("mv", cx, 232);
    g.font = "600 21px 'Bricolage Grotesque', Arial, sans-serif"; g.letterSpacing = "9px"; g.fillStyle = gold; g.fillText("MINARAVERSE", cx + 4, 286);
    g.font = "500 15px 'Bricolage Grotesque', Arial, sans-serif"; g.letterSpacing = "6px"; g.fillStyle = soft; g.fillText("ENGLISH THROUGH STORIES", cx + 3, 318); g.letterSpacing = "0px";
    g.fillStyle = ink; g.font = "italic 400 124px Fraunces, Georgia, serif"; g.fillText("Certificate", cx, 484);
    g.font = "500 24px 'Bricolage Grotesque', Arial, sans-serif"; g.letterSpacing = "10px"; g.fillStyle = navy; g.fillText("OF ACHIEVEMENT", cx + 5, 540); g.letterSpacing = "0px";
    rule(596, 250);
    g.font = "italic 400 30px Fraunces, Georgia, serif"; g.fillStyle = soft; g.fillText("This certificate is proudly presented to", cx, 690);
    const latin = /^[\u0000-ɏ\s'’.-]+$/.test(name); let fs = latin ? 132 : 96; const nf = s => latin ? `400 ${s}px 'Great Vibes', Fraunces, Georgia, serif` : `italic 500 ${s}px Fraunces, Georgia, serif`;
    g.font = nf(fs); while (g.measureText(name).width > 940 && fs > 54) { fs -= 4; g.font = nf(fs); } g.fillStyle = navy; g.fillText(name, cx, 838);
    g.strokeStyle = gold; g.lineWidth = 1.2; g.beginPath(); g.moveTo(cx - 400, 880); g.lineTo(cx + 400, 880); g.stroke();
    const LC = S.levelCert || null; g.font = "italic 400 30px Fraunces, Georgia, serif"; g.fillStyle = soft; g.fillText(LC ? `for completing ${LC.pct}% of the Minaraverse programme` : "for successfully completing the English story", cx, 962);
    let ts = 66; const tf = s => `italic 500 ${s}px Fraunces, Georgia, serif`; g.font = tf(ts); const title = LC ? `Level ${LC.lv} · ${LC.name}` : "“" + S.title + "”"; while (g.measureText(title).width > 980 && ts > 36) { ts -= 3; g.font = tf(ts); } g.fillStyle = ink; g.fillText(title, cx, 1056);
    g.font = "500 21px 'Bricolage Grotesque', Arial, sans-serif"; g.letterSpacing = "3px"; g.fillStyle = soft;
    g.fillText((LC ? `${LC.done} OF ${LC.total} STORIES  ·  ${LC.ch} CHAPTERS  ·  ${LC.pct}% COMPLETE` : `LEVEL ${S.level}  ·  ${n} CHAPTERS  ·  ${S.units.reduce((a, u) => a + u.qs.length, 0)} QUESTIONS  ·  SCORE ${total}/${max}`).toUpperCase(), cx, 1124); g.letterSpacing = "0px";
    /* seal */
    const sy = 1316; if (sealImg) { g.save(); g.shadowColor = "rgba(60,40,10,.34)"; g.shadowBlur = 26; g.shadowOffsetY = 12; g.translate(cx, sy); g.rotate(-.1); g.drawImage(sealImg, -118, -118, 236, 236); g.restore(); }
    else { const sg = g.createRadialGradient(cx - 26, sy - 30, 8, cx, sy, 104); sg.addColorStop(0, "#f6e2a8"); sg.addColorStop(.5, "#cfa456"); sg.addColorStop(1, "#8a5f24"); g.fillStyle = sg; g.beginPath(); g.arc(cx, sy, 100, 0, 7); g.fill();
      g.strokeStyle = "rgba(92,61,18,.5)"; g.lineWidth = 2; g.beginPath(); g.arc(cx, sy, 78, 0, 7); g.stroke(); g.fillStyle = "#5c3d12"; g.font = "italic 500 60px Fraunces, Georgia, serif"; g.fillText("mv", cx, sy + 20); }
    /* signature and date */
    const d = new Date(), ds = d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), lx = 300, rx = W - 300, by = 1532;
    g.fillStyle = navy; g.font = "400 78px 'Great Vibes', Fraunces, Georgia, serif"; g.fillText("Minara", lx, by - 14);
    g.strokeStyle = "#9a8a70"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(lx - 150, by + 8); g.lineTo(lx + 150, by + 8); g.moveTo(rx - 150, by + 8); g.lineTo(rx + 150, by + 8); g.stroke();
    g.fillStyle = ink; g.font = "400 34px Fraunces, Georgia, serif"; g.fillText(ds, rx, by - 16);
    g.font = "500 17px 'Bricolage Grotesque', Arial, sans-serif"; g.letterSpacing = "2px"; g.fillStyle = soft;
    g.fillText("MINARA · ENGLISH TEACHER", lx, by + 40); g.fillText("DATE OF COMPLETION", rx, by + 40);
    let hh = 0; for (const ch of name + story + total) hh = (hh * 31 + ch.charCodeAt(0)) >>> 0;
    g.font = "500 15px 'Bricolage Grotesque', Arial, sans-serif"; g.fillText(`No. MV-${story.slice(0, 2).toUpperCase()}-${String(hh % 1e6).padStart(6, "0")}  ·  MINARAVERSE.COM  ·  @MINARAVERSE`, cx, H - 104); g.letterSpacing = "0px";
    return c; } catch (e) { return drawCert0(story, name); } };
  window.labCert = k => { loadSeal(); Certificate(k); };
})();
