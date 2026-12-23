/* Scene 5: Flowers, pollination vs fertilisation, fruits & seed dispersal.
   Showpiece 1: Labelled Flower Cross-Section (male stamens: anther + filament; female carpels: stigma, style, ovary, ovules);
   Insect-pollinated (hibiscus) vs Wind-pollinated (grass) visual compare;
   Animated Pollination -> Pollen Tube -> Fertilisation (nuclei fuse in ovule);
   Post-fertilisation morph: Ovule -> Seed, Ovary -> Fruit;
   Why seed dispersal? Reduce competition for light, water, mineral ions & space;
   Showpiece 2: 4-Panel Seed Dispersal Showcase (Wind: dandelion & Bukit Timah Shorea; Animal: fruits & burrs;
   Water: coconuts & Sungei Buloh mangroves; Explosive: balsam & Gippsland wattles). */
scene('flowers', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('helix'); d.who('spark'); d.who('beaker'); d.who('neel');

  // 1. Showpiece 1: Labelled Flower Cross-Section
  const flwG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, flwG);
  T(flwG, 0, -166, 'FLOWER REPRODUCTIVE ORGANS', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Petals
  E('ellipse', { cx: -92, cy: -10, rx: 52, ry: 96, transform: 'rotate(-26 -92 -10)', fill: 'rgba(244,63,94,0.34)', stroke: '#FB7185', 'stroke-width': 3 }, flwG);
  E('ellipse', { cx: 92, cy: -10, rx: 52, ry: 96, transform: 'rotate(26 92 -10)', fill: 'rgba(244,63,94,0.34)', stroke: '#FB7185', 'stroke-width': 3 }, flwG);
  // Stem & sepals
  E('line', { x1: 0, y1: 118, x2: 0, y2: 186, stroke: '#22C55E', 'stroke-width': 11, 'stroke-linecap': 'round' }, flwG);
  E('path', { d: 'M-58,108 Q-28,136 0,122 Q28,136 58,108', fill: 'none', stroke: '#4ADE80', 'stroke-width': 6, 'stroke-linecap': 'round' }, flwG);
  // Carpel (female): ovary, ovules, style, stigma
  E('ellipse', { cx: 0, cy: 76, rx: 36, ry: 44, fill: 'rgba(34,197,94,0.28)', stroke: '#4ADE80', 'stroke-width': 3.5 }, flwG);
  [[-12, 68], [12, 72], [0, 94]].forEach(([cx, cy]) => E('circle', { cx, cy, r: 8, fill: '#FDE047', stroke: '#B45309', 'stroke-width': 2 }, flwG));
  E('rect', { x: -10, y: -56, width: 20, height: 92, fill: 'rgba(34,197,94,0.28)', stroke: '#4ADE80', 'stroke-width': 3 }, flwG);
  E('ellipse', { cx: 0, cy: -62, rx: 24, ry: 12, fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 3 }, flwG);
  // Stamens (male): filaments + anthers
  E('path', { d: 'M-10,121 Q-78,88 -60,-34', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 4 }, flwG);
  E('ellipse', { cx: -60, cy: -42, rx: 13, ry: 20, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2.5 }, flwG);
  E('path', { d: 'M10,121 Q78,88 60,-34', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 4 }, flwG);
  E('ellipse', { cx: 60, cy: -42, rx: 13, ry: 20, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2.5 }, flwG);
  // Left labels: Male stamen
  const lblM = G(flwG);
  E('rect', { x: -332, y: -116, width: 174, height: 136, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, lblM);
  T(lblM, -245, -84, 'MALE STAMEN', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lblM, -245, -46, '• **Anther** (pollen)\n• **Filament** (stalk)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 27 });
  // Right labels: Female carpel
  const lblF = G(flwG);
  E('rect', { x: 158, y: -116, width: 174, height: 196, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#4ADE80', 'stroke-width': 2.5 }, lblF);
  T(lblF, 245, -84, 'FEMALE CARPEL', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lblF, 245, -46, '• **Stigma** (catches)\n• **Style** (tube path)\n• **Ovary** (outer)\n• **Ovules** (hold eggs)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 27 });

  // 2. Insect vs Wind Pollinated Compare (persists across insect & wind)
  const iwG = G(d.fg);
  E('rect', { x: -358, y: -210, width: 716, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, iwG);
  T(iwG, 0, -168, 'INSECT-POLLINATED vs WIND-POLLINATED FLOWERS', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const insCol = G(iwG);
  E('rect', { x: -332, y: -136, width: 320, height: 324, rx: 16, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 3 }, insCol);
  T(insCol, -172, -98, 'INSECT (e.g. Sweet pea)', { size: 21, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(insCol, -312, -56, '• **Large, bright** petals\n• Strong **scent & nectar**\n• Anthers **firmly inside**\n• **Sticky / spiky** pollen\n• **Sticky** enclosed stigma', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 42 });

  const wndCol = G(iwG);
  E('rect', { x: 12, y: -136, width: 320, height: 324, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, wndCol);
  T(wndCol, 172, -98, 'WIND (e.g. Grass)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(wndCol, 32, -56, '• **Small, dull** petals (or none)\n• **NO** scent or nectar\n• Anthers **dangling outside**\n• Clouds of **light smooth** pollen\n• Large **feathery** stigmas', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB, lh: 42 });

  // 3. Pollination vs Fertilisation animated pollen tube
  const pfG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, pfG);
  T(pfG, 0, -162, 'POLLINATION vs FERTILISATION (DON’T MIX THEM!)', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Step 1 left: Pollination
  E('rect', { x: -326, y: -126, width: 296, height: 294, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: '#F59E0B', 'stroke-width': 3 }, pfG);
  T(pfG, -178, -90, '1. POLLINATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('ellipse', { cx: -252, cy: -10, rx: 16, ry: 24, fill: '#F59E0B' }, pfG);
  T(pfG, -252, 36, 'Anther', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  E('ellipse', { cx: -104, cy: -10, rx: 24, ry: 14, fill: '#22C55E' }, pfG);
  T(pfG, -104, 36, 'Stigma', { size: 17, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  const polArr = arrow(pfG, -228, -28, -126, -24, { color: '#FFE45C', width: 4, bend: -26 });
  const polDot = E('circle', { cx: -228, cy: -28, r: 7, fill: '#FACC15' }, pfG);
  T(pfG, -178, 92, 'Pollen transfers from\nanther onto stigma.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });

  // Step 2 right: Fertilisation (animated pollen tube growing down style into ovule)
  E('rect', { x: 26, y: -126, width: 304, height: 294, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: '#56D69B', 'stroke-width': 3 }, pfG);
  T(pfG, 178, -90, '2. FERTILISATION', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('ellipse', { cx: 112, cy: -48, rx: 22, ry: 10, fill: '#22C55E' }, pfG);
  E('rect', { x: 102, y: -40, width: 20, height: 82, fill: 'rgba(34,197,94,0.25)', stroke: '#4ADE80', 'stroke-width': 2.5 }, pfG);
  E('circle', { cx: 112, cy: 62, r: 28, fill: 'rgba(34,197,94,0.25)', stroke: '#4ADE80', 'stroke-width': 2.5 }, pfG);
  E('circle', { cx: 112, cy: 64, r: 12, fill: '#FDE047' }, pfG);
  const pTube = E('path', { d: 'M112,-50 L112,62', fill: 'none', stroke: '#F59E0B', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, pfG);
  const fuseStar = spark(pfG, 18, { color: '#FFE45C' }); tr(fuseStar, 112, 64);
  T(pfG, 232, -16, 'Pollen tube\ngrows down\nstyle → male\n& female\nnuclei FUSE!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  // 4. Ovule -> Seed & Ovary -> Fruit
  const frtG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, frtG);
  T(frtG, 0, -128, 'WHAT HAPPENS AFTER FERTILISATION?', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const m1 = chip(frtG, 'OVULE  →  SEED', { size: 30, fill: '#1E293B', stroke: '#FACC15', sw: 3.5, color: '#FFE45C' });
  tr(m1, 0, -34);
  const m2 = chip(frtG, 'OVARY  →  FRUIT', { size: 30, fill: '#1E293B', stroke: '#56D69B', sw: 3.5, color: '#56D69B' });
  tr(m2, 0, 56);
  T(frtG, 0, 128, 'The swollen ovary protects seeds and helps disperse them!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Why Seed Dispersal? Reduce Competition
  const dispG = sci9Card(d.fg, '**Why Seed Dispersal Matters:**\nSpreads offspring **away from the parent plant** to **reduce competition** for:\n• **Light**  ·  **Water**  ·  **Mineral ions**  ·  **Space**\nExam tip: state **reduced competition** + **at least 2 resources**!', { w: 700, size: 26, stroke: SCI9.gold, tab: 'SEED DISPERSAL', tabCol: '#B45309', boldFill: '#56D69B' });

  // 6. Showpiece 2: 4-Way Seed Dispersal Showcase
  const w4G = G(d.fg);
  E('rect', { x: -358, y: -205, width: 716, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, w4G);
  T(w4G, 0, -160, 'FOUR MECHANISMS OF SEED DISPERSAL', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const w4 = [
    [-170, -48, '1. WIND', 'Parachutes (dandelion)\n& Bukit Timah Shorea\nhelicopter wings', '#38BDF8'],
    [170, -48, '2. ANIMAL', 'Fleshy fruits eaten &\negested, or hooked\nburrs on animal fur', '#FB7185'],
    [-170, 96, '3. WATER', 'Buoyant air-filled husks:\ncoconuts & Sungei\nBuloh mangroves', '#2DD4BF'],
    [170, 96, '4. EXPLOSIVE', 'Pods burst open under\ntension: juicy balsam\n& dry Gippsland wattles', '#F59E0B'],
  ].map(([x, y, title, body, col]) => {
    const g = G(w4G); tr(g, x, y);
    E('rect', { x: -158, y: -62, width: 316, height: 126, rx: 16, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -30, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 2, body, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
    return g;
  });

  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('insect') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('wind') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('pollfert') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('fruit') - 0.05, { set: 'room', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dispersal') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('fourways') - 0.05, { set: 'stage', cast: { helix: { x: 200, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(flwG, at('parts') + 0.06, end('parts') + 0.2, 760, 385);
  d.pop(iwG, at('insect') + 0.06, end('wind') + 0.2, 765, 385);
  d.pop(pfG, at('pollfert') + 0.06, end('pollfert') + 0.2, 770, 385);
  d.pop(frtG, at('fruit') + 0.06, end('fruit') + 0.2, 760, 380);
  d.pop(dispG, at('dispersal') + 0.08, end('dispersal') + 0.2, 760, 380);
  d.pop(w4G, at('fourways') + 0.06, end('fourways') + 0.25, 765, 385);

  return t => {
    d.upd(t);
    op(lblM, P(t, at('parts') + 0.15, 0.35, pop));
    op(lblF, P(t, mid('parts', 0.48), 0.35, pop));
    op(insCol, P(t, at('insect') + 0.08, 0.35, linear));
    op(wndCol, P(t, at('wind') + 0.08, 0.35, linear));
    const pPol = P(t, at('pollfert') + 0.12, 1.1, ease);
    polArr.set(pPol);
    attr(polDot, 'cx', lerp(-228, -104, pPol));
    attr(polDot, 'cy', -24 - Math.sin(pPol * Math.PI) * 32);
    const pTubeProg = P(t, mid('pollfert', 0.42), 1.4, ease);
    attr(pTube, 'stroke-dashoffset', 1 - pTubeProg);
    op(fuseStar, P(t, mid('pollfert', 0.78), 0.3, pop));
    fuseStar.upd(S.reduce ? 0 : t);
    op(m1, P(t, mid('fruit', 0.12), 0.35, pop));
    op(m2, P(t, mid('fruit', 0.52), 0.35, pop));
    w4.forEach((c, i) => op(c, P(t, mid('fourways', 0.06 + i * 0.2), 0.3, pop)));
  };
});
