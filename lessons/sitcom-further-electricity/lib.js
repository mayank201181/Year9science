/* Episode 9 shared SVG helpers for Beaker Breakers: Further Electricity, Circuits & Resistance.
   Every top-level name starts with `ep9` so it never collides with lib.js, kit.js, sitcom.js, or sci9.js. */

function ep9Pill(parent, text, o) {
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

/* Crisp straight arrow from (x1,y1) to (x2,y2). */
function ep9Arrow(parent, x1, y1, x2, y2, col, width) {
  const g = G(parent);
  const w = width || 4.5, hs = Math.max(11, w * 2.7);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const ex = x2 - Math.cos(ang) * hs * 0.65, ey = y2 - Math.sin(ang) * hs * 0.65;
  E('line', { x1, y1, x2: ex, y2: ey, stroke: col || '#FFE45C', 'stroke-width': w, 'stroke-linecap': 'round' }, g);
  const head = E('path', { d: `M0,0 L${-hs},${-hs * 0.58} L${-hs * 0.72},0 L${-hs},${hs * 0.58} Z`, fill: col || '#FFE45C' }, g);
  head.setAttribute('transform', `translate(${x2} ${y2}) rotate(${(ang * 180 / Math.PI).toFixed(2)})`);
  return g;
}

/* Mini custom circuit symbols centred on (0,0), wire span -44..44, stroke light #F2F7FA. */
function ep9Sym(parent, kind, o) {
  o = o || {};
  const g = G(parent), s = o.s || 1, inner = G(g);
  tr(inner, 0, 0, s);
  const Wc = o.wire || '#F2F7FA', sw = 3.6;
  if (kind === 'cell') {
    E('line', { x1: -44, y1: 0, x2: -8, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    E('line', { x1: -8, y1: -20, x2: -8, y2: 20, stroke: Wc, 'stroke-width': 3.5 }, inner);
    E('line', { x1: 8, y1: -11, x2: 8, y2: 11, stroke: Wc, 'stroke-width': 7.5 }, inner);
    E('line', { x1: 8, y1: 0, x2: 44, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    T(inner, -16, -15, '+', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
    T(inner, 18, -14, '−', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  } else if (kind === 'resistor') {
    E('line', { x1: -44, y1: 0, x2: -24, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    E('rect', { x: -24, y: -11, width: 48, height: 22, rx: 3, fill: '#0F2433', stroke: Wc, 'stroke-width': sw }, inner);
    E('line', { x1: 24, y1: 0, x2: 44, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
  } else if (kind === 'varres') {
    E('line', { x1: -44, y1: 0, x2: -24, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    E('rect', { x: -24, y: -11, width: 48, height: 22, rx: 3, fill: '#0F2433', stroke: Wc, 'stroke-width': sw }, inner);
    E('line', { x1: 24, y1: 0, x2: 44, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    ep9Arrow(inner, -22, 18, 22, -18, '#FFE45C', 3);
  } else if (kind === 'fuse') {
    E('rect', { x: -24, y: -11, width: 48, height: 22, rx: 3, fill: '#0F2433', stroke: '#FF6B6B', 'stroke-width': sw }, inner);
    E('line', { x1: -44, y1: 0, x2: 44, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
  } else if (kind === 'lamp') {
    E('line', { x1: -44, y1: 0, x2: -18, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    E('line', { x1: 18, y1: 0, x2: 44, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    E('circle', { cx: 0, cy: 0, r: 18, fill: '#0F2433', stroke: '#FFE45C', 'stroke-width': sw }, inner);
    E('path', { d: 'M-12,-12 L12,12 M12,-12 L-12,12', stroke: '#FFE45C', 'stroke-width': 3.2 }, inner);
  } else if (kind === 'diode') {
    E('circle', { cx: 0, cy: 0, r: 21, fill: '#0F2433', stroke: '#56D69B', 'stroke-width': 2.5 }, inner);
    E('line', { x1: -44, y1: 0, x2: -10, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    E('polygon', { points: '-10,-11 -10,11 10,0', fill: '#56D69B', stroke: Wc, 'stroke-width': 2.5 }, inner);
    E('line', { x1: 10, y1: -11, x2: 10, y2: 11, stroke: Wc, 'stroke-width': 3.5 }, inner);
    E('line', { x1: 10, y1: 0, x2: 44, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
  } else if (kind === 'thermistor') {
    E('line', { x1: -44, y1: 0, x2: -24, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    E('rect', { x: -24, y: -11, width: 48, height: 22, rx: 3, fill: '#0F2433', stroke: Wc, 'stroke-width': sw }, inner);
    E('line', { x1: 24, y1: 0, x2: 44, y2: 0, stroke: Wc, 'stroke-width': sw }, inner);
    E('polyline', { points: '-26,18 -14,18 18,-16', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, inner);
  } else if (kind === 'ldr') {
    E('circle', { cx: 0, cy: 2, r: 22, fill: '#0F2433', stroke: '#38BDF8', 'stroke-width': 2.5 }, inner);
    E('line', { x1: -44, y1: 2, x2: -17, y2: 2, stroke: Wc, 'stroke-width': sw }, inner);
    E('rect', { x: -17, y: -6, width: 34, height: 16, rx: 2, fill: '#1E293B', stroke: Wc, 'stroke-width': 3 }, inner);
    E('line', { x1: 17, y1: 2, x2: 44, y2: 2, stroke: Wc, 'stroke-width': sw }, inner);
    ep9Arrow(inner, -28, -26, -12, -13, '#FFE45C', 2.8);
    ep9Arrow(inner, -14, -31, 2, -18, '#FFE45C', 2.8);
  } else if (kind === 'led') {
    E('circle', { cx: 0, cy: 2, r: 20, fill: '#0F2433', stroke: '#56D69B', 'stroke-width': 2.5 }, inner);
    E('line', { x1: -44, y1: 2, x2: -9, y2: 2, stroke: Wc, 'stroke-width': sw }, inner);
    E('polygon', { points: '-9,-8 -9,12 9,2', fill: '#56D69B', stroke: Wc, 'stroke-width': 2.4 }, inner);
    E('line', { x1: 9, y1: -8, x2: 9, y2: 12, stroke: Wc, 'stroke-width': 3.2 }, inner);
    E('line', { x1: 9, y1: 2, x2: 44, y2: 2, stroke: Wc, 'stroke-width': sw }, inner);
    ep9Arrow(inner, 8, -14, 24, -29, '#56D69B', 2.8);
    ep9Arrow(inner, 18, -6, 34, -21, '#56D69B', 2.8);
  }
  return g;
}

/* Charge badge: blue (-) electron or red (+) proton circle, centred on (0,0). */
function ep9Charge(parent, sign, r) {
  r = r || 13;
  const g = G(parent), isNeg = sign === '-';
  E('circle', { r, fill: isNeg ? ball('#38BDF8', '#0369A1') : ball('#FF6B6B', '#B91C1C'), stroke: '#FFFFFF', 'stroke-width': 2 }, g);
  T(g, 0, r * 0.42, isNeg ? '−' : '+', { size: r * 1.45, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  return g;
}

/* UK / Singapore BS 1363 3-Pin Plug drawn around (0,0), roughly 280 wide x 270 tall at s=1.
   Returns g with g.fuseGlow, g.fuseWire, g.faultDots for animated fault sequences. */
function ep9Plug(parent, o) {
  o = o || {};
  const g = G(parent), s = o.s || 1, inner = G(g);
  tr(inner, 0, 0, s);
  // Outer insulating plastic body
  E('path', { d: 'M0,-124 L118,-56 L104,96 L-104,96 L-118,-56 Z', fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 4 }, inner);
  E('path', { d: 'M0,-112 L104,-50 L92,86 L-92,86 L-104,-50 Z', fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, inner);

  // Brass pins (Earth top, Neutral left, Live right)
  E('rect', { x: -13, y: -102, width: 26, height: 32, rx: 3, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, inner);
  E('rect', { x: -82, y: -18, width: 26, height: 28, rx: 3, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, inner);
  E('rect', { x: 56, y: -18, width: 26, height: 28, rx: 3, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, inner);

  // Earth wire (Green + Yellow dashed stripes, centre to top)
  E('path', { d: 'M0,84 L0,-70', fill: 'none', stroke: '#16A34A', 'stroke-width': 8, 'stroke-linecap': 'round' }, inner);
  E('path', { d: 'M0,84 L0,-70', fill: 'none', stroke: '#FACC15', 'stroke-width': 4, 'stroke-dasharray': '9 7' }, inner);

  // Neutral wire (Blue, centre-left to Left pin)
  E('path', { d: 'M-8,84 C-28,62 -69,50 -69,10', fill: 'none', stroke: '#3B82F6', 'stroke-width': 8, 'stroke-linecap': 'round' }, inner);

  // Live wire (Brown, centre-right to Fuse then Right pin)
  E('path', { d: 'M8,84 C28,68 69,70 69,56', fill: 'none', stroke: '#B45309', 'stroke-width': 8, 'stroke-linecap': 'round' }, inner);
  E('line', { x1: 69, y1: 18, x2: 69, y2: 10, stroke: '#B45309', 'stroke-width': 8, 'stroke-linecap': 'round' }, inner);

  // Cartridge Fuse in Live side
  E('rect', { x: 52, y: 18, width: 34, height: 42, rx: 5, fill: '#33151B', stroke: '#FF6B6B', 'stroke-width': 3 }, inner);
  const fuseGlow = E('circle', { cx: 69, cy: 39, r: 28, fill: glow('#FF6B6B'), opacity: 0 }, inner);
  const fuseWire = E('line', { x1: 69, y1: 22, x2: 69, y2: 56, stroke: '#FFE45C', 'stroke-width': 3.2 }, inner);
  T(inner, 69, 44, 'FUSE', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Cable grip & outer flex
  E('rect', { x: -34, y: 78, width: 68, height: 18, rx: 4, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, inner);
  T(inner, 0, 91, 'GRIP', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -14, y: 96, width: 28, height: 32, rx: 4, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, inner);

  g.fuseGlow = fuseGlow;
  g.fuseWire = fuseWire;
  return g;
}
