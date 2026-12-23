/* Scene 5: Fossils, extinction & protecting biodiversity.
   3.5-billion-year discovery ('gapq') -> 3 Ways Fossils Form in Sedimentary Rock ('howform') ->
   SHOWPIECE Animated 4-Layer Sedimentary Rock Strata (520 Ma -> 360 Ma -> 150 Ma Archaeopteryx -> 2 Ma) ('strata') ->
   3 Reasons for Fossil Gaps ('gaps') -> Extinction vs Endangered & H-C-P-D-C ('extinct') ->
   Chicxulub Asteroid Food-Chain Collapse ('asteroid') -> Biodiversity & Banana Clones ('biodiv') ->
   Worked Wetland Loss Maths (80 -> 52 = 35% decrease) ('losscalc') ->
   Conservation Toolkit (Bukit Timah, Sungei Buloh, Svalbard -18 C, Kew, Gene Banks) ('conserve'). */
scene('fossils', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. 3.5-Billion-Year Discovery ('gapq') */
  const discCard = sci9Card(d.fg, '**3.5 BILLION YEARS OF LIFE ON EARTH**\nScientists have almost NO fossils of the earliest soft-bodied organisms.\nDoes an incomplete fossil record disprove evolution? **NOT AT ALL!**', {
    w: 710, size: 26, tab: 'DISCOVERY', tabCol: '#0F766E', stroke: SCI9.accent, boldFill: '#FFE45C',
  });

  /* 2. Three Ways Fossils Form in Sedimentary Rock ('howform') */
  const formPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, formPanel);
  T(formPanel, 0, -180, 'HOW FOSSILS FORM — MOSTLY SEDIMENTARY ROCK', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const modes = [
    ['1. Mineral\nReplacement', '#38BDF8', 'Hard bones, teeth,\nor shells slowly\nreplaced by minerals\n(petrification)', -228],
    ['2. No Decay\nPreservation', '#56D69B', 'Amber (tree resin),\nglaciers / ice, or\nacidic peat bogs\nstop decomposers', 0],
    ['3. Trace\nFossils', '#F5B731', 'Preserved footprints,\nburrows, or rootlet\ncasts in hardened\nmud / stone', 228],
  ];
  const modeEls = modes.map(([hd, col, desc, cx]) => {
    const g = G(formPanel); tr(g, cx, -8);
    E('rect', { x: -106, y: -136, width: 212, height: 274, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -98, hd, { size: 19, weight: 800, anchor: 'middle', fill: col, lh: 24 });
    T(g, 0, -24, desc, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });
    return g;
  });
  E('rect', { x: -322, y: 152, width: 644, height: 48, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2 }, formPanel);
  T(formPanel, 0, 183, '✗ NEVER igneous or volcanic rock — extreme magma heat destroys remains!', {
    size: 17.5, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB,
  });

  /* 3. SHOWPIECE: Animated 4-Layer Sedimentary Rock Strata ('strata') */
  const strataPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, strataPanel);
  T(strataPanel, 0, -182, 'SEDIMENTARY ROCK STRATA: DEEPER = OLDER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const layers = [
    ['OLDEST DEEP (~520 Ma)', 'Simple shelled trilobites (soft life decayed)', '#334155', '#94A3B8', 92],
    ['PALAEOZOIC (~360 Ma)',  'Early amphibians, fish & ferns', '#1E3A5F', '#7DD3FC', 12],
    ['MESOZOIC (~150 Ma)',    'Dinosaurs & Archaeopteryx (teeth + feathers!)', '#3B2F1B', '#F5B731', -68],
    ['YOUNGEST (~2 Ma)',      'Modern mammals & flowering plants', '#14532D', '#56D69B', -148],
  ];
  const layerEls = layers.map(([age, desc, bgCol, stCol, y0]) => {
    const g = G(strataPanel);
    E('rect', { x: -292, y: y0, width: 614, height: 70, rx: 10, fill: bgCol, stroke: stCol, 'stroke-width': 3 }, g);
    T(g, -270, y0 + 28, age, { size: 19, weight: 800, fill: stCol });
    T(g, -270, y0 + 55, desc, { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });
  // Upward time arrow on far left
  arrow(strataPanel, -318, 152, -318, -142, { color: '#FFE45C', width: 5, head: 13 });
  T(strataPanel, 0, 194, 'Transitional fossils like **Archaeopteryx** show step-by-step evolutionary change!', {
    size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB,
  });

  /* 4. Three Reasons for Fossil Gaps ('gaps') */
  const gapSteps = sci9Steps(d.fg, 'WHY IS THE FOSSIL RECORD INCOMPLETE?', [
    ['1. SOFT BODY', 'Earliest life was **soft-bodied** & decayed'],
    ['2. GEOLOGY',   '**Earthquakes, heat & erosion** destroyed rock'],
    ['3. BURIED',    'Many fossils remain buried & **undiscovered**'],
  ], { w: 720, stroke: SCI9.sky });

  /* 5. Extinction vs Endangered + H-C-P-D-C ('extinct') */
  const extPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, extPanel);
  T(extPanel, 0, -182, 'EXTINCTION DRIVERS: H-C-P-D-C', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const extBar = chip(extPanel, 'Extinct = ZERO left permanently   ≠   Endangered (few still alive)', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(extBar, 0, -134);
  const hcpdc = [
    ['H', 'Habitat loss', 'Deforestation & wetlands drained (top human cause)', '#FF6B6B'],
    ['C', 'Climate', 'Environment shifts faster than natural selection', '#F5B731'],
    ['P', 'Predators', 'Invasive rats & humans hunted Mauritius dodo', '#A78BFA'],
    ['D', 'Diseases', 'Pathogens wipe out populations lacking resistance', '#38BDF8'],
    ['C', 'Competitors', 'Stronger rivals outcompete natives for resources', '#56D69B'],
  ];
  const extRows = hcpdc.map(([lt, hd, desc, col], i) => {
    const g = G(extPanel);
    const y = -88 + i * 56;
    E('rect', { x: -324, y, width: 44, height: 44, rx: 10, fill: col }, g);
    T(g, -302, y + 30, lt, { size: 24, weight: 800, anchor: 'middle', fill: '#0C1826' });
    T(g, -266, y + 29, hd + ':', { size: 18, weight: 800, fill: col });
    T(g, -124, y + 29, desc, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  /* 6. Chicxulub Asteroid Impact Chain ('asteroid') */
  const astSteps = sci9Steps(d.fg, 'CATASTROPHIC EVENT: CHICXULUB ASTEROID (66 Ma)', [
    ['1. IMPACT',   'Giant asteroid blasts **dust & ash** into sky'],
    ['2. DARKNESS', 'Dust clouds **block sunlight** across Earth'],
    ['3. PLANTS',   '**Photosynthesis stops** → plants die out'],
    ['4. COLLAPSE', 'Food chains collapse → **dinosaurs starve**'],
  ], { w: 720, stroke: SCI9.rose });

  /* 7. Biodiversity & Banana Clones ('biodiv') */
  const bioCmp = sci9Compare(d.fg,
    { title: '✗  Identical Clones', col: SCI9.bad, body: 'Monoculture banana plantation (zero genetic variation).\n\n**One single disease** can wipe out every single plant!' },
    { title: '✓  High Biodiversity', col: SCI9.good, body: 'Interdependent food webs stay **stable**, supply rainforest **medicines** & crops, and wild diverse bananas carry resistant **alleles**!' },
    { w: 720 }
  );

  /* 8. Worked Wetland Biodiversity Maths ('losscalc') */
  const lossSteps = sci9Steps(d.fg, 'WORKED: WETLAND DROPS FROM 80 TO 52 BIRD SPECIES', [
    ['1. LOST',    'Species lost = 80 − 52 = **28 species**'],
    ['2. DIVIDE',  'Divide by original: 28 ÷ 80 = **0.35**'],
    ['3. PERCENT', '0.35 × 100% = **35% decrease**'],
  ], { w: 720, stroke: SCI9.gold });

  /* 9. Conservation Toolkit ('conserve') */
  const consPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, consPanel);
  T(consPanel, 0, -180, 'PROTECTING BIODIVERSITY — CONSERVATION TOOLKIT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tools = [
    ['Protected Reserves', 'Bukit Timah (1.6 km², hundreds of\nnative tree species) & Sungei Buloh', '#56D69B', -172, -62],
    ['Captive Breeding', 'Breeding endangered animals in zoos\nfor habitat reintroduction', '#38BDF8', 172, -62],
    ['Seed Banks (−18 °C)', 'Svalbard Global Seed Vault & Kew\nsafeguard plant genetic diversity', '#F5B731', -172, 92],
    ['Gene Banks (Cryobanks)', 'Freeze sperm, eggs, embryos & tissue\nin liquid nitrogen to save rare alleles', '#A78BFA', 172, 92],
  ];
  const toolEls = tools.map(([hd, desc, col, cx, cy]) => {
    const g = G(consPanel);
    E('rect', { x: cx - 160, y: cy - 64, width: 320, height: 132, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, g);
    T(g, cx, cy - 26, hd, { size: 19.5, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, cy + 12, desc, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
    return g;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('howform') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('strata') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('gaps') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('extinct') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'annoyed' } } })
    .shot(at('asteroid') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('biodiv') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('losscalc') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('conserve') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(discCard, at('gapq') + 0.06, end('gapq') + 0.2, 780, 375);
  d.pop(formPanel, at('howform') + 0.05, end('howform') + 0.2, 780, 385);
  d.pop(strataPanel, at('strata') + 0.05, end('strata') + 0.2, 780, 385);
  d.pop(gapSteps, at('gaps') + 0.05, end('gaps') + 0.2, 780, 380);
  d.pop(extPanel, at('extinct') + 0.05, end('extinct') + 0.2, 780, 385);
  d.pop(astSteps, at('asteroid') + 0.05, end('asteroid') + 0.2, 780, 385);
  d.pop(bioCmp, at('biodiv') + 0.06, end('biodiv') + 0.2, 780, 380);
  d.pop(lossSteps, at('losscalc') + 0.05, end('losscalc') + 0.2, 780, 380);
  d.pop(consPanel, at('conserve') + 0.05, end('conserve') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('howform') && t <= end('howform') + 0.3) {
      modeEls.forEach((el, i) => op(el, P(t, mid('howform', 0.16 + i * 0.25), 0.3, pop)));
    }
    if (t >= at('strata') && t <= end('strata') + 0.3) {
      layerEls.forEach((el, i) => op(el, P(t, mid('strata', 0.06 + i * 0.16), 0.3, pop)));
    }
    gapSteps.step(P(t, mid('gaps', 0.12), 0.25, linear) + P(t, mid('gaps', 0.38), 0.25, linear) + P(t, mid('gaps', 0.62), 0.25, linear));
    if (t >= at('extinct') && t <= end('extinct') + 0.3) {
      extRows.forEach((el, i) => op(el, P(t, mid('extinct', 0.20 + i * 0.10), 0.25, pop)));
    }
    astSteps.step(
      P(t, mid('asteroid', 0.12), 0.25, linear) +
      P(t, mid('asteroid', 0.30), 0.25, linear) +
      P(t, mid('asteroid', 0.48), 0.25, linear) +
      P(t, mid('asteroid', 0.64), 0.25, linear)
    );
    lossSteps.step(P(t, mid('losscalc', 0.16), 0.25, linear) + P(t, mid('losscalc', 0.42), 0.25, linear) + P(t, mid('losscalc', 0.64), 0.25, linear));
    if (t >= at('conserve') && t <= end('conserve') + 0.3) {
      toolEls.forEach((el, i) => op(el, P(t, mid('conserve', 0.04 + i * 0.18), 0.28, pop)));
    }
  };
});
