/* ===== LAB 6 (live since 14 Dec 2026): Baku Café — every step of every chapter has its own format; scene listening, longer speaking, writing at the end ===== */
(() => {
  let TEST = false; try { TEST = localStorage.getItem("mv-lab") === "1"; } catch (e) {}
  if (typeof VIEWS === "undefined" || typeof DEEP === "undefined" || !DEEP.cafe) return;
  if (TEST) window.MV_OPEN_ALL = true; /* only the test view walks every chapter without passing tests */
  const $ = (h, c) => { const d = document.createElement("div"); if (c) d.className = c; d.innerHTML = h; return d; };
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sents = s => (String(s || "").match(/[^.!?…]+[.!?…]+["”’']*|[^.!?…]+$/g) || []).map(x => x.trim()).filter(Boolean);
  const rx = w => new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\w*", "i");
  const X = { en: { spell: ["Spell the word", "Read the meaning and tap the letters in the right order. Three wrong letters — the word starts again."], match: ["Match the pairs", "Tap a word, then tap its meaning."], odd: ["Odd one out", "Three words go together, one does not. Tap the odd one. One mistake — back to the first card."], gFix: ["Find the mistake", "One word in the sentence is wrong. Tap it, then choose the right word."], lTf: ["Listen and decide", "Listen to the scene first. Then read each card: true — swipe right, false — swipe left."], torn: "The page is torn. Listen to the story and tap the strip that comes next.", mic: "Speak", listening: "Listening…", heardL: "I heard", edit: "Edit", sayThis: "Say", good: "Good!", almost: "Not quite — try once more.", skip: "Go on", noMic: "Voice input does not work in this browser — type your line.", type: "Type your line…", ok: "OK", won: "Done — beautifully.", again: "Play again", reset: "Everything goes back. Try again!", next: "Next step", moves: "moves", left: "mistakes left", t: "True", f: "False", yes: "Correct", no: "Wrong", nextLine: "Next line", found: "words found", said: "I said it", you: "You", wr: "Writing", wrMin: "sentences", wrWords: "words from this chapter", wrCap: "capital letters and full stops", wrGr: "grammar of this chapter", wrSample: "Show a sample answer", wrCopy: "Copy my text", wrSend: "Send to Minara", wrPh: "Write here…", ord: "Wrong order — listen once more.", lisOk: "Yes — that is right.",
      pick: ["Find the card", "Read the meaning and pull the right card. One wrong card — and all your cards go back."], drag: ["Drag the word into its place", "Drag each word into the right sentence. You can also tap a word, then tap the gap."], wipe: ["Wipe the window", "The window is steamed up. Wipe it with your finger, read, then choose. Wrong — the mist comes back."], build: ["Build the sentence", "Tap the words in the right order. If the sentence is wrong, the words fall back."], memory: ["Find the pairs", "Turn two cards. A word and its meaning stay open."], sort: ["Today or yesterday?", "Move each verb to the right tray. Three mistakes — start again."], swipe: ["True or false?", "Read the card. Swipe right for true, left for false — or use the buttons."],
      gSwipe: ["Correct or wrong?", "Is the sentence correct? Swipe right for correct, left for wrong."], gBuild: ["Put the grammar in order", "Build each sentence from the rule above."], gStreak: ["Three in a row", "Choose the right card three times in a row. One mistake — back to the first card."], gWipe: ["Behind the glass", "Wipe the glass, read the task and choose the right answer."],
      deck: "One card at a time. Tap the card to turn it over.", wl: "Listen first. Do you know the word? Tap the card to check.", lines: "Read line by line. Tap to bring in the next line.", hid: "Some words are hidden in the mist. Tap each one to read it.",
      lOrder: ["Listen to the scene", "Listen to the whole scene first — as many times as you like. Then put the cards in the order you heard them."], lHeard: ["Which words did you hear?", "Listen to the scene. Tap only the words you heard. One wrong word — start again."], lGaps: ["Listen and fill the gaps", "Listen to the scene and drag the missing words into the text."],
      role: ["Role-play", "A real conversation. Listen, then tap the microphone and say your line — it is written into the chat."], ans: ["Answer aloud", "Listen to the question, tap the microphone and answer about yourself in a full sentence."] },
    az: { spell: ["Sözü hərf-hərf yığ", "Mənanı oxu və hərflərə düzgün ardıcıllıqla toxun. Üç səhv hərf — söz yenidən başlayır."], match: ["Cütləri birləşdir", "Sözə, sonra onun mənasına toxun."], odd: ["Artıq söz", "Üç söz bir-birinə uyğundur, biri yox. Artıq sözə toxun. Bir səhv — birinci karta qayıdırsan."], gFix: ["Səhvi tap", "Cümlədə bir söz səhvdir. Ona toxun, sonra düzgün sözü seç."], lTf: ["Dinlə və qərar ver", "Əvvəlcə səhnəni dinlə. Sonra hər kartı oxu: doğrudursa sağa, yanlışdırsa sola çək."], torn: "Səhifə cırılıb. Hekayəni dinlə və növbəti zolağa toxun.", mic: "Danış", listening: "Dinləyirəm…", heardL: "Eşitdim", edit: "Düzəlt", sayThis: "De", good: "Əla!", almost: "Tam deyil — bir də cəhd et.", skip: "Davam et", noMic: "Bu brauzerdə səslə yazmaq işləmir — replikanı yaz.", type: "Replikanı yaz…", ok: "OK", won: "Hazırdır — əla.", again: "Yenidən oyna", reset: "Hər şey geri qayıtdı. Yenidən cəhd et!", next: "Növbəti addım", moves: "gediş", left: "səhv haqqı", t: "Doğru", f: "Yanlış", yes: "Düzdür", no: "Səhvdir", nextLine: "Növbəti sətir", found: "söz tapıldı", said: "Dedim", you: "Sən", wr: "Yazı", wrMin: "cümlə", wrWords: "bu fəslin sözləri", wrCap: "böyük hərflər və nöqtələr", wrGr: "bu fəslin qrammatikası", wrSample: "Nümunə cavabı göstər", wrCopy: "Mətnimi kopyala", wrSend: "Minaraya göndər", wrPh: "Bura yaz…", ord: "Ardıcıllıq səhvdir — bir də dinlə.", lisOk: "Bəli — düzdür.",
      pick: ["Kartı tap", "Mənanı oxu və düzgün kartı çək. Bir səhv kart — bütün kartların geri qayıdır."], drag: ["Sözü yerinə sürüklə", "Hər sözü düzgün cümləyə sürüklə. Sözə, sonra boşluğa toxuna da bilərsən."], wipe: ["Pəncərəni sil", "Pəncərə buxarlanıb. Barmağınla sil, oxu, sonra seç. Səhv — duman geri qayıdır."], build: ["Cümləni qur", "Sözlərə düzgün ardıcıllıqla toxun. Cümlə səhvdirsə, sözlər geri düşür."], memory: ["Cütləri tap", "İki kartı çevir. Söz və mənası açıq qalır."], sort: ["Bu gün, yoxsa dünən?", "Hər feli düzgün qaba apar. Üç səhv — yenidən başla."], swipe: ["Doğru, yoxsa yanlış?", "Kartı oxu. Doğrudursa sağa, yanlışdırsa sola çək — və ya düymələrdən istifadə et."],
      gSwipe: ["Düzdür, yoxsa səhv?", "Cümlə düzdürmü? Düzdürsə sağa, səhvdirsə sola çək."], gBuild: ["Qrammatikanı sırala", "Yuxarıdakı qaydaya görə hər cümləni qur."], gStreak: ["Ardıcıl üç dəfə", "Ardıcıl üç dəfə düzgün kartı seç. Bir səhv — birinci karta qayıdırsan."], gWipe: ["Şüşənin arxasında", "Şüşəni sil, tapşırığı oxu və düzgün cavabı seç."],
      deck: "Hər dəfə bir kart. Kartı çevirmək üçün ona toxun.", wl: "Əvvəlcə dinlə. Sözü bilirsən? Yoxlamaq üçün karta toxun.", lines: "Sətir-sətir oxu. Növbəti sətir üçün toxun.", hid: "Bəzi sözlər dumanda gizlənib. Oxumaq üçün hər birinə toxun.",
      lOrder: ["Səhnəni dinlə", "Əvvəlcə bütün səhnəni dinlə — istədiyin qədər. Sonra kartları eşitdiyin ardıcıllıqla düz."], lHeard: ["Hansı sözləri eşitdin?", "Səhnəni dinlə. Yalnız eşitdiyin sözlərə toxun. Bir səhv söz — yenidən başla."], lGaps: ["Dinlə və boşluqları doldur", "Səhnəni dinlə və çatışmayan sözləri mətnə sürüklə."],
      role: ["Rollu oyun", "Əsl söhbət. Dinlə, sonra mikrofona toxun və replikanı de — o, çata yazılır."], ans: ["Ucadan cavab ver", "Sualı dinlə, mikrofona toxun və özün haqqında tam cümlə ilə cavab ver."] },
    ru: { spell: ["Собери слово по буквам", "Прочитай значение и нажимай буквы по порядку. Три неверные буквы — слово начинается заново."], match: ["Соедини пары", "Нажми слово, потом его значение."], odd: ["Лишнее слово", "Три слова подходят друг другу, одно нет. Нажми лишнее. Одна ошибка — и ты снова на первой карте."], gFix: ["Найди ошибку", "В предложении одно слово неверное. Нажми на него, потом выбери правильное."], lTf: ["Послушай и реши", "Сначала послушай сцену. Потом читай карты: правда — смахни вправо, неправда — влево."], torn: "Страница порвана. Слушай историю и нажимай полоску, которая идёт следующей.", mic: "Говорить", listening: "Слушаю…", heardL: "Я услышал", edit: "Исправить", sayThis: "Скажи", good: "Отлично!", almost: "Не совсем — попробуй ещё раз.", skip: "Дальше", noMic: "В этом браузере голосовой ввод не работает — напиши реплику.", type: "Напиши реплику…", ok: "OK", won: "Готово — красиво.", again: "Сыграть ещё", reset: "Всё вернулось. Попробуй ещё раз!", next: "Следующий шаг", moves: "ходов", left: "ошибок осталось", t: "Правда", f: "Неправда", yes: "Верно", no: "Ошибка", nextLine: "Следующая строка", found: "слов найдено", said: "Я сказал(а)", you: "Вы", wr: "Письмо", wrMin: "предложений", wrWords: "слова этой главы", wrCap: "заглавные буквы и точки", wrGr: "грамматика этой главы", wrSample: "Показать пример ответа", wrCopy: "Скопировать мой текст", wrSend: "Отправить Минаре", wrPh: "Пиши здесь…", ord: "Порядок неверный — послушай ещё раз.", lisOk: "Да, верно.",
      pick: ["Найди карту", "Прочитай значение и вытяни нужную карту. Одна неверная карта — и все твои карты возвращаются."], drag: ["Перетащи слово на место", "Перетащи каждое слово в нужное предложение. Можно коснуться слова, потом пропуска."], wipe: ["Протри окно", "Окно запотело. Протри его пальцем, прочитай и выбери. Ошибся — туман возвращается."], build: ["Собери предложение", "Нажимай слова в правильном порядке. Если предложение неверное, слова падают обратно."], memory: ["Найди пары", "Открой две карты. Слово и его значение остаются открытыми."], sort: ["Сегодня или вчера?", "Перенеси каждый глагол на нужный поднос. Три ошибки — начинай заново."], swipe: ["Правда или нет?", "Прочитай карту. Правда — смахни вправо, неправда — влево. Или нажми кнопку."],
      gSwipe: ["Верно или ошибка?", "Предложение правильное? Верно — смахни вправо, ошибка — влево."], gBuild: ["Собери по правилу", "Собери каждое предложение по правилу выше."], gStreak: ["Три подряд", "Выбери верную карту три раза подряд. Одна ошибка — и ты снова на первой карте."], gWipe: ["За стеклом", "Протри стекло, прочитай задание и выбери верный ответ."],
      deck: "По одной карте. Коснись карты, чтобы перевернуть.", wl: "Сначала послушай. Знаешь это слово? Коснись карты, чтобы проверить.", lines: "Читай по строчке. Коснись, чтобы появилась следующая.", hid: "Некоторые слова спрятаны в тумане. Коснись каждого, чтобы прочитать.",
      lOrder: ["Послушай сцену", "Сначала послушай всю сцену — сколько угодно раз. Потом расставь карты в том порядке, в каком услышал(а)."], lHeard: ["Какие слова ты услышал(а)?", "Послушай сцену. Нажимай только те слова, которые прозвучали. Одно лишнее слово — начинай заново."], lGaps: ["Слушай и заполняй пропуски", "Послушай сцену и перетащи пропущенные слова в текст."],
      role: ["Диалог по ролям", "Настоящий разговор. Послушай, нажми микрофон и скажи свою реплику — она запишется в чат."], ans: ["Ответь вслух", "Послушай вопрос, нажми микрофон и ответь о себе полным предложением."] } };
  const t = k => (X[LANG] || X.en)[k];
  /* writing tasks: prompt, hint in the learner's language, minimum sentences, grammar pattern, sample */
  const WR = [
    { p: "Write 3 sentences about you: your name, your age and your city.", az: "Özün haqqında 3 cümlə yaz: adın, yaşın və şəhərin.", ru: "Напиши 3 предложения о себе: имя, возраст и город.", n: 3, g: /\b(am|is|are|'m|'s|'re)\b/i, s: "I am Aysel. I am twenty years old. I am from Ganja, but now I live in Baku." },
    { p: "You are in Baku Café. Order a drink, ask the price and say thank you. Write 3 sentences.", az: "Sən Baku Café-dəsən. İçki sifariş et, qiyməti soruş və təşəkkür et. 3 cümlə yaz.", ru: "Ты в Baku Café. Закажи напиток, спроси цену и поблагодари. Напиши 3 предложения.", n: 3, g: /\bcan i have\b|\bhow much\b/i, s: "Can I have a coffee with milk, please? How much is it? Thank you very much!" },
    { p: "What food do you like? What have you got at home today? Write 3–4 sentences. Use some and any.", az: "Hansı yeməyi sevirsən? Bu gün evdə nə var? 3–4 cümlə yaz. some və any işlət.", ru: "Какую еду ты любишь? Что есть дома сегодня? Напиши 3–4 предложения со словами some и any.", n: 3, g: /\b(some|any)\b/i, s: "I like soup and salad. Today we have got some bread and some cheese at home. We haven't got any cake. I'd like some qutab!" },
    { p: "A tourist asks you the way from your home to a shop or a park. Write 3–4 sentences. Use Go, Turn, on the left / right.", az: "Turist evindən mağazaya və ya parka yolu soruşur. 3–4 cümlə yaz. Go, Turn, on the left / right işlət.", ru: "Турист спрашивает дорогу от твоего дома до магазина или парка. Напиши 3–4 предложения: Go, Turn, on the left / right.", n: 3, g: /\b(go|turn)\b/i, s: "It's easy. Go straight on to the end of the street. Then turn right. The shop is on your left. It's about five minutes on foot." },
    { p: "Look around you now. What are people doing? Write 4 sentences with am / is / are + -ing.", az: "İndi ətrafına bax. İnsanlar nə edir? am / is / are + -ing ilə 4 cümlə yaz.", ru: "Посмотри вокруг. Что люди делают сейчас? Напиши 4 предложения с am / is / are + -ing.", n: 4, g: /\b(am|is|are|'m|'s|'re)\s+\w+ing\b/i, s: "I am sitting at my desk. My mother is making tea. My brother is playing a game. Two birds are singing outside." },
    { p: "What did you do yesterday? Write 4 sentences in the past. Use was / were and verbs with -ed.", az: "Dünən nə etdin? Keçmiş zamanda 4 cümlə yaz. was / were və -ed feillərini işlət.", ru: "Что ты делал(а) вчера? Напиши 4 предложения в прошедшем времени: was / were и глаголы на -ed.", n: 4, g: /\b(was|were)\b|\b\w+ed\b/i, s: "Yesterday I was at home. I cooked dinner with my sister. We watched a film. It was a good day, and I was happy." },
    { p: "Mini-essay. What are your plans for next year? Write 4–5 sentences with be going to. Last sentence: is Leyla's idea good? Why?", az: "Mini-esse. Gələn il üçün planların nədir? be going to ilə 4–5 cümlə yaz. Son cümlə: Leylanın ideyası yaxşıdır? Niyə?", ru: "Мини-сочинение. Какие у тебя планы на следующий год? Напиши 4–5 предложений с be going to. Последнее предложение: хорошая ли идея у Лейлы? Почему?", n: 4, g: /\bgoing to\b/i, s: "Next year I am going to study English every day. I am going to visit Sheki in spring. My friend is going to help me. We are going to try Sheki halva. I think Leyla's idea is good, because people love sweet things." } ];
  const ASK = { 4: [["What are you doing now?", "I am …ing", /\b(am|'m)\s+\w+ing\b/i], ["Where are you sitting?", "I am sitting …", /\bsitting\b/i], ["What is your friend doing now?", "He / She is …ing", /\b(is|'s)\s+\w+ing\b/i], ["Are you drinking tea or coffee?", "I am drinking …", /\b(drinking|tea|coffee|water)\b/i]],
    2: [["What would you like to eat?", "I'd like …", /\b(i'd|i would)\s+like\b/i], ["Would you like some tea?", "Yes, please. / No, thank you.", /\b(yes|no)\b/i], ["Have you got any bread at home?", "Yes, I've got some … / No, I haven't got any …", /\b(some|any|yes|no)\b/i], ["What food do you like?", "I like …", /\bi\s+(like|love)\b/i]],
    5: [["Where were you yesterday?", "Yesterday I was …", /\b(was|were)\b/i], ["What did you do last weekend?", "I … (cooked / watched / visited)", /\b\w+ed\b|\b(went|was|had|saw|met|ate|made)\b/i], ["Was it a good day?", "Yes, it was. / No, it wasn't.", /\b(was|wasn't|yes|no)\b/i], ["Who was with you?", "I was with …", /\b(was|were|with)\b/i]] };
  /* fresh grammar sentences for the games: never the examples shown in the rule card */
  const GX = [["Kamran is a student.", "Leyla and Kamran are in the café.", "The windows are big.", "I am from Baku.", "The café is near Fountain Square."],
    ["Can I have a glass of water, please?", "Can I have the menu, please?", "Can we have two coffees, please?", "Can I have a tea with lemon, please?", "Can I have the bill, please?"],
    ["There is some soup today.", "Have you got any cakes?", "We haven't got any salad.", "I'd like some qutab, please.", "There are some cakes on the menu."],
    ["Go to the end of the street.", "Turn right at the bank.", "Go past the park.", "Then turn left at the café.", "Go straight on for five minutes."],
    ["Orkhan is carrying plates.", "Leyla is talking to a customer.", "We are waiting for our coffee.", "The children are playing by the door.", "I am sitting by the window."],
    ["Leyla was happy yesterday.", "Thirty people were at the party.", "Orkhan helped Leyla in the kitchen.", "Everybody danced after dinner.", "The guests thanked Leyla."],
    ["Leyla is going to visit Sheki.", "They are going to paint the walls.", "I am going to learn English.", "Orkhan is going to count the money.", "We are going to open in spring."]];
  const SORT = [["play", 0], ["played", 1], ["is", 0], ["was", 1], ["sing", 0], ["sang", 1], ["dance", 0], ["danced", 1], ["are", 0], ["were", 1], ["bring", 0], ["brought", 1]];
  const TF = [["Leyla is going to open a second café.", 1, ""], ["The new café is going to be in Ganja.", 0, "It is going to be in Sheki, her hometown."], ["She is going to sell Sheki halva there.", 1, ""], ["Kamran is going to help her with the money.", 0, "Orkhan is going to help with the money. Kamran is going to make a website."], ["Leyla is sitting with a notebook today.", 1, ""], ["The second café is going to open next winter.", 0, "Next spring, Baku Café is going to have a little sister."]];
  /* ---------- which stories are dressed, and how every day of each is planned ---------- */
  const XS = { cafe: { plan: { words: ["mist", "deck", "wl", "mist", "deck", "wl", "mist"], story: ["book", "torn", "hid", "book", "torn", "hid", "book"], practice: ["pick", "drag", "wipe", "build", "memory", "sort", "swipe"], grammar: ["gSwipe", "gBuild", "gStreak", "gWipe", "gSwipe", "gBuild", "gStreak"], listen: ["order", "heard", "gaps", "order", "heard", "gaps", "order"], speak: ["rep", "role", "ans", "rep", "ans", "ans", "rep"] }, GX, WR, ASK, SORT, TFp: TF } };
  if (TEST && typeof DEEP_FW !== "undefined" && STORIES.firstweek) { if (!DEEP.firstweek) DEEP.firstweek = DEEP_FW; XS.firstweek = LABX_FW; } /* First Week in Baku: test view only until approved */
  window.MV_LAB_STORIES = XS;
  /* ---------- shared ---------- */
  const shell = (host, tr, done) => { host.innerHTML = `<div class="lg"><p class="lg-k">${esc(tr[0])}</p><p class="lg-r">${esc(tr[1])}</p><div class="lg-a"></div><p class="lg-s" role="status"></p></div>`;
    const a = host.querySelector(".lg-a"), s = host.querySelector(".lg-s");
    const ui = { a, s, say: (m, cls) => { s.textContent = m || ""; s.className = "lg-s " + (cls || ""); },
      win: () => { s.className = "lg-s win"; s.innerHTML = `<b>${esc(t("won"))}</b>`; a.onclick = null; if (done) done(host.querySelector(".lg"), ui); } };
    return ui; };
  /* marks a lesson step as done and offers the next one */
  const finish = (key, ci, step, replay) => (box) => { try { dpMark(key, ci, step); } catch (e) {} const st = document.querySelectorAll(".dp-st")[step]; if (st) st.classList.add("done");
    if (box.querySelector(".lg-end")) return; box.appendChild($(`${replay ? `<button type="button" class="lv-all lg-again">${esc(t("again"))}</button>` : ""}<a class="qz-btn" href="#${key}-${ci + 1}/s${step + 2}">${esc(t("next"))}: ${esc(L(DP_STEPS[step + 1][1]))} →</a>`, "qz-row lg-end"));
    const ag = box.querySelector(".lg-again"); if (ag) ag.onclick = replay; };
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
  /* ---------- engines (all take plain data, so every step can use them) ---------- */
  const E = {
    /* pull the right card; one wrong card sends every card back */
    pick: (ui, items) => { let order, at; const ask = () => { ui.a.querySelector(".lg-ask small").textContent = `${at}/${items.length}`; ui.a.querySelector(".lg-ask b").textContent = items[order[at]].ask; };
      ui.a.innerHTML = `<div class="lg-ask"><small></small><b></b></div><div class="lg-cards">${sh(items.map((_, i) => i)).map(i => `<button type="button" class="lg-card" data-i="${i}"><span class="lg-cf">${esc(items[i].face)}</span><span class="lg-cb"><b>${esc(items[i].face)}</b><i>${esc(items[i].back)}</i></span></button>`).join("")}</div>`;
      order = sh(items.map((_, i) => i)); at = 0; ask();
      ui.a.onclick = e => { const c = e.target.closest(".lg-card"); if (!c || c.classList.contains("got")) return;
        if (+c.dataset.i === order[at]) { c.classList.add("got"); at++; ui.say(""); if (at === items.length) { ui.a.querySelector(".lg-ask").classList.add("off"); ui.win(); } else ask(); }
        else { shake(c); ui.say(t("reset"), "bad"); ui.a.querySelectorAll(".lg-card.got").forEach((x, k) => setTimeout(() => x.classList.remove("got"), k * 70)); setTimeout(() => { order = sh(items.map((_, i) => i)); at = 0; ask(); }, 500); } }; },
    /* drag chips into gaps; rows: [{html with {gap}, ans}] */
    drag: (ui, rows, extra, top) => { let left = rows.length;
      ui.a.innerHTML = `${top || ""}<div class="lg-chips">${sh(rows.map(r => r.ans).concat(extra || [])).map(w => `<button type="button" class="lg-chip" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div><ol class="lg-lines">${rows.map((r, i) => `<li>${r.html.replace("{gap}", `<span class="lg-gap" data-drop="${i}"></span>`)}</li>`).join("")}</ol>`;
      draggable(ui.a, ".lg-chip", (c, g) => { if (g.classList.contains("full")) return; const r = rows[+g.dataset.drop];
        if (c.dataset.w === r.ans) { g.textContent = r.ans; g.classList.add("full"); c.classList.add("used"); if (!--left) ui.win(); } else { shake(c); shake(g); } }); },
    /* wipe the steamed glass, then choose; rounds: [{html, hint, ans, opts, fill}] */
    wipe: (ui, R) => { let n = 0;
      const round = () => { const v = R[n];
        ui.a.innerHTML = `<p class="lg-count">${n + 1}/${R.length}</p><div class="lg-win"><p>${v.html}</p>${v.hint ? `<small>${esc(v.hint)}</small>` : ""}<canvas></canvas></div><div class="lg-opts off">${sh(v.opts).map(o => `<button type="button" class="lg-opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
        const box = ui.a.querySelector(".lg-win"), cv = box.querySelector("canvas"), op = ui.a.querySelector(".lg-opts"); let g, W, H, cleared = false, k = 0;
        const fog = () => { const r = box.getBoundingClientRect(); W = cv.width = Math.max(40, Math.round(r.width)); H = cv.height = Math.max(40, Math.round(r.height)); g = cv.getContext("2d"); cleared = false; cv.style.opacity = 1; op.classList.add("off");
          const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#cfc3b0"); gr.addColorStop(.5, "#e9e1d2"); gr.addColorStop(1, "#b9ab95"); g.globalCompositeOperation = "source-over"; g.fillStyle = gr; g.fillRect(0, 0, W, H);
          for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .16})`; g.beginPath(); g.arc(Math.random() * W, Math.random() * H, 1 + Math.random() * 5, 0, 7); g.fill(); }
          for (let i = 0; i < 9; i++) { const x = Math.random() * W; g.strokeStyle = "rgba(120,104,84,.22)"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, Math.random() * H * .5); g.lineTo(x + (Math.random() - .5) * 8, H); g.stroke(); } };
        const rub = e => { if (cleared) return; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height; g.globalCompositeOperation = "destination-out"; const rg = g.createRadialGradient(x, y, 4, x, y, 34); rg.addColorStop(0, "rgba(0,0,0,1)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 34, 0, 7); g.fill();
          if (++k % 10 === 0) { const im = g.getImageData(0, 0, W, H).data; let c = 0, tot = 0; for (let i = 3; i < im.length; i += 4 * 37) { tot++; if (im[i] < 60) c++; } if (c / tot > .5) { cleared = true; cv.style.opacity = 0; op.classList.remove("off"); } } };
        let down = false; cv.onpointerdown = e => { down = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} rub(e); }; cv.onpointermove = e => { if (down || e.pointerType === "mouse" && e.buttons) rub(e); }; cv.onpointerup = cv.onpointercancel = () => { down = false; };
        op.onclick = e => { const b = e.target.closest(".lg-opt"); if (!b || op.classList.contains("off")) return;
          if (b.dataset.o === v.ans) { const u = box.querySelector("u"); if (u) u.textContent = v.ans; else box.querySelector("p").innerHTML = esc(v.ans); box.classList.add("ok"); op.classList.add("off"); setTimeout(() => { n++; n === R.length ? ui.win() : round(); }, 1200); } else { shake(b); fog(); } };
        requestAnimationFrame(fog); };
      round(); },
    build: (ui, S) => { let n = 0;
      const round = () => { const words = S[n].split(" "), pool = sh(words.map((_, i) => i)); let line = [];
        const draw = () => { ui.a.innerHTML = `<p class="lg-count">${n + 1}/${S.length}</p><div class="lg-line">${line.map(i => `<button type="button" class="lg-tile in" data-i="${i}">${esc(words[i])}</button>`).join("") || "<i></i>"}</div><div class="lg-pool">${pool.map(i => `<button type="button" class="lg-tile${line.includes(i) ? " used" : ""}" data-i="${i}">${esc(words[i])}</button>`).join("")}</div>`; };
        draw();
        ui.a.onclick = e => { const b = e.target.closest(".lg-tile"); if (!b) return; const i = +b.dataset.i; if (b.classList.contains("in")) line = line.filter(x => x !== i); else if (!line.includes(i)) line.push(i); draw();
          if (line.length === words.length) { if (line.map(x => words[x]).join(" ") === S[n]) { ui.a.querySelector(".lg-line").classList.add("ok"); ui.a.onclick = null; setTimeout(() => { n++; n === S.length ? ui.win() : round(); }, 1000); }
            else { shake(ui.a.querySelector(".lg-line")); setTimeout(() => { line = []; draw(); }, 650); } } }; };
      round(); },
    memory: (ui, P) => { const cards = sh(P.flatMap((p, i) => [{ p: i, x: p[0], w: 1 }, { p: i, x: p[1], w: 0 }])); let open = [], got = 0, moves = 0, lock = false;
      ui.a.innerHTML = `<p class="lg-count"></p><div class="lg-mem">${cards.map((c, i) => `<button type="button" class="lg-m${c.w ? " w" : ""}" data-i="${i}"><span class="lg-mf"></span><span class="lg-mb">${esc(c.x)}</span></button>`).join("")}</div>`;
      const cnt = () => { ui.a.querySelector(".lg-count").textContent = `${got}/${P.length} · ${moves} ${t("moves")}`; }; cnt();
      ui.a.onclick = e => { const b = e.target.closest(".lg-m"); if (!b || lock || b.classList.contains("up")) return; b.classList.add("up"); open.push(b);
        if (open.length === 2) { moves++; const [a, c] = open.map(x => cards[+x.dataset.i]); if (a.p === c.p && a.w !== c.w) { open.forEach(x => x.classList.add("ok")); open = []; got++; cnt(); if (got === P.length) ui.win(); }
          else { lock = true; const o = open; open = []; cnt(); setTimeout(() => { o.forEach(x => x.classList.remove("up")); lock = false; }, 950); } } }; },
    sort: (ui, items, trays) => { let lives, left;
      const cnt = () => { ui.a.querySelector(".lg-count").textContent = `${t("left")}: ${lives}`; };
      const draw = () => { lives = 3; left = items.length; ui.a.innerHTML = `<p class="lg-count"></p><div class="lg-chips">${sh(items).map(([w, k]) => `<button type="button" class="lg-chip" data-k="${k}">${esc(w)}</button>`).join("")}</div><div class="lg-trays">${trays.map((tr, i) => `<div class="lg-tray" data-drop="${i}"><b>${esc(tr[0])}</b><small>${esc(tr[1])}</small><p></p></div>`).join("")}</div>`; cnt(); };
      draggable(ui.a, ".lg-chip", (c, tr) => { if (c.dataset.k === tr.dataset.drop) { c.classList.add("used"); tr.querySelector("p").appendChild($(esc(c.textContent), "lg-in")); tr.classList.add("hit"); setTimeout(() => tr.classList.remove("hit"), 500); if (!--left) ui.win(); }
        else { shake(c); shake(tr); lives--; cnt(); if (!lives) { ui.say(t("reset"), "bad"); setTimeout(draw, 700); } } });
      draw(); },
    /* swipe cards right / left; cards: [[text, ok(1|0), why]] */
    swipe: (ui, C, yes, no) => { let q = sh(C.slice()), done = 0; const tot = q.length;
      const draw = () => { ui.a.innerHTML = `<p class="lg-count">${done}/${tot}</p><div class="lg-stack"><div class="lg-tf"><p>${esc(q[0][0])}</p></div></div><div class="lg-tfb"><button type="button" class="lg-opt" data-a="0">← ${esc(no)}</button><button type="button" class="lg-opt" data-a="1">${esc(yes)} →</button></div>`;
        const card = ui.a.querySelector(".lg-tf"); let sx = 0, dx = 0, down = false;
        card.onpointerdown = e => { down = true; sx = e.clientX; try { card.setPointerCapture(e.pointerId); } catch (x) {} card.style.transition = "none"; };
        card.onpointermove = e => { if (!down) return; dx = e.clientX - sx; card.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`; card.dataset.h = dx > 40 ? "t" : dx < -40 ? "f" : ""; };
        card.onpointerup = card.onpointercancel = () => { if (!down) return; down = false; card.style.transition = ""; if (Math.abs(dx) > 90) ans(dx > 0 ? 1 : 0); else { card.style.transform = ""; card.dataset.h = ""; } dx = 0; }; };
      const ans = a => { const [s, ok, why] = q[0], card = ui.a.querySelector(".lg-tf"); card.style.transform = `translateX(${a ? 130 : -130}%) rotate(${a ? 16 : -16}deg)`; card.style.opacity = 0;
        if (a === ok) { done++; q.shift(); ui.say(""); setTimeout(() => q.length ? draw() : (ui.a.innerHTML = "", ui.win()), 420); }
        else { q.push(q.shift()); ui.say(why || "", "bad"); setTimeout(draw, 520); } };
      ui.a.onclick = e => { const b = e.target.closest(".lg-tfb .lg-opt"); if (b) ans(+b.dataset.a); };
      draw(); },
    /* right card several times in a row; one mistake sends you back to the first; rounds: [{ask, opts (correct first)}] */
    streak: (ui, R) => { let n = 0;
      const draw = () => { const r = R[n]; ui.a.innerHTML = `<div class="lg-streak">${R.map((_, i) => `<i class="${i < n ? "on" : i === n ? "now" : ""}"></i>`).join("")}</div>${r.ask ? `<div class="lg-ask"><b>${esc(r.ask)}</b></div>` : ""}<div class="lg-cards two">${sh(r.opts.map((o, i) => [o, i])).map(([o, i]) => `<button type="button" class="lg-card flat" data-ok="${i === 0 ? 1 : 0}"><span class="lg-cf">${esc(o)}</span></button>`).join("")}</div>`; };
      ui.a.onclick = e => { const c = e.target.closest(".lg-card"); if (!c) return; if (c.dataset.ok === "1") { c.classList.add("hit"); ui.say(""); setTimeout(() => { n++; n === R.length ? (ui.a.querySelector(".lg-streak").innerHTML = R.map(() => `<i class="on"></i>`).join(""), ui.win()) : draw(); }, 700); }
        else { shake(c); ui.say(t("reset"), "bad"); setTimeout(() => { n = 0; draw(); }, 650); } };
      draw(); },
    /* spell the word letter by letter; items: [{ask, word}] */
    spell: (ui, W) => { let n = 0;
      const round = () => { const w = W[n].word, letters = w.split("").map((c, i) => ({ c, i })).filter(x => x.c !== " "), pool = sh(letters); let at = 0, miss = 0;
        const draw = () => { ui.a.innerHTML = `<p class="lg-count">${n + 1}/${W.length}</p><div class="lg-ask"><b>${esc(W[n].ask)}</b></div><div class="lg-word">${w.split("").map((c, i) => c === " " ? `<i class="sp"></i>` : `<i class="${letters.findIndex(x => x.i === i) < at ? "on" : ""}">${letters.findIndex(x => x.i === i) < at ? esc(c) : ""}</i>`).join("")}</div><div class="lg-pool">${pool.map(x => `<button type="button" class="lg-tile lt${x.used ? " used" : ""}" data-i="${x.i}">${esc(x.c)}</button>`).join("")}</div>`; };
        draw();
        ui.a.onclick = e => { const b = e.target.closest(".lg-tile"); if (!b) return; const x = pool.find(y => y.i === +b.dataset.i), need = letters[at];
          if (x.c.toLowerCase() === need.c.toLowerCase()) { x.used = true; at++; draw(); if (at === letters.length) { ui.a.querySelector(".lg-word").classList.add("ok"); ui.a.onclick = null; ui.say(""); setTimeout(() => { n++; n === W.length ? ui.win() : round(); }, 900); } }
          else { shake(b); miss++; if (miss >= 3) { ui.say(t("reset"), "bad"); setTimeout(round, 600); } } }; };
      round(); },
    /* two columns: tap a word, then its meaning; pairs: [[a, b]] */
    match: (ui, P) => { const L = sh(P.map((_, i) => i)), R = sh(P.map((_, i) => i)); let pick = null, left = P.length;
      ui.a.innerHTML = `<div class="lg-cols"><div>${L.map(i => `<button type="button" class="lg-mc a" data-i="${i}">${esc(P[i][0])}</button>`).join("")}</div><div>${R.map(i => `<button type="button" class="lg-mc b" data-i="${i}">${esc(P[i][1])}</button>`).join("")}</div></div>`;
      ui.a.onclick = e => { const b = e.target.closest(".lg-mc"); if (!b || b.classList.contains("ok")) return;
        if (b.classList.contains("a")) { ui.a.querySelectorAll(".lg-mc.sel").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); pick = b; return; }
        if (!pick) { shake(b); return; }
        if (pick.dataset.i === b.dataset.i) { [pick, b].forEach(x => { x.classList.remove("sel"); x.classList.add("ok"); x.style.order = String(P.length - left); }); pick = null; if (!--left) ui.win(); }
        else { shake(b); shake(pick); } }; },
    /* tap the wrong word, then choose the right one; rounds: [{bad, good}] */
    fixtap: (ui, R0) => { const R = R0.map(r => { const a = r.bad.split(" "), b = r.good.split(" "); let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; let ea = a.length - 1, eb = b.length - 1; while (ea >= i && eb >= i && a[ea] === b[eb]) { ea--; eb--; }
        return ea === i ? { words: a, at: i, right: b.slice(i, eb + 1).join(" ") || "—", good: r.good } : null; }).filter(Boolean); let n = 0; if (!R.length) { ui.win(); return; }
      const round = () => { const r = R[n], others = sh(R.filter(x => x !== r).map(x => x.right).concat(["are", "is", "have", "has"]).filter(x => x !== r.right && x !== r.words[r.at])).slice(0, 2);
        ui.a.innerHTML = `<p class="lg-count">${n + 1}/${R.length}</p><div class="lg-fix">${r.words.map((w, i) => `<button type="button" class="lg-fw" data-i="${i}">${esc(w)}</button>`).join(" ")}</div><div class="lg-opts off">${sh([r.right].concat(others)).map(o => `<button type="button" class="lg-opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
        const op = ui.a.querySelector(".lg-opts");
        ui.a.onclick = e => { const w = e.target.closest(".lg-fw"), o = e.target.closest(".lg-opt");
          if (w && op.classList.contains("off")) { if (+w.dataset.i === r.at) { w.classList.add("bad"); op.classList.remove("off"); ui.say(""); } else shake(w); }
          if (o && !op.classList.contains("off")) { if (o.dataset.o === r.right) { ui.a.querySelector(".lg-fix").innerHTML = `<span class="lg-fixed">${esc(r.good)}</span>`; op.classList.add("off"); ui.a.onclick = null; setTimeout(() => { n++; n === R.length ? ui.win() : round(); }, 1100); } else shake(o); } }; };
      round(); },
    /* tap only the words you heard; words: [{w, in}] */
    heard: (ui, W, top) => { const need = W.filter(x => x.in).length; let got = 0;
      const draw = () => { got = 0; ui.a.innerHTML = `${top}<p class="lg-count">0/${need}</p><div class="lg-chips">${sh(W).map(x => `<button type="button" class="lg-chip tap" data-in="${x.in ? 1 : 0}">${esc(x.w)}</button>`).join("")}</div>`; };
      ui.a.onclick = e => { const c = e.target.closest(".lg-chip"); if (!c || c.classList.contains("hit")) return; if (c.dataset.in === "1") { c.classList.add("hit"); got++; ui.a.querySelector(".lg-count").textContent = `${got}/${need}`; ui.say(""); if (got === need) ui.win(); }
        else { shake(c); ui.say(t("reset"), "bad"); setTimeout(draw, 650); } };
      draw(); } };
  /* ---------- step 3 · practice: seven games ---------- */
  const practice = (host, key, ci) => { const d = DEEP[key][ci], V = d.vocab, withEx = V.filter(v => rx(v[0]).test(v[3])), X = XS[key], k = X.plan.practice[ci];
    const ui = shell(host, t(k), finish(key, ci, 2, () => practice(host, key, ci)));
    if (k === "pick") E.pick(ui, sh(V).slice(0, 6).map(v => ({ ask: trWord(v), face: v[0], back: v[3] })));
    if (k === "drag") { const rows = sh(withEx).slice(0, 4); E.drag(ui, rows.map(v => ({ html: esc(v[3]).replace(rx(v[0]), "{gap}"), ans: v[0] })), sh(V.filter(v => !rows.includes(v))).slice(0, 2).map(v => v[0])); }
    if (k === "wipe") E.wipe(ui, sh(withEx).slice(0, 3).map(v => ({ html: esc(v[3]).replace(rx(v[0]), "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>"), hint: trWord(v), ans: v[0], opts: [v[0]].concat(sh(V.filter(x => x !== v)).slice(0, 2).map(x => x[0])) })));
    if (k === "build") E.build(ui, sh(d.speak.concat(d.dict).filter(x => x.split(" ").length >= 3 && x.split(" ").length <= 9)).sort((a, b) => a.split(" ").length - b.split(" ").length).slice(-4));
    if (k === "memory") E.memory(ui, sh(V).slice(0, 6).map(v => [v[0], trWord(v)]));
    if (k === "sort") E.sort(ui, X.SORT, [["Today", "Present"], ["Yesterday", "Past"]]);
    if (k === "swipe") E.swipe(ui, X.TFp, t("t"), t("f"));
    if (k === "spell") E.spell(ui, sh(V).slice(0, 5).map(v => ({ ask: trWord(v), word: v[0] })));
    if (k === "match") E.match(ui, sh(V).slice(0, 6).map(v => [v[0], trWord(v)]));
    if (k === "odd") E.streak(ui, (X.ODD[ci] || []).map(o => ({ ask: "", opts: [o[0][o[1]]].concat(o[0].filter((_, i) => i !== o[1])) }))); };
  /* ---------- step 4 · grammar: four formats ---------- */
  const grammar = (host, key, ci) => { const G = DEEP[key][ci].grammar, gap = G.qs.filter(q => q[3] && q[3].t === "gap"), fix = G.qs.filter(q => q[3] && q[3].t === "fix"), mc = G.qs.filter(q => !q[3] || !q[3].t), X = XS[key], GXc = (X.GX && X.GX[ci]) || [], k = X.plan.grammar[ci];
    document.querySelectorAll("#view .dp-rule ul li:not(:first-child)").forEach(li => li.remove());
    const ui = shell(host, t(k), finish(key, ci, 3, () => grammar(host, key, ci)));
    const fill = (q, o) => q[0].replace(/_{2,}/, o);
    if (k === "gSwipe") { const C = []; gap.forEach(q => q[1].forEach((o, i) => C.push([fill(q, o), i === 0 ? 1 : 0, fill(q, q[1][0])]))); fix.forEach(q => { C.push([q[0], 0, q[1][0]]); q[1].forEach((o, i) => C.push([o, i === 0 ? 1 : 0, q[1][0]])); }); GXc.forEach(x => C.push([x, 1, ""])); E.swipe(ui, sh(C).slice(0, 8), t("yes"), t("no")); }
    if (k === "gBuild") E.build(ui, sh(GXc.filter(x => !G.ex.includes(x))).slice(0, 4));
    if (k === "gStreak") E.streak(ui, gap.map(q => ({ ask: q[0], opts: q[1] })).concat(fix.map(q => ({ ask: "✗ " + q[0], opts: q[1] })), mc.map(q => ({ ask: q[0], opts: q[1] }))));
    if (k === "gWipe") E.wipe(ui, gap.map(q => ({ html: esc(q[0]).replace(/_{2,}/, "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>"), ans: q[1][0], opts: q[1] })).concat(fix.map(q => ({ html: "<s>" + esc(q[0]) + "</s>", ans: q[1][0], opts: q[1] })), mc.map(q => ({ html: esc(q[0]), ans: q[1][0], opts: q[1] }))));
    if (k === "gFix") { const R = []; fix.forEach(q => R.push({ bad: q[0], good: q[1][0] })); gap.forEach(q => R.push({ bad: fill(q, q[1][1]), good: fill(q, q[1][0]) })); mc.forEach(q => { if (/correct/i.test(q[0])) R.push({ bad: q[1][1], good: q[1][0] }); }); E.fixtap(ui, R); } };
  /* ---------- step 1 · words: mist / one card at a time / listen first ---------- */
  const words = (body, key, ci) => { const k = ["mist", "deck", "wl"].indexOf(XS[key].plan.words[ci]), V = DEEP[key][ci].vocab, ul = body.querySelector(".dp-words"), hint = body.querySelector(".lv-hint"); if (!ul || !k) return;
    if (hint) hint.remove();
    if (k === 1) { let i = 0; const box = $(`<p class="lv-hint"><span>${esc(t("deck"))}</span></p><div class="lw-deck"><button type="button" class="lw-card"><span class="lw-f"></span><span class="lw-b"></span></button><div class="lw-nav"><button type="button" class="lv-all" data-d="-1">←</button><span></span><button type="button" class="lv-all" data-d="1">→</button></div></div>`);
      const card = box.querySelector(".lw-card"), draw = () => { const v = V[i]; card.classList.remove("up"); card.querySelector(".lw-f").innerHTML = `<b>${esc(v[0])}</b>${sayBtn(v[0], "big")}`; card.querySelector(".lw-b").innerHTML = `<b>${esc(trWord(v))}</b><i>${esc(v[3])}</i>`; box.querySelector(".lw-nav span").textContent = `${i + 1}/${V.length}`; };
      box.addEventListener("click", e => { const n = e.target.closest("[data-d]"); if (n) { i = (i + +n.dataset.d + V.length) % V.length; card.classList.add("swap"); setTimeout(() => { draw(); card.classList.remove("swap"); }, 220); return; } if (e.target.closest(".lw-card") && !e.target.closest(".say")) card.classList.toggle("up"); });
      ul.replaceWith(box); draw(); }
    if (k === 2) { const box = $(`<p class="lv-hint"><span>${esc(t("wl"))}</span></p><div class="lw-grid">${V.map((v, i) => `<div class="lw-t" style="--i:${i}">${sayBtn(v[0], "big")}<div class="lw-tw"><b>${esc(v[0])}</b><small>${esc(trWord(v))}</small></div></div>`).join("")}</div>`);
      box.addEventListener("click", e => { const c = e.target.closest(".lw-t"); if (c && !e.target.closest(".say")) c.classList.add("open"); }); ul.replaceWith(box); } };
  /* ---------- step 2 · story: book / line by line / hidden words ---------- */
  const story = (body, key, ci) => { const k = ["book", "torn", "hid"].indexOf(XS[key].plan.story[ci]), st = body.querySelector(".lv-story"); if (!st || !k) return; const ps = [...st.querySelectorAll("p")];
    if (k === 1) { st.classList.add("lv-lines"); const note = STORIES[key].units[ci].note, say = body.querySelector(".lv-say"); if (say) say.style.display = "none";
      const top = $(`<span>${esc(t("torn"))}</span><b></b>`, "lv-hint dark"), pl = $(`${sayBtn(note, "big")}<i></i><i></i><i></i><i></i><i></i>`, "lg-play dark"), strips = $("", "lv-strips"); st.before(top); st.before(pl); st.after(strips); let n = 0;
      const draw = () => { top.querySelector("b").textContent = `${n}/${ps.length}`; if (n >= ps.length) { strips.remove(); if (say) say.style.display = ""; return; }
        const rest = ps.map((_, i) => i).filter(i => i > n), opts = sh([n].concat(sh(rest).slice(0, 2)));
        strips.innerHTML = opts.map(i => `<button type="button" class="lv-strip" data-i="${i}" style="--r:${(Math.random() * 2.4 - 1.2).toFixed(2)}deg">${esc(ps[i].textContent)}</button>`).join(""); };
      strips.onclick = e => { const b = e.target.closest(".lv-strip"); if (!b) return; if (+b.dataset.i === n) { b.classList.add("fly"); const p = ps[n]; setTimeout(() => { p.classList.add("show"); setTimeout(() => p.classList.add("in"), 30); n++; draw(); }, 380); } else shake(b); };
      draw(); }
    if (k === 2) { let tot = 0, got = 0; const V = DEEP[key][ci].vocab, info = $(`<span>${esc(t("hid"))}</span><b></b>`, "lv-hint dark"); st.before(info);
      V.forEach(v => { const re = new RegExp("\\b(" + v[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\w*)", "i"); for (const p of ps) { if (re.test(p.textContent) && !new RegExp("<[^>]*" + v[0], "i").test(p.innerHTML)) { const h = p.innerHTML.replace(re, `<button type="button" class="lv-hid">$1</button>`); if (h !== p.innerHTML) { p.innerHTML = h; tot++; break; } } } });
      const cnt = () => { info.querySelector("b").textContent = `${got}/${tot} ${t("found")}`; }; cnt(); st.addEventListener("click", e => { const b = e.target.closest(".lv-hid"); if (b && !b.classList.contains("open")) { b.classList.add("open"); got++; cnt(); } }); } };
  /* ---------- step 5 · listening: order / which words / fill the gaps ---------- */
  const listen = (body, key, ci) => { const ss = sents(STORIES[key].units[ci].note).reduce((o, x) => { if (o.length && /^[a-z]/.test(x)) o[o.length - 1] += " " + x; else o.push(x); return o; }, []), V0 = DEEP[key][ci].vocab, cntV = m => V0.filter(v => rx(v[0]).test(ss.slice(0, m).join(" "))).length, n = (() => { let m = Math.min(ss.length, 5); if (key !== "cafe") while (m < Math.min(ss.length, 10) && cntV(m) < 4) m++; return m; })(), part = ss.slice(0, n), text = part.join(" "), k = ["order", "heard", "gaps", "tf"].indexOf(XS[key].plan.listen[ci]), V = DEEP[key][ci].vocab;
    const player = `<div class="lg-play">${sayBtn(text, "big")}<i></i><i></i><i></i><i></i><i></i></div>`, host = $("", "lg-lis"); body.querySelector(".dp-k").after(host);
    if (k === 0) { const pick = [0, Math.floor((n - 1) / 2), n - 1].filter((x, i, a) => a.indexOf(x) === i).map(i => part[i]); if (pick.length < 3) { host.remove(); return; } const ui = shell(host, t("lOrder"));
      ui.a.innerHTML = player + `<div class="lg-ord"></div>`; const ord = ui.a.querySelector(".lg-ord"); let order = [], cards = sh(pick.map((_, i) => i)); if (cards.join() === "0,1,2") cards = [1, 2, 0];
      const draw = () => { ord.innerHTML = cards.map(i => `<button type="button" class="lg-oc${order.includes(i) ? " on" : ""}" data-i="${i}"><b>${order.includes(i) ? order.indexOf(i) + 1 : ""}</b><span>${esc(pick[i])}</span></button>`).join(""); }; draw();
      ord.onclick = e => { const b = e.target.closest(".lg-oc"); if (!b) return; const i = +b.dataset.i; if (order.includes(i)) order = order.filter(x => x !== i); else order.push(i); draw();
        if (order.length === pick.length) { if (order.join() === "0,1,2") { ord.classList.add("ok"); ui.say(t("lisOk"), "win"); ord.onclick = null; } else { shake(ord); ui.say(t("ord"), "bad"); setTimeout(() => { order = []; draw(); }, 700); } } }; }
    if (k === 1) { const inn = V.filter(v => rx(v[0]).test(text)).slice(0, 5), other = DEEP[key][(ci + 3) % DEEP[key].length].vocab.filter(v => !rx(v[0]).test(text)).slice(0, 4); if (inn.length < 2) { host.remove(); return; }
      E.heard(shell(host, t("lHeard")), inn.map(v => ({ w: v[0], in: 1 })).concat(other.map(v => ({ w: v[0], in: 0 }))), player); }
    if (k === 3) { const C = (XS[key].TF && XS[key].TF[ci]) || []; if (C.length < 2) { host.remove(); return; } listenTf(shell(host, t("lTf")), C, player); }
    if (k === 2) { const used = [], rows = []; part.forEach(s => { const v = V.find(x => !used.includes(x) && rx(x[0]).test(s)); if (v && rows.length < 4) { used.push(v); const m = s.match(rx(v[0])); rows.push({ html: esc(s).replace(esc(m[0]), "{gap}"), ans: m[0] }); } else rows.push({ html: esc(s), ans: null }); });
      const real = rows.filter(r => r.ans); if (real.length < 2) { host.remove(); return; } const ui = shell(host, t("lGaps")); let left = real.length;
      ui.a.innerHTML = player + `<div class="lg-chips">${sh(real.map(r => r.ans).concat(sh(V.filter(v => !used.includes(v))).slice(0, 2).map(v => v[0]))).map(w => `<button type="button" class="lg-chip" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div><p class="lg-text">${rows.map((r, i) => r.html.replace("{gap}", `<span class="lg-gap" data-drop="${i}"></span>`)).join(" ")}</p>`;
      draggable(ui.a, ".lg-chip", (c, g) => { if (g.classList.contains("full")) return; const r = rows[+g.dataset.drop]; if (c.dataset.w === r.ans) { g.textContent = r.ans; g.classList.add("full"); c.classList.add("used"); if (!--left) ui.win(); } else { shake(c); shake(g); } }); } };
  const listenTf = (ui, C, player) => { ui.a.innerHTML = player + `<div class="lg-sub"></div>`; const sub = { a: ui.a.querySelector(".lg-sub"), s: ui.s, say: ui.say, win: () => { ui.say(t("lisOk"), "win"); } }; E.swipe(sub, C, t("t"), t("f")); };
  /* ---------- step 6 · speaking: repeat / role-play / answer about yourself ---------- */
  const speaking = (body, key, ci) => { const X = XS[key], k = ["rep", "role", "ans"].indexOf(X.plan.speak[ci]); if (k < 1) return; const title = body.querySelector(".dp-k"), host = $("", "lg-spk"); let lines;
    if (k === 1) { const qs = (STORIES[key].units[ci].note.match(/["“][^"”]+["”]/g) || []).map(x => x.replace(/^["“]|["”]$/g, "").replace(/,$/, ".")); if (qs.length >= 3) lines = qs.slice(0, 6).map((x, i) => ({ me: i % 2 === 1, say: x, show: x })); }
    if (!lines) { const A = X.ASK && X.ASK[ci]; if (!A) return; lines = A.flatMap(([q, a, re]) => [{ me: false, say: q, show: q }, { me: true, say: "", show: a, re }]); }
    [...body.children].forEach(c => { if (c !== title) c.remove(); }); body.onclick = null; body.appendChild(host);
    const role = !!lines[1].say, ui = shell(host, t(role ? "role" : "ans"), finish(key, ci, 5)), SR = window.SpeechRecognition || window.webkitSpeechRecognition; let at = 0;
    const MIC = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;
    const good = (l, txt) => { const w = norm(txt).split(" ").filter(Boolean); if (role) { const tg = norm(l.show).split(" "); return wordDist(tg, w) <= Math.max(1, Math.floor(tg.length * .34)); } return w.length >= 2 && (!l.re || l.re.test(txt)); };
    ui.a.innerHTML = `<div class="lg-talk"></div>`; const talk = ui.a.querySelector(".lg-talk");
    const next = () => { if (at >= lines.length) { ui.win(); return; } const l = lines[at], i = at, b = document.createElement("div"); b.className = "lg-b" + (l.me ? " me" : "");
      if (!l.me) { b.innerHTML = `<p>${sayBtn(l.say, "sm")}<span>${esc(l.show)}</span></p>`; talk.appendChild(b); at++; next(); return; }
      b.innerHTML = `<small>${esc(t("you"))}</small><p class="lg-tgt"><em>${esc(t("sayThis"))}:</em> <span>${esc(l.show)}</span>${l.say ? sayBtn(l.say, "sm") : ""}</p><div class="lg-rec"><button type="button" class="lg-mic" aria-label="${esc(t("mic"))}">${MIC}</button><span class="lg-heard">${SR ? "" : esc(t("noMic"))}</span></div><div class="lg-typed" hidden><input type="text" lang="en" autocapitalize="sentences" placeholder="${esc(t("type"))}"><button type="button" class="lv-all" data-ok>${esc(t("ok"))}</button></div><p class="lg-res"></p>`;
      talk.appendChild(b);
      const mic = b.querySelector(".lg-mic"), heard = b.querySelector(".lg-heard"), typed = b.querySelector(".lg-typed"), inp = typed.querySelector("input"), res = b.querySelector(".lg-res"); let tries = 0, done = false;
      const judge = txt => { if (done) return; tries++; heard.innerHTML = `<i>${esc(t("heardL"))}:</i> “${esc(txt)}” <button type="button" class="lg-edit">${esc(t("edit"))}</button>`; inp.value = txt;
        if (good(l, txt)) { done = true; b.classList.add("done"); res.textContent = t("good"); if (mic.isConnected) mic.remove(); const ed = b.querySelector(".lg-edit"); if (ed) ed.remove(); typed.hidden = true; at = i + 1; setTimeout(next, 500); }
        else { res.innerHTML = `${esc(t("almost"))}${tries >= 2 ? ` <button type="button" class="lg-skip">${esc(t("skip"))} →</button>` : ""}`; shake(b); } };
      if (!SR) { mic.remove(); typed.hidden = false; }
      else mic.onclick = () => { if (mic.classList.contains("on")) return; mic.classList.add("on"); heard.textContent = t("listening");
        try { const rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 3; let got = false;
          rec.onresult = ev => { got = true; const alts = Array.from(ev.results[0]).map(a => a.transcript); judge(alts.find(a => good(l, a)) || alts[0]); };
          rec.onerror = () => { mic.classList.remove("on"); if (!got) { heard.textContent = t("noMic"); typed.hidden = false; } }; rec.onend = () => { mic.classList.remove("on"); if (!got && heard.textContent === t("listening")) heard.textContent = ""; }; rec.start(); }
        catch (x) { mic.classList.remove("on"); heard.textContent = t("noMic"); typed.hidden = false; } };
      b.addEventListener("click", e => { if (e.target.closest(".lg-edit")) { typed.hidden = false; inp.focus(); } if (e.target.closest("[data-ok]") && inp.value.trim()) judge(inp.value.trim());
        if (e.target.closest(".lg-skip")) { done = true; b.classList.add("done", "soft"); res.textContent = ""; if (mic.isConnected) mic.remove(); typed.hidden = true; at = i + 1; next(); } });
      inp.addEventListener("keydown", e => { if (e.key === "Enter" && inp.value.trim()) judge(inp.value.trim()); }); };
    next(); };
  /* ---------- writing at the end ---------- */
  const writing = (body, key, ci) => { const w = XS[key].WR && XS[key].WR[ci]; if (!w || body.querySelector(".lg-wr")) return; const d = DEEP[key][ci], dk = "mv-lab-wr-" + key + ci; let draft = ""; try { draft = localStorage.getItem(dk) || ""; } catch (e) {}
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
  /* longer speaking and dictation, from short to long (changed in memory only) */
  Object.keys(XS).forEach(KEY => DEEP[KEY].forEach((d, ci) => { if (d._lab) return; d._lab = 1; const ns = sents(STORIES[KEY].units[ci].note), plain = ns.filter(x => !/["“”]/.test(x));
    const sp = d.speak.slice().sort((a, b) => a.length - b.length); d.speak = sp.concat([sp[0] + " " + sp[1], plain.slice(0, 2).join(" "), plain.slice(2, 4).join(" ")]).filter((x, i, a) => x && a.indexOf(x) === i);
    const long = plain.filter(x => x.length > 34 && x.length < 90 && !d.dict.includes(x)).sort((a, b) => b.length - a.length)[0];
    d.dict = d.dict.slice().sort((a, b) => a.length - b.length).concat(long ? [long] : []); }));
  /* test helper: see the end-of-chapter card without passing the test */
  const pv = document.createElement("button"); pv.type = "button"; pv.className = "lab-pv"; pv.textContent = "▶ accomplishment";
  const here = () => { const m = location.hash.slice(1).match(/^([a-z0-9]+)-(\d+)(?:\/s(\d))?$/); return m && XS[m[1]] && DEEP[m[1]] && DEEP[m[1]][+m[2] - 1] ? { key: m[1], ci: +m[2] - 1 } : null; };
  pv.onclick = () => { const h = here(); if (h && typeof labStamp === "function") labStamp(h.key, h.ci, h.ci + 1); };
  const dress6 = () => { const h = here(); if (!h) { pv.remove(); return; } if (TEST && !pv.isConnected) document.body.appendChild(pv); const KEY = h.key, ci = h.ci;
    const body = document.querySelector("#view .dp-body"); if (!body || body.dataset.lab6) return; body.dataset.lab6 = "1";
    const step = [...document.querySelectorAll("#view .dp-st")].findIndex(a => a.classList.contains("now")), q = body.querySelector(".dp-quiz");
    if (step === 0) words(body, KEY, ci);
    if (step === 1) story(body, KEY, ci);
    if (step === 2 && q) practice(q, KEY, ci);
    if (step === 3 && q) grammar(q, KEY, ci);
    if (step === 4) listen(body, KEY, ci);
    if (step === 5) speaking(body, KEY, ci);
    if (step === 6) writing(body, KEY, ci); };
  const mount6 = Router.mount;
  Router.mount = function () { mount6.call(this); try { dress6(); } catch (e) { console.warn("lab6", e); } };
})();
