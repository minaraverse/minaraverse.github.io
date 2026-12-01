/* ===== live-footage covers: real video loops (free stock, graded to one warm dark palette). One file, each cover plays its own segment. ===== */
const LIVE_VIDEO = "https://d2ol7oe51mr4n9.cloudfront.net/user_3LU1bTNxf2Kpq8N85or2hRXYLmA/8f7f3cd0-29ff-4e73-8e83-74147ad37a6e.mp4";
const LIVE_POSTERS = "https://d2ol7oe51mr4n9.cloudfront.net/user_3LU1bTNxf2Kpq8N85or2hRXYLmA/2e792678-8fbb-4679-b4e7-cb1ce5938dc9.jpg";
const LIVE_KEYS = ["cafe", "tapes", "palace", "movie", "business", "ielts", "camp", "firstweek", "roommates", "trial", "editor", "interview", "client", "contract", "call", "travel"];
const LIVE_SEG = { cafe: [0, 6], tapes: [6, 12], palace: [12, 18], movie: [18, 24], business: [24, 30], ielts: [30, 36], camp: [36, 42], firstweek: [42, 48], roommates: [48, 51.167], trial: [51.167, 57.167], editor: [57.167, 62.084], interview: [62.084, 68.084], client: [68.084, 74.084], contract: [74.084, 80.084], call: [80.084, 86.084], travel: [86.084, 92.084], sea: [92.084, 98.084] };
function liveVideo(k) { return `<video muted playsinline webkit-playsinline preload="none" disablepictureinpicture tabindex="-1" aria-hidden="true"></video>`; }
function livePoster(k) { const P = LIVE_KEYS.concat("sea"), i = P.indexOf(k), x = (i % 4) * 480, y = Math.floor(i / 4) * 270;
  return `<svg viewBox="${x} ${y} 480 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${LIVE_POSTERS}" xlink:href="${LIVE_POSTERS}" x="0" y="0" width="1920" height="1350"/></svg>`; }
function liveArt(k) { return `<div class="gw-svg gw-ph lvc" data-lv="${k}">${livePoster(k)}${liveVideo(k)}</div>`; }
if (typeof WART !== "undefined") LIVE_KEYS.forEach(k => { WART[k] = () => liveArt(k); });
(() => {
  let calm = false; try { calm = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData); } catch (e) {}
  if (calm || !("IntersectionObserver" in window)) return;
  const start = el => { const v = el.querySelector("video"), seg = LIVE_SEG[el.dataset.lv]; if (!v || !seg) return;
    if (!v.dataset.ok) { v.dataset.ok = "1"; v.src = LIVE_VIDEO + "#t=" + seg[0];
      v.addEventListener("loadedmetadata", () => { try { v.currentTime = seg[0]; } catch (e) {} });
      v.addEventListener("playing", () => el.classList.add("lv-play"));
      v.addEventListener("timeupdate", () => { if (v.currentTime >= seg[1] - .32 && !v.dataset.dip) { v.dataset.dip = "1"; el.classList.add("lv-dip");
        setTimeout(() => { try { v.currentTime = seg[0]; } catch (e) {} setTimeout(() => { el.classList.remove("lv-dip"); delete v.dataset.dip; }, 160); }, 260); }
        else if (v.currentTime < seg[0] - .5) { try { v.currentTime = seg[0]; } catch (e) {} } }); }
    const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) start(e.target); else { const v = e.target.querySelector("video"); if (v && !v.paused) v.pause(); } }), { rootMargin: "80px" });
  setInterval(() => document.querySelectorAll(".lvc:not([data-io])").forEach(el => { el.dataset.io = "1"; io.observe(el); }), 700);
})();
