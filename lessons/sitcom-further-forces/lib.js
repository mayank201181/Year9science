/* Episode 8 shared SVG helpers for Beaker Breakers: Further Forces, Motion & Pressure.
   Every top-level name starts with `ep8` so it never collides with lib.js, kit.js, sitcom.js, or sci9.js. */

function ep8Pill(parent, text, o) {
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

/* Crisp straight force arrow from (x1,y1) to (x2,y2) with optional label positioned beside/above it. */
function ep8ForceArrow(parent, x1, y1, x2, y2, col, width) {
  const g = G(parent);
  const w = width || 5, hs = Math.max(12, w * 2.8);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const ex = x2 - Math.cos(ang) * hs * 0.65, ey = y2 - Math.sin(ang) * hs * 0.65;
  const line = E('line', { x1, y1, x2: ex, y2: ey, stroke: col || '#FFE45C', 'stroke-width': w, 'stroke-linecap': 'round' }, g);
  const head = E('path', { d: `M0,0 L${-hs},${-hs * 0.58} L${-hs * 0.72},0 L${-hs},${hs * 0.58} Z`, fill: col || '#FFE45C' }, g);
  head.setAttribute('transform', `translate(${x2} ${y2}) rotate(${(ang * 180 / Math.PI).toFixed(2)})`);
  g.line = line; g.head = head;
  return g;
}

/* Mini skydiver icon (circle body + optional open parachute dome) centred on diver body (0,0). */
function ep8Skydiver(parent, o) {
  o = o || {};
  const g = G(parent), s = o.s || 1, inner = G(g);
  tr(inner, 0, 0, s);
  if (o.chute) {
    E('path', { d: 'M-34,-34 Q0,-72 34,-34 Z', fill: o.chuteCol || '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, inner);
    E('line', { x1: -28, y1: -34, x2: -6, y2: -8, stroke: '#CBD5E1', 'stroke-width': 1.8 }, inner);
    E('line', { x1: 0, y1: -34, x2: 0, y2: -10, stroke: '#CBD5E1', 'stroke-width': 1.8 }, inner);
    E('line', { x1: 28, y1: -34, x2: 6, y2: -8, stroke: '#CBD5E1', 'stroke-width': 1.8 }, inner);
  }
  E('circle', { cx: 0, cy: 0, r: 15, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2.8 }, inner);
  E('circle', { cx: 0, cy: -3, r: 5.5, fill: '#FDE68A' }, inner);
  return g;
}

/* Animated helical coil spring hanging downward from (0,0); g.set(lenPx) redraws coils cleanly. */
function ep8Spring(parent, o) {
  o = o || {};
  const g = G(parent), turns = o.turns || 8, w = o.w || 22, col = o.col || '#E2E8F0';
  E('rect', { x: -38, y: -12, width: 76, height: 12, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, g);
  const path = E('path', { d: '', fill: 'none', stroke: col, 'stroke-width': o.sw || 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  const weightG = G(g);
  E('rect', { x: -24, y: 0, width: 48, height: 34, rx: 7, fill: o.loadCol || '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2.5 }, weightG);
  const loadTxt = T(weightG, 0, 23, o.load || 'F', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  g.set = (lenPx, label, strokeCol) => {
    const L = Math.max(46, lenPx || 90);
    const topStub = 12, botStub = 14, coilL = L - topStub - botStub;
    let d = `M0,0 L0,${topStub}`;
    for (let i = 0; i < turns; i++) {
      const y1 = topStub + (i + 0.25) * coilL / turns;
      const y2 = topStub + (i + 0.75) * coilL / turns;
      d += ` L${w},${y1.toFixed(1)} L${-w},${y2.toFixed(1)}`;
    }
    d += ` L0,${(L - botStub).toFixed(1)} L0,${L.toFixed(1)}`;
    path.setAttribute('d', d);
    if (strokeCol) path.setAttribute('stroke', strokeCol);
    tr(weightG, 0, L);
    if (label !== undefined) setText(loadTxt, label);
  };
  g.set(o.len || 90, o.load || '0 N');
  return g;
}
