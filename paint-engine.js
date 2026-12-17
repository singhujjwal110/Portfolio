/* =========================================================
   PAINT ENGINE — draws the desktop paintings. Shared by script.js (painting on the desktop) and
   paintings/index.html (your private gallery), so a painting looks the same in both.
   A painting is a list of strokes: { brush, color, size, seed, pts: [{x, y}] }, in canvas pixels.
   ========================================================= */
const PaintEngine = (() => {
  const BRUSH_IDS = ["spray", "rectangle", "round", "marker"];
  const MARKER_ALPHA = 0.6;       // a marker stroke is see-through ink on top of the paint (even, no build-up)
  const OPACITY = 0.5;            // the whole painting is shown at this opacity (PAINT.opacity in script.js)

  // the same seed always gives the same spray dots, so a stroke looks the same every time it is redrawn
  const seeded = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const along = (a, b, step, fn) => {
    const len = Math.hypot(b.x - a.x, b.y - a.y), n = Math.max(1, Math.ceil(len / step));
    for (let i = 1; i <= n; i++) fn({ x: a.x + (b.x - a.x) * i / n, y: a.y + (b.y - a.y) * i / n });
  };

  // A painter draws onto ctx (the painting) and lctx (a scratch canvas the same size, for marker strokes).
  // dpr() = canvas pixels per screen pixel.
  function painter(ctx, lctx, dpr) {
    const target = (s) => (s.brush === "marker" ? lctx : ctx);
    const puff = (s, p) => {                 // one burst of spray dots around p
      const css = s.size / dpr(), R = s.size / 2, n = Math.max(10, Math.round(css * 2.2)), dot = Math.max(0.7, css / 55) * dpr(), r = s.rand;
      ctx.fillStyle = s.color;
      for (let i = 0; i < n; i++) {
        const a = r() * Math.PI * 2, d = R * Math.sqrt(r()) * (0.35 + 0.65 * r());
        ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d, dot * (0.6 + r() * 0.8), 0, Math.PI * 2); ctx.fill();
      }
    };
    const seg = (s, a, b) => {               // rectangle / round / marker from a to b (a === b: the first dab)
      const c = target(s);
      c.fillStyle = c.strokeStyle = s.color;
      if (s.brush === "rectangle") {
        const w = s.size, h = Math.max(2 * dpr(), s.size * 0.3), stamp = (p) => c.fillRect(p.x - w / 2, p.y - h / 2, w, h);
        return a === b ? stamp(a) : along(a, b, Math.max(1, dpr()), stamp);
      }
      c.lineWidth = s.size; c.lineCap = c.lineJoin = "round";
      c.beginPath();
      if (a === b) { c.arc(a.x, a.y, s.size / 2, 0, Math.PI * 2); c.fill(); }
      else { c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
    };
    const settle = (s) => {                  // a finished marker stroke goes onto the painting as see-through ink
      if (s.brush !== "marker") return;
      ctx.save(); ctx.globalAlpha = MARKER_ALPHA; ctx.drawImage(lctx.canvas, 0, 0); ctx.restore();
      lctx.clearRect(0, 0, lctx.canvas.width, lctx.canvas.height);
    };
    const replay = (s) => {                  // draw a whole stroke
      if (s.brush === "spray") { s.rand = seeded(s.seed); s.pts.forEach((p) => puff(s, p)); delete s.rand; }
      else s.pts.forEach((p, i) => seg(s, i ? s.pts[i - 1] : p, p));
      settle(s);
    };
    return { puff, seg, settle, replay, along, seeded };
  }

  // Saved form (localStorage and the gallery upload): compact, with the canvas it was painted on.
  const encode = (strokes, w, h, dpr) => ({
    v: 1, w, h, dpr,
    strokes: strokes.map((t) => ({ b: t.brush, c: t.color, s: Math.round(t.size * 10) / 10, r: t.seed, p: t.pts.flatMap((q) => [Math.round(q.x), Math.round(q.y)]) })),
  });
  // Back to strokes on a canvas of w × h at dpr: centred across and on the bottom, like the portrait.
  const decode = (saved, w, h, dpr) => {
    if (saved?.v !== 1 || !Array.isArray(saved.strokes)) return [];
    const k = dpr / saved.dpr, dx = (w - saved.w * k) / 2, dy = h - saved.h * k, out = [];
    for (const t of saved.strokes) {
      if (!BRUSH_IDS.includes(t.b) || !Array.isArray(t.p) || !/^#[0-9a-f]{6}$/i.test(t.c)) continue;
      const pts = [];
      for (let i = 0; i + 1 < t.p.length; i += 2) pts.push({ x: t.p[i] * k + dx, y: t.p[i + 1] * k + dy });
      if (pts.length) out.push({ brush: t.b, color: t.c, size: t.s * k, seed: t.r >>> 0, pts });
    }
    return out;
  };

  // Where the portrait sits in the wallpaper (screen pixels), for a screen of vw × vh. Mirrors styles.css:
  // .wallpaper { inset: -40px } and .figure { --fig-h: min(82vh, 1140px); bottom: -5% of it; centred }.
  const WALL_PAD = 40, FIG_RATIO = 686 / 768;
  const figureBox = (vw, vh) => {
    const H = vh + WALL_PAD * 2, W = vw + WALL_PAD * 2, fh = Math.min(vh * 0.82, 1140), fw = fh * FIG_RATIO;
    return { x: (W - fw) / 2, y: H + fh * 0.05 - fh, w: fw, h: fh, W, H };
  };

  return { BRUSH_IDS, MARKER_ALPHA, OPACITY, WALL_PAD, painter, encode, decode, figureBox };
})();
