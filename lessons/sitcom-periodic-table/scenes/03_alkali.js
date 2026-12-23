/* Scene 3: Group 1: The alkali metals.
   Physical properties + decreasing melting point ladder (181 -> 98 -> 63 -> 39 -> 29 °C) + Li batteries,
   Water equation (metal hydroxide + hydrogen, purple indicator, squeaky pop, NEVER oxide),
   SHOWPIECE: Animated 3-Trough Water Demo (Li steady fizz, Na molten silvery ball, K lilac flame!),
   Chlorine & Oxygen reactions (2Na + Cl2 -> 2NaCl; 4Li + O2 -> 2Li2O),
   4-Step Reactivity Chain (more shells -> distance/shielding -> weaker electrostatic pull -> lost easily; Bigger = Better Loser),
   Worked Example 1: Open-beaker Conservation of Mass (2.3 + 100.0 - 102.2 = 0.1 g H2),
   Worked Example 2: Predicting Rubidium (< 63 °C, 39 °C, more violent). */
scene('alkali', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('beaker'); d.who('neel'); d.who('spark');

  // 1. Physical properties & decreasing m.p. ladder
  const propG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, propG);
  T(propG, 0, -150, 'GROUP 1 ALKALI METALS (1 OUTER ELECTRON)', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Left physical bullets
  E('rect', { x: -328, y: -112, width: 325, height: 274, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: SCI9.accent, 'stroke-width': 2.5 }, propG);
  [
    ['• Soft — cut with a knife', '#FFFFFF'],
    ['• Shiny → tarnish grey in air', '#CBD5E1'],
    ['• Stored under oil (blocks O₂/H₂O)', '#FFE45C'],
    ['• Li, Na, K: low density → FLOAT!', '#56D69B'],
    ['• Li (0.53 g/cm³): phone/EV', '#7DD3FC'],
    ['  rechargeable batteries!', '#7DD3FC'],
  ].forEach(([txt, col], i) => T(propG, -308, -74 + i * 38, txt, { size: 19, weight: 700, fill: col, font: FB }));
  // Right melting point decreasing bar ladder
  E('rect', { x: 12, y: -112, width: 316, height: 274, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#F87171', 'stroke-width': 2.5 }, propG);
  T(propG, 170, -78, 'MELTING POINTS DECREASE ↓', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const mpBars = [
    ['Li', 181, 180],
    ['Na', 98, 128],
    ['K', 63, 98],
    ['Rb', 39, 76],
    ['Cs', 29, 64],
  ].map(([sym, mp, bw], i) => {
    const r = G(propG); tr(r, 34, -40 + i * 44);
    T(r, 0, 8, sym, { size: 20, weight: 800, fill: '#FFE45C' });
    E('rect', { x: 42, y: -12, width: bw, height: 26, rx: 8, fill: '#F87171' }, r);
    T(r, 52 + bw, 8, mp + ' °C', { size: 18, weight: 800, fill: '#FFFFFF', font: FB });
    return r;
  });

  // 2. Water Reaction Equation + Purple Indicator + Squeaky Pop
  const watG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, watG);
  T(watG, 0, -142, 'ALKALI METAL + COLD WATER', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  E('rect', { x: -325, y: -108, width: 650, height: 54, rx: 12, fill: 'rgba(139,92,246,0.22)', stroke: '#A78BFA', 'stroke-width': 2.5 }, watG);
  T(watG, 0, -73, 'alkali metal + water  →  metal hydroxide + hydrogen', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(watG, 0, -24, '2Na  +  2H₂O   →   2NaOH  +  H₂', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Indicator beaker left + notes right
  const indBk = beaker(watG, 108, 122, { level: 0.65, liquid: '#7C3AED' }); tr(indBk, -195, 72);
  const indBub = bubbles(watG, -236, 30, 82, 74, { n: 8, r: 5.5, color: '#E2E8F0', seed: 41 });
  T(watG, -195, 156, 'Purple · pH 13–14', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(watG, 88, 34, '• Metal hydroxide = strong ALKALI!', { size: 21, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(watG, 88, 74, '• H₂ gas fizzes → squeaky pop!', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const noOx = chip(watG, '✗ NEVER “metal oxide + oxygen”!', { size: 19, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(noOx, 88, 130);

  // 3. SHOWPIECE: Animated 3-Trough Water Demo (Li, Na, K)
  const trG = G(d.fg);
  E('rect', { x: -360, y: -200, width: 720, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, trG);
  T(trG, 0, -154, 'GROUP 1 ON COLD WATER: LI  →  NA  →  K', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Three troughs
  const mkTrough = (cx, title, sub1, sub2, col) => {
    const g = G(trG); tr(g, cx, 8);
    E('rect', { x: -102, y: -116, width: 204, height: 280, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, 0, -84, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    // Water trough (lowered slightly for clear headspace under title)
    E('rect', { x: -82, y: -6, width: 164, height: 82, rx: 8, fill: 'rgba(56,189,248,0.28)', stroke: '#BAE6FD', 'stroke-width': 3 }, g);
    E('line', { x1: -80, y1: 14, x2: 80, y2: 14, stroke: '#E0F2FE', 'stroke-width': 3 }, g);
    T(g, 0, 108, sub1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 138, sub2, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    return g;
  };
  const tLi = mkTrough(-230, 'Li (2, 1)', 'Floats · m.p. 181 °C', 'Steady fizzing', '#38BDF8');
  const liChunk = E('rect', { x: -12, y: 0, width: 24, height: 18, rx: 4, fill: '#CBD5E1', stroke: '#0F172A', 'stroke-width': 2 }, tLi);
  const liBub = bubbles(tLi, -34, -42, 68, 52, { n: 5, r: 4.5, color: '#E2E8F0', speed: 0.4, seed: 51 });

  const tNa = mkTrough(0, 'Na (2, 8, 1)', 'Melts · m.p. 98 °C', 'Silvery ball whizzes!', '#FFE45C');
  const naBall = E('circle', { cx: 0, cy: 8, r: 13, fill: ball('#F8FAFC', '#94A3B8'), stroke: '#0F172A', 'stroke-width': 2 }, tNa);
  const naBub = bubbles(tNa, -46, -48, 92, 58, { n: 9, r: 5, color: '#FDE68A', speed: 0.7, seed: 62 });

  const tK = mkTrough(230, 'K (2, 8, 8, 1)', 'Melts · m.p. 63 °C', 'LILAC FLAME!', '#C084FC');
  const kBall = E('circle', { cx: 0, cy: 8, r: 12, fill: ball('#E9D5FF', '#7E22CE'), stroke: '#0F172A', 'stroke-width': 2 }, tK);
  const kFlame = G(tK);
  E('ellipse', { cx: 0, cy: -24, rx: 28, ry: 34, fill: glow('#C084FC') }, kFlame);
  E('path', { d: 'M0,8 C-18,-10 -14,-40 0,-56 C14,-40 18,-10 0,8 Z', fill: '#C084FC', stroke: '#F3E8FF', 'stroke-width': 2 }, kFlame);
  E('path', { d: 'M0,4 C-8,-8 -7,-26 0,-38 C7,-26 8,-8 0,4 Z', fill: '#FAF5FF' }, kFlame);

  // 4. Other Group 1 Reactions (Cl2 & O2)
  const othComp = sci9Compare(d.fg,
    { title: 'WITH CHLORINE (Cl₂)', body: 'Reacts vigorously to form a **white solid metal chloride**:\n\n**2Na + Cl₂ → 2NaCl**\n(table salt!)', col: SCI9.good },
    { title: 'WITH OXYGEN (O₂)', body: 'Freshly cut surface **tarnishes** rapidly into a **metal oxide**:\n\n**4Li + O₂ → 2Li₂O**\n(why stored under oil!)', col: SCI9.gold },
    { w: 710 });

  // 5. Reactivity INCREASES Chain + Animated Shells
  const whyG = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -154, 'WHY REACTIVITY INCREASES DOWN GROUP 1', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Mini Li -> Na -> K shells top
  [
    [-215, 'Li', [20, 32], '2 shells'],
    [0, 'Na', [18, 30, 42], '3 shells'],
    [215, 'K', [16, 27, 38, 50], '4 shells'],
  ].forEach(([x, sym, rs, lbl], idx) => {
    const g = G(whyG); tr(g, x, -74);
    rs.forEach((r, ri) => E('circle', { r, fill: 'none', stroke: ri === rs.length - 1 ? '#F87171' : '#64748B', 'stroke-width': ri === rs.length - 1 ? 2.6 : 1.5 }, g));
    E('circle', { r: 10, fill: '#0284C7' }, g);
    T(g, 0, 4, sym, { size: 12, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('circle', { cx: rs[rs.length - 1], cy: 0, r: 5, fill: '#FFE45C' }, g);
    if (idx === 2) {
      E('line', { x1: 58, y1: 0, x2: 86, y2: 0, stroke: '#F87171', 'stroke-width': 3 }, g);
      E('polygon', { points: '92,0 82,-5 82,5', fill: '#F87171' }, g);
    }
    T(g, 0, 68, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const chainRows = [
    '1. More shells → larger atomic radius',
    '2. Outer e⁻ further from + nucleus + greater shielding',
    '3. Weaker electrostatic attraction → outer e⁻ lost MORE easily (+1 ion)',
  ].map((txt, i) => {
    const r = G(whyG); tr(r, 0, 24 + i * 44);
    E('rect', { x: -332, y: -17, width: 664, height: 36, rx: 9, fill: 'rgba(239,68,68,0.16)', stroke: '#F87171', 'stroke-width': 1.8 }, r);
    T(r, 0, 7, txt, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return r;
  });
  const loseHook = chip(whyG, 'GROUP 1 HOOK: Bigger atom = Better Loser (Reactivity ↑)', { size: 19, fill: '#991B1B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(loseHook, 0, 166);

  // 6. Worked Example 1: Conservation of Mass on Balance
  const massSteps = sci9Steps(d.fg, 'WORKED EXAMPLE 1: MASS OF Na + H₂O (never try this!)', [
    ['Reactants', '**2.3 g** Na + **100.0 g** water = **102.3 g**'],
    ['Law of Mass', 'Total products must ALSO weigh **102.3 g**'],
    ['Open beaker', 'Final balance reading = **102.2 g**'],
    ['Escaped H₂', '**102.3 − 102.2 = 0.1 g** of **H₂** gas escaped!'],
  ], { w: 720, stroke: SCI9.sky });

  // 7. Worked Example 2: Predicting Rubidium
  const rbCard = sci9Card(d.fg, '**WORKED EXAMPLE 2: PREDICTING RUBIDIUM (Rb, PERIOD 5)**\n• **Melting point:** Below potassium’s **63 °C** (actual: **39 °C**) — m.p. decreases down Group 1!\n• **Reaction with water:** **5 shells** → outer e⁻ even further & lost more easily → reacts **even more violently / explosively**!\n• **Products:** **Rubidium hydroxide + hydrogen gas**', { w: 710, size: 24, stroke: SCI9.violet, tab: 'PREDICT Rb', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('water') - 0.05, { set: 'room', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('troughs') - 0.05, { set: 'stage', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('others') - 0.05, { set: 'room', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('whyup') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('mass') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rubidium') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(propG, at('props') + 0.06, end('props') + 0.2, 760, 385);
  d.pop(watG, at('water') + 0.06, end('water') + 0.2, 760, 385);
  d.pop(trG, at('troughs') + 0.06, end('troughs') + 0.2, 760, 385);
  d.pop(othComp, at('others') + 0.08, end('others') + 0.2, 760, 380);
  d.pop(whyG, at('whyup') + 0.06, end('whyup') + 0.2, 760, 385);
  d.pop(massSteps, at('mass') + 0.06, end('mass') + 0.2, 760, 385);
  d.pop(rbCard, at('rubidium') + 0.08, end('rubidium') + 0.25, 770, 380);

  return t => {
    d.upd(t);
    mpBars.forEach((r, i) => op(r, P(t, mid('props', 0.28 + i * 0.08), 0.25, pop)));
    indBub.upd(S.reduce ? 0 : t);
    op(noOx, P(t, mid('water', 0.35), 0.3, pop));
    // Troughs animation
    op(tLi, P(t, at('troughs') + 0.1, 0.35, pop));
    op(tNa, P(t, mid('troughs', 0.32), 0.35, pop));
    op(tK, P(t, mid('troughs', 0.62), 0.35, pop));
    const motion = S.reduce ? 0 : 1;
    tr(liChunk, Math.sin(t * 2.2) * 26 * motion, 0);
    tr(naBall, Math.sin(t * 5.8) * 48 * motion, 0);
    const kx = Math.sin(t * 9.5) * 42 * motion;
    tr(kBall, kx, 0);
    tr(kFlame, kx, 0, 1 + 0.12 * Math.sin(t * 14) * motion);
    liBub.upd(S.reduce ? 0 : t);
    naBub.upd(S.reduce ? 0 : t);
    chainRows.forEach((r, i) => op(r, P(t, mid('whyup', 0.1 + i * 0.16), 0.3, pop)));
    op(loseHook, P(t, mid('whyup', 0.6), 0.3, pop));
    massSteps.step(P(t, at('mass') + 0.12, Math.max(1, (end('mass') - at('mass')) * 0.78), linear) * 4.5);
  };
});
