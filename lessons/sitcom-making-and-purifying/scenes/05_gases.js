/* Scene 5: Chemical tests for common gases.
   Colourless fizzing powder + HCl puzzle ->
   SHOWPIECE 4-station animated gas-test bench:
     - Hydrogen (H2): lit burning splint -> squeaky POP starburst (2H2 + O2 -> 2H2O)
     - Oxygen (O2): glowing ember splint -> bursts into flame (RELIGHTS!)
     - Carbon dioxide (CO2): bubbling through limewater -> milky white CaCO3 precipitate
     - Excess CO2 Think Deeper: clears again -> soluble Ca(HCO3)2 limestone caves
     - Chlorine (Cl2): fume cupboard + damp blue litmus -> turns red then bleaches white (HCl + HClO)
   -> Worked 2-tube acid mystery (carbonate vs reactive metal) ->
   4-tile mnemonic banner: H-Pop · O-Glow · C-Lime · Cl-Bleach. */
scene('gases', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Discovery Puzzle: Unknown White Powder + HCl ('puzzle') */
  const puzPanel = ep5Panel(d.fg, 710, 424, SCI9.gold, 'MYSTERY FIZZ: WHITE POWDER + DILUTE HCl');
  const puzTube = testTube(puzPanel, 64, 210, { level: 0.45, liquid: '#BAE6FD' }); tr(puzTube, -220, 12);
  const puzBub = bubbles(puzPanel, -242, -78, 44, 146, { n: 12, r: 5.5, speed: 0.75, color: '#FFFFFF' });
  T(puzPanel, -220, 152, 'Colourless gas!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -130, y: -144, width: 454, height: 122, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, puzPanel);
  T(puzPanel, 97, -106, 'WHICH GAS IS ESCAPING?', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(puzPanel, 97, -70, '• **Hydrogen (H₂)** → powder was a **reactive metal**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(puzPanel, 97, -40, '• **Carbon dioxide (CO₂)** → powder was a **carbonate**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -130, y: 2, width: 454, height: 142, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 3 }, puzPanel);
  T(puzPanel, 97, 42, 'TWO-PART EXAM RULE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzPanel, 97, 82, '1. State the exact **TEST METHOD / REAGENT**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(puzPanel, 97, 118, '2. State the exact **POSITIVE OBSERVATION**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });

  /* 2. SHOWPIECE A: Hydrogen (H2) & Oxygen (O2) Split-Splint Station ('h2' + 'o2') */
  const hoPanel = ep5Panel(d.fg, 720, 454, SCI9.rose, 'SPLINT TESTS: HYDROGEN (H₂) vs OXYGEN (O₂)');
  // Left station: Hydrogen H2
  const hBox = G(hoPanel);
  E('rect', { x: -332, y: -158, width: 318, height: 356, rx: 16, fill: 'rgba(239,68,68,0.13)', stroke: '#FF6B6B', 'stroke-width': 3 }, hBox);
  T(hBox, -173, -124, 'HYDROGEN (H₂)', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const hTube = testTube(hBox, 56, 152, { level: 0 }); tr(hTube, -173, 10);
  const hSplint = ep5Splint(hBox); tr(hSplint, -173, -64, 0.85);
  const popStar = spark(hBox, 38, { color: '#FFE45C', seed: 3 }); tr(popStar, -173, -46);
  const popLbl = T(hBox, -173, -38, 'POP!', { size: 22, weight: 800, anchor: 'middle', fill: '#DC2626' });
  T(hBox, -173, 118, '**LIT** (burning) splint', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(hBox, -173, 146, '→ burns with a **squeaky pop**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });
  T(hBox, -173, 178, '2H₂ + O₂ → 2H₂O (shockwave)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right station: Oxygen O2
  const oBox = G(hoPanel);
  E('rect', { x: 14, y: -158, width: 318, height: 356, rx: 16, fill: 'rgba(34,197,94,0.13)', stroke: '#56D69B', 'stroke-width': 3 }, oBox);
  T(oBox, 173, -124, 'OXYGEN (O₂)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const oTube = testTube(oBox, 56, 152, { level: 0 }); tr(oTube, 173, 10);
  const oSplint = ep5Splint(oBox); tr(oSplint, 173, -18, 0.85);
  const relLbl = T(oBox, 252, -10, 'RELIGHTS!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(oBox, 173, 118, '**GLOWING** splint (ember)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(oBox, 173, 146, '→ glowing splint **relights**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BBF7D0', boldFill: '#56D69B', font: FB });
  T(oBox, 173, 178, 'High O₂ accelerates combustion', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 3. SHOWPIECE B: Carbon Dioxide Limewater & Excess CO2 Caves ('co2' + 'caves') */
  const coPanel = ep5Panel(d.fg, 720, 454, SCI9.sky, 'CARBON DIOXIDE (CO₂): LIMEWATER TEST');
  // Animated limewater test tube on left
  const coTube = testTube(coPanel, 70, 224, { level: 0.56, liquid: '#38BDF8', opacity: 0.55 }); tr(coTube, -214, 16);
  // Delivery tube curving into limewater
  E('path', { d: 'M-304,-104 L-220,-104 L-220,76', fill: 'none', stroke: GLASS.stroke, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, coPanel);
  T(coPanel, -296, -118, 'CO₂ gas', { size: 16, weight: 800, anchor: 'start', fill: '#FFE45C' });
  const coBub = bubbles(coPanel, -234, -8, 38, 102, { n: 10, r: 5, speed: 0.7, color: '#FFFFFF' });
  const milkyCloud = E('rect', { x: -245, y: -4, width: 62, height: 118, rx: 24, fill: '#F8FAFC', opacity: 0 }, coPanel);
  const coStatus = T(coPanel, -214, 164, 'Clear limewater', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Right card A: Limewater milky ('co2')
  const coCardA = G(coPanel);
  E('rect', { x: -116, y: -152, width: 446, height: 320, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, coCardA);
  T(coCardA, 107, -112, 'BUBBLE THROUGH LIMEWATER', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coCardA, 107, -72, 'Limewater = aqueous **calcium hydroxide**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#7DD3FC', font: FB });
  T(coCardA, 107, -30, 'Positive result: turns **milky / cloudy white**!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  E('rect', { x: -92, y: 4, width: 398, height: 74, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: SCI9.gold, 'stroke-width': 2 }, coCardA);
  T(coCardA, 107, 36, 'Ca(OH)₂ + CO₂ → **CaCO₃** (s) + H₂O', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(coCardA, 107, 64, 'Insoluble white **calcium carbonate** precipitate!', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });
  T(coCardA, 107, 134, 'Exam tip: ALWAYS name **limewater** as the reagent!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // Right card B: Excess CO2 limestone caves ('caves')
  const coCardB = G(coPanel);
  E('rect', { x: -116, y: -152, width: 446, height: 320, rx: 16, fill: 'rgba(15,118,110,0.22)', stroke: '#2DD4BF', 'stroke-width': 3 }, coCardB);
  T(coCardB, 107, -112, 'THINK DEEPER: EXCESS CO₂!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coCardB, 107, -68, 'Keep bubbling CO₂ → milky liquid turns', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(coCardB, 107, -38, '**CLEAR AND COLOURLESS AGAIN!**', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -92, y: -8, width: 398, height: 72, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#2DD4BF', 'stroke-width': 2 }, coCardB);
  T(coCardB, 107, 24, 'Forms soluble **calcium hydrogencarbonate**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(coCardB, 107, 52, 'Ca(HCO₃)₂ (aq)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Miniature limestone cave arch
  E('path', { d: 'M-50,150 Q107,58 264,150 L264,158 L-50,158 Z', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, coCardB);
  E('path', { d: 'M36,158 Q107,92 178,158 Z', fill: '#0F172A' }, coCardB);
  T(coCardB, 107, 144, 'Carves limestone caves!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. SHOWPIECE C: Chlorine (Cl2) Damp Blue Litmus ('cl2') */
  const clPanel = ep5Panel(d.fg, 720, 454, SCI9.emerald, 'CHLORINE (Cl₂): DAMP BLUE LITMUS TEST');
  // Fume cupboard outline + pale green test tube
  E('rect', { x: -322, y: -154, width: 224, height: 326, rx: 14, fill: 'rgba(16,185,129,0.08)', stroke: '#34D399', 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }, clPanel);
  T(clPanel, -210, -124, 'FUME CUPBOARD', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const clTube = testTube(clPanel, 74, 210, { level: 0.78, liquid: '#A3E635', opacity: 0.32 }); tr(clTube, -210, 12);
  // Litmus paper strip (3 animated zones: blue top -> red mid -> white bottom)
  E('rect', { x: -222, y: -96, width: 24, height: 42, fill: '#3B82F6', stroke: '#1E293B', 'stroke-width': 2 }, clPanel);
  const litMid = E('rect', { x: -222, y: -54, width: 24, height: 38, fill: '#3B82F6', stroke: '#1E293B', 'stroke-width': 2 }, clPanel);
  const litBot = E('rect', { x: -222, y: -16, width: 24, height: 50, fill: '#3B82F6', stroke: '#1E293B', 'stroke-width': 2 }, clPanel);
  T(clPanel, -210, 146, 'Pale green toxic Cl₂', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BEF264' });

  // Right explanation box
  E('rect', { x: -72, y: -154, width: 404, height: 326, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, clPanel);
  T(clPanel, 130, -114, 'TWO-STAGE COLOUR CHANGE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(clPanel, -52, -70, '1. Hold **DAMP blue litmus** in Cl₂', { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(clPanel, -52, -32, '2. Turns **RED** first (acidic **HCl**)', { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });
  T(clPanel, -52, 6, '3. **BLEACHES WHITE** (bleaching **HClO**)', { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  E('rect', { x: -50, y: 34, width: 360, height: 64, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#F87171', 'stroke-width': 2 }, clPanel);
  T(clPanel, 130, 62, 'Why **DAMP**? Dry Cl₂ cannot form acids!', { size: 16, weight: 800, anchor: 'middle', fill: '#FECACA', boldFill: '#FFE45C', font: FB });
  T(clPanel, 130, 86, 'Always test toxic Cl₂ in a **fume cupboard**.', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(clPanel, 130, 142, 'Singapore pools: Cl₂ kills bacteria (monitored!).', { size: 14.5, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  /* 5. Worked 2-Tube Salt Mystery ('worked') */
  const workCmp = sci9Compare(d.fg,
    { title: 'TUBE 1 + DILUTE HCl', col: '#38BDF8', body: '• Gas turns **limewater milky**\n• Gas identified: **Carbon dioxide (CO₂)**\n• Solid reactant: a **metal carbonate**!' },
    { title: 'TUBE 2 + DILUTE HCl', col: '#F06A8A', body: '• Gas gives **squeaky pop** with a **lit splint**\n• Gas identified: **Hydrogen (H₂)**\n• Solid reactant: a **reactive metal** (Mg or Zn)!' },
    { w: 710 }
  );

  /* 6. Four-Tile Mnemonic Summary ('hook') */
  const hookPanel = ep5Panel(d.fg, 720, 424, SCI9.gold, 'MEMORY HOOK: H-Pop · O-Glow · C-Lime · Cl-Bleach');
  [
    ['H-Pop', 'Hydrogen (H₂)', 'Lit splint →\nsqueaky pop', '#FF6B6B'],
    ['O-Glow', 'Oxygen (O₂)', 'Glowing splint →\nrelights', '#56D69B'],
    ['C-Lime', 'Carbon dioxide', 'Limewater →\nmilky white', '#38BDF8'],
    ['Cl-Bleach', 'Chlorine (Cl₂)', 'Damp blue litmus →\nred then white', '#F5B731'],
  ].forEach(([code, gas, res, col], i) => {
    const cx = -252 + i * 168;
    E('rect', { x: cx - 76, y: -146, width: 152, height: 248, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: col, 'stroke-width': 3 }, hookPanel);
    T(hookPanel, cx, -104, code, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(hookPanel, cx, -64, gas, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(hookPanel, cx, 8, res, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });
  });
  T(hookPanel, 0, 152, 'ALWAYS write BOTH parts: (1) Exact reagent/splint + (2) Positive result!', {
    size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C',
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('h2') - 0.05, { set: 'stage', cast: { spark: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('o2') - 0.05, { set: 'stage', cast: { helix: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('co2') - 0.05, { set: 'stage', cast: { beaker: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('caves') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('cl2') - 0.05, { set: 'stage', cast: { beaker: { x: 210, y: 465, s: 0.94, mood: 'neutral' } } })
    .shot(at('worked') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('hook') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(puzPanel, at('puzzle') + 0.06, end('puzzle') + 0.2, 775, 365);
  d.pop(hoPanel, at('h2') + 0.06, end('o2') + 0.2, 775, 365);
  d.pop(coPanel, at('co2') + 0.06, end('caves') + 0.2, 775, 365);
  d.pop(clPanel, at('cl2') + 0.06, end('cl2') + 0.2, 775, 365);
  d.pop(workCmp, at('worked') + 0.06, end('worked') + 0.2, 780, 365);
  d.pop(hookPanel, at('hook') + 0.06, end('hook') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    puzBub.upd(t);
    coBub.upd(t);

    // H2 pop animation & O2 relight animation
    hSplint.set('lit', t);
    const pPop = P(t, mid('h2', 0.35), 0.4, pop);
    op(popStar, pPop); op(popLbl, pPop);
    popStar.upd(t);

    op(oBox, t >= at('o2') - 0.05 ? 1 : 0.28);
    const relit = t >= mid('o2', 0.36);
    oSplint.set(relit ? 'relight' : 'glowing', t);
    op(relLbl, P(t, mid('o2', 0.38), 0.35, pop));

    // CO2 limewater cloudiness -> clears again on 'caves'!
    const inCaves = t >= at('caves') - 0.05;
    op(coCardA, inCaves ? 0 : 1);
    op(coCardB, inCaves ? 1 : 0);
    const milky = inCaves
      ? 0.85 * (1 - P(t, mid('caves', 0.22), 1.0, easeOut))
      : 0.85 * P(t, mid('co2', 0.25), 1.0, easeOut);
    op(milkyCloud, milky);
    setText(coStatus, inCaves && milky < 0.25 ? 'Clear again!' : (milky > 0.35 ? 'Milky white CaCO₃!' : 'Clear limewater'));

    // Chlorine litmus strip turns red then bleaches white!
    const pRed = P(t, mid('cl2', 0.25), 0.45, easeOut);
    const pWht = P(t, mid('cl2', 0.52), 0.45, easeOut);
    litMid.setAttribute('fill', pRed > 0.5 ? '#EF4444' : '#3B82F6');
    litBot.setAttribute('fill', pWht > 0.5 ? '#FFFFFF' : (pRed > 0.5 ? '#EF4444' : '#3B82F6'));
  };
});
