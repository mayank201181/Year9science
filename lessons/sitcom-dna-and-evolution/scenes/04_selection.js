/* Scene 4: Darwin's theory of evolution by natural selection.
   Moth myth bust ('bust') -> Darwin (1859, HMS Beagle, Galapagos) & Wallace in Singapore's Bukit Timah ('darwin') ->
   V-C-S-R-G 5-Step Exam Ladder ('vcsrg') ->
   SHOWPIECE Animated Peppered Moth Woodland (4 stages on dark soot bark + Clean Air rebound) ('moths') ->
   Worked Moth Population Shift Maths (120 light, 80 dark -> 30 + 60 = 90 -> 66.7% dark) ('mothcalc') ->
   Galapagos Finches beak adaptation ('finches') ->
   Antibiotic-Resistant Bacteria / MRSA + NEVER WRITE IMMUNE alert ('mrsa') ->
   Darwin vs Lamarck contrast ('lamarck'). */
scene('selection', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Myth Bust Card ('bust') */
  const bustCard = sci9Card(d.fg, '✗  "The light moths decided to turn dark!"\n✓  **Impossible!** No individual can change its own DNA.\nA rare **dark (melanic)** moth ALREADY existed from a random **mutation**!', {
    w: 700, size: 26, tab: 'MYTH BUSTED', tabCol: '#DC2626', stroke: SCI9.rose, boldFill: '#56D69B',
  });

  /* 2. Evolution + Darwin & Wallace ('darwin') */
  const dwPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, dwPanel);
  T(dwPanel, 0, -174, 'EVOLUTION BY NATURAL SELECTION (1858–1859)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -140, width: 644, height: 76, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: SCI9.accent, 'stroke-width': 2.5 }, dwPanel);
  T(dwPanel, 0, -108, '**Evolution:** gradual change in inherited characteristics of a', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(dwPanel, 0, -80, 'population over many generations (can form new species).', { size: 18.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Darwin left, Wallace right
  E('rect', { x: -322, y: -44, width: 310, height: 224, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, dwPanel);
  T(dwPanel, -167, -6, 'Charles Darwin', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(dwPanel, -167, 28, '1859: On the Origin\nof Species', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 23 });
  T(dwPanel, -167, 90, 'Voyage on HMS Beagle\nto the Galápagos Islands', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  T(dwPanel, -167, 152, 'Mechanism: Natural Selection', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 12, y: -44, width: 310, height: 224, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, dwPanel);
  T(dwPanel, 167, -6, 'Alfred Russel Wallace', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dwPanel, 167, 28, 'Co-published theory\nwith Darwin (1858)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 23 });
  T(dwPanel, 167, 90, 'Collected beetles & birds\nin Bukit Timah, Singapore!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  T(dwPanel, 167, 152, 'Malay Archipelago studies', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  /* 3. V-C-S-R-G 5-Step Exam Ladder ('vcsrg') */
  const vcsSteps = sci9Steps(d.fg, '5 EXAM STEPS: V-C-S-R-G (NATURAL SELECTION)', [
    ['V · VARY',    'Random **mutation** creates new DNA alleles'],
    ['C · COMPETE', 'Limited resources / **selection pressure**'],
    ['S · SURVIVE', 'Better-adapted individuals **survive**'],
    ['R · BREED',   '**Reproduce** & pass advantageous **alleles**'],
    ['G · SHIFT',   'Allele common over many **generations**'],
  ], { w: 740, stroke: SCI9.gold });

  /* 4. SHOWPIECE: Animated Peppered Moth Woodland ('moths') */
  const mothPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, mothPanel);
  T(mothPanel, 0, -182, 'PEPPERED MOTHS ON SOOT-DARKENED BIRCH BARK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stages = [
    ['1. Variation', 'Rare dark mutant\nalready exists', '#38BDF8', -246],
    ['2. Predation', 'Birds eat pale\nmoths on soot', '#FF6B6B', -82],
    ['3. Survive', 'Dark moths breed\n& pass alleles', '#56D69B', 82],
    ['4. Generations', 'Dark allele now\ndominates!', '#F5B731', 246],
  ];
  const stageEls = stages.map(([hd, cap, col, cx], si) => {
    const g = G(mothPanel); tr(g, cx, -4);
    E('rect', { x: -74, y: -146, width: 148, height: 286, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -118, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    // Dark bark box
    E('rect', { x: -60, y: -102, width: 120, height: 156, rx: 10, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, g);
    // Moths inside bark box
    const layout = si === 0
      ? [[false, -26, -64], [false, 22, -52], [false, -18, -14], [false, 24, 18], [true, -22, 26]]
      : si === 1
      ? [[false, -26, -64, true], [false, 22, -52, true], [false, -18, -14, true], [true, -22, 26]]
      : si === 2
      ? [[false, -26, 28], [true, -20, -64], [true, 22, -32], [true, 20, 18]]
      : [[true, -26, -64], [true, 22, -54], [true, -16, -12], [true, 24, 18], [true, -22, 28]];
    layout.forEach(([dark, mx, my, eaten]) => {
      const m = ep2Moth(g, dark, 0.45); tr(m, mx, my);
      if (eaten) {
        const cr = cross(g, 11, '#FF6B6B'); tr(cr, mx, my);
      }
    });
    T(g, 0, 86, cap, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return g;
  });
  E('rect', { x: -332, y: 154, width: 664, height: 48, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2 }, mothPanel);
  T(mothPanel, 0, 185, 'Clean Air Acts cleaned bark → selection reversed → pale moths rebounded!', {
    size: 16.5, weight: 800, anchor: 'middle', fill: '#BBF7D0', font: FB,
  });

  /* 5. Worked Moth Survival Calculation ('mothcalc') */
  const calcSteps = sci9Steps(d.fg, 'WORKED SHIFT: 120 LIGHT + 80 DARK (40% DARK START)', [
    ['LIGHT LEFT', '75% eaten → 120 × 0.25 = **30 survive**'],
    ['DARK LEFT',  '25% eaten → 80 × 0.75 = **60 survive**'],
    ['TOTAL',      'Total survivors = 30 + 60 = **90 moths**'],
    ['NEW % DARK', '(60 ÷ 90) × 100% = **66.7% dark**!'],
  ], { w: 730, stroke: SCI9.sky });

  /* 6. Darwin's Galapagos Finches ('finches') */
  const finchCmp = sci9Compare(d.fg,
    { title: 'Hard-Seed Islands', col: SCI9.gold, body: 'Drought leaves tough seeds.\n\nBirds born with **thicker, stronger beaks** crack seeds, survive, and pass on **thick-beak alleles**!' },
    { title: 'Insect-Rich Islands', col: SCI9.sky, body: 'Insects hide in bark crevices.\n\nBirds born with **narrow, probing beaks** catch insects, survive, and pass on **narrow-beak alleles**!' },
    { w: 720 }
  );

  /* 7. Antibiotic-Resistant Bacteria / MRSA ('mrsa') */
  const mrsaPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, mrsaPanel);
  T(mrsaPanel, 0, -180, 'ANTIBIOTIC RESISTANCE IN BACTERIA (e.g. MRSA)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated Petri dishes: Before antibiotic -> Antibiotic -> Resistant multiply
  const drawDish = (cx, lbl, col, dots) => {
    const g = G(mrsaPanel); tr(g, cx, -54);
    E('circle', { r: 78, fill: '#0F172A', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -94, lbl, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    dots.forEach(([dx, dy, res, dead]) => {
      E('ellipse', { cx: dx, cy: dy, rx: 14, ry: 7, fill: res ? '#FF6B6B' : '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5, opacity: dead ? 0.25 : 1 }, g);
      if (dead) { const cr = cross(g, 7, '#F87171'); tr(cr, dx, dy); }
    });
    return g;
  };
  const d1 = drawDish(-222, '1. Mutation (~20 min)', '#38BDF8', [[-30, -24, false], [18, -30, false], [-22, 22, false], [26, 20, false], [0, 0, true]]);
  arrow(mrsaPanel, -134, -54, -92, -54, { color: '#FFE45C', width: 4, head: 11 });
  const d2 = drawDish(0, '2. Antibiotic kills', '#F5B731', [[-30, -24, false, true], [18, -30, false, true], [-22, 22, false, true], [26, 20, false, true], [0, 0, true, false]]);
  arrow(mrsaPanel, 90, -54, 132, -54, { color: '#FFE45C', width: 4, head: 11 });
  const d3 = drawDish(222, '3. Resistant multiply', '#FF6B6B', [[-28, -24, true], [22, -26, true], [-24, 22, true], [26, 20, true], [0, 0, true]]);

  // Warning box
  E('rect', { x: -322, y: 58, width: 644, height: 132, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, mrsaPanel);
  T(mrsaPanel, 0, 96, '✗ NEVER write "bacteria become IMMUNE"!', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(mrsaPanel, 0, 132, '✓ Write: random **mutation** → **resistant** bacteria survive & reproduce!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mrsaPanel, 0, 166, 'Always **finish the full prescribed antibiotic course**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 8. Darwin vs Lamarck ('lamarck') */
  const lamCmp = sci9Compare(d.fg,
    { title: '✗  Lamarck (Rejected)', col: SCI9.bad, body: 'Claimed traits **acquired in a lifetime** (a giraffe stretching its neck) pass directly to babies.\n\n**Wrong:** acquired changes do NOT rewrite gamete DNA!' },
    { title: '✓  Darwin (Proven)', col: SCI9.good, body: 'Pre-existing **inherited variation** (longer-neck alleles) helps giraffes reach food, survive, and pass **alleles** over many generations!' },
    { w: 720 }
  );

  /* Shots */
  d.shot(0, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('darwin') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('vcsrg') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('moths') - 0.05, { set: 'stage', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('mothcalc') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('finches') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('mrsa') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('lamarck') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(bustCard, at('bust') + 0.06, end('bust') + 0.2, 785, 375);
  d.pop(dwPanel, at('darwin') + 0.05, end('darwin') + 0.2, 780, 385);
  d.pop(vcsSteps, at('vcsrg') + 0.05, end('vcsrg') + 0.2, 780, 390);
  d.pop(mothPanel, at('moths') + 0.05, end('moths') + 0.2, 780, 385);
  d.pop(calcSteps, at('mothcalc') + 0.05, end('mothcalc') + 0.2, 780, 385);
  d.pop(finchCmp, at('finches') + 0.06, end('finches') + 0.2, 780, 380);
  d.pop(mrsaPanel, at('mrsa') + 0.05, end('mrsa') + 0.2, 780, 385);
  d.pop(lamCmp, at('lamarck') + 0.06, end('lamarck') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    vcsSteps.step(
      P(t, mid('vcsrg', 0.10), 0.25, linear) +
      P(t, mid('vcsrg', 0.24), 0.25, linear) +
      P(t, mid('vcsrg', 0.38), 0.25, linear) +
      P(t, mid('vcsrg', 0.52), 0.25, linear) +
      P(t, mid('vcsrg', 0.64), 0.25, linear)
    );
    if (t >= at('moths') && t <= end('moths') + 0.3) {
      stageEls.forEach((el, i) => op(el, P(t, mid('moths', 0.04 + i * 0.16), 0.3, pop)));
    }
    calcSteps.step(
      P(t, mid('mothcalc', 0.16), 0.25, linear) +
      P(t, mid('mothcalc', 0.34), 0.25, linear) +
      P(t, mid('mothcalc', 0.50), 0.25, linear) +
      P(t, mid('mothcalc', 0.64), 0.25, linear)
    );
    if (t >= at('mrsa') && t <= end('mrsa') + 0.3) {
      op(d1, P(t, mid('mrsa', 0.06), 0.3, pop));
      op(d2, P(t, mid('mrsa', 0.32), 0.3, pop));
      op(d3, P(t, mid('mrsa', 0.50), 0.3, pop));
    }
  };
});
