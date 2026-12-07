/* Scene 1: Crude oil, hydrocarbons & alkanes.
   Discovery puzzle (propane gas vs sticky road bitumen) ->
   Finite crude oil from marine plankton & hydrocarbon ONLY definition ->
   SHOWPIECE 1: Saturated Alkane C_nH_{2n+2} end-cap chain builder ->
   First 5 alkanes table + Monkeys Eat Peeled Bananas mnemonic ->
   Live 4-gauge chain-length trend board ->
   SHOWPIECE 2: Boiling liquid pentane (36 C) overcoming weak intermolecular forces (intact C-C covalent bonds!) ->
   Worked Octane (C8H18) & Decane (C10H22) steps -> Hydrocarbon filter (C2H5OH ethanol excluded!). */
scene('alkanes', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Discovery Puzzle: Propane (C3H8) vs Bitumen (C35H72) ('puzzle') */
  const puzPanel = ep6Panel(d.fg, 710, 420, SCI9.gold, 'SAME TWO ELEMENTS — TOTALLY DIFFERENT BEHAVIOUR!');
  // Left: Propane gas
  E('rect', { x: -330, y: -146, width: 316, height: 244, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, puzPanel);
  T(puzPanel, -172, -112, 'PROPANE (C₃H₈)', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const prChain = ep6Chain(puzPanel, 3, { step: 38, r: 11, hLen: 22 }); tr(prChain, -172, -46);
  const pFlame = bunsen(puzPanel, 0.36); tr(pFlame, -264, 70); pFlame.set('blue');
  T(puzPanel, -138, 28, '• Easy gas at 25 °C', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(puzPanel, -138, 56, '• Ignites with a spark!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(puzPanel, -138, 82, '• b.p. −42 °C', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Road bitumen
  E('rect', { x: 14, y: -146, width: 316, height: 244, rx: 16, fill: 'rgba(148,163,184,0.14)', stroke: '#94A3B8', 'stroke-width': 2.5 }, puzPanel);
  T(puzPanel, 172, -112, 'ROAD BITUMEN (C₃₅H₇₂)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  // Long coiled dark chain schematic
  const bitPath = E('path', { d: 'M56,-56 Q86,-82 116,-56 T176,-56 T236,-56 T288,-56', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 7, 'stroke-linecap': 'round' }, puzPanel);
  for (let i = 0; i < 8; i++) E('circle', { cx: 64 + i * 31, cy: -56 + (i % 2 ? -10 : 10), r: 6.5, fill: '#475569', stroke: '#E2E8F0', 'stroke-width': 1.5 }, puzPanel);
  T(puzPanel, 172, 28, '• Thick sticky black tar', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(puzPanel, 172, 56, '• Refuses to catch fire!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(puzPanel, 172, 82, '• b.p. > 350 °C', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -330, y: 116, width: 660, height: 68, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, puzPanel);
  T(puzPanel, 0, 158, 'Both contain ONLY C and H — the secret is **carbon chain length**!', {
    size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C',
  });

  /* 2. Crude Oil Origin & Strict Hydrocarbon Definition ('origin') */
  const origPanel = ep6Panel(d.fg, 710, 424, SCI9.accent, 'CRUDE OIL & THE STRICT HYDROCARBON DEFINITION');
  // Top: 3-stage formation strip
  const stages = [
    [-225, 'Ancient Marine', 'Plankton', '#22C55E'],
    [0,    'Buried Under Mud', '& Rock (No O₂)', '#F59E0B'],
    [225,  'Millions of Years', '→ Finite Crude Oil', '#38BDF8'],
  ];
  stages.forEach(([x, l1, l2, col], i) => {
    E('rect', { x: x - 96, y: -146, width: 192, height: 96, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, origPanel);
    T(origPanel, x, -104, l1, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(origPanel, x, -74, l2, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    if (i < 2) arrow(origPanel, x + 98, -98, x + 127, -98, { color: SCI9.gold, width: 4, head: 11 });
  });
  // Bottom: Hydrocarbon ONLY box
  E('rect', { x: -326, y: -22, width: 652, height: 204, rx: 16, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 3 }, origPanel);
  T(origPanel, 0, 18, 'CRUDE OIL = A FINITE MIXTURE OF HYDROCARBONS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(origPanel, 0, 62, 'Hydrocarbon = compound containing **hydrogen and carbon ONLY**', {
    size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B',
  });
  // Exam highlight pill
  E('rect', { x: -290, y: 92, width: 270, height: 64, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2.5 }, origPanel);
  T(origPanel, -155, 120, '✓  CH₄, C₃H₈, C₈H₁₈', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(origPanel, -155, 144, 'Only C and H atoms!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: 20, y: 92, width: 270, height: 64, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, origPanel);
  T(origPanel, 155, 120, '✗  C₂H₅OH (Ethanol)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(origPanel, 155, 144, 'Contains O → NOT hydrocarbon!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  /* 3. SHOWPIECE 1: Alkanes C_nH_{2n+2} Builder ('formula') */
  const formPanel = ep6Panel(d.fg, 710, 434, SCI9.violet, 'ALKANES: SATURATED HYDROCARBONS (CₙH₂ₙ₊₂)');
  // Animated 4-carbon butane chain showing top/bottom 2n H + 2 glowing end-cap H
  const fChain = ep6Chain(formPanel, 4, { step: 74, r: 18, hLen: 48 }); tr(fChain, 0, -56);
  // Highlight rings around the two end-cap H atoms
  const endCapL = E('circle', { cx: -111 - 44, cy: -56, r: 17, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, formPanel);
  const endCapR = E('circle', { cx: 111 + 44, cy: -56, r: 17, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, formPanel);
  T(formPanel, 0, -138, 'Every C forms 4 single bonds (all C–C single = SATURATED)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Formula breakdown cards
  E('rect', { x: -328, y: 26, width: 210, height: 154, rx: 14, fill: 'rgba(139,92,246,0.18)', stroke: '#A78BFA', 'stroke-width': 2.5 }, formPanel);
  T(formPanel, -223, 66, 'GENERAL RULE', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(formPanel, -223, 118, 'CₙH₂ₙ₊₂', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(formPanel, -223, 158, 'n = carbon count', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -104, y: 26, width: 432, height: 154, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: SCI9.gold, 'stroke-width': 2.5 }, formPanel);
  T(formPanel, 112, 62, 'WHY ALWAYS 2n + 2 HYDROGENS?', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(formPanel, 112, 96, '• Each of the **n** carbons holds **2 H** (top & bottom) = **2n**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  T(formPanel, 112, 128, '• Plus **2 end-cap H atoms** (left & right ends) = **+ 2**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(formPanel, 112, 158, '• Example (n = 4 butane): **2(4) + 2 = 10 H → C₄H₁₀ ✓**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  /* 4. First 5 Alkanes Table + Monkeys Eat Peeled Bananas ('table') */
  const tabPanel = ep6Panel(d.fg, 720, 444, SCI9.emerald, 'FIRST FIVE ALKANES — MONKEYS EAT PEELED BANANAS');
  const alkRows = [
    ['M', 'Methane', '1', 'CH₄',   '−162 °C', 'Gas',    '#38BDF8'],
    ['E', 'Ethane',  '2', 'C₂H₆',  '−89 °C',  'Gas',    '#38BDF8'],
    ['P', 'Propane', '3', 'C₃H₈',  '−42 °C',  'Gas',    '#38BDF8'],
    ['B', 'Butane',  '4', 'C₄H₁₀', '−0.5 °C', 'Gas',    '#38BDF8'],
    ['5', 'Pentane', '5', 'C₅H₁₂', '+36 °C',  'Liquid', '#F59E0B'],
  ];
  // Column headers
  T(tabPanel, -252, -138, 'Alkane', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(tabPanel, -126, -138, 'C (n)',  { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(tabPanel, -24,  -138, 'Formula',{ size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(tabPanel, 112,  -138, 'b.p.',   { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(tabPanel, 250,  -138, 'At 25 °C',{ size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const alkEls = alkRows.map(([k, nm, n, fm, bp, st, col], i) => {
    const rG = G(tabPanel), y = -98 + i * 54;
    E('rect', { x: -332, y: y - 22, width: 664, height: 44, rx: 10, fill: i === 4 ? 'rgba(245,158,11,0.16)' : 'rgba(30,41,59,0.9)', stroke: i === 4 ? '#F59E0B' : '#334155', 'stroke-width': 2 }, rG);
    E('circle', { cx: -306, cy: y, r: 15, fill: i < 4 ? '#15803D' : '#B45309' }, rG);
    T(rG, -306, y + 6, k, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rG, -278, y + 6, nm, { size: 19, weight: 800, anchor: 'start', fill: '#FFFFFF' });
    T(rG, -126, y + 6, n,  { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    T(rG, -24,  y + 6, fm, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rG, 112,  y + 6, bp, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(rG, 250,  y + 6, st, { size: 18, weight: 800, anchor: 'middle', fill: col });
    return rG;
  });
  E('rect', { x: -332, y: 152, width: 664, height: 50, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2.5 }, tabPanel);
  T(tabPanel, 0, 184, '**M**onkeys **E**at **P**eeled **B**ananas  →  Meth · Eth · Prop · But', {
    size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C',
  });

  /* 5. Chain-Length Trends 4-Gauge Board ('trends') */
  const trPanel = ep6Panel(d.fg, 710, 434, SCI9.gold, 'AS CARBON CHAIN LENGTH INCREASES...');
  arrow(trPanel, -310, -138, 310, -138, { color: SCI9.accent, width: 5, head: 14 });
  T(trPanel, 0, -150, 'Longer Chains → Larger Surface Area → Stronger Intermolecular Forces', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const gauges = [
    ['Boiling Point', 'INCREASES ↑',  'More energy to separate molecules', '#FF6B6B', true],
    ['Viscosity',     'INCREASES ↑',  'Longer chains tangle (thicker liquid)', '#F59E0B', true],
    ['Flammability',  'DECREASES ↓',  'Harder to ignite, smokier flame',    '#38BDF8', false],
    ['Volatility',    'DECREASES ↓',  'Harder to evaporate into vapour',    '#A78BFA', false],
  ];
  const gBars = gauges.map(([lbl, dir, desc, col, up], i) => {
    const y = -94 + i * 74;
    E('rect', { x: -326, y: y - 24, width: 652, height: 60, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, trPanel);
    T(trPanel, -306, y + 4, lbl, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(trPanel, -306, y + 26, desc, { size: 15, weight: 600, fill: '#CBD5E1', font: FB });
    const m = meter(trPanel, { w: 150, h: 18, color: col }); tr(m, 26, y - 4);
    T(trPanel, 310, y + 12, dir, { size: 19, weight: 800, anchor: 'end', fill: col });
    return { m, up };
  });

  /* 6. SHOWPIECE 2: Boiling Liquid Pentane (36 C) vs Cracking (>500 C) ('boiling') */
  const boilPanel = ep6Panel(d.fg, 720, 444, '#EF4444', 'CRITICAL EXAM TRAP: BOILING PENTANE (36 °C)');
  // Left chamber: Boiling pentane (intact C5H12 molecules drifting apart; dashed IMF breaking!)
  E('rect', { x: -332, y: -152, width: 416, height: 280, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, boilPanel);
  T(boilPanel, -124, -124, 'LIQUID PENTANE BOILING AT 36 °C', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const molA = ep6Chain(boilPanel, 5, { step: 28, r: 8, showH: false }); tr(molA, -124, -56);
  const molB = ep6Chain(boilPanel, 5, { step: 28, r: 8, showH: false }); tr(molB, -124, 38);
  // Dashed intermolecular force lines between molA and molB
  const imfLines = [-56, 0, 56].map(dx => E('line', { x1: -124 + dx, y1: -44, x2: -124 + dx, y2: 26, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, boilPanel));
  const imfLabel = T(boilPanel, -124, -4, 'Weak intermolecular forces BREAK', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bHeat = heatWaves(boilPanel, { n: 3, h: 30, spacing: 26, width: 4 }); tr(bHeat, -124, 116);

  // Right callout: Boiling vs Cracking
  E('rect', { x: 100, y: -152, width: 232, height: 132, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, boilPanel);
  T(boilPanel, 216, -122, '✓ BOILING (36 °C)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(boilPanel, 216, -92, 'Physical change!\nWeak **IMF** overcome.\nC₅H₁₂ stays **intact**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  E('rect', { x: 100, y: -4, width: 232, height: 132, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, boilPanel);
  T(boilPanel, 216, 26, '✗ NOT COVALENT!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(boilPanel, 216, 56, 'C–C bonds do NOT\nbreak at 36 °C!\nNeeds **>500 °C** (cracking)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FF6B6B', font: FB, lh: 22 });

  E('rect', { x: -332, y: 144, width: 664, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, boilPanel);
  T(boilPanel, 0, 179, 'Exam wording: "Stronger **intermolecular forces** between molecules"', {
    size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C',
  });

  /* 7. Worked Example 1: Octane (C8H18) & Decane (C10H22) ('worked1') */
  const w1Steps = sci9Steps(d.fg, 'WORKED: OCTANE (n = 8) & DECANE (n = 10)', [
    ['FORMULA', 'n = 8 in CₙH₂ₙ₊₂: 2(8) + 2 = 18 → **C₈H₁₈**'],
    ['COMPARE', 'Octane (8 C) is longer than Butane (4 C)'],
    ['TREND',   '**Higher b.p.** (126 vs −0.5 °C) & **viscosity**'],
    ['DECANE',  'n = 10 → 2(10) + 2 = **22 H** → **C₁₀H₂₂ ✓**'],
  ], { w: 720, stroke: SCI9.gold });

  /* 8. Worked Example 2: Spot the Non-Hydrocarbon ('worked2') */
  const w2Panel = ep6Panel(d.fg, 710, 412, SCI9.accent, 'SPOT THE NON-HYDROCARBON!');
  const bottles = [
    ['C₃H₈',   'Propane (3 C)',  true,  '#56D69B'],
    ['C₆H₁₂',  'Only C & H',     true,  '#56D69B'],
    ['C₂H₅OH', 'Ethanol (has O!)', false, '#EF4444'],
    ['CH₄',    'Methane (1 C)',  true,  '#56D69B'],
  ];
  const bMarks = bottles.map(([fm, note, ok, col], i) => {
    const cx = -243 + i * 162;
    E('rect', { x: cx - 72, y: -136, width: 144, height: 224, rx: 14, fill: ok ? 'rgba(30,41,59,0.92)' : 'rgba(239,68,68,0.2)', stroke: col, 'stroke-width': 3 }, w2Panel);
    T(w2Panel, cx, -82, fm, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(w2Panel, cx, -42, note, { size: 15, weight: 700, anchor: 'middle', fill: ok ? '#CBD5E1' : '#FCA5A5', font: FB });
    const mk = ok ? tick(w2Panel, 18, '#56D69B') : cross(w2Panel, 16, '#EF4444'); tr(mk, cx, 34);
    return mk;
  });
  E('rect', { x: -326, y: 112, width: 652, height: 66, rx: 14, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, w2Panel);
  T(w2Panel, 0, 152, '**C₂H₅OH** is NOT a hydrocarbon (contains O) · **C₃H₈** = **Propane**!', {
    size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C',
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('origin') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { beaker: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'stage', cast: { helix: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('trends') - 0.05, { set: 'stage', cast: { spark: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('boiling') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(puzPanel,  at('puzzle') + 0.06,  end('puzzle') + 0.2,  775, 365);
  d.pop(origPanel, at('origin') + 0.06,  end('origin') + 0.2,  775, 365);
  d.pop(formPanel, at('formula') + 0.06, end('formula') + 0.2, 775, 365);
  d.pop(tabPanel,  at('table') + 0.06,   end('table') + 0.2,   775, 365);
  d.pop(trPanel,   at('trends') + 0.06,  end('trends') + 0.2,  775, 365);
  d.pop(boilPanel, at('boiling') + 0.06, end('boiling') + 0.2, 775, 365);
  d.pop(w1Steps,   at('worked1') + 0.06, end('worked1') + 0.2, 780, 365);
  d.pop(w2Panel,   at('worked2') + 0.06, end('worked2') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    pFlame.upd(t);
    bHeat.upd(t);

    // End-cap pulse on 'formula'
    const capP = P(t, mid('formula', 0.45), 0.4, easeOut);
    const pulse = 0.55 + 0.45 * wave(t, 1.1);
    op(endCapL, capP * pulse); op(endCapR, capP * pulse);

    // Alkane rows reveal sequentially
    alkEls.forEach((r, i) => op(r, P(t, at('table') + 0.15 + i * 0.45, 0.35, easeOut)));

    // Gauges animate smoothly on 'trends'
    const gp = P(t, at('trends') + 0.2, 1.4, easeOut);
    gBars.forEach(({ m, up }) => m.set(up ? lerp(0.18, 0.92, gp) : lerp(0.92, 0.18, gp)));

    // Boiling pentane molecules drift apart while intact!
    const sep = P(t, mid('boiling', 0.22), 1.4, ease);
    tr(molA, -124 + Math.sin(t * 2.4) * 5, lerp(-56, -86, sep));
    tr(molB, -124 - Math.sin(t * 2.1) * 5, lerp(38, 64, sep));
    imfLines.forEach(l => op(l, clamp(1 - sep * 1.15)));
    op(imfLabel, 0.65 + 0.35 * wave(t, 1.2));

    w1Steps.step(1 + P(t, mid('worked1', 0.22), 0.3) + P(t, mid('worked1', 0.45), 0.3) + P(t, mid('worked1', 0.72), 0.3));
    bMarks.forEach((m, i) => op(m, P(t, mid('worked2', 0.12 + i * 0.14), 0.28, pop)));
  };
});
