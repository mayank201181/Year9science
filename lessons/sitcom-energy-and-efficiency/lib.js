/* Episode 7 shared SVG helpers for Beaker Breakers: Energy Stores, Transfers & Efficiency.
   Every top-level name starts with `ep7` so it never collides with lib.js, kit.js, sitcom.js, or sci9.js. */

function ep7Pill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 24,
    fill: o.fill || 'rgba(12,24,38,0.92)',
    stroke: o.stroke || SCI9.accent,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
    w: o.w,
  });
}

/* Compact store box (energy held inside a state). Origin at centre. */
function ep7StoreBox(parent, title, sub, val, o) {
  o = o || {};
  const w = o.w || 180, h = o.h || 96, col = o.col || SCI9.accent;
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill: o.fill || 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, g);
  T(g, 0, -h / 2 + 28, title, { size: o.titleSize || 18, weight: 800, anchor: 'middle', fill: col });
  if (sub) T(g, 0, -h / 2 + 52, sub, { size: o.subSize || 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  if (val) T(g, 0, h / 2 - 14, val, { size: o.valSize || 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  return g;
}

/* Formula triangle: top symbol `top`, bottom-left `bl`, bottom-right `br`. Origin at centre of triangle. */
function ep7Triangle(parent, top, bl, br, o) {
  o = o || {};
  const s = o.s || 1, col = o.col || SCI9.accent;
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s);
  E('polygon', { points: '0,-82 -92,68 92,68', fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 4, 'stroke-linejoin': 'round' }, inner);
  E('line', { x1: -44, y1: -2, x2: 44, y2: -2, stroke: col, 'stroke-width': 3 }, inner);
  E('line', { x1: 0, y1: -2, x2: 0, y2: 68, stroke: col, 'stroke-width': 3 }, inner);
  T(inner, 0, -18, top, { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(inner, -38, 48, bl, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(inner, 38, 48, br, { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(inner, 0, 44, '×', { size: 18, weight: 800, anchor: 'middle', fill: col });
  return g;
}

/* Mini lightbulb icon around (0,0). lit: 0..1 glow; hot: true adds heat waves. */
function ep7Bulb(parent, o) {
  o = o || {};
  const g = G(parent), s = o.s || 1, inner = G(g);
  tr(inner, 0, 0, s);
  const halo = E('circle', { cx: 0, cy: -14, r: 54, fill: glow(o.glowCol || '#FFE45C') }, inner);
  E('path', { d: 'M-24,-14 A24,24 0 1 1 24,-14 Q24,6 14,16 L-14,16 Q-24,6 -24,-14 Z', fill: o.glassCol || '#FEF08A', stroke: '#F59E0B', 'stroke-width': 3 }, inner);
  E('rect', { x: -12, y: 16, width: 24, height: 14, rx: 3, fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2 }, inner);
  E('line', { x1: -10, y1: 22, x2: 10, y2: 22, stroke: '#475569', 'stroke-width': 2 }, inner);
  E('rect', { x: -7, y: 30, width: 14, height: 6, rx: 3, fill: '#64748B' }, inner);
  g.halo = halo;
  return g;
}

/* Mini vacuum flask silhouette around (0,0) for cold open / quiz callback. */
function ep7MiniFlask(parent, o) {
  o = o || {};
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, o.s || 1);
  E('rect', { x: -24, y: -44, width: 48, height: 84, rx: 12, fill: o.body || '#1E293B', stroke: o.stroke || '#94A3B8', 'stroke-width': 3 }, inner);
  E('rect', { x: -16, y: -58, width: 32, height: 16, rx: 5, fill: o.cap || '#F59E0B', stroke: '#0F172A', 'stroke-width': 2.5 }, inner);
  if (o.shine) E('rect', { x: -14, y: -32, width: 8, height: 60, rx: 4, fill: 'rgba(255,255,255,0.45)' }, inner);
  return g;
}
