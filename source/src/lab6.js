/* ===== LAB 6 (test-only, ?lab=1): Baku Café — a different game in every chapter, longer listening and speaking, writing at the end ===== */
(() => {
  let ON = false; try { ON = localStorage.getItem("mv-lab") === "1"; } catch (e) {}
  if (!ON || typeof VIEWS === "undefined" || typeof DEEP === "undefined" || !DEEP.cafe) return;
  window.MV_OPEN_ALL = true;
  const KEY = "cafe", $ = (h, c) => { const d = document.createElement("div"); if (c) d.className = c; d.innerHTML = h; return d; };
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sents = s => (String(s || "").match(/[^.!?…]+[.!?…]+["”’']*|[^.!?…]+$/g) || []).map(x => x.trim()).filter(Boolean);
  const TX = { en: { g: ["Find the card", "Drag the word into its place", "Wipe the window", "Build the sentence", "Find the pairs", "Today or yesterday?", "True or false?"],
      r: ["Read the meaning and pull the right card. One wrong card — and all your cards go back.", "Drag each word into the right sentence. You can also tap a word, then tap the gap.", "The window is steamed up. Wipe it with your finger, read the sentence and choose the missing word. Wrong word — the mist comes back.", "Tap the words in the right order. If the sentence is wrong, the words fall back.", "Turn two cards. A word and its meaning stay open.", "Move each verb to the right tray. Three mistakes — start again.", "Read the card. Swipe right for true, left for false — or use the buttons."],
      won: "Done — beautifully.", again: "Play again", reset: "All the cards go back. Try again!", next: "Next step", lis: "Listen to the scene", lisP: "Listen to the whole scene first — as many times as you like. Then put the cards in the order you heard them.", ord: "Wrong order — listen once more.", lisOk: "Yes — that is the order.", wr: "Writing", wrMin: "sentences", wrWords: "words from this chapter", wrCap: "capital letters and full stops", wrGr: "grammar of this chapter", wrSample: "Show a sample answer", wrCopy: "Copy my text", wrSend: "Send to Minara", wrPh: "Write here…", t: "True", f: "False", moves: "moves", left: "mistakes left" },
    az: { g: ["Kartı tap", "Sözü yerinə sürüklə", "Pəncərəni sil", "Cümləni qur", "Cütləri tap", "Bu gün, yoxsa dünən?", "Doğru, yoxsa yanlış?"],
      r: ["Mənanı oxu və düzgün kartı çək. Bir səhv kart — bütün kartların geri qayıdır.", "Hər sözü düzgün cümləyə sürüklə. Sözə, sonra boşluğa toxuna da bilərsən.", "Pəncərə buxarlanıb. Barmağınla sil, cümləni oxu və çatışmayan sözü seç. Səhv söz — duman geri qayıdır.", "Sözlərə düzgün ardıcıllıqla toxun. Cümlə səhvdirsə, sözlər geri düşür.", "İki kartı çevir. Söz və mənası açıq qalır.", "Hər feli düzgün qaba apar. Üç səhv — yenidən başla.", "Kartı oxu. Doğrudursa sağa, yanlışdırsa sola çək — və ya düymələrdən istifadə et."],
      won: "Hazırdır — əla.", again: "Yenidən oyna", reset: "Bütün kartlar geri qayıtdı. Yenidən cəhd et!", next: "Növbəti addım", lis: "Səhnəni dinlə", lisP: "Əvvəlcə bütün səhnəni dinlə — istədiyin qədər. Sonra kartları eşitdiyin ardıcıllıqla düz.", ord: "Ardıcıllıq səhvdir — bir də dinlə.", lisOk: "Bəli — ardıcıllıq düzdür.", wr: "Yazı", wrMin: "cümlə", wrWords: "bu fəslin sözləri", wrCap: "böyük hərflər və nöqtələr", wrGr: "bu fəslin qrammatikası", wrSample: "Nümunə cavabı göstər", wrCopy: "Mətnimi kopyala", wrSend: "Minaraya göndər", wrPh: "Bura yaz…", t: "Doğru", f: "Yanlış", moves: "gediş", left: "səhv haqqı" },
    ru: { g: ["Найди карту", "Перетащи слово на место", "Протри окно", "Собери предложение", "Найди пары", "Сегодня или вчера?", "Правда или нет?"],
      r: ["Прочитай значение и вытяни нужную карту. Одна неверная карта — и все твои карты возвращаются.", "Перетащи каждое слово в нужное предложение. Можно коснуться слова, потом пропуска.", "Окно запотело. Протри его пальцем, прочитай предложение и выбери пропущенное слово. Ошибся — туман возвращается.", "Нажимай слова в правильном порядке. Если предложение неверное, слова падают обратно.", "Открой две карты. Слово и его значение остаются открытыми.", "Перенеси каждый глагол на нужный поднос. Три ошибки — начинай заново.", "Прочитай карту. Правда — смахни вправо, неправда — влево. Или нажми кнопку."],
      won: "Готово — красиво.", again: "Сыграть ещё", reset: "Все карты вернулись. Попробуй ещё раз!", next: "Следующий шаг", lis: "Послушай сцену", lisP: "Сначала послушай всю сцену — сколько угодно раз. Потом расставь карты в том порядке, в каком услышал(а).", ord: "Порядок неверный — послушай ещё раз.", lisOk: "Да, порядок верный.", wr: "Письмо", wrMin: "предложений", wrWords: "слова этой главы", wrCap: "заглавные буквы и точки", wrGr: "грамматика этой главы", wrSample: "Показать пример ответа", wrCopy: "Скопировать мой текст", wrSend: "Отправить Минаре", wrPh: "Пиши здесь…", t: "Правда", f: "Неправда", moves: "ходов", left: "ошибок осталось" } };
  const t = k => (TX[LANG] || TX.en)[k];
  /* writing tasks: prompt, hint in the learner's language, minimum sentences, grammar pattern, sample */
  const WR = [
    { p: "Write 3 sentences about you: your name, your age and your city.", az: "Özün haqqında 3 cümlə yaz: adın, yaşın və şəhərin.", ru: "Напиши 3 предложения о себе: имя, возраст и город.", n: 3, g: /\b(am|is|are|'m|'s|'re)\b/i, s: "I am Aysel. I am twenty years old. I am from Ganja, but now I live in Baku." },
    { p: "You are in Baku Café. Order a drink, ask the price and say thank you. Write 3 sentences.", az: "Sən Baku Café-dəsən. İçki sifariş et, qiyməti soruş və təşəkkür et. 3 cümlə yaz.", ru: "Ты в Baku Café. Закажи напиток, спроси цену и поблагодари. Напиши 3 предложения.", n: 3, g: /\bcan i have\b|\bhow much\b/i, s: "Can I have a coffee with milk, please? How much is it? Thank you very much!" },
    { p: "What food do you like? What have you got at home today? Write 3–4 sentences. Use some and any.", az: "Hansı yeməyi sevirsən? Bu gün evdə nə var? 3–4 cümlə yaz. some və any işlət.", ru: "Какую еду ты любишь? Что есть дома сегодня? Напиши 3–4 предложения со словами some и any.", n: 3, g: /\b(some|any)\b/i, s: "I like soup and salad. Today we have got some bread and some cheese at home. We haven't got any cake. I'd like some qutab!" },
    { p: "A tourist asks you the way from your home to a shop or a park. Write 3–4 sentences. Use Go, Turn, on the left / right.", az: "Turist evindən mağazaya və ya parka yolu soruşur. 3–4 cümlə yaz. Go, Turn, on the left / right işlət.", ru: "Турист спрашивает дорогу от твоего дома до магазина или парка. Напиши 3–4 предложения: Go, Turn, on the left / right.", n: 3, g: /\b(go|turn)\b/i, s: "It's easy. Go straight on to the end of the street. Then turn right. The shop is on your left. It's about five minutes on foot." },
    { p: "Look around you now. What are people doing? Write 4 sentences with am / is / are + -ing.", az: "İndi ətrafına bax. İnsanlar nə edir? am / is / are + -ing ilə 4 cümlə yaz.", ru: "Посмотри вокруг. Что люди делают сейчас? Напиши 4 предложения с am / is / are + -ing.", n: 4, g: /\b(am|is|are|'m|'s|'re)\s+\w+ing\b/i, s: "I am sitting at my desk. My mother is making tea. My brother is playing a game. Two birds are singing outside." },
    { p: "What did you do yesterday? Write 4 sentences in the past. Use was / were and verbs with -ed.", az: "Dünən nə etdin? Keçmiş zamanda 4 cümlə yaz. was / were və -ed feillərini işlət.", ru: "Что ты делал(а) вчера? Напиши 4 предложения в прошедшем времени: was / were и глаголы на -ed.", n: 4, g: /\b(was|were)\b|\b\w+ed\b/i, s: "Yesterday I was at home. I cooked dinner with my sister. We watched a film. It was a good day, and I was happy." },
    { p: "Mini-essay. What are your plans for next year? Write 4–5 sentences with be going to. Last sentence: is Leyla's idea good? Why?", az: "Mini-esse. Gələn il üçün planların nədir? be going to ilə 4–5 cümlə yaz. Son cümlə: Leylanın ideyası yaxşıdır? Niyə?", ru: "Мини-сочинение. Какие у тебя планы на следующий год? Напиши 4–5 предложений с be going to. Последнее предложение: хорошая ли идея у Лейлы? Почему?", n: 4, g: /\bgoing to\b/i, s: "Next year I am going to study English every day. I am going to visit Sheki in spring. My friend is going to help me. We are going to try Sheki halva. I think Leyla's idea is good, because people love sweet things." } ];
  const SORT = [["play", 0], ["played", 1], ["is", 0], ["was", 1], ["sing", 0], ["sang", 1], ["dance", 0], ["danced", 1], ["are", 0], ["were", 1], ["bring", 0], ["brought", 1]];
  const TF = [["Leyla is going to open a second café.", 1, ""], ["The new café is going to be in Ganja.", 0, "It is going to be in Sheki, her hometown."], ["She is going to sell Sheki halva there.", 1, ""], ["Kamran is going to help her with the money.", 0, "Orkhan is going to help with the money. Kamran is going to make a website."], ["Leyla is sitting with a notebook today.", 1, ""], ["The second café is going to open next winter.", 0, "Next spring, Baku Café is going to have a little sister."]];
  /* ---------- shared ---------- */
  const shell = (gi, host, key, ci) => { host.innerHTML = `<div class="lg"><p class="lg-k">${esc(t("g")[gi])}</p><p class="lg-r">${esc(t("r")[gi])}</p><div class="lg-a"></div><p class="lg-s" role="status"></p></div>`;
    const a = host.querySelector(".lg-a"), s = host.querySelector(".lg-s");
    return { a, s, say: (m, cls) => { s.textContent = m || ""; s.className = "lg-s " + (cls || ""); },
      win: () => { try { dpMark(key, ci, 2); } catch (e) {} const st = document.querySelectorAll(".dp-st")[2]; if (st) st.classList.add("done");
        s.className = "lg-s win"; s.innerHTML = `<b>${esc(t("won"))}</b>`; if (!host.querySelector(".lg-end")) host.querySelector(".lg").appendChild($(`<button type="button" class="lv-all lg-again">${esc(t("again"))}</button><a class="qz-btn" href="#${key}-${ci + 1}/s4">${esc(t("next"))}: ${esc(L("dpGrammar"))} →</a>`, "qz-row lg-end"));
        host.querySelector(".lg-again").onclick = () => play(host, key, ci); } }; };
  const shake = el => { el.classList.remove("lg-shake"); void el.offsetWidth; el.classList.add("lg-shake"); };
  /* drag with a finger or a mouse; a short tap selects instead */
  const draggable = (root, sel, onDrop) => { let picked = null;
    root.addEventListener("pointerdown", e => { const c = e.target.closest(sel); if (!c || c.classList.contains("used")) return; e.preventDefault(); const r = c.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top; let moved = false, g = null;
      const mv = ev => { if (!moved && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 7) return; if (!moved) { moved = true; g = c.cloneNode(true); g.classList.add("lg-ghost"); g.style.width = r.width + "px"; document.body.appendChild(g); c.classList.add("lg-lift"); }
        g.style.transform = `translate3d(${ev.clientX - ox}px,${ev.clientY - oy}px,0) rotate(-3deg)`; };
      const up = ev => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); c.classList.remove("lg-lift");
        if (moved) { if (g) g.remove(); const el = document.elementFromPoint(ev.clientX, ev.clientY), d = el && el.closest("[data-drop]"); if (d) onDrop(c, d); }
        else { root.querySelectorAll(sel + ".sel").forEach(x => x.classList.remove("sel")); picked = picked === c ? null : c; if (picked) c.classList.add("sel"); } };
      addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up); });
    root.addEventListener("click", e => { const d = e.target.closest("[data-drop]"); if (d && picked) { const c = picked; picked = null; c.classList.remove("sel"); onDrop(c, d); } }); };
  /* ---------- 1: find the card (one wrong card resets everything) ---------- */
  const G1 = (ui, d) => { const V = sh(d.vocab).slice(0, 6); let order, at;
    const draw = () => { order = sh(V.map((_, i) => i)); at = 0; ui.a.innerHTML = `<div class="lg-ask"><small></small><b></b></div><div class="lg-cards">${sh(V.map((v, i) => i)).map(i => `<button type="button" class="lg-card" data-i="${i}"><span class="lg-cf">${esc(V[i][0])}</span><span class="lg-cb"><b>${esc(V[i][0])}</b><i>${esc(V[i][3])}</i></span></button>`).join("")}</div>`; ask(); };
    const ask = () => { ui.a.querySelector(".lg-ask small").textContent = `${at}/${V.length}`; ui.a.querySelector(".lg-ask b").textContent = trWord(V[order[at]]); };
    ui.a.onclick = e => { const c = e.target.closest(".lg-card"); if (!c || c.classList.contains("got")) return;
      if (+c.dataset.i === order[at]) { c.classList.add("got"); at++; ui.say(""); if (at === V.length) { ui.a.querySelector(".lg-ask").classList.add("off"); ui.win(); } else ask(); }
      else { shake(c); ui.say(t("reset"), "bad"); ui.a.querySelectorAll(".lg-card.got").forEach((x, k) => setTimeout(() => x.classList.remove("got"), k * 70)); setTimeout(() => { order = sh(V.map((_, i) => i)); at = 0; ask(); }, 500); } };
    draw(); };
  /* ---------- 2: drag the word into its place ---------- */
  const G2 = (ui, d) => { const rows = sh(d.vocab.filter(v => new RegExp("\\b" + v[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(v[3]))).slice(0, 4), extra = sh(d.vocab.filter(v => !rows.includes(v))).slice(0, 2); let left = rows.length;
    ui.a.innerHTML = `<div class="lg-chips">${sh(rows.concat(extra)).map(v => `<button type="button" class="lg-chip" data-w="${esc(v[0])}">${esc(v[0])}</button>`).join("")}</div><ol class="lg-lines">${rows.map((v, i) => `<li>${esc(v[3]).replace(new RegExp("\\b" + v[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\w*", "i"), `<span class="lg-gap" data-drop="${i}"></span>`)}</li>`).join("")}</ol>`;
    draggable(ui.a, ".lg-chip", (c, g) => { if (g.classList.contains("full")) return; const v = rows[+g.dataset.drop];
      if (c.dataset.w === v[0]) { g.textContent = v[0]; g.classList.add("full"); c.classList.add("used"); if (!--left) ui.win(); } else { shake(c); shake(g); } }); };
  /* ---------- 3: wipe the steamed window ---------- */
  const G3 = (ui, d) => { const R = sh(d.vocab.filter(v => new RegExp("\\b" + v[0], "i").test(v[3]))).slice(0, 3); let n = 0;
    const round = () => { const v = R[n], opts = sh([v[0]].concat(sh(d.vocab.filter(x => x !== v)).slice(0, 2).map(x => x[0])));
      ui.a.innerHTML = `<p class="lg-count">${n + 1}/${R.length}</p><div class="lg-win"><p>${esc(v[3]).replace(new RegExp("\\b" + v[0] + "\\w*", "i"), "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</p><small>${esc(trWord(v))}</small><canvas></canvas></div><div class="lg-opts off">${opts.map(o => `<button type="button" class="lg-opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      const box = ui.a.querySelector(".lg-win"), cv = box.querySelector("canvas"), op = ui.a.querySelector(".lg-opts"); let g, W, H, cleared = false, k = 0;
      const fog = () => { const r = box.getBoundingClientRect(); W = cv.width = Math.max(40, Math.round(r.width)); H = cv.height = Math.max(40, Math.round(r.height)); g = cv.getContext("2d"); cleared = false; cv.style.opacity = 1; op.classList.add("off");
        const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#cfc3b0"); gr.addColorStop(.5, "#e9e1d2"); gr.addColorStop(1, "#b9ab95"); g.globalCompositeOperation = "source-over"; g.fillStyle = gr; g.fillRect(0, 0, W, H);
        for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .16})`; g.beginPath(); g.arc(Math.random() * W, Math.random() * H, 1 + Math.random() * 5, 0, 7); g.fill(); }
        for (let i = 0; i < 9; i++) { const x = Math.random() * W; g.strokeStyle = "rgba(120,104,84,.22)"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, Math.random() * H * .5); g.lineTo(x + (Math.random() - .5) * 8, H); g.stroke(); } };
      const rub = e => { if (cleared) return; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height; g.globalCompositeOperation = "destination-out"; const rg = g.createRadialGradient(x, y, 4, x, y, 34); rg.addColorStop(0, "rgba(0,0,0,1)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 34, 0, 7); g.fill();
        if (++k % 10 === 0) { const im = g.getImageData(0, 0, W, H).data; let c = 0, tot = 0; for (let i = 3; i < im.length; i += 4 * 37) { tot++; if (im[i] < 60) c++; } if (c / tot > .5) { cleared = true; cv.style.opacity = 0; op.classList.remove("off"); } } };
      let down = false; cv.onpointerdown = e => { down = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} rub(e); }; cv.onpointermove = e => { if (down || e.pointerType === "mouse" && e.buttons) rub(e); }; cv.onpointerup = cv.onpointercancel = () => { down = false; };
      op.onclick = e => { const b = e.target.closest(".lg-opt"); if (!b || op.classList.contains("off")) return;
        if (b.dataset.o === v[0]) { box.querySelector("u").textContent = v[0]; box.classList.add("ok"); op.classList.add("off"); setTimeout(() => { n++; n === R.length ? ui.win() : round(); }, 1100); } else { shake(b); fog(); } };
      requestAnimationFrame(fog); };
    round(); };
  /* ---------- 4: build the sentence ---------- */
  const G4 = (ui, d) => { const S = sh(d.speak.concat(d.dict).filter(x => x.split(" ").length >= 3)).sort((a, b) => a.split(" ").length - b.split(" ").length).slice(-4); let n = 0;
    const round = () => { const words = S[n].split(" "); let line = [];
      const draw = () => { ui.a.innerHTML = `<p class="lg-count">${n + 1}/${S.length}</p><div class="lg-line">${line.map(i => `<button type="button" class="lg-tile in" data-i="${i}">${esc(words[i])}</button>`).join("") || "<i></i>"}</div><div class="lg-pool">${pool.map(i => `<button type="button" class="lg-tile${line.includes(i) ? " used" : ""}" data-i="${i}">${esc(words[i])}</button>`).join("")}</div>`; };
      const pool = sh(words.map((_, i) => i)); draw();
      ui.a.onclick = e => { const b = e.target.closest(".lg-tile"); if (!b) return; const i = +b.dataset.i; if (b.classList.contains("in")) line = line.filter(x => x !== i); else if (!line.includes(i)) line.push(i); draw();
        if (line.length === words.length) { if (line.map(x => words[x]).join(" ") === S[n]) { ui.a.querySelector(".lg-line").classList.add("ok"); ui.a.onclick = null; setTimeout(() => { n++; n === S.length ? ui.win() : round(); }, 1000); }
          else { const l = ui.a.querySelector(".lg-line"); shake(l); setTimeout(() => { line = []; draw(); }, 650); } } }; };
    round(); };
  /* ---------- 5: memory pairs ---------- */
  const G5 = (ui, d) => { const V = sh(d.vocab).slice(0, 6), cards = sh(V.flatMap((v, i) => [{ p: i, x: v[0], w: 1 }, { p: i, x: trWord(v), w: 0 }])); let open = [], got = 0, moves = 0, lock = false;
    ui.a.innerHTML = `<p class="lg-count"></p><div class="lg-mem">${cards.map((c, i) => `<button type="button" class="lg-m${c.w ? " w" : ""}" data-i="${i}"><span class="lg-mf"></span><span class="lg-mb">${esc(c.x)}</span></button>`).join("")}</div>`;
    const cnt = () => { ui.a.querySelector(".lg-count").textContent = `${got}/${V.length} · ${moves} ${t("moves")}`; }; cnt();
    ui.a.onclick = e => { const b = e.target.closest(".lg-m"); if (!b || lock || b.classList.contains("up")) return; b.classList.add("up"); open.push(b);
      if (open.length === 2) { moves++; const [a, c] = open.map(x => cards[+x.dataset.i]); if (a.p === c.p && a.w !== c.w) { open.forEach(x => x.classList.add("ok")); open = []; got++; cnt(); if (got === V.length) ui.win(); }
        else { lock = true; const o = open; open = []; cnt(); setTimeout(() => { o.forEach(x => x.classList.remove("up")); lock = false; }, 950); } } }; };
  /* ---------- 6: today or yesterday (three mistakes — start again) ---------- */
  const G6 = (ui) => { let lives, left;
    const draw = () => { lives = 3; left = SORT.length; ui.a.innerHTML = `<p class="lg-count"></p><div class="lg-chips">${sh(SORT).map(([w, k]) => `<button type="button" class="lg-chip" data-k="${k}">${esc(w)}</button>`).join("")}</div><div class="lg-trays"><div class="lg-tray" data-drop="0"><b>Today</b><small>Present</small><p></p></div><div class="lg-tray" data-drop="1"><b>Yesterday</b><small>Past</small><p></p></div></div>`; cnt(); };
    const cnt = () => { ui.a.querySelector(".lg-count").textContent = `${t("left")}: ${lives}`; };
    draggable(ui.a, ".lg-chip", (c, tr) => { if (c.dataset.k === tr.dataset.drop) { c.classList.add("used"); tr.querySelector("p").appendChild($(esc(c.textContent), "lg-in")); tr.classList.add("hit"); setTimeout(() => tr.classList.remove("hit"), 500); if (!--left) ui.win(); }
      else { shake(c); shake(tr); lives--; cnt(); if (!lives) { ui.say(t("reset"), "bad"); setTimeout(() => { draw(); }, 700); } } });
    draw(); };
  /* ---------- 7: true or false (swipe) ---------- */
  const G7 = (ui) => { let q = sh(TF.slice()), done = 0; const tot = q.length;
    const draw = () => { const [s] = q[0]; ui.a.innerHTML = `<p class="lg-count">${done}/${tot}</p><div class="lg-stack"><div class="lg-tf"><p>${esc(s)}</p></div></div><div class="lg-tfb"><button type="button" class="lg-opt" data-a="0">← ${esc(t("f"))}</button><button type="button" class="lg-opt" data-a="1">${esc(t("t"))} →</button></div>`;
      const card = ui.a.querySelector(".lg-tf"); let sx = 0, dx = 0, down = false;
      card.onpointerdown = e => { down = true; sx = e.clientX; try { card.setPointerCapture(e.pointerId); } catch (x) {} card.style.transition = "none"; };
      card.onpointermove = e => { if (!down) return; dx = e.clientX - sx; card.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`; card.dataset.h = dx > 40 ? "t" : dx < -40 ? "f" : ""; };
      card.onpointerup = card.onpointercancel = () => { if (!down) return; down = false; card.style.transition = ""; if (Math.abs(dx) > 90) ans(dx > 0 ? 1 : 0); else { card.style.transform = ""; card.dataset.h = ""; } dx = 0; }; };
    const ans = a => { const [s, ok, why] = q[0], card = ui.a.querySelector(".lg-tf"); card.style.transform = `translateX(${a ? 130 : -130}%) rotate(${a ? 16 : -16}deg)`; card.style.opacity = 0;
      if (a === ok) { done++; q.shift(); ui.say(""); setTimeout(() => q.length ? draw() : (ui.a.innerHTML = "", ui.win()), 420); }
      else { q.push(q.shift()); ui.say(why || (ok ? "It is true — read the story again." : "It is false."), "bad"); setTimeout(draw, 520); } };
    ui.a.onclick = e => { const b = e.target.closest(".lg-tfb .lg-opt"); if (b) ans(+b.dataset.a); };
    draw(); };
  const GAMES = [G1, G2, G3, G4, G5, G6, G7];
  const play = (host, key, ci) => { const ui = shell(ci % 7, host, key, ci); ui.a.onclick = null; GAMES[ci % 7](ui, DEEP[key][ci]); };
  /* ---------- listening: a whole scene, then put the cards in order ---------- */
  const listen = (body, key, ci) => { const ss = sents(STORIES[key].units[ci].note).reduce((o, x) => { if (o.length && /^[a-z]/.test(x)) o[o.length - 1] += " " + x; else o.push(x); return o; }, []), n = Math.min(ss.length, 5), part = ss.slice(0, n), pick = [0, Math.floor((n - 1) / 2), n - 1].filter((x, i, a) => a.indexOf(x) === i).map(i => part[i]); if (pick.length < 3) return;
    const box = $(`<p class="lg-k">${esc(t("lis"))}</p><p class="lg-r">${esc(t("lisP"))}</p><div class="lg-play">${sayBtn(part.join(" "), "big")}<i></i><i></i><i></i><i></i><i></i></div><div class="lg-ord"></div><p class="lg-s" role="status"></p>`, "lg lg-lis"); const k = body.querySelector(".dp-k"); k.after(box);
    const ord = box.querySelector(".lg-ord"), st = box.querySelector(".lg-s"); let order = [], cards = sh(pick.map((_, i) => i)); if (cards.join() === "0,1,2") cards = [1, 2, 0];
    const draw = () => { ord.innerHTML = cards.map(i => `<button type="button" class="lg-oc${order.includes(i) ? " on" : ""}" data-i="${i}"><b>${order.includes(i) ? order.indexOf(i) + 1 : ""}</b><span>${esc(pick[i])}</span></button>`).join(""); }; draw();
    ord.onclick = e => { const b = e.target.closest(".lg-oc"); if (!b) return; const i = +b.dataset.i; if (order.includes(i)) order = order.filter(x => x !== i); else order.push(i); draw();
      if (order.length === pick.length) { if (order.join() === "0,1,2") { ord.classList.add("ok"); st.className = "lg-s win"; st.textContent = t("lisOk"); ord.onclick = null; } else { shake(ord); st.className = "lg-s bad"; st.textContent = t("ord"); setTimeout(() => { order = []; draw(); }, 700); } } }; };
  /* ---------- writing at the end ---------- */
  const writing = (body, key, ci) => { const w = WR[ci]; if (!w || body.querySelector(".lg-wr")) return; const d = DEEP[key][ci], dk = "mv-lab-wr-" + key + ci; let draft = ""; try { draft = localStorage.getItem(dk) || ""; } catch (e) {}
    const box = $(`<p class="lg-k">${esc(t("wr"))} · ${esc(STORIES[key].unit)} ${ci + 1}</p><h3 class="lg-wp">${esc(w.p)}</h3>${LANG !== "en" ? `<p class="lg-r">${esc(w[LANG] || "")}</p>` : ""}
      <textarea class="lg-ta" rows="6" placeholder="${esc(t("wrPh"))}" spellcheck="true" lang="en">${esc(draft)}</textarea>
      <ul class="lg-chk"><li data-c="n"><i></i><span></span></li><li data-c="w"><i></i><span></span></li><li data-c="c"><i></i><span>${esc(t("wrCap"))}</span></li><li data-c="g"><i></i><span>${esc(t("wrGr"))}: ${esc(d.grammar.t)}</span></li></ul>
      <div class="qz-row"><button type="button" class="lv-all" data-w="sample">${esc(t("wrSample"))}</button><button type="button" class="lv-all" data-w="copy">${esc(t("wrCopy"))}</button><a class="lv-all" href="${DM}" target="_blank" rel="noopener">${esc(t("wrSend"))} ↗</a></div><blockquote class="lg-sample" hidden>${esc(w.s)}</blockquote>`, "lg lg-wr"); body.appendChild(box);
    const ta = box.querySelector("textarea"), li = c => box.querySelector(`[data-c="${c}"]`);
    const chk = () => { const v = ta.value.trim(), ss = sents(v).filter(x => x.split(/\s+/).length >= 2), used = d.vocab.filter(x => new RegExp("\\b" + x[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(v)).map(x => x[0]);
      li("n").classList.toggle("ok", ss.length >= w.n); li("n").querySelector("span").textContent = `${ss.length}/${w.n} ${t("wrMin")}`;
      li("w").classList.toggle("ok", used.length >= 2); li("w").querySelector("span").textContent = `${t("wrWords")}: ${used.length ? used.join(", ") : "—"}`;
      li("c").classList.toggle("ok", ss.length > 0 && ss.every(x => /^["“']?[A-Z]/.test(x) && /[.!?]["”']?$/.test(x)));
      li("g").classList.toggle("ok", w.g.test(v)); try { localStorage.setItem(dk, ta.value); } catch (e) {} };
    ta.addEventListener("input", chk); chk();
    box.addEventListener("click", e => { const b = e.target.closest("[data-w]"); if (!b) return; if (b.dataset.w === "sample") box.querySelector(".lg-sample").hidden = false;
      else { try { navigator.clipboard.writeText(ta.value); b.textContent = "✓"; } catch (x) { ta.select(); } } }); };
  /* longer speaking and dictation, from short to long (changed in memory only, only in test mode) */
  DEEP[KEY].forEach((d, ci) => { if (d._lab) return; d._lab = 1; const ns = sents(STORIES[KEY].units[ci].note), plain = ns.filter(x => !/["“”]/.test(x));
    const sp = d.speak.slice().sort((a, b) => a.length - b.length); d.speak = sp.concat([sp[0] + " " + sp[1], plain.slice(0, 2).join(" "), plain.slice(2, 4).join(" ")]).filter((x, i, a) => x && a.indexOf(x) === i);
    const long = plain.filter(x => x.length > 34 && x.length < 90 && !d.dict.includes(x)).sort((a, b) => b.length - a.length)[0];
    d.dict = d.dict.slice().sort((a, b) => a.length - b.length).concat(long ? [long] : []); });
  /* test helper: see the end-of-chapter card without passing the test */
  const pv = document.createElement("button"); pv.type = "button"; pv.className = "lab-pv"; pv.textContent = "▶ accomplishment";
  pv.onclick = () => { const m = location.hash.slice(1).match(/^cafe-(\d+)/); if (m && typeof labStamp === "function") labStamp(KEY, +m[1] - 1, +m[1]); };
  const dress6 = () => { const m = location.hash.slice(1).match(/^cafe-(\d+)(?:\/s(\d))?$/); if (!m) { pv.remove(); return; } if (!pv.isConnected) document.body.appendChild(pv); const ci = +m[1] - 1; if (!DEEP[KEY][ci]) return;
    const body = document.querySelector("#view .dp-body"); if (!body || body.dataset.lab6) return; body.dataset.lab6 = "1";
    const step = [...document.querySelectorAll("#view .dp-st")].findIndex(a => a.classList.contains("now"));
    if (step === 2) { const q = body.querySelector(".dp-quiz"); if (q) play(q, KEY, ci); }
    if (step === 4) listen(body, KEY, ci);
    if (step === 6) writing(body, KEY, ci); };
  const mount6 = Router.mount;
  Router.mount = function () { mount6.call(this); try { dress6(); } catch (e) { console.warn("lab6", e); } };
})();
