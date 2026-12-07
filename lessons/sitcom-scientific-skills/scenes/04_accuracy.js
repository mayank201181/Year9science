/* Scene 4: Accuracy, precision & repeatability.
   Accuracy vs Precision compare,
   Showpiece: Animated 2x2 Bullseye Target Gallery (Accurate & Precise, Precise NOT Accurate,
   Accurate mean Low Precision, Neither Accurate nor Precise),
   Neel's 50.0 g brass mass breakdown (+2.5 g zero error -> 52.5, 52.4, 52.6 g + REPEATS WON'T FIX stamp),
   Percentage error worked calculation (5.0%),
   Repeatable vs Reproducible compare, Singapore NEA cross-station reproducibility map. */
scene('accuracy', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('spark'); d.who('neel'); d.who('beaker'); d.who('helix');

  const cVocab = sci9Compare(d.fg,
    { title: 'ACCURATE', body: 'Close to the **true value**\n(bullseye centre!)\nLow systematic offset', col: SCI9.good },
    { title: 'PRECISE', body: 'Repeat readings sit\n**tightly clustered** around\ntheir mean (**small range**)', col: SCI9.sky },
    { w: 710 });

  // Showpiece: 2x2 Animated Bullseye Target Gallery
  const bullG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, bullG);
  T(bullG, 0, -172, 'FOUR BULLSEYES  (CENTRE = TRUE VALUE)', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const targetDefs = [
    [-168, -72, 'Accurate &\nPrecise', 'Tight on true value', '#22C55E', [[-4, 3], [5, -4], [2, 6], [-5, -5]]],
    [168, -72, 'Precise,\nNOT Accurate', 'Systematic zero error!', '#F59E0B', [[24, -22], [30, -18], [22, -14], [28, -26]]],
    [-168, 108, 'Accurate Mean,\nLow Precision', 'Random error (repeats!)', '#38BDF8', [[-28, -16], [26, -18], [-20, 26], [24, 20]]],
    [168, 108, 'Neither Accurate\nnor Precise', 'Both errors present!', '#EF4444', [[32, -24], [-12, 34], [36, 18], [14, -36]]],
  ];
  const targets = targetDefs.map(([tx, ty, title, sub, col, dots], idx) => {
    const q = G(bullG); tr(q, tx, ty);
    E('rect', { x: -158, y: -74, width: 316, height: 154, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, q);
    const tg = G(q); tr(tg, -92, 0);
    E('circle', { r: 52, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2 }, tg);
    E('circle', { r: 34, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 1.5 }, tg);
    E('circle', { r: 15, fill: 'rgba(86,214,155,0.22)', stroke: idx === 0 ? '#56D69B' : '#94A3B8', 'stroke-width': 2 }, tg);
    if (idx === 1) E('line', { x1: 2, y1: -2, x2: 20, y2: -18, stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, tg);
    if (idx === 2) E('path', { d: 'M-5,0 L5,0 M0,-5 L0,5', stroke: '#56D69B', 'stroke-width': 2.5 }, tg);
    dots.forEach(([dx, dy]) => E('circle', { cx: dx, cy: dy, r: 4.5, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.2 }, tg));
    T(q, -26, -24, title, { size: 17, weight: 800, fill: col, lh: 22 });
    T(q, -26, 30, sub, { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
    return q;
  });

  // Neel's brass mass analysis + stamp
  const brG = G(d.fg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, brG);
  T(brG, 0, -138, 'NEEL’S 50.0 g BRASS MASS  (ZERO ERROR: +2.5 g)', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  T(brG, 0, -86, 'Readings:  52.5 g   ·   52.4 g   ·   52.6 g', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -306, y: -48, width: 290, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: SCI9.sky, 'stroke-width': 2.5 }, brG);
  T(brG, -161, -10, 'HIGH PRECISION ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(brG, -161, 24, 'Range = 52.6 − 52.4 = 0.2 g', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brG, -161, 50, '(tight cluster!)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 16, y: -48, width: 290, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, brG);
  T(brG, 161, -10, 'LOW ACCURACY ✗', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(brG, 161, 24, 'Mean 52.5 g vs True 50.0 g', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brG, 161, 50, '(+2.5 g systematic shift!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(brG, 0, 124, 'Fix: Press TARE / ZERO or subtract 2.5 g from every reading!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const noFixStamp = sci9Stamp(d.fg, 'REPEATS WON’T FIX!', '#EF4444');

  // Percentage error worked calculation
  const peSteps = sci9Steps(d.fg, 'PERCENTAGE ERROR  (HOW ACCURATE?)', [
    ['Formula', '(|Measured − True| ÷ True) × 100%'],
    ['Difference', '|52.5 − 50.0|  =  **2.5 g**'],
    ['Divide True', '2.5 ÷ 50.0  =  **0.05**'],
    ['Multiply 100', '0.05 × 100%  =  **5.0% error**!'],
  ], { w: 710, stroke: SCI9.gold });

  // Repeatable vs Reproducible compare
  const cRep = sci9Compare(d.fg,
    { title: 'RE-P-EATABLE', body: '**Same person**, same kit &\nmethod gets similar results.\n(Hook: **P** = same **P**erson!)', col: SCI9.sky },
    { title: 'RE-PROD-UCIBLE', body: '**Different person**, kit, or\nmethod **prod**uces the same\nfinding (**stronger proof!**)', col: SCI9.emerald },
    { w: 720 });

  // Singapore NEA Reproducibility Map Schematic
  const neaG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, neaG);
  T(neaG, 0, -150, 'REAL WORLD: SINGAPORE NEA MONITORING NETWORK', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Stylised Singapore island silhouette outline
  E('path', { d: 'M-240,12 Q-175,-68 -35,-76 Q115,-82 225,-16 Q248,14 195,46 Q85,78 -48,66 Q-188,68 -240,12 Z', fill: 'rgba(45,212,191,0.16)', stroke: SCI9.accent, 'stroke-width': 3 }, neaG);
  const sites = [
    [-145, 2, 'West · PSI 52'],
    [-25, -24, 'North · PSI 53'],
    [20, 26, 'Central · PSI 52'],
    [145, 0, 'East · PSI 51'],
  ];
  // Cross-check lines between stations
  [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3]].forEach(([a, b]) => {
    E('line', { x1: sites[a][0], y1: sites[a][1], x2: sites[b][0], y2: sites[b][1], stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '6 4', opacity: 0.7 }, neaG);
  });
  const siteEls = sites.map(([sx, sy, lbl]) => {
    const g = G(neaG); tr(g, sx, sy);
    E('circle', { r: 10, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, 0, -18, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });
  T(neaG, 0, 118, 'Independent high-resolution sensors cross-checked across sites', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(neaG, 0, 154, '→ Strong REPRODUCIBILITY before public alerts go out!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bulls') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('brass') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 455, s: 1.0, mood: 'shock', sweat: 0.7 } } })
    .shot(at('pcterr') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('rep') - 0.05, { set: 'room', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('nea') - 0.05, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(cVocab, at('vocab') + 0.08, end('vocab') + 0.2, 760, 380);
  d.pop(bullG, at('bulls') + 0.06, end('bulls') + 0.2, 760, 385);
  d.pop(brG, at('brass') + 0.06, end('brass') + 0.2, 770, 365);
  d.pop(peSteps, at('pcterr') + 0.06, end('pcterr') + 0.2, 760, 385);
  d.pop(cRep, at('rep') + 0.08, end('rep') + 0.2, 760, 380);
  d.pop(neaG, at('nea') + 0.06, end('nea') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    targets.forEach((q, i) => op(q, P(t, mid('bulls', 0.06 + i * 0.16), 0.3, pop)));
    const st = win(t, mid('brass', 0.68), end('brass') + 0.18, 0.15);
    op(noFixStamp, st);
    if (st > 0) { tr(noFixStamp, 770, 560); noFixStamp.set(P(t, mid('brass', 0.68), 0.35, linear)); }
    peSteps.step(P(t, at('pcterr') + 0.15, Math.max(1, (end('pcterr') - at('pcterr')) * 0.72), linear) * 4.6);
    siteEls.forEach((s, i) => op(s, P(t, mid('nea', 0.1 + i * 0.16), 0.3, pop)));
  };
});
