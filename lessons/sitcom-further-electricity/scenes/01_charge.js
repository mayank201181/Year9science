/* Scene 1: Charge, current, PD & circuit symbols.
   Wire X vs Wire Y discovery (120 C/60 s = 2 A vs 100 C/25 s = 4 A) -> Delocalised electrons & Q = I x t ->
   Desk fan FIFA example (2.5 A x 240 s = 600 C) -> Phone charger FIFA example (450 C / 150 s = 3 A) ->
   Potential Difference (1 V = 1 J/C, E = Q x V) & cyclist analogy ->
   SHOWPIECE Animated Measuring Circuit (Ammeter in series, Voltmeter in parallel) ->
   Conventional Current (+ -> -) vs Electron Flow (- -> +) -> 9 Core Circuit Symbols Grid (LDR IN vs LED OUT). */
scene('charge', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Wire X vs Wire Y Discovery ('wires') */
  const wirePanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, wirePanel);
  T(wirePanel, 0, -178, 'DISCOVERY: WHICH WIRE HAS THE LARGER CURRENT?', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Wire X box
  E('rect', { x: -326, y: -144, width: 652, height: 112, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, wirePanel);
  T(wirePanel, -304, -108, 'WIRE X:  120 C in 1 min (60 s)', { size: 19, weight: 800, fill: '#BAE6FD', font: FB });
  T(wirePanel, 304, -108, 'I = 120 ÷ 60 = **2 A**', { size: 20, weight: 800, anchor: 'end', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  const wX = wire(wirePanel, [[-296, -64], [296, -64]], { color: '#94A3B8', width: 6, dot: 6, dotColor: '#38BDF8', spacing: 68 });

  // Wire Y box
  E('rect', { x: -326, y: -14, width: 652, height: 112, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, wirePanel);
  T(wirePanel, -304, 22, 'WIRE Y:  100 C in 25 s', { size: 19, weight: 800, fill: '#BBF7D0', font: FB });
  T(wirePanel, 304, 22, 'I = 100 ÷ 25 = **4 A (DOUBLE!)**', { size: 20, weight: 800, anchor: 'end', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const wY = wire(wirePanel, [[-296, 66], [296, 66]], { color: '#94A3B8', width: 6, dot: 6.5, dotColor: '#56D69B', spacing: 46 });

  E('rect', { x: -326, y: 118, width: 652, height: 74, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, wirePanel);
  T(wirePanel, 0, 150, 'Current = **HOW FAST** charge passes each second (C/s)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(wirePanel, 0, 178, 'Wire Y moves less total charge, yet **twice as fast** → bigger current!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  /* 2. Metal Wire Lattice + Q = I x t ('current') */
  const curPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, curPanel);
  T(curPanel, 0, -178, 'INSIDE A METAL WIRE & CHARGE EQUATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Copper cylinder cutaway
  E('rect', { x: -320, y: -146, width: 640, height: 146, rx: 22, fill: '#172838', stroke: '#D97706', 'stroke-width': 4 }, curPanel);
  T(curPanel, 0, -120, 'Positive Metal Ions (fixed)  +  Drifting Delocalised Electrons (e⁻)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  for (let i = 0; i < 6; i++) {
    const ix = -250 + i * 100;
    const p1 = ep9Charge(curPanel, '+', 14); tr(p1, ix, -78);
    const p2 = ep9Charge(curPanel, '+', 14); tr(p2, ix, -30);
  }
  const driftE = [];
  for (let i = 0; i < 8; i++) {
    const eDot = ep9Charge(curPanel, '-', 10);
    driftE.push({ el: eDot, x0: -290 + i * 78, y: i % 2 === 0 ? -98 : -52 });
  }

  // Equation box
  E('rect', { x: -320, y: 20, width: 640, height: 172, rx: 16, fill: 'rgba(45,212,191,0.12)', stroke: SCI9.accent, 'stroke-width': 3 }, curPanel);
  T(curPanel, 0, 66, 'Q = I × t', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(curPanel, 0, 108, '**Q** = Charge (coulombs, C)   ·   **I** = Current (amps, A)   ·   **t** = Time (seconds, s)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(curPanel, 0, 144, '**1 A = 1 C/s**   ·   Rearranged:  **I = Q ÷ t**   and   **t = Q ÷ I**', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(curPanel, 0, 176, 'Always convert **minutes × 60 → s** and **mA ÷ 1000 → A**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 3. Desk Fan Worked Example ('fan') */
  const fanSteps = sci9Steps(d.fg, 'WORKED EXAMPLE 1: DESK FAN (2.5 A FOR 4 MIN)', [
    ['FORMULA', '**Q = I × t**   (Charge = Current × Time)'],
    ['CONVERT', 't = 4 min × 60 = **240 s**   (also mA ÷ 1000 → A!)'],
    ['INSERT', 'Q = **2.5 A × 240 s**'],
    ['ANSWER', 'Q = **600 C** ✓   (Always include the unit!)'],
  ], { w: 700, stroke: SCI9.sky });

  /* 4. Phone Charger Worked Example ('charger') */
  const chgSteps = sci9Steps(d.fg, 'WORKED EXAMPLE 2: PHONE CHARGER (450 C IN 2.5 MIN)', [
    ['CONVERT', 't = 2.5 min × 60 = **150 s**'],
    ['REARRANGE', 'Q = I × t   →   **I = Q ÷ t**'],
    ['ANSWER', 'I = 450 ÷ 150 = **3 A** ✓'],
    ['FIFA RULE', '**F**ormula → **I**nsert SI → **F**ine-tune → **A**nswer!'],
  ], { w: 700, stroke: SCI9.emerald });

  /* 5. Potential Difference & Cyclist Analogy ('pd') */
  const pdPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, pdPanel);
  T(pdPanel, 0, -178, 'POTENTIAL DIFFERENCE (VOLTAGE, V)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -146, width: 652, height: 132, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, pdPanel);
  T(pdPanel, 0, -104, '**Energy transferred per coulomb of charge** between two points', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(pdPanel, 0, -60, '1 V = 1 J/C     ·     E = Q × V', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pdPanel, 0, -28, 'E = Energy (joules, J)  ·  Q = Charge (C)  ·  V = Potential difference (V)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Cyclist loop visual
  E('rect', { x: -326, y: 6, width: 652, height: 186, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pdPanel);
  T(pdPanel, 0, 38, 'WHY IT WORKS: CYCLISTS ON A CLOSED TRACK', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: -246, y: 60, width: 492, height: 96, rx: 46, fill: 'none', stroke: '#475569', 'stroke-width': 10 }, pdPanel);
  const trackDots = wire(pdPanel, [[-200, 60], [200, 60], [246, 108], [200, 156], [-200, 156], [-246, 108], [-200, 60]], { color: '#64748B', width: 2, dot: 7, dotColor: '#FFE45C', spacing: 92 });
  T(pdPanel, -150, 114, 'Ammeter counts\ncyclists / sec (I)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB, lh: 20 });
  T(pdPanel, 150, 114, 'Voltmeter measures\nenergy per cyclist (V)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 20 });

  /* 6. SHOWPIECE: Animated Measuring Circuit ('meters') */
  const metPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.gold, 'stroke-width': 4 }, metPanel);
  T(metPanel, 0, -182, 'CORRECT METER CONNECTIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Main series circuit loop
  const mLoop = wire(metPanel, [[-210, -108], [210, -108], [210, 48], [-210, 48], [-210, -108]], { color: '#F2F7FA', width: 5, dot: 6, dotColor: '#FFE45C', spacing: 52 });
  const mCell = cellSym(metPanel, { cells: 1 }); tr(mCell, 0, -108, 0.85);
  const mRes = resistorSym(metPanel); tr(mRes, 0, 48, 1.1);
  T(metPanel, 0, 54, 'R', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Ammeter in SERIES on left vertical wire
  const mAmp = meterSym(metPanel, 'A'); tr(mAmp, -210, -30, 0.95);
  mAmp.set('');
  T(metPanel, -288, -42, '2.0 A', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(metPanel, -288, -14, 'IN SERIES\n(low R)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB, lh: 20 });

  // Voltmeter in PARALLEL across resistor
  E('polyline', { points: '-86,48 -86,134 86,134 86,48', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, metPanel);
  E('circle', { cx: -86, cy: 48, r: 5, fill: '#56D69B' }, metPanel);
  E('circle', { cx: 86, cy: 48, r: 5, fill: '#56D69B' }, metPanel);
  const mVolt = meterSym(metPanel, 'V'); tr(mVolt, 0, 134, 0.92);
  mVolt.set('6.0 V');
  T(metPanel, 210, 132, 'IN PARALLEL\n(very high R)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 21 });

  // Warning footer
  E('rect', { x: -326, y: 162, width: 652, height: 44, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, metPanel);
  T(metPanel, 0, 190, '⚠ Put a voltmeter in SERIES by mistake → huge R drops current near ZERO!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 7. Conventional Current vs Electron Flow ('flow') */
  const flowPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, flowPanel);
  T(flowPanel, 0, -178, 'CONVENTIONAL CURRENT vs ELECTRON FLOW', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Loop with cell on top (+ left, - right)
  const convW = wire(flowPanel, [[-34, -100], [-220, -100], [-220, 64], [220, 64], [220, -100], [34, -100]], { color: '#64748B', width: 6, dot: 6, dotColor: '#FF8A3D', spacing: 74 });
  const elecW = wire(flowPanel, [[34, -100], [220, -100], [220, 64], [-220, 64], [-220, -100], [-34, -100]], { color: 'none', width: 1, dot: 5.5, dotColor: '#38BDF8', spacing: 74 });
  const fCell = cellSym(flowPanel, { cells: 1 }); tr(fCell, 0, -100, 0.9);

  // Two clear comparison strips below
  E('rect', { x: -326, y: 100, width: 314, height: 92, rx: 14, fill: 'rgba(255,138,61,0.15)', stroke: '#FF8A3D', 'stroke-width': 2.5 }, flowPanel);
  T(flowPanel, -169, 134, 'CONVENTIONAL CURRENT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(flowPanel, -169, 168, 'Positive (+)  →  Negative (−)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 12, y: 100, width: 314, height: 92, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2.5 }, flowPanel);
  T(flowPanel, 169, 134, 'ELECTRON FLOW (METALS)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(flowPanel, 169, 168, 'Negative (−)  →  Positive (+)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  ep9Arrow(flowPanel, -100, -124, -190, -124, '#FF8A3D', 4);
  T(flowPanel, -145, -138, 'Conventional (+ → −)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  ep9Arrow(flowPanel, 100, -124, 190, -124, '#38BDF8', 4);
  T(flowPanel, 145, -138, 'Electrons (− → +)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  /* 8. 9 Core Circuit Symbols Grid ('symbols') */
  const symPanel = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.accent, 'stroke-width': 4 }, symPanel);
  T(symPanel, 0, -186, '9 CORE CIRCUIT SYMBOLS TO MEMORISE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const SYMS = [
    ['cell', 'Cell (+ long, − short)'],
    ['resistor', 'Fixed Resistor'],
    ['varres', 'Variable Resistor'],
    ['fuse', 'Fuse (wire through)'],
    ['lamp', 'Filament Lamp'],
    ['diode', 'Diode (1-way)'],
    ['thermistor', 'Thermistor (NTC)'],
    ['ldr', 'LDR (light IN)'],
    ['led', 'LED (light OUT)'],
  ];
  const symTiles = SYMS.map(([kind, lbl], idx) => {
    const col = idx % 3, row = Math.floor(idx / 3);
    const cx = -224 + col * 224, cy = -112 + row * 124;
    const g = G(symPanel);
    const hl = kind === 'ldr' ? '#38BDF8' : kind === 'led' ? '#56D69B' : '#334155';
    E('rect', { x: cx - 102, y: cy - 52, width: 204, height: 108, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: hl, 'stroke-width': (kind === 'ldr' || kind === 'led') ? 2.8 : 2 }, g);
    const sym = ep9Sym(g, kind, { s: 0.92 }); tr(sym, cx, cy - 8);
    T(g, cx, cy + 40, lbl, { size: 15.5, weight: 800, anchor: 'middle', fill: (kind === 'ldr' ? '#7DD3FC' : kind === 'led' ? '#56D69B' : '#E2E8F0'), font: FB });
    return g;
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('current') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('fan') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('charger') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('pd') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('meters') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('flow') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('symbols') - 0.05, { set: 'room', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(wirePanel, at('wires') + 0.05, end('wires') + 0.2, 780, 385);
  d.pop(curPanel, at('current') + 0.05, end('current') + 0.2, 780, 385);
  d.pop(fanSteps, at('fan') + 0.05, end('fan') + 0.2, 780, 385);
  d.pop(chgSteps, at('charger') + 0.05, end('charger') + 0.2, 780, 385);
  d.pop(pdPanel, at('pd') + 0.05, end('pd') + 0.2, 780, 385);
  d.pop(metPanel, at('meters') + 0.05, end('meters') + 0.2, 780, 385);
  d.pop(flowPanel, at('flow') + 0.05, end('flow') + 0.2, 780, 385);
  d.pop(symPanel, at('symbols') + 0.05, end('symbols') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    const sp = S.reduce ? 0 : 1;
    if (t >= at('wires') && t <= end('wires') + 0.3) {
      wX.upd(t, 42 * sp);
      wY.upd(t, 96 * sp);
    }
    if (t >= at('current') && t <= end('current') + 0.3) {
      driftE.forEach(({ el, x0, y }) => {
        const x = ((x0 + 310 + t * 55 * sp) % 610) - 305;
        tr(el, x, y + Math.sin(t * 4 + x0) * 3 * sp);
      });
    }
    if (t >= at('fan') && t <= end('fan') + 0.3) {
      fanSteps.step(1 + P(t, mid('fan', 0.15), 2.4, linear) * 3.5);
    }
    if (t >= at('charger') && t <= end('charger') + 0.3) {
      chgSteps.step(1 + P(t, mid('charger', 0.15), 2.4, linear) * 3.5);
    }
    if (t >= at('pd') && t <= end('pd') + 0.3) {
      trackDots.upd(t, 65 * sp);
    }
    if (t >= at('meters') && t <= end('meters') + 0.3) {
      mLoop.upd(t, 68 * sp);
    }
    if (t >= at('flow') && t <= end('flow') + 0.3) {
      convW.upd(t, 52 * sp);
      elecW.upd(t, 52 * sp);
    }
    if (t >= at('symbols') && t <= end('symbols') + 0.3) {
      symTiles.forEach((g, i) => op(g, P(t, mid('symbols', 0.02 + i * 0.065), 0.25, pop)));
    }
  };
});
