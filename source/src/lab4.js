/* ===== LAB 4 (test-only, ?lab=1): living portrait, headings lit by light, gold thread ===== */
(() => {
  let ON = false; try { ON = localStorage.getItem("mv-lab") === "1"; } catch (e) {}
  if (!ON || typeof VIEWS === "undefined" || !VIEWS.home) return;
  let off = null;
  const home4 = VIEWS.home;
  VIEWS.home = root => { const r = home4(root);
    try { if (off) off();
      /* phone pass: no wine-red page tint behind the cards */
      const TN = { tapes: "#1f2440", movie: "#221a3a", roommates: "#22203a", wild: "#1c2233" };
      root.querySelectorAll(".h-card[data-tint]").forEach(c => { const k = (c.getAttribute("href") || "").slice(1); if (TN[k]) c.dataset.tint = TN[k]; });
      /* 1: portrait breathes, light passes over it */
      const arch = root.querySelector(".h-arch"); if (arch) { arch.classList.add("lab-arch"); const l = document.createElement("i"); l.className = "lab-plight"; arch.appendChild(l); }
      /* 2: headings appear as the light reaches them */
      const hs = [...root.querySelectorAll(".h-h2")];
      if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("lab-lit"); io.unobserve(e.target); } }), { threshold: .35 });
        hs.forEach(h => { h.classList.add("lab-h"); io.observe(h); }); }
      /* 3: gold thread */
      const stops = [...root.querySelectorAll(".h-nav a[data-jump]")].map(a => ({ el: document.getElementById(a.dataset.jump), t: a.textContent.replace(/[^\p{L}\p{N}\s&-]/gu, "").trim() })).filter(s => s.el);
      const th = document.createElement("nav"); th.className = "lab-thread"; th.setAttribute("aria-hidden", "true");
      th.innerHTML = `<span class="lab-thread-l"><i></i></span>` + stops.map((s, i) => `<button type="button" data-i="${i}" tabindex="-1"><b></b><em>${esc(s.t)}</em></button>`).join("");
      document.body.appendChild(th);
      const fill = th.querySelector(".lab-thread-l i"), bs = [...th.querySelectorAll("button")];
      let tick = 0;
      const place = () => { tick = 0; const max = Math.max(1, document.documentElement.scrollHeight - innerHeight), p = Math.min(1, Math.max(0, scrollY / max)); fill.style.transform = `scaleY(${p})`;
        stops.forEach((s, i) => { const y = Math.min(1, Math.max(0, (s.el.getBoundingClientRect().top + scrollY - innerHeight * .3) / max)); bs[i].style.top = (y * 100) + "%"; bs[i].classList.toggle("on", p >= y - .002); }); };
      const onS = () => { if (!tick) tick = requestAnimationFrame(place); };
      addEventListener("scroll", onS, { passive: true }); addEventListener("resize", onS); place(); setTimeout(place, 1500);
      th.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const s = stops[+b.dataset.i]; if (s) s.el.scrollIntoView({ behavior: "smooth", block: "start" }); });
      const gone = () => { if (document.body.dataset.view !== "home") off(); };
      addEventListener("hashchange", gone);
      off = () => { removeEventListener("scroll", onS); removeEventListener("resize", onS); removeEventListener("hashchange", gone); th.remove(); off = null; };
    } catch (e) {}
    return r; };
})();
