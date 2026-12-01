/* ===== living covers (TEST): only with ?covers=test in the address; nothing changes for normal visitors ===== */
(() => {
  let on = false;
  try { on = /[?&]covers=test\b/.test(location.search) || sessionStorage.getItem("mv-cv") === "1"; if (on) sessionStorage.setItem("mv-cv", "1"); } catch (e) { on = /[?&]covers=test\b/.test(location.search); }
  if (!on) return;
  document.documentElement.classList.add("cv-live");
  const R = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join("");
  /* extra layers drawn on top of the original picture (viewBox 1200x600) */
  const OVER = {
    cafe: () => [260, 520, 800].map((x, i) => `<g transform="translate(${x} 320)">${R(3, s => `<path class="cv-steam" style="animation-delay:${(i * .7 + s * .9).toFixed(1)}s" d="M${-10 + s * 10} -4q-10 -14 0 -26t0 -26" stroke="#f6efe3" stroke-width="4" fill="none" stroke-linecap="round"/>`)}</g>`).join("")
      + `<defs><clipPath id="cvMn"><rect x="-106" y="-50" width="212" height="100" rx="6"/></clipPath></defs><g transform="translate(600 505) rotate(-2)" clip-path="url(#cvMn)"><rect class="cv-shine" x="-160" y="-60" width="40" height="120" fill="#fff" opacity=".18" transform="skewX(-20)"/></g>`,
    palace: () => `<defs><linearGradient id="cvPl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe9b0" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect class="cv-glint" x="300" y="40" width="120" height="300" fill="url(#cvPl)"/>`
      + R(14, k => `<circle class="cv-dust" style="animation-delay:${(k * .55).toFixed(2)}s" cx="${380 + (k * 67) % 460}" cy="${380 + (k * 29) % 140}" r="${2 + k % 3}" fill="#ffe6a8"/>`),
    movie: () => R(30, k => `<circle class="cv-bulb" style="animation-delay:${(k % 6) * .25}s" cx="${20 + k * 40}" cy="${76 + Math.sin(k) * 6}" r="16" fill="#ffd77a"/>`)
      + `<rect class="cv-proj" x="250" y="90" width="700" height="330" rx="6" fill="#fff6dc"/><path class="cv-beam" d="M600 600L250 90H950Z" fill="#fff6dc"/>`,
    business: () => R(26, k => `<rect class="cv-win" style="animation-delay:${((k * 37) % 50) / 10}s" x="${(k * 97) % 1200 + 8}" y="${360 + (k * 53) % 220}" width="10" height="14" fill="#ffd27a"/>`),
    ielts: () => `<g transform="translate(1000 160)"><path class="cv-hand" d="M0 0V-72" stroke="#e05a3a" stroke-width="4" stroke-linecap="round"/><circle r="8" fill="#151a2e"/></g>`,
    camp: () => R(10, k => `<circle class="cv-spark" style="animation-delay:${(k * .37).toFixed(2)}s" cx="${510 + (k * 7) % 22}" cy="430" r="${2 + k % 2}" fill="#ffd27a"/>`)
      + `<defs><radialGradient id="cvCg"><stop offset="0" stop-color="#ffb05c" stop-opacity=".9"/><stop offset="1" stop-color="#ffb05c" stop-opacity="0"/></radialGradient></defs><circle class="cv-glow" cx="520" cy="440" r="110" fill="url(#cvCg)"/>`,
    firstweek: () => `<g class="cv-plane"><g transform="translate(180 120) rotate(-12)"><path d="M0 0h120l40 14-40 14H0l-20-14z" fill="#f4f1ea"/><path d="M40 0l-30-40h14l40 40zM40 28l-30 40h14l40-40z" fill="#f4f1ea"/><circle cx="130" cy="14" r="4" fill="#ff7b5c"/></g></g>`,
    roommates: () => `<defs><clipPath id="cvRw"><rect x="120" y="100" width="420" height="260" rx="12"/></clipPath></defs><g clip-path="url(#cvRw)">${[[0, 150, 1], [1, 230, .7]].map(([i, y, s]) => `<g class="cv-cloud" style="animation-delay:${-i * 9}s"><g transform="translate(0 ${y}) scale(${s})" fill="#fff" opacity=".9"><circle r="30"/><circle cx="34" cy="8" r="24"/><circle cx="-32" cy="10" r="22"/><rect x="-54" y="8" width="110" height="26" rx="13"/></g></g>`).join("")}</g>`
      + `<g transform="translate(700 250)">${R(2, s => `<path class="cv-steam" style="animation-delay:${s * 1.1}s" d="M${15 + s * 20} -10q-8 -14 0 -26t0 -26" stroke="#c9bca9" stroke-width="5" fill="none" stroke-linecap="round"/>`)}</g>`,
    trial: () => `<defs><linearGradient id="cvTb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c9" stop-opacity=".35"/><stop offset="1" stop-color="#fff2c9" stop-opacity="0"/></linearGradient></defs>${[240, 720].map((x, i) => `<path class="cv-ray" style="animation-delay:${i * 2.5}s" d="M${x - 40} 88H${x + 40}L${x + 120} 440H${x - 40}Z" fill="url(#cvTb)"/>`).join("")}`,
    editor: () => `<g transform="translate(600 300) rotate(-6)">${[[10, 300], [30, 220], [50, 380], [110, 260]].map(([y, w], i) => `<path class="cv-mark" style="animation-delay:${i * 1.2}s" d="M-280 ${y + 14}h${w}" stroke="#e0453a" stroke-width="5" stroke-linecap="round" pathLength="1"/>`).join("")}</g>`,
    interview: () => `<g transform="translate(600 330)"><rect class="cv-shine2" x="-60" y="-40" width="30" height="80" fill="#fff" opacity=".5"/></g>`,
    client: () => R(6, k => `<circle class="cv-anger" style="animation-delay:${k * .5}s" cx="${600 + Math.cos(k) * 130}" cy="${150 + Math.sin(k) * 110}" r="6" fill="#e0565b"/>`),
    contract: () => `<g transform="translate(980 110)"><circle class="cv-tick" r="46" fill="none" stroke="#fff6c9" stroke-width="4"/></g>`,
    call: () => [[160, 70], [610, 70], [160, 300], [610, 300]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><rect class="cv-talk" style="animation-delay:${i * 2}s" width="430" height="210" rx="14" fill="none" stroke="#3fbf6a" stroke-width="5"/><g class="cv-wave" style="animation-delay:${i * 2}s">${R(5, b => `<rect class="cv-bar" style="animation-delay:${(b * .12).toFixed(2)}s" x="${300 + b * 14}" y="80" width="8" height="30" rx="4" fill="#3fbf6a"/>`)}</g></g>`).join("")
  };
  const KEYS = ["cafe", "palace", "movie", "business", "ielts", "camp", "firstweek", "roommates", "trial", "editor", "interview", "client", "contract", "call"];
  KEYS.forEach(k => { const f = WART[k]; if (!f) return;
    WART[k] = (...a) => { let s = f(...a); s = s.replace('class="gw-svg"', `class="gw-svg cv-${k}"`); if (k === "trial") s = s.replace('<g transform="translate(600 330) rotate(-25)">', '<g transform="translate(600 330) rotate(-25)"><animateTransform attributeName="transform" type="rotate" additive="sum" values="-16 -120 0;-16 -120 0;6 -120 0;0 -120 0;2 -120 0;-16 -120 0" keyTimes="0;.55;.68;.74;.8;1" dur="3s" repeatCount="indefinite"/>'); const o = OVER[k] ? OVER[k]() : ""; const i = s.lastIndexOf("</svg>"); return i < 0 ? s : s.slice(0, i) + o + s.slice(i); }; });
})();
