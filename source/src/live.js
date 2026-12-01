/* ===== live-footage covers: real video loops (free stock, graded to one warm dark palette). One file, each cover plays its own segment. ===== */
const LIVE_VIDEO = "https://d2ol7oe51mr4n9.cloudfront.net/user_3LU1bTNxf2Kpq8N85or2hRXYLmA/61b0ad52-be7a-4ca4-854c-f9b0a8c34580.mp4";
const LIVE_POSTERS = "https://d2ol7oe51mr4n9.cloudfront.net/user_3LU1bTNxf2Kpq8N85or2hRXYLmA/c73e07e8-9c44-4eaf-8f37-11844a3888f4.jpg";
const LIVE_KEYS = ["cafe", "tapes", "palace", "movie", "business", "ielts", "camp", "firstweek", "roommates", "trial", "editor", "interview", "client", "contract", "call", "travel"];
const LIVE_SEG = { cafe: [0, 6], tapes: [6, 12], palace: [12, 18], movie: [18, 24], business: [24, 30], ielts: [30, 36], camp: [36, 42], firstweek: [42, 48], roommates: [48, 54], trial: [54, 60], editor: [60, 64.917], interview: [64.917, 70.917], client: [70.917, 76.917], contract: [76.917, 81.876], call: [81.876, 87.876], travel: [87.876, 91.751], sea: [91.751, 97.751] };
function liveVideo(k) { return `<video muted playsinline webkit-playsinline preload="none" disablepictureinpicture tabindex="-1" aria-hidden="true"></video>`; }
function liveArt(k) {
  const i = LIVE_KEYS.indexOf(k), x = (i % 4) * 480, y = Math.floor(i / 4) * 270;
  return `<div class="gw-svg gw-ph lvc" data-lv="${k}"><svg viewBox="${x} ${y} 480 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${LIVE_POSTERS}" xlink:href="${LIVE_POSTERS}" x="0" y="0" width="1920" height="1080"/></svg>${liveVideo(k)}</div>`;
}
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
