/* ===== live-footage covers: real video loops (free stock, graded to one warm dark palette). One file, each cover plays its own segment. ===== */
const LIVE_VIDEO = "https://d2ol7oe51mr4n9.cloudfront.net/user_3LU1bTNxf2Kpq8N85or2hRXYLmA/8171f3e5-7ad1-4f46-af56-324d43fc3968.mp4";
const LIVE_POSTERS = "https://d2ol7oe51mr4n9.cloudfront.net/user_3LU1bTNxf2Kpq8N85or2hRXYLmA/58e00c6c-b234-4406-b39d-06bc67837a58.jpg";
const LIVE_KEYS = ["cafe", "tapes", "palace", "movie", "business", "ielts", "camp", "firstweek", "roommates", "trial", "editor", "interview", "client", "contract", "call", "travel"];
const LIVE_SEG = { cafe: [0, 4], tapes: [4, 10], palace: [10, 16], movie: [16, 22], business: [22, 28], ielts: [28, 30.084], camp: [30.084, 36.084], firstweek: [36.084, 42.084], roommates: [42.084, 48.084], trial: [48.084, 54.084], editor: [54.084, 60.084], interview: [60.084, 66.084], client: [66.084, 72.084], contract: [72.084, 77.043], call: [77.043, 83.043], travel: [83.043, 89.043], sea: [89.043, 95.043] };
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
