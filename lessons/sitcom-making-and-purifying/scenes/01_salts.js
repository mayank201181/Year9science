/* Scene 1: Making soluble salts from acids.
   Salt definition + 4 general word equations -> Salt naming table & hook ->
   Worked copper(II) nitrate & zinc nitrate -> Discovery excess-base puzzle ->
   SHOWPIECE animated 4-stage copper(II) sulfate bench (Warm & Excess CuO -> Filter residue/filtrate ->
   Water-bath evaporation to crystallisation point -> Cool slowly & pat dry hydrated crystals) ->
   Worked Jayden's boiling-dry flaw (sci9Compare) -> Think Deeper titration for soluble NaOH + HCl. */
scene('salts', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Salt definition & 4 General Equations ('def') */
  const eqPanel = ep5Panel(d.fg, 720, 446, SCI9.accent, 'WHAT IS A SALT? · 4 GENERAL EQUATIONS');
  E('rect', { x: -332, y: -164, width: 664, height: 56, rx: 12, fill: 'rgba(45,212,191,0.16)', stroke: SCI9.accent, 'stroke-width': 2 }, eqPanel);
  T(eqPanel, 0, -128, '**Salt** = acid **H⁺** ions replaced by **metal** (or **NH₄⁺**) ions', {
    size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB,
  });
  const eqRows = [
    ['Acid + Metal oxide', '→ Salt + Water', 'Neutralisation · no gas', '#38BDF8'],
    ['Acid + Metal hydroxide', '→ Salt + Water', 'Neutralisation · no gas', '#2DD4BF'],
    ['Acid + Metal carbonate', '→ Salt + Water + CO₂', 'Fizzing (effervescence)', '#F5B731'],
    ['Acid + Reactive metal', '→ Salt + Hydrogen (H₂)', 'Mg, Zn, Fe only (NOT Cu/Na/K!)', '#F06A8A'],
  ].map(([lhs, rhs, note, col], i) => {
    const rg = G(eqPanel), y = -88 + i * 74;
    E('rect', { x: -332, y, width: 664, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -314, y + 27, lhs, { size: 19, weight: 800, fill: col });
    T(rg, -64, y + 27, rhs, { size: 19.5, weight: 800, fill: '#FFFFFF' });
    T(rg, -314, y + 51, note, { size: 16, weight: 700, fill: '#CBD5E1', font: FB });
    return rg;
  });

  /* 2. Salt Naming Table ('naming') */
  const namePanel = ep5Panel(d.fg, 710, 440, SCI9.violet, 'NAMING SALTS: METAL FIRST + ACID ENDING');
  const nmHook = chip(namePanel, 'Hydro-Chloride · Sulf-Sulfate · Nitri-Nitrate', {
    size: 20, w: 636, fill: 'rgba(245,183,49,0.2)', stroke: SCI9.gold, sw: 2.5, color: '#FFE45C',
  });
  tr(nmHook, 0, -134);
  // Header row
  E('rect', { x: -326, y: -96, width: 652, height: 42, rx: 10, fill: 'rgba(139,92,246,0.28)' }, namePanel);
  T(namePanel, -210, -68, 'Acid (Formula)', { size: 18, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(namePanel, 15, -68, 'Salt Ending', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(namePanel, 210, -68, 'With Zinc Oxide', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const nmRows = [
    ['Hydrochloric (HCl)', 'chloride', 'Zinc chloride', '#38BDF8'],
    ['Sulfuric (H₂SO₄)', 'sulfate', 'Zinc sulfate', '#F5B731'],
    ['Nitric (HNO₃)', 'nitrate', 'Zinc nitrate', '#56D69B'],
  ].map(([acid, endg, ex, col], i) => {
    const rg = G(namePanel), y = -40 + i * 78;
    E('rect', { x: -326, y, width: 652, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -210, y + 40, acid, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(rg, 15, y + 40, endg, { size: 23, weight: 800, anchor: 'middle', fill: col });
    T(rg, 210, y + 40, ex, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return rg;
  });

  /* 3. Worked Example: Copper(II) nitrate & Zinc nitrate ('copperex') */
  const cuPanel = ep5Panel(d.fg, 710, 438, SCI9.gold, 'WORKED: MAKING COPPER(II) NITRATE');
  const cuStep1 = G(cuPanel);
  E('rect', { x: -326, y: -158, width: 312, height: 84, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cuStep1);
  T(cuStep1, -170, -124, '1. Acid from ending:', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(cuStep1, -170, -92, 'nitrate → **Nitric acid**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  E('rect', { x: 14, y: -158, width: 312, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, cuStep1);
  T(cuStep1, 170, -124, '2. Check Cu reactivity:', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(cuStep1, 170, -92, '✗ Cu metal → toxic NO₂!', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  const cuStep2 = G(cuPanel);
  E('rect', { x: -326, y: -56, width: 652, height: 72, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, cuStep2);
  T(cuStep2, 0, -24, '3. Pick an insoluble copper compound instead:', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(cuStep2, 0, 4, '✓ Black **copper(II) oxide (CuO)**  OR  green **copper(II) carbonate (CuCO₃)**', {
    size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB,
  });

  const cuStep3 = G(cuPanel);
  E('rect', { x: -326, y: 34, width: 652, height: 88, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 3 }, cuStep3);
  T(cuStep3, 0, 72, 'Nitric acid + copper(II) oxide → **copper(II) nitrate** + water', {
    size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B',
  });
  T(cuStep3, 0, 106, 'Bonus: Nitric acid + zinc oxide → **zinc nitrate** + water', {
    size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB,
  });
  T(cuPanel, 0, 176, 'Or with carbonate: nitric acid + CuCO₃ → Cu(NO₃)₂ + water + CO₂', {
    size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB,
  });

  /* 4. Discovery Problem: Why Excess Insoluble Base? ('problem') */
  const probPanel = ep5Panel(d.fg, 710, 434, SCI9.sky, 'THE STOICHIOMETRY PUZZLE: COPPER(II) SULFATE');
  // Left beaker: too little CuO -> leftover red H+ ions!
  E('rect', { x: -328, y: -154, width: 306, height: 274, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, probPanel);
  T(probPanel, -175, -122, '✗ Too little CuO', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const pBkL = beaker(probPanel, 118, 126, { level: 0.65, liquid: '#38BDF8', marks: false }); tr(pBkL, -175, -24);
  [[-202, -32], [-172, -10], [-148, -36]].forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 12, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, probPanel);
    T(probPanel, x, y + 5, 'H⁺', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(probPanel, -175, 72, 'Leftover acid contaminates', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(probPanel, -175, 96, 'the final salt crystals!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right beaker: EXCESS CuO -> 100% acid reacted, black dots at bottom
  const probRight = G(probPanel);
  E('rect', { x: 22, y: -154, width: 306, height: 274, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, probRight);
  T(probRight, 175, -122, '✓ Add CuO IN EXCESS', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const pBkR = beaker(probRight, 118, 126, { level: 0.65, liquid: '#38BDF8', marks: false }); tr(pBkR, 175, -24);
  for (let i = 0; i < 6; i++) E('circle', { cx: 138 + i * 15, cy: 31, r: 5.5, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 1.2 }, probRight);
  T(probRight, 175, 72, '100% of acid neutralised!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(probRight, 175, 96, 'Excess solid filtered out cleanly.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  T(probPanel, 0, 174, 'Unreacted insoluble solid at the bottom = proof NO acid remains!', {
    size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C',
  });

  /* 5. SHOWPIECE: Animated 4-Stage Salt Preparation Bench ('step12', 'step3', 'step45') */
  const bench = ep5Panel(d.fg, 720, 456, SCI9.accent, 'MAKING PURE DRY COPPER(II) SULFATE CRYSTALS');
  const stageCards = [
    ['1–2. Warm & Excess', -258],
    ['3. Filter Mixture', -86],
    ['4. Evaporate Gently', 86],
    ['5. Cool & Pat Dry', 258],
  ].map(([lbl, cx]) => {
    const cg = G(bench);
    E('rect', { x: cx - 80, y: -162, width: 160, height: 344, rx: 14, fill: 'rgba(30,41,59,0.88)', stroke: '#334155', 'stroke-width': 2.5 }, cg);
    const hl = E('rect', { x: cx - 80, y: -162, width: 160, height: 344, rx: 14, fill: 'none', stroke: SCI9.gold, 'stroke-width': 4 }, cg);
    T(cg, cx, -134, lbl, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { g: cg, hl, cx };
  });

  // Stage 1-2 art (cx = -258): beaker + gentle heat waves + spatula pouring black CuO + excess pile
  const s1Bk = beaker(stageCards[0].g, 96, 108, { level: 0.56, liquid: '#38BDF8', marks: false }); tr(s1Bk, -258, -14);
  const s1Heat = heatWaves(stageCards[0].g, { n: 3, h: 32, spacing: 18, width: 3.5 }); tr(s1Heat, -258, 72);
  // Spatula + falling powder dots
  E('line', { x1: -222, y1: -102, x2: -252, y2: -76, stroke: '#CBD5E1', 'stroke-width': 4, 'stroke-linecap': 'round' }, stageCards[0].g);
  const dropDots = [0, 1, 2].map(i => E('circle', { cx: -258 + (i - 1) * 6, cy: -68, r: 3.2, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 1 }, stageCards[0].g));
  const pileG = G(stageCards[0].g);
  for (let i = 0; i < 6; i++) E('circle', { cx: -286 + i * 11, cy: 33, r: 4.8, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 1 }, pileG);
  T(stageCards[0].g, -258, 108, 'Warm gently', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stageCards[0].g, -258, 130, '(do NOT boil)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(stageCards[0].g, -258, 156, 'Excess black CuO', { size: 14.5, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  // Stage 3 art (cx = -86): filter funnel with black residue -> dripping blue filtrate -> conical flask
  const s2Fun = ep5Funnel(stageCards[1].g, 0.82, { residue: true }); tr(s2Fun, -86, -68);
  const s2Drop = E('circle', { cx: -86, cy: -22, r: 4, fill: '#38BDF8' }, stageCards[1].g);
  const s2Fl = flask(stageCards[1].g, 0.56, { level: 0.42, liquid: '#38BDF8' }); tr(s2Fl, -86, 28);
  T(stageCards[1].g, -86, 108, 'Residue: CuO', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(stageCards[1].g, -86, 132, 'Filtrate: pure', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(stageCards[1].g, -86, 156, 'blue solution', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Stage 4 art (cx = 86): evaporating dish over boiling water bath + rising steam
  const s3Steam = heatWaves(stageCards[2].g, { n: 3, h: 36, spacing: 20, color: '#CBD5E1', width: 3 }); tr(s3Steam, 86, -54);
  E('path', { d: 'M36,-42 Q36,-8 86,-8 Q136,-8 136,-42 Z', fill: '#38BDF8', stroke: GLASS.stroke, 'stroke-width': 3 }, stageCards[2].g);
  const s3Bath = beaker(stageCards[2].g, 88, 72, { level: 0.52, liquid: '#2DD4BF', marks: false }); tr(s3Bath, 86, 28);
  const s3Heat = heatWaves(stageCards[2].g, { n: 2, h: 24, spacing: 22, width: 3.2 }); tr(s3Heat, 86, 86);
  T(stageCards[2].g, 86, 108, 'Water bath', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(stageCards[2].g, 86, 132, 'Crystallisation', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stageCards[2].g, 86, 156, 'point (glass rod)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Stage 5 art (cx = 258): dish growing 3 sparkling blue hydrated crystals
  E('ellipse', { cx: 258, cy: 26, rx: 56, ry: 18, fill: 'rgba(200,230,250,0.16)', stroke: GLASS.stroke, 'stroke-width': 3 }, stageCards[3].g);
  const cr1 = ep5Crystal(stageCards[3].g, 0.72); tr(cr1, 232, 4);
  const cr2 = ep5Crystal(stageCards[3].g, 0.92); tr(cr2, 260, -10);
  const cr3 = ep5Crystal(stageCards[3].g, 0.68); tr(cr3, 286, 8);
  T(stageCards[3].g, 258, 108, 'Cool slowly', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(stageCards[3].g, 258, 132, 'Large hydrated', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stageCards[3].g, 258, 156, 'crystals · pat dry', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const benchFoot = T(bench, 0, 206, 'Warm → Excess → Filter → Water-bath evaporate → Cool & pat dry', {
    size: 17.5, weight: 800, anchor: 'middle', fill: '#99F6E4', font: FB,
  });

  /* 6. Worked Flaw: Jayden Boils Fiercely Dry ('boildry') */
  const boilCmp = sci9Compare(d.fg,
    { title: '✗ BOILING FIERCELY DRY', col: '#EF4444', body: '• Hot concentrated salt **spits** (burn hazard!)\n• Loses water of crystallisation → dull **anhydrous powder**\n• Some salts **thermally decompose**!' },
    { title: '✓ GENTLE CRYSTALLISATION', col: '#56D69B', body: '• Evaporate gently over a **water bath** to crystallisation point\n• Leave to **cool slowly** as solubility drops\n• Pat **hydrated crystals** dry between filter paper!' },
    { w: 720 }
  );

  /* 7. Think Deeper: Soluble NaOH + HCl -> Titration ('titration') */
  const titrPanel = ep5Panel(d.fg, 700, 420, SCI9.violet, 'THINK DEEPER: WHY NOT EXCESS SOLID FOR NaCl?');
  E('rect', { x: -322, y: -148, width: 644, height: 122, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2.5 }, titrPanel);
  T(titrPanel, 0, -110, 'HCl (aq)  +  NaOH (aq)  →  NaCl (aq)  +  H₂O (l)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(titrPanel, 0, -76, '✗ Both **NaOH** and **NaCl** are SOLUBLE in water —', {
    size: 17.5, weight: 700, anchor: 'middle', fill: '#FECACA', boldFill: '#FF6B6B', font: FB,
  });
  T(titrPanel, 0, -48, 'excess alkali dissolves straight through filter paper!', {
    size: 17.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB,
  });

  E('rect', { x: -322, y: -6, width: 644, height: 176, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, titrPanel);
  // Mini burette + conical flask icon on left
  E('rect', { x: -266, y: 18, width: 14, height: 74, rx: 3, fill: 'rgba(56,189,248,0.35)', stroke: GLASS.stroke, 'stroke-width': 2.5 }, titrPanel);
  E('line', { x1: -274, y1: 78, x2: -244, y2: 78, stroke: '#F5B731', 'stroke-width': 4 }, titrPanel);
  const tFl = flask(titrPanel, 0.36, { level: 0.45, liquid: '#A78BFA' }); tr(tFl, -259, 128);
  T(titrPanel, 46, 44, '✓ SOLUTION: USE A TITRATION!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(titrPanel, 46, 86, 'Use a burette + **indicator** to mix', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(titrPanel, 46, 118, 'exact neutralising volumes with zero excess!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('naming') - 0.05, { set: 'room', cast: { beaker: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('copperex') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('problem') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('step12') - 0.05, { set: 'stage', cast: { beaker: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('step3') - 0.05, { set: 'stage', cast: { helix: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('step45') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('boildry') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('titration') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'smug' } } });

  d.pop(eqPanel, at('def') + 0.06, end('def') + 0.2, 775, 365);
  d.pop(namePanel, at('naming') + 0.06, end('naming') + 0.2, 775, 365);
  d.pop(cuPanel, at('copperex') + 0.06, end('copperex') + 0.2, 775, 365);
  d.pop(probPanel, at('problem') + 0.06, end('problem') + 0.2, 775, 365);
  d.pop(bench, at('step12') + 0.06, end('step45') + 0.2, 775, 365);
  d.pop(boilCmp, at('boildry') + 0.06, end('boildry') + 0.2, 780, 365);
  d.pop(titrPanel, at('titration') + 0.06, end('titration') + 0.2, 780, 365);

  return t => {
    d.upd(t);
    // Equation rows stagger
    eqRows.forEach((rg, i) => op(rg, P(t, mid('def', 0.12 + i * 0.18), 0.35, easeOut)));
    nmRows.forEach((rg, i) => op(rg, P(t, mid('naming', 0.25 + i * 0.18), 0.35, easeOut)));
    op(cuStep2, P(t, mid('copperex', 0.32), 0.35, easeOut));
    op(cuStep3, P(t, mid('copperex', 0.60), 0.35, easeOut));
    op(probRight, P(t, mid('problem', 0.45), 0.4, easeOut));

    // Animated 4-stage salt bench
    const in12 = t >= at('step12') - 0.1 && t < at('step3');
    const in3 = t >= at('step3') - 0.1 && t < at('step45');
    const in45 = t >= at('step45') - 0.1;
    op(stageCards[0].hl, in12 ? 1 : 0);
    op(stageCards[1].hl, in3 ? 1 : 0);
    op(stageCards[2].hl, (in45 && t < mid('step45', 0.55)) ? 1 : 0);
    op(stageCards[3].hl, (in45 && t >= mid('step45', 0.55)) ? 1 : 0);
    op(stageCards[1].g, t >= at('step3') - 0.05 ? 1 : 0.32);
    op(stageCards[2].g, t >= at('step45') - 0.05 ? 1 : 0.32);
    op(stageCards[3].g, t >= mid('step45', 0.48) ? 1 : 0.32);

    s1Heat.upd(t);
    s3Steam.upd(t);
    s3Heat.upd(t);
    dropDots.forEach((dot, i) => {
      const f = ((t * 1.1 + i * 0.33) % 1);
      attr(dot, 'cy', -68 + f * 62);
      op(dot, in12 ? 1 - f * 0.6 : 0);
    });
    op(pileG, P(t, mid('step12', 0.45), 0.5, easeOut));

    // Filtrate drop falling into conical flask
    const df = (t * 1.4) % 1;
    attr(s2Drop, 'cy', -24 + df * 48);
    op(s2Drop, in3 ? 1 : 0);
    s2Fl.set(0.25 + 0.42 * P(t, at('step3'), Math.max(1, end('step3') - at('step3')), easeOut), '#38BDF8');

    // Crystals growing on cooling stage
    const cg = P(t, mid('step45', 0.50), 0.9, pop);
    tr(cr1, 232, 4, Math.max(0.01, 0.72 * cg));
    tr(cr2, 260, -10, Math.max(0.01, 0.92 * cg));
    tr(cr3, 286, 8, Math.max(0.01, 0.68 * cg));
  };
});
