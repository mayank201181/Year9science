/* Scene 3: Graphs, gradients & PEE conclusions.
   Categoric vs Continuous IV graph compare, DRY MIX axes diagram, SLAPUK checklist,
   Line/curve of best fit vs zig-zag dot-to-dot (+ 22 °C cooling curve),
   Directly proportional (straight through (0, 0)) vs Linear,
   Showpiece 1: Animated Spring Extension vs Force best-fit line & gradient triangle (6.0 mm/N + 2.5 cm³/s check),
   Interpolation vs Extrapolation,
   Showpiece 2: Categoric 4-Metal Bar Chart (Mg 18, Zn 9, Fe 4, Cu 0 °C) + PEE Conclusion builder. */
scene('graphs', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('spark'); d.who('neel'); d.who('helix'); d.who('beaker');

  const cType = sci9Compare(d.fg,
    { title: 'CATEGORIC IV → BAR CHART', body: 'Named groups (discontinuous)\ne.g. Cu, Fe, Zn · Blood A, B, AB, O\n**Equal bars + GAPS between!**', col: SCI9.gold },
    { title: 'CONTINUOUS IV → LINE GRAPH', body: 'Measured number scale\ne.g. Temp / °C, Time / s, Force / N\n**Scatter + best-fit line/curve!**', col: SCI9.sky },
    { w: 720 });

  // DRY MIX axes diagram
  const dryG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, dryG);
  T(dryG, 0, -140, 'NEVER SWAP AXES:  DRY  MIX', { size: 26, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const yArr = arrow(dryG, -190, 118, -190, -92, { color: '#56D69B', width: 6, head: 16 });
  const xArr = arrow(dryG, -190, 118, 285, 118, { color: '#38BDF8', width: 6, head: 16 });
  const dryBox = G(dryG); tr(dryBox, 64, -26);
  E('rect', { x: -214, y: -52, width: 428, height: 96, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, dryBox);
  T(dryBox, 0, -12, 'D · R · Y   (Vertical Y-axis)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dryBox, 0, 24, 'Dependent / Responding variable', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const mixBox = G(dryG); tr(mixBox, 64, 62);
  E('rect', { x: -214, y: -22, width: 428, height: 48, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, mixBox);
  T(mixBox, 0, 10, 'M · I · X :  Manipulated / Independent on X', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // SLAPUK checklist
  const slapSteps = sci9Steps(d.fg, 'GOLDEN GRAPH CHECKLIST:  SLAPUK', [
    ['S · Scale', 'Linear (**1, 2, 5, 10** — not 3/7), **>50%** grid'],
    ['L · Line', 'ONE smooth **best-fit line/curve** (no dot-to-dot)'],
    ['A · Axes', '**IV on x-axis**, **DV on y-axis** (DRY MIX)'],
    ['P · Points', 'Crisp sharp pencil **×** or **+** within ½ square'],
    ['U & K', '**Units** on BOTH axis labels + **Key** if >1 line'],
  ], { w: 740, stroke: SCI9.accent });

  // Why Line of Best Fit beats Dot-to-Dot + Cooling curve at 22 °C
  const fitG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, fitG);
  T(fitG, 0, -152, 'BEST FIT AVERAGES OUT RANDOM SCATTER', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Left mini-box: zig-zag (WRONG)
  E('rect', { x: -325, y: -118, width: 204, height: 222, rx: 14, fill: 'rgba(239,68,68,0.1)', stroke: '#EF4444', 'stroke-width': 2.5 }, fitG);
  E('polyline', { points: '-295,62 -260,12 -225,38 -190,-52 -150,-70', fill: 'none', stroke: '#EF4444', 'stroke-width': 3.5 }, fitG);
  T(fitG, -223, -86, '✗ DOT-TO-DOT', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fitG, -223, 88, 'Copies noise!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Middle mini-box: smooth straight best-fit (RIGHT)
  E('rect', { x: -102, y: -118, width: 204, height: 222, rx: 14, fill: 'rgba(34,197,94,0.1)', stroke: '#56D69B', 'stroke-width': 2.5 }, fitG);
  E('line', { x1: -76, y1: 68, x2: 76, y2: -68, stroke: '#56D69B', 'stroke-width': 4 }, fitG);
  [[-66, 62], [-34, 24], [0, 8], [32, -34], [64, -56]].forEach(([x, y]) => {
    E('path', { d: `M${x - 5},${y - 5} L${x + 5},${y + 5} M${x + 5},${y - 5} L${x - 5},${y + 5}`, stroke: '#FFFFFF', 'stroke-width': 2.5 }, fitG);
  });
  E('circle', { cx: 14, cy: 52, r: 12, fill: 'none', stroke: '#EF4444', 'stroke-width': 2.5 }, fitG);
  T(fitG, 0, -86, '✓ BEST-FIT LINE', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fitG, 0, 88, 'Ignores anomaly!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Right mini-box: smooth cooling curve at 22 °C
  E('rect', { x: 121, y: -118, width: 204, height: 222, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fitG);
  E('path', { d: 'M148,-62 Q178,34 298,42', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, fitG);
  E('line', { x1: 144, y1: 48, x2: 304, y2: 48, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, fitG);
  T(fitG, 223, -86, '✓ SMOOTH CURVE', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(fitG, 223, 88, 'Flattens at 22 °C!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(fitG, 0, 152, 'Equal scatter above & below. Join points ONLY if the question says so!', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Directly Proportional vs Linear
  const propG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, propG);
  T(propG, 0, -146, 'DIRECTLY PROPORTIONAL  vs  LINEAR ONLY', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Left graph: through (0, 0)
  E('line', { x1: -280, y1: 72, x2: -50, y2: 72, stroke: '#94A3B8', 'stroke-width': 3 }, propG);
  E('line', { x1: -280, y1: 72, x2: -280, y2: -94, stroke: '#94A3B8', 'stroke-width': 3 }, propG);
  E('line', { x1: -280, y1: 72, x2: -66, y2: -78, stroke: '#56D69B', 'stroke-width': 5 }, propG);
  E('circle', { cx: -280, cy: 72, r: 9, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, propG);
  T(propG, -165, -104, '✓ DIRECTLY PROPORTIONAL', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(propG, -165, 112, 'Straight AND through (0, 0)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(propG, -165, 142, 'y ÷ x = constant!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Right graph: misses (0, 0)
  E('line', { x1: 60, y1: 72, x2: 290, y2: 72, stroke: '#94A3B8', 'stroke-width': 3 }, propG);
  E('line', { x1: 60, y1: 72, x2: 60, y2: -94, stroke: '#94A3B8', 'stroke-width': 3 }, propG);
  E('line', { x1: 60, y1: 18, x2: 274, y2: -84, stroke: '#F59E0B', 'stroke-width': 5 }, propG);
  E('circle', { cx: 60, cy: 72, r: 8, fill: 'none', stroke: '#EF4444', 'stroke-width': 3 }, propG);
  T(propG, 175, -104, '✗ LINEAR ONLY', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(propG, 175, 112, 'Misses (0, 0) origin!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(propG, 175, 142, 'NOT directly proportional', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Showpiece 1: Animated Gradient Graph (Spring Extension vs Force)
  const gradG = G(d.fg);
  E('rect', { x: -360, y: -212, width: 720, height: 424, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, gradG);
  T(gradG, 0, -170, 'GRADIENT  =  Δy ÷ Δx   (TWO WIDE POINTS ON THE LINE)', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Plot origin at (-270, 96); x scale: 58 px per 1 N (0..5 N -> -270..20); y scale: 7 px per 1 mm (0..30 mm -> 96..-114)
  for (let i = 1; i <= 5; i++) {
    const gx = -270 + i * 58;
    E('line', { x1: gx, y1: -124, x2: gx, y2: 96, stroke: '#1E293B', 'stroke-width': 1.5 }, gradG);
    T(gradG, gx, 118, String(i), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  }
  for (let j = 1; j <= 5; j++) {
    const gy = 96 - j * 42;
    E('line', { x1: -270, y1: gy, x2: 32, y2: gy, stroke: '#1E293B', 'stroke-width': 1.5 }, gradG);
    T(gradG, -280, gy + 5, String(j * 6), { size: 16, weight: 700, anchor: 'end', fill: '#94A3B8' });
  }
  E('line', { x1: -270, y1: 96, x2: 36, y2: 96, stroke: '#FFFFFF', 'stroke-width': 3 }, gradG);
  E('line', { x1: -270, y1: 96, x2: -270, y2: -130, stroke: '#FFFFFF', 'stroke-width': 3 }, gradG);
  T(gradG, -120, 144, 'Force / N', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gradG, -326, -18, 'Ext / mm', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', transform: 'rotate(-90 -326 -18)' });
  // Best-fit line (0,0) -> (5,30): (-270,96) -> (20,-114)
  const bfLine = E('line', { x1: -270, y1: 96, x2: 20, y2: -114, stroke: '#38BDF8', 'stroke-width': 4 }, gradG);
  // Points on line + anomaly clearly above line so gradient triangle is spotless
  [[1, 6], [2, 12], [3, 18], [4, 24], [5, 30]].forEach(([fx, fy]) => {
    const px = -270 + fx * 58, py = 96 - fy * 7;
    E('path', { d: `M${px - 6},${py - 6} L${px + 6},${py + 6} M${px + 6},${py - 6} L${px - 6},${py + 6}`, stroke: '#FFFFFF', 'stroke-width': 2.5 }, gradG);
  });
  E('circle', { cx: -154, cy: -58, r: 12, fill: 'none', stroke: '#EF4444', 'stroke-width': 2.5 }, gradG);
  T(gradG, -154, -80, 'Anomaly', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Gradient triangle from (1.0, 6.0) -> (5.0, 30.0): (-212, 54) -> (20, 54) -> (20, -114)
  const gTri = G(gradG);
  E('polyline', { points: '-212,54 20,54 20,-114', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '8 4' }, gTri);
  T(gTri, -96, 78, 'Δx = 4.0 N', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gTri, -34, 14, 'Δy = 24 mm', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Right calculation box
  E('rect', { x: 56, y: -128, width: 282, height: 266, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, gradG);
  T(gradG, 197, -96, '(1.0, 6.0) → (5.0, 30.0)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gradG, 197, -60, 'Δy = 30.0 − 6.0 = 24.0', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gradG, 197, -30, 'Δx = 5.0 − 1.0 = 4.0', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gradG, 197, 14, '= 6.0 mm/N', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const gasCheck = G(gradG);
  E('line', { x1: 76, y1: 38, x2: 318, y2: 38, stroke: '#475569', 'stroke-width': 2 }, gasCheck);
  T(gasCheck, 197, 66, 'Gas vol vs time:', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gasCheck, 197, 94, '(10, 25) → (50, 125)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gasCheck, 197, 122, '100 ÷ 40 = 2.5 cm³/s', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gradG, 0, 186, 'Hits (0, 0) & straight → Directly proportional!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Interpolation vs Extrapolation
  const intG = G(d.fg);
  E('rect', { x: -340, y: -175, width: 680, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, intG);
  T(intG, 0, -130, 'INTERPOLATION  vs  EXTRAPOLATION', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  E('line', { x1: -270, y1: 70, x2: 270, y2: 70, stroke: '#94A3B8', 'stroke-width': 3 }, intG);
  E('line', { x1: -270, y1: 70, x2: -270, y2: -90, stroke: '#94A3B8', 'stroke-width': 3 }, intG);
  // Measured zone
  E('rect', { x: -240, y: -84, width: 290, height: 150, fill: 'rgba(34,197,94,0.12)' }, intG);
  E('line', { x1: -230, y1: 48, x2: 40, y2: -46, stroke: '#56D69B', 'stroke-width': 5 }, intG);
  // Extrapolated zone
  E('rect', { x: 50, y: -84, width: 210, height: 150, fill: 'rgba(239,68,68,0.12)' }, intG);
  E('line', { x1: 40, y1: -46, x2: 240, y2: -102, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, intG);
  T(intG, -95, -56, 'INTERPOLATION', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(intG, -95, 108, 'Inside data → Reliable ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(intG, 155, -18, 'EXTRAPOLATION', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(intG, 155, 108, 'Beyond data → Risky!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(intG, 0, 146, 'Beyond measured values, the real trend may curve or break!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Showpiece 2: Categoric 4-Metal Bar Chart + PEE Builder
  const peeG = G(d.fg);
  E('rect', { x: -360, y: -212, width: 720, height: 424, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, peeG);
  T(peeG, 0, -170, 'BAR CHART (WITH GAPS!)  +  PEE CONCLUSION', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Bar chart on left
  E('line', { x1: -320, y1: 112, x2: -62, y2: 112, stroke: '#FFFFFF', 'stroke-width': 3 }, peeG);
  E('line', { x1: -320, y1: 112, x2: -320, y2: -120, stroke: '#FFFFFF', 'stroke-width': 3 }, peeG);
  const bars = [
    [-298, 18, 198, 'Mg', '#22C55E'],
    [-238, 9, 99, 'Zn', '#38BDF8'],
    [-178, 4, 44, 'Fe', '#F59E0B'],
    [-118, 0, 4, 'Cu', '#94A3B8'],
  ].map(([x, val, h, lbl, col]) => {
    const r = E('rect', { x, y: 112 - h, width: 38, height: h, rx: 5, fill: col }, peeG);
    T(peeG, x + 19, 136, lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(peeG, x + 19, 102 - h, `${val}°`, { size: 16, weight: 800, anchor: 'middle', fill: col });
    return { r, h };
  });
  T(peeG, -191, 168, 'Categoric IV → Gaps between bars!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // P-E-E cards on right
  const peeRows = [
    ['P · Point', 'More reactive metals give a\nlarger temperature rise.', SCI9.sky],
    ['E · Evidence', 'Mg rose 18 °C (twice Zn’s\n9 °C); Fe 4 °C; Cu 0 °C.', SCI9.gold],
    ['E · Explain', 'More chemical → thermal\nenergy; Cu below hydrogen!', SCI9.emerald],
  ].map(([tag, txt, col], i) => {
    const g = G(peeG); tr(g, 152, -88 + i * 108);
    E('rect', { x: -184, y: -44, width: 368, height: 90, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -166, -16, tag, { size: 20, weight: 800, fill: col });
    T(g, -166, 12, txt, { size: 18, weight: 700, fill: '#FFFFFF', font: FB, lh: 23 });
    return g;
  });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('drymix') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('slapuk') - 0.05, { set: 'room', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('whyfit') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('prop') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('grad') - 0.05, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('interp') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('pee') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(cType, at('type') + 0.08, end('type') + 0.2, 760, 380);
  d.pop(dryG, at('drymix') + 0.06, end('drymix') + 0.2, 770, 380);
  d.pop(slapSteps, at('slapuk') + 0.06, end('slapuk') + 0.2, 760, 385);
  d.pop(fitG, at('whyfit') + 0.06, end('whyfit') + 0.2, 760, 385);
  d.pop(propG, at('prop') + 0.06, end('prop') + 0.2, 760, 385);
  d.pop(gradG, at('grad') + 0.06, end('grad') + 0.2, 760, 385);
  d.pop(intG, at('interp') + 0.06, end('interp') + 0.2, 770, 380);
  d.pop(peeG, at('pee') + 0.06, end('pee') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    yArr.set(P(t, mid('drymix', 0.24), 0.35, linear));
    xArr.set(P(t, mid('drymix', 0.56), 0.35, linear));
    op(dryBox, P(t, mid('drymix', 0.28), 0.3, pop));
    op(mixBox, P(t, mid('drymix', 0.6), 0.3, pop));
    slapSteps.step(P(t, at('slapuk') + 0.15, Math.max(1, (end('slapuk') - at('slapuk')) * 0.78), linear) * 5.6);
    op(gTri, P(t, mid('grad', 0.22), 0.35, linear));
    op(gasCheck, P(t, mid('grad', 0.66), 0.35, pop));
    bars.forEach(({ r, h }, i) => {
      const p = P(t, mid('pee', 0.05 + i * 0.07), 0.35, easeOut);
      attr(r, 'height', Math.max(2, h * p));
      attr(r, 'y', 112 - Math.max(2, h * p));
    });
    peeRows.forEach((g, i) => op(g, P(t, mid('pee', 0.12 + i * 0.20), 0.35, pop)));
  };
});
