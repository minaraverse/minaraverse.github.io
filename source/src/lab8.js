/* LAB 8 (TEST only): New Year — natural snowfall + a quiet greeting */
(() => {
  let TEST = false; try { TEST = localStorage.getItem("mv-lab") === "1"; } catch (e) {}
  if (!TEST) return;
  let calm = false; try { calm = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  let off = false; try { off = localStorage.getItem("mv-snow") === "0"; } catch (e) {}
  document.documentElement.classList.add("mv-ny");
  const TXT = { en: "Happy New Year · 2027", az: "Yeni iliniz mübarək · 2027", ru: "С Новым годом · 2027" };
  const lang = () => { let l = "en"; try { l = localStorage.getItem("mv-lang") || "en"; } catch (e) {} return TXT[l] ? l : "en"; };
  const greet = () => { const e = document.querySelector(".h-eyebrow"); if (!e) return; let g = document.querySelector(".lab-ny");
    if (!g) { g = document.createElement("p"); g.className = "lab-ny"; e.parentNode.insertBefore(g, e); }
    const t = TXT[lang()]; if (g.textContent !== t) g.textContent = t; };
  setInterval(greet, 900); greet();

  const cv = document.createElement("canvas"); cv.className = "lab-snow"; cv.setAttribute("aria-hidden", "true");
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "lab-snowbtn";
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M12 5.5l-2-2M12 5.5l2-2M12 18.5l-2 2M12 18.5l2 2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  const paintBtn = () => { btn.setAttribute("aria-pressed", String(!off)); btn.title = btn.ariaLabel = off ? "Snow on" : "Snow off"; cv.style.opacity = off ? "0" : "1"; };
  const mount = () => { document.body.appendChild(cv); document.body.appendChild(btn); paintBtn(); };
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
  if (calm) { off = true; }
  const cx = cv.getContext("2d"); let W = 0, H = 0, D = 1;
  /* soft sprites: a flake is never a hard dot — a few blur levels, slightly uneven */
  const sprite = (r, soft) => { const s = document.createElement("canvas"), n = Math.ceil(r * 2 + 4); s.width = s.height = n; const c = s.getContext("2d"), m = n / 2;
    const g = c.createRadialGradient(m, m, 0, m, m, r); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(soft, "rgba(248,250,255,.55)"); g.addColorStop(1, "rgba(240,245,255,0)");
    c.fillStyle = g; c.beginPath(); c.ellipse(m, m, r, r * .86, .5, 0, 7); c.fill(); return s; };
  /* real six-armed crystals: thin arms with side branches, several shapes */
  const crystal = v => { const n = 96, s = document.createElement("canvas"); s.width = s.height = n; const c = s.getContext("2d"), m = n / 2, L = m - 6;
    c.translate(m, m); c.strokeStyle = "rgba(255,255,255,.96)"; c.lineCap = "round"; c.shadowColor = "rgba(210,225,255,.9)"; c.shadowBlur = 5;
    const br = [[[.38, .2], [.62, .26], [.84, .14]], [[.3, .16], [.52, .3], [.74, .2], [.9, .1]], [[.45, .34], [.78, .18]], [[.26, .12], [.44, .2], [.62, .28], [.8, .16]]][v % 4];
    for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * Math.PI / 3); c.lineWidth = v % 2 ? 2.2 : 2.8; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -L); c.stroke();
      c.lineWidth = v % 2 ? 1.7 : 2.1; br.forEach(b => { const y = -L * b[0], l = L * b[1]; c.beginPath(); c.moveTo(0, y); c.lineTo(l * .87, y - l * .5); c.moveTo(0, y); c.lineTo(-l * .87, y - l * .5); c.stroke(); });
      if (v > 1) { c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -L * .2); c.lineTo(L * .173, -L * .1); c.stroke(); } c.restore(); }
    c.fillStyle = "#fff"; c.beginPath(); c.arc(0, 0, 2.4, 0, 7); c.fill(); return s; };
  const CR = [0, 1, 2, 3].map(crystal);
  let SP = [];
  const size = () => { D = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D;
    SP = [sprite(2.2 * D, .35), sprite(3.6 * D, .3), sprite(6 * D, .22), sprite(13 * D, .12)]; };
  size(); addEventListener("resize", size);
  /* three depths: far (small, slow, dim), mid, near (few, big, out of focus, fast) */
  const flakes = []; const R = Math.random;
  const mk = (z, top) => ({ z, x: R() * (W + 200) - 100, y: top ? -20 - R() * 60 : R() * H,
    r: z === 0 ? 1 + R() * .9 : z === 1 ? 1.7 + R() * 1.6 : 2.6 + R() * 2.6,
    v: (z === 0 ? 22 : z === 1 ? 40 : 66) * (.75 + R() * .55), ph: R() * 6.28, sw: .5 + R() * 1.1, amp: (z + 1) * (5 + R() * 9),
    a: z === 0 ? .5 + R() * .3 : z === 1 ? .7 + R() * .3 : .4 + R() * .25, sp: z === 2 ? (R() < .5 ? 3 : 2) : z === 1 ? (R() < .6 ? 1 : 0) : 0,
    cr: z > 0 || R() < .35 ? (R() * 4 | 0) : -1, rot: R() * 6.28, rv: (R() - .5) * 1.1, cs: z === 0 ? 7 + R() * 4 : z === 1 ? 12 + R() * 9 : 24 + R() * 16 });
  const want = () => { const inLesson = /-\d/.test(location.hash); const base = Math.min(340, Math.round(W * H / 3800)); return Math.round(base * (inLesson ? .3 : 1)); };
  const fill = () => { const n = want(); while (flakes.length < n) { const k = R(); flakes.push(mk(k < .55 ? 0 : k < .9 ? 1 : 2, seeded)); } if (flakes.length > n) flakes.length = n; };
  let seeded = false; fill(); seeded = true; addEventListener("hashchange", fill);
  let last = 0, T = 0, raf = 0;
  const tick = now => { raf = 0; if (off || document.hidden) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; T += dt;
    /* wind: slow gusts that come and go, never a constant slant */
    const wind = 14 * Math.sin(T * .11) + 9 * Math.sin(T * .37 + 1.7) + 5 * Math.sin(T * .9 + .4);
    cx.clearRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < flakes.length; i++) { const f = flakes[i];
      f.y += f.v * dt * (1 + .12 * Math.sin(T * f.sw + f.ph)); f.x += (wind * (.35 + f.z * .45) + Math.cos(T * f.sw + f.ph) * f.amp * .6) * dt;
      if (f.y > H + 30) { flakes[i] = mk(f.z, true); continue; } if (f.x < -120) f.x += W + 220; else if (f.x > W + 120) f.x -= W + 220;
      const s = SP[f.sp], k = f.r / (f.sp === 3 ? 4.2 : f.sp === 2 ? 2.6 : f.sp === 1 ? 1.9 : 1.3) * (f.z === 2 ? 1.6 : 1), w = s.width * k;
      cx.globalAlpha = f.a * (.85 + .15 * Math.sin(T * 2.3 + f.ph));
      if (f.cr < 0) { cx.drawImage(s, f.x * D - w / 2, f.y * D - w / 2, w, w); continue; }
      f.rot += f.rv * dt; const q = f.cs * D, tilt = .72 + .28 * Math.cos(T * f.sw * .8 + f.ph);
      cx.setTransform(Math.cos(f.rot) * tilt, Math.sin(f.rot) * tilt, -Math.sin(f.rot), Math.cos(f.rot), f.x * D, f.y * D);
      if (f.z === 2) cx.globalAlpha *= 1.25; cx.drawImage(CR[f.cr], -q / 2, -q / 2, q, q); cx.setTransform(1, 0, 0, 1, 0, 0); }
    raf = requestAnimationFrame(tick); };
  const go = () => { if (!raf && !off && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  document.addEventListener("visibilitychange", go); go();
  btn.addEventListener("click", () => { off = !off; try { localStorage.setItem("mv-snow", off ? "0" : "1"); } catch (e) {} paintBtn(); if (off) cx.clearRect(0, 0, cv.width, cv.height); go(); });
})();
