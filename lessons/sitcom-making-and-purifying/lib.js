/* Episode 5 shared SVG helpers for Beaker Breakers: Making Salts & Purifying Substances.
   Every top-level name starts with `ep5` so it never collides with lib.js, kit.js, sitcom.js, or sci9.js. */

function ep5Pill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 24,
    fill: o.fill || 'rgba(12,24,38,0.94)',
    stroke: o.stroke || SCI9.accent,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
    w: o.w,
  });
}

function ep5Panel(parent, w, h, stroke, title) {
  const g = G(parent);
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
    fill: 'rgba(12,24,38,0.96)', stroke: stroke || SCI9.accent, 'stroke-width': 4,
  }, g);
  if (title) {
    g.titleEl = T(g, 0, -h / 2 + 42, title, {
      size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C',
    });
  }
  return g;
}

/* Sparkling faceted copper(II) sulfate diamond crystal around (0,0). */
function ep5Crystal(parent, s, col, hi) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  const base = col || '#38BDF8', light = hi || '#BAE6FD', dark = '#0369A1';
  E('polygon', { points: '0,-36 26,-6 14,32 -14,32 -26,-6', fill: base, stroke: '#E0F2FE', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, inner);
  E('polygon', { points: '0,-36 10,-6 -10,-6', fill: light, opacity: 0.75 }, inner);
  E('polygon', { points: '10,-6 26,-6 14,32 0,10', fill: dark, opacity: 0.55 }, inner);
  E('polygon', { points: '-10,-6 10,-6 0,10', fill: '#7DD3FC', opacity: 0.65 }, inner);
  return g;
}

/* Lab filter funnel around (0,0), top rim at y=-40, stem tip at y=+46. */
function ep5Funnel(parent, s, o) {
  o = o || {};
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('polygon', {
    points: '-52,-40 52,-40 8,10 8,46 -8,46 -8,10',
    fill: 'rgba(200,230,250,0.14)', stroke: GLASS.stroke, 'stroke-width': 3.5, 'stroke-linejoin': 'round',
  }, inner);
  // Filter paper cone inside
  E('polygon', { points: '-42,-38 42,-38 0,6', fill: '#F8FAFC', opacity: 0.85, stroke: '#CBD5E1', 'stroke-width': 1.5 }, inner);
  if (o.residue) {
    const res = E('polygon', { points: '-24,-18 24,-18 0,5', fill: '#1E293B', stroke: '#475569', 'stroke-width': 1.5 }, inner);
    g.residue = res;
  }
  return g;
}

/* Wooden splint pointing downwards from (0,-70) to tip at (0,0).
   g.set(mode, t): 'lit' | 'glowing' | 'relight' | 'off' */
function ep5Splint(parent) {
  const g = G(parent);
  E('rect', { x: -4.5, y: -88, width: 9, height: 88, rx: 3, fill: '#D99B52', stroke: '#78350F', 'stroke-width': 2 }, g);
  const ember = E('circle', { cx: 0, cy: 2, r: 7, fill: '#FF6B35' }, g);
  const glowH = E('circle', { cx: 0, cy: 2, r: 22, fill: glow('#FF8A3D') }, g);
  const flame = G(g);
  E('ellipse', { cx: 0, cy: 14, rx: 22, ry: 30, fill: glow('#FFE45C') }, flame);
  E('path', { d: 'M0,-2 C-14,12 -12,28 0,36 C12,28 14,12 0,-2 Z', fill: '#FF8A3D' }, flame);
  E('path', { d: 'M0,4 C-7,12 -6,22 0,28 C6,22 7,12 0,4 Z', fill: '#FFE45C' }, flame);
  g.set = (mode, t) => {
    const wob = 1 + 0.08 * Math.sin((t || 0) * 14);
    op(ember, mode === 'glowing' ? 1 : 0);
    op(glowH, mode === 'glowing' ? 0.65 + 0.3 * Math.sin((t || 0) * 8) : 0);
    op(flame, (mode === 'lit' || mode === 'relight') ? 1 : 0);
    if (mode === 'lit') tr(flame, 0, 0, wob);
    else if (mode === 'relight') tr(flame, 0, 0, 1.25 * wob);
  };
  g.set('off', 0);
  return g;
}
