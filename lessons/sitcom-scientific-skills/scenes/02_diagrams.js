/* Scene 2: 2D diagrams, tables & data maths.
   Showpiece 1: Crisp 2D Filtration Apparatus cross-section diagram (ruled lines, open necks,
   horizontal uncrossed labels with no arrowheads, upward HEAT arrow badge),
   Results table formatting rules (IV left, DV right, units ONLY in headers, matching d.p.),
   Anomalies (need 3+ trials), Marble-chip fix (34.4 s), 40 °C row (24.4 s),
   Worked Example 1: Gas volume (28.6 cm³), Range (0.4 cm³) & Uncertainty (±0.2 cm³),
   Showpiece 2: Percentage change animated mass bars (potato +15%, leaf −16%). */
scene('diagrams', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('beaker'); d.who('ms_wong'); d.who('helix'); d.who('neel'); d.who('spark');

  // Showpiece 1: Crisp 2D Filtration Cross-Section Diagram
  const diagG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, diagG);
  T(diagG, 0, -166, '2D SCIENTIFIC DIAGRAM RULES (FILTRATION)', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Paper sheet on left inside panel
  E('rect', { x: -328, y: -136, width: 392, height: 312, rx: 14, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2.5 }, diagG);
  // Open filter funnel (2D cross-section, no lines across top/neck)
  E('path', { d: 'M-274,-96 L-224,-22 L-224,18 M-162,-96 L-212,-22 L-212,18', fill: 'none', stroke: '#0F172A', 'stroke-width': 3.5, 'stroke-linecap': 'square' }, diagG);
  // Filter paper (dashed V)
  E('polyline', { points: '-264,-90 -218,-27 -172,-90', fill: 'none', stroke: '#0284C7', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, diagG);
  // Open conical flask
  E('path', { d: 'M-236,-2 L-236,22 L-286,144 L-150,144 L-200,22 L-200,-2', fill: 'none', stroke: '#0F172A', 'stroke-width': 3.5, 'stroke-linejoin': 'miter' }, diagG);
  // Filtrate level line
  E('line', { x1: -270, y1: 108, x2: -166, y2: 108, stroke: '#0284C7', 'stroke-width': 3 }, diagG);
  // Horizontal ruled label lines — NO arrowheads, NO crossings!
  const lbls = [
    [-178, -74, -84, 'Filter paper'],
    [-190, -40, -84, 'Filter funnel'],
    [-178, 72, -84, 'Conical flask'],
    [-174, 108, -84, 'Filtrate'],
  ].map(([x1, y, x2, txt]) => {
    const g = G(diagG);
    E('line', { x1, y1: y, x2, y2: y, stroke: '#334155', 'stroke-width': 2.2 }, g);
    T(g, x2 + 8, y + 6, txt, { size: 18, weight: 700, fill: '#0F172A', font: FB });
    return g;
  });
  // Right checklist inside panel
  const rRules = [
    ['✓ Sharp pencil + ruler', '#56D69B'],
    ['✓ 2D cross-section only', '#56D69B'],
    ['✓ Open necks & tubes', '#56D69B'],
    ['✓ Horizontal labels,', '#56D69B'],
    ['   no arrowheads', '#56D69B'],
    ['✗ No 3D · No shading', '#FCA5A5'],
  ];
  rRules.forEach(([txt, col], i) => {
    T(diagG, 86, -104 + i * 36, txt, { size: 20, weight: 700, fill: col, font: FB });
  });
  // Upward HEAT arrow box
  const heatBox = G(diagG); tr(heatBox, 206, 134);
  E('rect', { x: -116, y: -36, width: 232, height: 74, rx: 12, fill: 'rgba(249,115,22,0.16)', stroke: '#FB923C', 'stroke-width': 2.5 }, heatBox);
  const hArr = arrow(heatBox, -70, 20, -70, -22, { color: '#FB923C', width: 5, head: 14 });
  T(heatBox, -36, -2, 'HEAT', { size: 22, weight: 800, fill: '#FDBA74' });
  T(heatBox, -36, 22, '(for Bunsen)', { size: 16, weight: 700, fill: '#CBD5E1', font: FB });

  // Results Table Rules visual
  const tblG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -156, 'PERFECT RESULTS TABLE RULES', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const headers = ['Temp / °C', 'T1 / s', 'T2 / s', 'T3 / s', 'Mean / s'];
  const rowsData = [
    ['20', '42.0', '42.4', '41.6', '42.0'],
    ['40', '24.2', '39.5', '24.6', '24.4'],
    ['60', '11.8', '12.2', '12.0', '12.0'],
  ];
  headers.forEach((h, ci) => {
    const x = -256 + ci * 128;
    E('rect', { x: x - 60, y: -124, width: 120, height: 46, rx: 8, fill: ci === 0 ? 'rgba(56,189,248,0.22)' : ci === 4 ? 'rgba(34,197,94,0.22)' : 'rgba(148,163,184,0.16)', stroke: ci === 0 ? SCI9.sky : ci === 4 ? SCI9.good : '#64748B', 'stroke-width': 2 }, tblG);
    T(tblG, x, -94, h, { size: 19, weight: 800, anchor: 'middle', fill: ci === 0 ? '#7DD3FC' : ci === 4 ? '#56D69B' : '#FFFFFF' });
  });
  rowsData.forEach((row, ri) => {
    const y = -58 + ri * 56;
    row.forEach((v, ci) => {
      const x = -256 + ci * 128;
      E('rect', { x: x - 60, y: y - 16, width: 120, height: 48, rx: 6, fill: 'rgba(30,41,59,0.88)', stroke: '#334155', 'stroke-width': 1.5 }, tblG);
      const isAnom = ri === 1 && ci === 2;
      if (isAnom) E('ellipse', { cx: x, cy: y + 8, rx: 38, ry: 18, fill: 'none', stroke: '#EF4444', 'stroke-width': 3 }, tblG);
      T(tblG, x, y + 16, v, { size: 22, weight: isAnom || ci === 4 ? 800 : 600, anchor: 'middle', fill: isAnom ? '#FCA5A5' : ci === 4 ? '#56D69B' : '#FFFFFF' });
    });
  });
  T(tblG, 0, 126, '✓ IV on left, DV on right   ✓ Units ONLY in headers', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(tblG, 0, 162, '✓ Same decimal places in a column (12.0, 14.5, 16.0 — keep .0!)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cAnom = sci9Card(d.fg, '**Anomalous Result (Outlier):**\nA repeat far from the tight **concordant** cluster.\nCircle & **exclude** it before averaging!\n**Why 3+ trials?** With only **14.2 s** & **19.8 s**, you can’t tell which reading is wrong!', { w: 690, size: 25, stroke: SCI9.rose, tab: 'OUTLIER RULE', tabCol: '#B91C1C', boldFill: '#FFE45C' });

  // Marble-chip fix panel (explicit coordinates so circle centers mathematically on 51.8!)
  const marG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.good, 'stroke-width': 4 }, marG);
  T(marG, 0, -138, 'FIXING NEEL’S MARBLE-CHIP MEAN', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  [[-220, '34.2'], [-105, '34.6'], [10, '51.8'], [125, '34.4']].forEach(([x, txt], idx) => {
    T(marG, x, -84, txt, { size: 29, weight: 800, anchor: 'middle', fill: idx === 2 ? '#FCA5A5' : '#FFFFFF' });
  });
  T(marG, 240, -86, '(Time / s)', { size: 22, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const mCirc = E('ellipse', { cx: 10, cy: -94, rx: 44, ry: 23, fill: 'none', stroke: '#EF4444', 'stroke-width': 4 }, marG);
  const mWrong = G(marG);
  T(mWrong, 0, -24, '✗  (34.2 + 34.6 + 51.8 + 34.4) ÷ 4  =  38.75 s', { size: 23, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const mStrike = strike(mWrong, -250, -32, 250, '#EF4444');
  const mRight = G(marG);
  T(mRight, 0, 48, '✓  (34.2 + 34.6 + 34.4) ÷ 3  =  103.2 ÷ 3', { size: 25, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(mRight, 0, 108, '=  34.4 s   (matches 1 d.p.!)', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cTabEx = sci9Card(d.fg, '**Check the 40 °C Row:**\nTrials:  **24.2**  ·  **(39.5 excluded!)**  ·  **24.6**\nDivide by **2** concordant trials (NOT 3!):\n**(24.2 + 24.6) ÷ 2  =  48.8 ÷ 2  =  24.4 s**', { w: 690, size: 27, stroke: SCI9.gold, tab: 'DENOMINATOR CHECK', tabCol: '#B45309', boldFill: '#56D69B' });

  const gasSteps = sci9Steps(d.fg, 'WORKED EXAMPLE:  GAS VOLUME IN 30 s', [
    ['Raw trials', '28.4  ·  28.8  ·  **19.5**  ·  28.6  (cm³)'],
    ['Outlier', 'Circle & exclude **19.5 cm³** (~9 cm³ too low)'],
    ['Sum 3', '28.4 + 28.8 + 28.6  =  **85.8 cm³**'],
    ['Divide by 3', '85.8 ÷ 3  =  **28.6 cm³**  (1 d.p.!)'],
  ], { w: 710, stroke: SCI9.sky });

  // Range & Uncertainty visual number line
  const rngG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, rngG);
  T(rngG, 0, -138, 'RANGE & UNCERTAINTY FROM REPEATS', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Number line from 28.2 to 29.0
  E('line', { x1: -260, y1: -44, x2: 260, y2: -44, stroke: '#94A3B8', 'stroke-width': 4, 'stroke-linecap': 'round' }, rngG);
  [[-160, '28.4'], [0, '28.6'], [160, '28.8']].forEach(([x, lbl], i) => {
    E('circle', { cx: x, cy: -44, r: 10, fill: i === 1 ? '#56D69B' : '#38BDF8', stroke: '#0F172A', 'stroke-width': 2.5 }, rngG);
    T(rngG, x, -10, lbl, { size: 22, weight: 800, anchor: 'middle', fill: i === 1 ? '#56D69B' : '#FFFFFF' });
  });
  E('path', { d: 'M-160,-64 L-160,-78 L160,-78 L160,-64', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, rngG);
  T(rngG, 0, -90, 'Range = 28.8 − 28.4 = 0.4 cm³', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rngG, 0, 56, 'Uncertainty  =  ± (Range ÷ 2)  =  ± 0.2 cm³', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const uncChip = chip(rngG, 'Result:  28.6 ± 0.2 cm³', { size: 27, fill: '#15803D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(uncChip, 0, 122);

  // Showpiece 2: Percentage Change visual (Potato +15% & Leaf -16%)
  const pctG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, pctG);
  T(pctG, 0, -160, 'PERCENTAGE CHANGE  =  ((Final − Initial) ÷ Initial) × 100%', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Potato row
  E('rect', { x: -322, y: -124, width: 644, height: 122, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.5 }, pctG);
  T(pctG, -298, -86, 'Potato in water:  4.00 g  →  4.60 g', { size: 22, weight: 800, fill: '#FFFFFF' });
  const pBar0 = E('rect', { x: -298, y: -64, width: 200, height: 22, rx: 6, fill: '#38BDF8' }, pctG);
  const pBar1 = E('rect', { x: -98, y: -64, width: 30, height: 22, rx: 6, fill: '#56D69B' }, pctG);
  T(pctG, -298, -18, 'Change = +0.60 g   →   (+0.60 ÷ 4.00) × 100  =  +15%', { size: 21, weight: 800, fill: '#56D69B', font: FB });
  // Leaf row
  E('rect', { x: -322, y: 18, width: 644, height: 122, rx: 14, fill: 'rgba(249,115,22,0.12)', stroke: '#FB923C', 'stroke-width': 2.5 }, pctG);
  T(pctG, -298, 56, 'Drying leaf:  5.0 g  →  4.2 g', { size: 22, weight: 800, fill: '#FFFFFF' });
  const lBar0 = E('rect', { x: -298, y: 78, width: 210, height: 22, rx: 6, fill: '#F59E0B' }, pctG);
  const lBar1 = E('rect', { x: -88, y: 78, width: 40, height: 22, rx: 6, fill: 'rgba(239,68,68,0.4)', stroke: '#EF4444', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, pctG);
  T(pctG, -298, 124, 'Lost 0.8 g   →   (0.8 ÷ 5.0) × 100  =  16% decrease!', { size: 21, weight: 800, fill: '#FDBA74', font: FB });
  T(pctG, 0, 178, 'ALWAYS divide by the ORIGINAL (initial) value!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('anomaly') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('marble') - 0.05, { set: 'room', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tableex') - 0.05, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gaswork') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('range') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('pct') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(diagG, at('diag2d') + 0.06, end('diag2d') + 0.2, 760, 385);
  d.pop(tblG, at('table') + 0.06, end('table') + 0.2, 760, 385);
  d.pop(cAnom, at('anomaly') + 0.08, end('anomaly') + 0.2, 770, 380);
  d.pop(marG, at('marble') + 0.06, end('marble') + 0.2, 760, 385);
  d.pop(cTabEx, at('tableex') + 0.08, end('tableex') + 0.2, 760, 380);
  d.pop(gasSteps, at('gaswork') + 0.06, end('gaswork') + 0.2, 760, 385);
  d.pop(rngG, at('range') + 0.06, end('range') + 0.2, 770, 380);
  d.pop(pctG, at('pct') + 0.06, end('pct') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    lbls.forEach((l, i) => op(l, P(t, mid('diag2d', 0.25 + i * 0.1), 0.25, linear)));
    op(heatBox, P(t, mid('diag2d', 0.72), 0.3, pop));
    hArr.set(P(t, mid('diag2d', 0.76), 0.3, linear));
    op(mCirc, P(t, mid('marble', 0.18), 0.25, pop));
    mStrike.set(P(t, mid('marble', 0.34), 0.3, linear));
    op(mRight, P(t, mid('marble', 0.48), 0.35, pop));
    gasSteps.step(P(t, at('gaswork') + 0.15, Math.max(1, (end('gaswork') - at('gaswork')) * 0.72), linear) * 4.6);
    op(uncChip, P(t, mid('range', 0.55), 0.35, pop));
    attr(pBar1, 'width', 30 * P(t, mid('pct', 0.24), 0.4, easeOut));
    op(lBar1, P(t, mid('pct', 0.62), 0.35, linear));
  };
});
