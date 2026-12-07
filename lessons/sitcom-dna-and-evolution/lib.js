/* Episode 2 shared SVG helpers for Beaker Breakers: DNA, Variation & Evolution.
   Every top-level name starts with `ep2` so it never collides with lib.js, kit.js, sitcom.js, or sci9.js. */

function ep2Pill(parent, text, o) {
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

/* Peppered moth around (0,0), wingspan ~76 px at s=1. dark=true -> melanic charcoal; false -> pale speckled. */
function ep2Moth(parent, dark, s) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  const wingFill = dark ? '#1E293B' : '#F1F5F9';
  const wingStroke = dark ? '#64748B' : '#334155';
  const dotCol = dark ? '#475569' : '#64748B';
  // Left & right wings
  E('path', { d: 'M-4,-6 C-26,-26 -42,-8 -36,12 C-30,22 -14,18 -4,8 Z', fill: wingFill, stroke: wingStroke, 'stroke-width': 2.5 }, inner);
  E('path', { d: 'M4,-6 C26,-26 42,-8 36,12 C30,22 14,18 4,8 Z', fill: wingFill, stroke: wingStroke, 'stroke-width': 2.5 }, inner);
  // Wing speckles
  [[-22, -2], [-16, 8], [-28, 6], [22, -2], [16, 8], [28, 6]].forEach(([x, y]) =>
    E('circle', { cx: x, cy: y, r: 2.3, fill: dotCol }, inner)
  );
  // Thorax & antennae
  E('ellipse', { cx: 0, cy: 2, rx: 5, ry: 14, fill: dark ? '#0F172A' : '#475569', stroke: wingStroke, 'stroke-width': 1.8 }, inner);
  E('path', { d: 'M-2,-11 Q-8,-20 -13,-18 M2,-11 Q8,-20 13,-18', fill: 'none', stroke: wingStroke, 'stroke-width': 2, 'stroke-linecap': 'round' }, inner);
  return g;
}
