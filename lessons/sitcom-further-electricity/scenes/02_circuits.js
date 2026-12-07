/* Scene 2: Series vs parallel circuits.
   Home 230 V bedroom parallel discovery -> Series 3 rules + animated loop -> Parallel 3 rules + animated branches ->
   Why parallel lowers total resistance (extra pathway!) ->
   SHOWPIECE Animated Series Worked Example (12 V, 4 ohm + 2 ohm = 6 ohm -> 2 A -> 8 V + 4 V = 12 V) ->
   Animated Parallel Worked Example (12 V, 4 ohm & 6 ohm -> 3 A + 2 A = 5 A -> 2.4 ohm < 4 ohm!) ->
   Toll Plaza Analogy + Identical Resistor Shortcut (R || R = R / 2). */
scene('circuits', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Home 230 V Parallel Sockets ('home') */
  const homePanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, homePanel);
  T(homePanel, 0, -178, 'HOME 230 V MAINS: INDEPENDENT PARALLEL BRANCHES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical supply rails
  E('line', { x1: -260, y1: -128, x2: -260, y2: 112, stroke: '#F2F7FA', 'stroke-width': 5 }, homePanel);
  E('line', { x1: 260, y1: -128, x2: 260, y2: 112, stroke: '#F2F7FA', 'stroke-width': 5 }, homePanel);
  E('rect', { x: -322, y: -38, width: 108, height: 52, rx: 10, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 2.5 }, homePanel);
  T(homePanel, -268, -5, '230 V', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Branch 1: Ceiling Light (ON)
  const hb1 = wire(homePanel, [[-260, -104], [260, -104]], { color: '#56D69B', width: 4, dot: 5.5, dotColor: '#FFE45C', spacing: 68 });
  const bCeil = bulbSym(homePanel); tr(bCeil, 0, -104, 0.72); bCeil.set(0.95);
  T(homePanel, -126, -118, 'Ceiling Light: ON (230 V)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Branch 2: Desk Lamp (SWITCHED OFF!)
  E('line', { x1: -260, y1: -8, x2: 260, y2: -8, stroke: '#475569', 'stroke-width': 4, 'stroke-dasharray': '7 6' }, homePanel);
  const bSw = switchSym(homePanel); tr(bSw, -110, -8, 0.75); bSw.set(0);
  const bDesk = bulbSym(homePanel); tr(bDesk, 40, -8, 0.72); bDesk.set(0);
  T(homePanel, 166, -22, 'Desk Lamp: OFF', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Branch 3: Air-Conditioner (ON, FULL POWER!)
  const hb3 = wire(homePanel, [[-260, 88], [260, 88]], { color: '#38BDF8', width: 4, dot: 5.5, dotColor: '#7DD3FC', spacing: 56 });
  E('rect', { x: -72, y: 66, width: 144, height: 44, rx: 10, fill: '#0F2433', stroke: '#38BDF8', 'stroke-width': 3 }, homePanel);
  T(homePanel, 0, 95, 'AIR-CON: ON', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(homePanel, 168, 72, 'Full 230 V!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -326, y: 134, width: 652, height: 64, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.2 }, homePanel);
  T(homePanel, 0, 173, 'Each branch gets **full 230 V** and switches **independently**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Series Rules ('rules') */
  const serRulePanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, serRulePanel);
  T(serRulePanel, 0, -178, 'SERIES CIRCUIT RULES (1 UNBROKEN LOOP)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sWire = wire(serRulePanel, [[-230, -124], [230, -124], [230, -10], [-230, -10], [-230, -124]], { color: '#F2F7FA', width: 4.5, dot: 5.5, dotColor: '#FFE45C', spacing: 54 });
  const sCell = cellSym(serRulePanel); tr(sCell, 0, -124, 0.78);
  const sB1 = bulbSym(serRulePanel); tr(sB1, -95, -10, 0.72); sB1.set(0.8);
  const sB2 = bulbSym(serRulePanel); tr(sB2, 95, -10, 0.72); sB2.set(0.8);

  const SR = [
    ['CURRENT (I)', '**SAME EVERYWHERE:** I₁ = I₂ = I₃   (NEVER "used up"!)', '#38BDF8'],
    ['VOLTAGE (V)', '**SPLITS:** V_total = V₁ + V₂   (bigger R takes bigger share)', '#56D69B'],
    ['RESISTANCE', '**ADDS UP:** R_total = R₁ + R₂   ·   1 broken bulb breaks ALL', '#FFE45C'],
  ];
  const srRows = SR.map(([tag, desc, col], i) => {
    const g = G(serRulePanel), y = 30 + i * 58;
    E('rect', { x: -326, y, width: 652, height: 48, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, g);
    T(g, -252, y + 31, tag, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, -174, y + 31, desc, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    return g;
  });

  /* 3. Parallel Rules ('parallelrules') */
  const parRulePanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, parRulePanel);
  T(parRulePanel, 0, -178, 'PARALLEL CIRCUIT RULES (SEPARATE BRANCHES)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const pMain = wire(parRulePanel, [[-230, -128], [230, -128], [230, -2], [-230, -2], [-230, -128]], { color: '#F2F7FA', width: 4.5, dot: 5.5, dotColor: '#FFE45C', spacing: 46 });
  const pMid = wire(parRulePanel, [[230, -68], [-230, -68]], { color: '#F2F7FA', width: 4.5, dot: 5, dotColor: '#38BDF8', spacing: 56 });
  const pCell = cellSym(parRulePanel); tr(pCell, 0, -128, 0.76);
  const pB1 = bulbSym(parRulePanel); tr(pB1, 0, -68, 0.65); pB1.set(0.9);
  const pB2 = bulbSym(parRulePanel); tr(pB2, 0, -2, 0.65); pB2.set(0.9);

  const PR = [
    ['VOLTAGE (V)', '**SAME EVERY BRANCH:** V_total = V₁ = V₂', '#56D69B'],
    ['CURRENT (I)', '**SPLITS:** I_total = I₁ + I₂   (smaller R gets larger I)', '#38BDF8'],
    ['RESISTANCE', '**R_total < smallest branch!**   ·   Other branches stay ON', '#FFE45C'],
  ];
  const prRows = PR.map(([tag, desc, col], i) => {
    const g = G(parRulePanel), y = 32 + i * 58;
    E('rect', { x: -326, y, width: 652, height: 48, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, g);
    T(g, -252, y + 31, tag, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, -174, y + 31, desc, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    return g;
  });

  /* 4. Why Parallel Lowers Resistance ('whylower') */
  const whyCmp = sci9Compare(d.fg,
    { title: 'ADD IN SERIES → R RISES', col: '#FF6B6B',
      body: 'Every electron must pass through **BOTH** resistors in a row.\n\nMore collisions overall → current **falls** → **R_total = R₁ + R₂**.' },
    { title: 'ADD IN PARALLEL → R FALLS', col: '#56D69B',
      body: 'Opens an **extra pathway** for charge from the same voltage.\n\n**I_total rises** → since **R = V ÷ I**, total resistance **drops** (< smallest R)!' },
    { w: 720 });

  /* 5. SHOWPIECE: Series Worked Example (12 V, 4 Ω & 2 Ω) ('seriesex') */
  const serEx = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.gold, 'stroke-width': 4 }, serEx);
  T(serEx, 0, -182, 'WORKED EXAMPLE: SERIES CIRCUIT (12 V, 4 Ω & 2 Ω)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Diagram at top
  const seW = wire(serEx, [[-236, -132], [244, -132], [244, -26], [-236, -26], [-236, -132]], { color: '#F2F7FA', width: 4.5, dot: 5.5, dotColor: '#FFE45C', spacing: 56 });
  const seCell = cellSym(serEx, { signs: false }); tr(seCell, 0, -132, 0.72);
  T(serEx, 0, -158, '12 V', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const seAmp = meterSym(serEx, 'A'); tr(seAmp, -236, -78, 0.74); seAmp.set('');
  T(serEx, -294, -72, '2 A', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const seR1 = resistorSym(serEx); tr(seR1, -96, -26, 0.92);
  T(serEx, -96, -21, '4 Ω', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(serEx, -96, 4, 'V₁ = 8 V', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const seR2 = resistorSym(serEx); tr(seR2, 96, -26, 0.92);
  T(serEx, 96, -21, '2 Ω', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(serEx, 96, 4, 'V₂ = 4 V', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const seRows = [
    ['STEP 1', 'Series resistance adds:  **R_total = 4 + 2 = 6 Ω**', '#FFE45C'],
    ['STEP 2', 'Current is identical everywhere:  **I = 12 ÷ 6 = 2 A**', '#38BDF8'],
    ['STEP 3', 'V₁ = 2 × 4 = **8 V**  ·  V₂ = 2 × 2 = **4 V**  (Check: **8 + 4 = 12 V** ✓)', '#56D69B'],
  ].map(([tag, desc, col], i) => {
    const g = G(serEx), y = 26 + i * 62;
    E('rect', { x: -326, y, width: 652, height: 52, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, g);
    T(g, -270, y + 33, tag, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(g, -206, y + 33, desc, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    return g;
  });

  /* 6. Parallel Worked Example (12 V, 4 Ω & 6 Ω) ('parallelex') */
  const parEx = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.emerald, 'stroke-width': 4 }, parEx);
  T(parEx, 0, -182, 'WORKED EXAMPLE: PARALLEL (12 V, 4 Ω & 6 Ω)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const peTop = wire(parEx, [[-232, -136], [244, -136], [244, -8], [-232, -8], [-232, -136]], { color: '#F2F7FA', width: 4.5, dot: 5.5, dotColor: '#FFE45C', spacing: 46 });
  const peMid = wire(parEx, [[244, -74], [-232, -74]], { color: '#F2F7FA', width: 4.5, dot: 5.5, dotColor: '#56D69B', spacing: 48 });
  const peCell = cellSym(parEx, { signs: false }); tr(peCell, 0, -136, 0.72);
  T(parEx, 0, -162, '12 V', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const peAmp = meterSym(parEx, 'A'); tr(peAmp, -232, -104, 0.70); peAmp.set('');
  T(parEx, -290, -98, '5 A', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const peR1 = resistorSym(parEx); tr(peR1, -48, -74, 0.88);
  T(parEx, -48, -69, '4 Ω', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 46, y: -102, width: 164, height: 24, rx: 6, fill: 'rgba(12,24,38,0.92)' }, parEx);
  T(parEx, 128, -85, 'I₁ = 12÷4 = **3 A**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  const peR2 = resistorSym(parEx); tr(peR2, -48, -8, 0.88);
  T(parEx, -48, -3, '6 Ω', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 46, y: -36, width: 164, height: 24, rx: 6, fill: 'rgba(12,24,38,0.92)' }, parEx);
  T(parEx, 128, -19, 'I₂ = 12÷6 = **2 A**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#7DD3FC', font: FB });

  const peRows = [
    ['RULE', 'Full **12 V** across EACH branch!  (NEVER add 4 + 6!)', '#FF6B6B'],
    ['SUM I', '**I_total = 3 A + 2 A = 5 A** leaving the battery', '#38BDF8'],
    ['TOTAL R', 'R_total = 12 ÷ 5 = **2.4 Ω**   (Smaller than 4 Ω! ✓)', '#56D69B'],
  ].map(([tag, desc, col], i) => {
    const g = G(parEx), y = 26 + i * 62;
    E('rect', { x: -326, y, width: 652, height: 52, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, g);
    T(g, -268, y + 33, tag, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(g, -202, y + 33, desc, { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    return g;
  });

  /* 7. Toll Plaza Analogy + Identical Resistor Shortcut ('toll') */
  const tollCard = sci9Card(d.fg, '**TOLL PLAZA ANALOGY**\n• **Series** = 1 lane with 2 toll gates in a row → slower traffic (**higher R**).\n• **Parallel** = 2 lanes side by side → MORE cars leave each second (**lower R**).\n\n**STRETCH SHORTCUT (IDENTICAL RESISTORS):**\nTwo identical resistors **R** in parallel carry **2× current** → combined resistance = **R ÷ 2**!', {
    w: 710, size: 22.5, stroke: SCI9.accent, boldFill: '#FFE45C', tab: 'WHY IT WORKS', tabCol: '#0F766E',
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('rules') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('parallelrules') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('whylower') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('seriesex') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('parallelex') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('toll') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(homePanel, at('home') + 0.05, end('home') + 0.2, 780, 385);
  d.pop(serRulePanel, at('rules') + 0.05, end('rules') + 0.2, 780, 385);
  d.pop(parRulePanel, at('parallelrules') + 0.05, end('parallelrules') + 0.2, 780, 385);
  d.pop(whyCmp, at('whylower') + 0.05, end('whylower') + 0.2, 780, 385);
  d.pop(serEx, at('seriesex') + 0.05, end('seriesex') + 0.2, 780, 385);
  d.pop(parEx, at('parallelex') + 0.05, end('parallelex') + 0.2, 780, 385);
  d.pop(tollCard, at('toll') + 0.05, end('toll') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    const sp = S.reduce ? 0 : 1;
    if (t >= at('home') && t <= end('home') + 0.3) {
      hb1.upd(t, 52 * sp);
      hb3.upd(t, 76 * sp);
    }
    if (t >= at('rules') && t <= end('rules') + 0.3) {
      sWire.upd(t, 56 * sp);
      srRows.forEach((g, i) => op(g, P(t, mid('rules', 0.08 + i * 0.26), 0.3, pop)));
    }
    if (t >= at('parallelrules') && t <= end('parallelrules') + 0.3) {
      pMain.upd(t, 82 * sp);
      pMid.upd(t, 58 * sp);
      prRows.forEach((g, i) => op(g, P(t, mid('parallelrules', 0.08 + i * 0.26), 0.3, pop)));
    }
    if (t >= at('seriesex') && t <= end('seriesex') + 0.3) {
      seW.upd(t, 54 * sp);
      seRows.forEach((g, i) => op(g, P(t, mid('seriesex', 0.14 + i * 0.24), 0.3, pop)));
    }
    if (t >= at('parallelex') && t <= end('parallelex') + 0.3) {
      peTop.upd(t, 86 * sp);
      peMid.upd(t, 64 * sp);
      peRows.forEach((g, i) => op(g, P(t, mid('parallelex', 0.14 + i * 0.24), 0.3, pop)));
    }
  };
});
