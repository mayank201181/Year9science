/* Scene 2: Purity, heating curves & formulations.
   Everyday "100% Pure Orange Juice" vs Chemistry pure substance ->
   SHOWPIECE live animated heating curve (pure flat sharp m.p./b.p. plateau vs impure lowered m.p. & raised b.p. ranges) ->
   Winter road salt lattice disruption -> Worked paracetamol A/B/C & wax 7 C ->
   Formulation definition & 6 everyday examples -> Animated Paint formulation breakdown (45/30/20/5%) ->
   Worked tablet formulation maths (300/400 = 75% & 125/500 = 25%). */
scene('purity', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Everyday vs Chemistry Pure ('juice') */
  const juiceCmp = sci9Compare(d.fg,
    { title: '✗ EVERYDAY "PURE" (MIXTURE)', col: '#F97316', body: '• **"100% Pure Orange Juice"**\n• Contains water + sugars + citric acid + vitamins!\n• Two or more substances **not chemically bonded**.' },
    { title: '✓ CHEMICALLY PURE', col: '#56D69B', body: '• **ONE element** (pure gold, O₂) OR **ONE compound** (distilled water, pure NaCl)\n• Not mixed with anything else!\n• Sharp, fixed m.p. and b.p.' },
    { w: 720 }
  );

  /* 2. SHOWPIECE: Animated Heating Curve — Pure vs Impure ('mpbp' + 'impure') */
  const curvePanel = ep5Panel(d.fg, 720, 454, SCI9.accent, 'HEATING CURVE: PURE vs IMPURE SUBSTANCE');
  // Axes box
  E('rect', { x: -332, y: -164, width: 422, height: 326, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#334155', 'stroke-width': 2 }, curvePanel);
  E('line', { x1: -280, y1: 124, x2: 72, y2: 124, stroke: '#CBD5E1', 'stroke-width': 3 }, curvePanel);
  E('line', { x1: -280, y1: 124, x2: -280, y2: -140, stroke: '#CBD5E1', 'stroke-width': 3 }, curvePanel);
  T(curvePanel, -104, 152, 'Time heated →', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(curvePanel, -306, -12, '°C', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  // Reference dashed m.p. (0 C) and b.p. (100 C) lines
  E('line', { x1: -280, y1: 42, x2: 68, y2: 42, stroke: '#475569', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, curvePanel);
  T(curvePanel, -288, 47, '0°', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -280, y1: -88, x2: 68, y2: -88, stroke: '#475569', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, curvePanel);
  T(curvePanel, -288, -83, '100°', { size: 14, weight: 800, anchor: 'end', fill: '#56D69B' });

  // Pure curve (flat horizontal plateaus at m.p. y=42 and b.p. y=-88)
  const purePath = E('path', {
    d: 'M-274,114 L-214,42 L-114,42 L-48,-88 L36,-88 L64,-126',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, curvePanel);
  const pureLbl = T(curvePanel, -164, 28, 'Pure: flat sharp m.p.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const pureBpLbl = T(curvePanel, -6, -102, 'Sharp b.p.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Impure curve (lowered sloped melting y=74..56, raised sloped boiling y=-98..-114)
  const impPath = E('path', {
    d: 'M-274,118 L-220,74 L-116,54 L-44,-98 L38,-116 L64,-138',
    fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    'stroke-dasharray': '10 6',
  }, curvePanel);
  const impLbl = T(curvePanel, -160, 96, 'Impure: LOWER & sloped', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const impBpLbl = T(curvePanel, -14, -124, 'RAISED b.p. range', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right side cards (x = 104..332)
  const pureBox = G(curvePanel);
  E('rect', { x: 104, y: -164, width: 228, height: 152, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, pureBox);
  T(pureBox, 218, -132, 'PURE WATER', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pureBox, 218, -96, 'm.p. = **0 °C** exact', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pureBox, 218, -64, 'b.p. = **100 °C** exact', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pureBox, 218, -32, 'Flat plateau = 0 °C range', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  const impBox = G(curvePanel);
  E('rect', { x: 104, y: 4, width: 228, height: 158, rx: 14, fill: 'rgba(239,68,68,0.15)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, impBox);
  T(impBox, 218, 36, 'IMPURE MIXTURE', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(impBox, 218, 70, 'm.p. **LOWERED** (−4 to −1 °C)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(impBox, 218, 102, 'b.p. **RAISED** (101 to 104 °C)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(impBox, 218, 136, 'Liquid window gets WIDER!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(curvePanel, 0, 202, 'Impurities disrupt neat solid lattices (lower m.p.) & block surface escape (higher b.p.)', {
    size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB,
  });

  /* 3. Winter Road Salt ('roadsalt') */
  const roadPanel = ep5Panel(d.fg, 700, 398, SCI9.sky, 'REAL-WORLD PROOF: SALTING WINTER ROADS');
  // Road stripe graphic
  E('rect', { x: -316, y: -136, width: 632, height: 120, rx: 14, fill: '#1E293B', stroke: '#38BDF8', 'stroke-width': 2.5 }, roadPanel);
  E('line', { x1: -290, y1: -76, x2: 290, y2: -76, stroke: '#F5B731', 'stroke-width': 5, 'stroke-dasharray': '26 18' }, roadPanel);
  // Sparkling salt grains on road
  const rr = rng(55);
  for (let i = 0; i < 24; i++) {
    E('rect', { x: -270 + rr() * 540, y: -120 + rr() * 88, width: 7, height: 7, rx: 1, fill: '#F8FAFC', opacity: 0.85 }, roadPanel);
  }
  T(roadPanel, -210, -104, 'Air temp: −5 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(roadPanel, 195, -104, '+ Rock salt (NaCl)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -316, y: 6, width: 632, height: 156, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, roadPanel);
  T(roadPanel, 0, 46, 'Salt dissolves in surface water → **impure saltwater**', {
    size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB,
  });
  T(roadPanel, 0, 88, 'Freezing point drops from **0 °C** to **−10 °C or lower**!', {
    size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB,
  });
  T(roadPanel, 0, 130, 'Water stays liquid at −5 °C → prevents hazardous sheet ice!', {
    size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB,
  });

  /* 4. Worked Example: Paracetamol A/B/C & Wax 7 C ('paracetamol') */
  const paraPanel = ep5Panel(d.fg, 720, 446, SCI9.gold, 'WORKED: PARACETAMOL PURITY (PURE m.p. = 169 °C)');
  const paraRows = [
    ['Sample A', '162 °C – 167 °C', 'Impure paracetamol (lower, 5 °C range)', '#FF6B6B'],
    ['Sample B', '169 °C (sharp)', 'Pure paracetamol (exact match!)', '#56D69B'],
    ['Sample C', '136 °C (sharp)', 'Different pure substance (pure aspirin!)', '#38BDF8'],
  ].map(([nm, mp, verdict, col], i) => {
    const rg = G(paraPanel), y = -152 + i * 90;
    E('rect', { x: -332, y, width: 664, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, rg);
    T(rg, -310, y + 32, nm, { size: 21, weight: 800, fill: col });
    T(rg, -162, y + 32, mp, { size: 20, weight: 800, fill: '#FFE45C' });
    T(rg, -310, y + 61, '→ ' + verdict, { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });
  const waxBar = G(paraPanel);
  E('rect', { x: -332, y: 126, width: 664, height: 68, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, waxBar);
  T(waxBar, 0, 158, 'Quick check: Wax melts **52 °C → 59 °C**', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(waxBar, 0, 184, 'Melting range = 59 − 52 = **7 °C** → definitely a **mixture**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FF6B6B', font: FB });

  /* 5. Formulations Overview ('formdef') */
  const formPanel = ep5Panel(d.fg, 710, 434, SCI9.emerald, 'FORMULATIONS: USEFUL MIXTURES BY DESIGN');
  E('rect', { x: -326, y: -158, width: 652, height: 74, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, formPanel);
  T(formPanel, 0, -124, '**Formulation** = mixture **designed as a useful product**,', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(formPanel, 0, -96, 'with every chemical in **carefully measured quantities**!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#BBF7D0', boldFill: '#56D69B', font: FB });
  const formTiles = [
    ['Medicines', 'Drug + binder + coating', '#38BDF8'],
    ['Paints', 'Solvent + binder + pigment', '#F06A8A'],
    ['Alloys', 'Steel, bronze, brass', '#F5B731'],
    ['Fuels', 'Blended hydrocarbons', '#FB923C'],
    ['Cosmetics', 'Creams & cleansers', '#A78BFA'],
    ['NPK Fertilisers', 'Measured N, P, K salts', '#56D69B'],
  ].map(([nm, sub, col], i) => {
    const cg = G(formPanel);
    const colIdx = i % 3, rowIdx = Math.floor(i / 3);
    const cx = -214 + colIdx * 214, cy = -12 + rowIdx * 116;
    E('rect', { x: cx - 98, y: cy - 46, width: 196, height: 92, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, cx, cy - 10, nm, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, cx, cy + 24, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return cg;
  });

  /* 6. Paint Formulation Animated Bars ('paint') */
  const paintPanel = ep5Panel(d.fg, 710, 440, SCI9.rose, 'PAINT FORMULATION — MEASURED MIXTURE BY MASS');
  const paintBars = [
    ['Solvent (45%)', 'Thins to spread smoothly, then evaporates', 0.45, '#14B8A6'],
    ['Binder (30%)', 'Forms dry film that sticks to the wall', 0.30, '#38BDF8'],
    ['Pigment (20%)', 'Gives strong, opaque colour', 0.20, '#F06A8A'],
    ['Additives (5%)', 'Prevent mould or speed up drying', 0.05, '#F5B731'],
  ].map(([nm, role, frac, col], i) => {
    const bg = G(paintPanel), y = -146 + i * 82;
    E('rect', { x: -322, y, width: 644, height: 68, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#334155', 'stroke-width': 2 }, bg);
    const bar = E('rect', { x: -314, y: y + 8, width: 0, height: 52, rx: 10, fill: col, opacity: 0.9 }, bg);
    T(bg, -300, y + 41, nm, { size: 18.5, weight: 800, fill: '#0C1826' });
    T(bg, -18, y + 41, role, { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
    return { g: bg, bar, maxW: 274 * (0.48 + frac * 1.12) };
  });
  T(paintPanel, 0, 196, '45% + 30% + 20% + 5% = **100%** · Exact ratios → reliable paint!', {
    size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C',
  });

  /* 7. Worked Example: Tablet Formulation Maths ('tablet') */
  const tabSteps = sci9Steps(d.fg, 'WORKED: 400 mg COLD-RELIEF TABLET', [
    ['TOTAL', '300 + 80 + 20 = **400 mg** total mass'],
    ['FORMULA', '% active = (active ÷ total) × 100%'],
    ['ANSWER', '(300 ÷ 400) × 100% = **75% paracetamol**!'],
    ['CHECK', '125 mg in 500 mg = **25% ibuprofen**!'],
  ], { w: 710, stroke: SCI9.violet });
  const tabPanel = tabSteps;

  /* Shots */
  d.shot(0, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('mpbp') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('impure') - 0.05, { set: 'stage', cast: { beaker: { x: 210, y: 465, s: 0.94, mood: 'smug' } } })
    .shot(at('roadsalt') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'happy' } } })
    .shot(at('paracetamol') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('formdef') - 0.05, { set: 'room', cast: { helix: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('paint') - 0.05, { set: 'stage', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('tablet') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'happy' } } });

  d.pop(juiceCmp, at('juice') + 0.06, end('juice') + 0.2, 775, 365);
  d.pop(curvePanel, at('mpbp') + 0.06, end('impure') + 0.2, 775, 365);
  d.pop(roadPanel, at('roadsalt') + 0.06, end('roadsalt') + 0.2, 780, 365);
  d.pop(paraPanel, at('paracetamol') + 0.06, end('paracetamol') + 0.2, 775, 365);
  d.pop(formPanel, at('formdef') + 0.06, end('formdef') + 0.2, 775, 365);
  d.pop(paintPanel, at('paint') + 0.06, end('paint') + 0.2, 775, 365);
  d.pop(tabPanel, at('tablet') + 0.06, end('tablet') + 0.2, 780, 365);

  return t => {
    d.upd(t);
    // Live drawing pure heating curve
    const pPure = P(t, at('mpbp') + 0.3, 2.2, easeOut);
    purePath.setAttribute('stroke-dashoffset', (1 - pPure).toFixed(4));
    op(pureLbl, P(t, mid('mpbp', 0.45), 0.35, easeOut));
    op(pureBpLbl, P(t, mid('mpbp', 0.65), 0.35, easeOut));

    // Impure overlay appears on 'impure'
    const pImp = P(t, at('impure') + 0.2, 0.7, easeOut);
    op(impPath, pImp);
    op(impLbl, P(t, mid('impure', 0.35), 0.35, easeOut));
    op(impBpLbl, P(t, mid('impure', 0.58), 0.35, easeOut));
    op(impBox, P(t, at('impure') + 0.25, 0.45, easeOut));

    // Paracetamol rows
    paraRows.forEach((rg, i) => op(rg, P(t, mid('paracetamol', 0.14 + i * 0.22), 0.35, easeOut)));
    op(waxBar, P(t, mid('paracetamol', 0.76), 0.35, easeOut));

    // Formulation tiles
    formTiles.forEach((cg, i) => op(cg, P(t, mid('formdef', 0.2 + i * 0.11), 0.3, pop)));

    // Paint animated bars
    paintBars.forEach(({ bar, maxW }, i) => {
      const p = P(t, mid('paint', 0.08 + i * 0.20), 0.5, easeOut);
      attr(bar, 'width', maxW * p);
    });

    // Tablet steps
    tabSteps.step(1 + P(t, mid('tablet', 0.18), 0.3) + P(t, mid('tablet', 0.38), 0.3) + P(t, mid('tablet', 0.56), 0.3));
  };
});
