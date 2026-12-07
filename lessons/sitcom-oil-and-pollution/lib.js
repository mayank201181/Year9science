/* Episode 6 shared SVG helpers for Beaker Breakers: Crude Oil, Fuels & Atmospheric Pollution.
   Every top-level name starts with `ep6` so it never collides with lib.js, kit.js, sitcom.js, or sci9.js. */

function ep6Pill(parent, text, o) {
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

function ep6Panel(parent, w, h, stroke, title) {
  const g = G(parent);
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
    fill: 'rgba(12,24,38,0.96)', stroke: stroke || SCI9.accent, 'stroke-width': 4,
  }, g);
  if (title) {
    g.titleEl = T(g, 0, -h / 2 + 40, title, {
      size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C',
    });
  }
  return g;
}

/* Ball-and-stick hydrocarbon chain of n carbons, centred horizontally around (0,0).
   o: step (px between C), r (C radius), doubleAt (index of C=C double bond, -1 if alkane),
      showH (default true), hLen (bond length to H), cFill, doubleCol */
function ep6Chain(parent, n, o) {
  o = o || {};
  const g = G(parent);
  const step = o.step || 44, r = o.r || 13, hLen = o.hLen || 28;
  const doubleAt = o.doubleAt === undefined ? -1 : o.doubleAt;
  const showH = o.showH !== false;
  const x0 = -((n - 1) * step) / 2;

  // C-C or C=C bonds
  for (let i = 0; i < n - 1; i++) {
    const xa = x0 + i * step, xb = x0 + (i + 1) * step;
    if (i === doubleAt) {
      E('line', { x1: xa, y1: -4.5, x2: xb, y2: -4.5, stroke: o.doubleCol || '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
      E('line', { x1: xa, y1: 4.5, x2: xb, y2: 4.5, stroke: o.doubleCol || '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
    } else {
      E('line', { x1: xa, y1: 0, x2: xb, y2: 0, stroke: '#E2E8F0', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
    }
  }

  // C-H bonds and H atoms
  if (showH) {
    const hR = Math.max(6.5, r * 0.56);
    const addH = (x, y, cx, cy) => {
      E('line', { x1: cx, y1: cy, x2: x, y2: y, stroke: '#94A3B8', 'stroke-width': 2.5 }, g);
      E('circle', { cx: x, cy: y, r: hR, fill: '#F8FAFC', stroke: '#64748B', 'stroke-width': 1.5 }, g);
      if (hR >= 7.5) T(g, x, y + hR * 0.38, 'H', { size: hR * 1.15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    };
    for (let i = 0; i < n; i++) {
      const cx = x0 + i * step;
      const inDouble = (i === doubleAt || i === doubleAt + 1);
      // Top H always; bottom H unless part of C=C
      addH(cx, -hLen, cx, 0);
      if (!inDouble) addH(cx, hLen, cx, 0);
      // End caps
      if (i === 0) addH(cx - hLen * 0.92, 0, cx, 0);
      if (i === n - 1) addH(cx + hLen * 0.92, 0, cx, 0);
    }
  }

  // Carbon spheres on top
  for (let i = 0; i < n; i++) {
    const cx = x0 + i * step;
    E('circle', { cx, cy: 0, r, fill: o.cFill || ball('#38BDF8', '#0369A1'), stroke: '#0F172A', 'stroke-width': 2 }, g);
    if (r >= 9) T(g, cx, r * 0.36, 'C', { size: r * 1.1, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  return g;
}

/* Miniature Jurong Island fractionating tower around (0,0), ~130 tall at s=1.
   flipped=true puts cool blue at bottom and hot red at top (for Neel's cold-open blunder). */
function ep6TowerMini(parent, s, flipped) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  const topCol = flipped ? '#EF4444' : '#38BDF8';
  const botCol = flipped ? '#38BDF8' : '#EF4444';
  E('rect', { x: -24, y: -64, width: 48, height: 128, rx: 14, fill: linGrad(topCol, botCol, true), stroke: '#E2E8F0', 'stroke-width': 3 }, inner);
  for (let i = 0; i < 4; i++) {
    const y = -36 + i * 24;
    E('line', { x1: -22, y1: y, x2: 22, y2: y, stroke: 'rgba(255,255,255,0.65)', 'stroke-width': 2, 'stroke-dasharray': '5 3' }, inner);
    E('line', { x1: 24, y1: y - 10, x2: 40, y2: y - 10, stroke: '#CBD5E1', 'stroke-width': 3, 'stroke-linecap': 'round' }, inner);
  }
  E('line', { x1: 24, y1: 50, x2: 40, y2: 50, stroke: '#CBD5E1', 'stroke-width': 3, 'stroke-linecap': 'round' }, inner);
  // Base stand
  E('rect', { x: -32, y: 62, width: 64, height: 10, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, inner);
  return g;
}

/* Sleek droplet pointing up, centred at (0,0), ~40 tall at s=1. */
function ep6Drop(parent, s, col, stroke) {
  const g = G(parent), inner = G(g);
  tr(inner, 0, 0, s || 1);
  E('path', {
    d: 'M0,-22 C12,-4 16,6 16,12 A16,16 0 0 1 -16,12 C-16,6 -12,-4 0,-22 Z',
    fill: col || '#1E293B', stroke: stroke || '#94A3B8', 'stroke-width': 2.5,
  }, inner);
  E('ellipse', { cx: -5, cy: 10, rx: 3.5, ry: 6, fill: 'rgba(255,255,255,0.28)', transform: 'rotate(-16 -5 10)' }, inner);
  return g;
}
