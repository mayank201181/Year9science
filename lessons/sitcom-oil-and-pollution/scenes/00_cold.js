/* Scene 0: Cold open (no card).
   Lab S2 chemistry showcase chaos: Neel pours raw crude oil into a model car, logs ethanol as a hydrocarbon,
   claims boiling pentane snaps C-C bonds -> Beaker confessional busts all three ->
   Neel unveils an upside-down fractionating column (cool bottom, hot top), calls bromine water "clear",
   and claims catalytic converters stop global warming -> Spark busts those ->
   Helix connects Jurong Island & climate -> Ms Wong lays out the 5-part roadmap ->
   BEAKER BREAKERS Episode 6 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('title', sci9Title(d.bg, 'Episode 6: The Refinery Ruckus'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* Opening location pill + miniature Jurong Island fractionating tower preview */
  const loc = ep6Pill(d.fg, 'Lab S2 · Year 9 Science · Singapore', { size: 25, stroke: SCI9.accent });
  const prevTower = ep6TowerMini(d.fg, 1.35, false);

  /* Neel's Showcase Board 1 ('neel1'): Raw crude oil in car, Ethanol "hydrocarbon", Boiling snaps C-C */
  const board1 = ep6Panel(d.fg, 600, 330, '#EF4444');
  const b1Tab = chip(board1, "NEEL'S REFINERY SHOWCASE", { size: 20, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(b1Tab, -300 + 26 + b1Tab.w / 2, -165, 1, -2);

  // Tile 1: Raw crude oil in toy car
  E('rect', { x: -276, y: -120, width: 174, height: 228, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F87171', 'stroke-width': 2.5 }, board1);
  const oilD = ep6Drop(board1, 1.0, '#0F172A', '#94A3B8'); tr(oilD, -189, -58);
  E('rect', { x: -222, y: -12, width: 66, height: 24, rx: 7, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2 }, board1);
  E('circle', { cx: -206, cy: 14, r: 7, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2 }, board1);
  E('circle', { cx: -172, cy: 14, r: 7, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2 }, board1);
  T(board1, -189, 44, 'Raw Crude Oil', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(board1, -189, 68, 'Clogs injectors!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const x1 = cross(board1, 13, '#EF4444'); tr(x1, -189, 92);

  // Tile 2: Ethanol logged as "hydrocarbon"
  E('rect', { x: -87, y: -120, width: 174, height: 228, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F87171', 'stroke-width': 2.5 }, board1);
  E('rect', { x: -62, y: -88, width: 124, height: 64, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#FCA5A5', 'stroke-width': 2 }, board1);
  T(board1, 0, -52, 'C₂H₅OH', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(board1, 0, -30, 'Has OXYGEN!', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(board1, 0, 44, 'Ethanol', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(board1, 0, 68, 'Not C & H ONLY!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const x2 = cross(board1, 13, '#EF4444'); tr(x2, 0, 92);

  // Tile 3: Boiling snaps C-C covalent bonds
  E('rect', { x: 102, y: -120, width: 174, height: 228, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F87171', 'stroke-width': 2.5 }, board1);
  E('circle', { cx: 154, cy: -52, r: 15, fill: ball('#38BDF8', '#0369A1') }, board1);
  T(board1, 154, -47, 'C', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: 224, cy: -52, r: 15, fill: ball('#38BDF8', '#0369A1') }, board1);
  T(board1, 224, -47, 'C', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('path', { d: 'M174,-52 L185,-52 M193,-64 L189,-40 M197,-52 L205,-52', stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, board1);
  T(board1, 189, 44, 'Boiling Pentane', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(board1, 189, 68, 'Snaps C–C bonds?!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const x3 = cross(board1, 13, '#EF4444'); tr(x3, 189, 92);

  /* Beaker confessional card + REFINERY ALERT stamp ('beaker1') */
  const beakerCard = sci9Card(d.fg, '**THREE CHEMISTRY BLUNDERS!**\n• Raw crude oil **clogs injectors** — must be separated!\n• Hydrocarbons = hydrogen & carbon **ONLY** (no O!)\n• Boiling overcomes **intermolecular forces**, not C–C!', {
    w: 660, size: 24, stroke: SCI9.violet, boldFill: '#FFE45C', tab: 'BEAKER CHECK', tabCol: '#6D28D9',
  });
  const stampAlert = sci9Stamp(d.fg, 'REFINERY ALERT!', '#EF4444');

  /* Neel's Showcase Board 2 ('neel2'): Upside-down tower + "clear" bromine + cat converter stops warming */
  const board2 = ep6Panel(d.fg, 630, 330, '#F59E0B');
  const b2Tab = chip(board2, 'WAIT — IT GETS WORSE!', { size: 20, fill: '#B45309', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(b2Tab, -315 + 26 + b2Tab.w / 2, -165, 1, -2);

  // Left: Upside-down tower
  E('rect', { x: -292, y: -120, width: 186, height: 228, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F59E0B', 'stroke-width': 2.5 }, board2);
  const badTow = ep6TowerMini(board2, 0.85, true); tr(badTow, -206, -34);
  T(board2, -142, -70, 'HOT?', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(board2, -142, 4, 'COOL?', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(board2, -199, 52, 'Upside-Down', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(board2, -199, 76, '✗ Hot is at BOTTOM!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Middle: Bromine water "clear"
  E('rect', { x: -93, y: -120, width: 186, height: 228, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F59E0B', 'stroke-width': 2.5 }, board2);
  const badTube = testTube(board2, 40, 108, { level: 0.55, liquid: '#FB923C' }); tr(badTube, 0, -42);
  T(board2, 0, 52, 'Turns "clear"?!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(board2, 0, 76, '✗ Say COLOURLESS!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Catalytic converter sticker
  E('rect', { x: 106, y: -120, width: 186, height: 228, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F59E0B', 'stroke-width': 2.5 }, board2);
  E('rect', { x: 124, y: -90, width: 150, height: 84, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2 }, board2);
  T(board2, 199, -56, 'Catalytic', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(board2, 199, -34, 'Converter =', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A' });
  T(board2, 199, -14, '0 Warming?!', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(board2, 199, 52, 'Still Emits CO₂!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(board2, 199, 76, '✗ Greenhouse gas!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* Spark confessional card ('spark1') */
  const sparkCard = sci9Card(d.fg, '**TRIPLE CORRECTION!**\n• Column is **HOT bottom (~350 °C) → COOL top (~25 °C)**\n• Alkenes turn orange bromine water **COLOURLESS**\n• Catalytic converters cut CO & NOₓ, still emit **CO₂**!', {
    w: 670, size: 24, stroke: SCI9.gold, boldFill: '#FFE45C', tab: 'LAB RULES', tabCol: '#B45309',
  });

  /* Helix Jurong Island card ('helix1') */
  const helixCard = sci9Card(d.fg, '**SINGAPORE STRAIT → JURONG ISLAND**\n• Silver fractionating towers supply **Changi jet fuel**,\n  petrol, diesel, road bitumen & **plastics**\n• Burning fuels impacts **air quality, lakes & climate**!', {
    w: 660, size: 24, stroke: SCI9.emerald, boldFill: '#56D69B', tab: 'REAL WORLD', tabCol: '#15803D',
  });

  /* Ms Wong roadmap card ('wong1') */
  const roadmap = sci9Card(d.fg, '**EPISODE 6 ROADMAP — LAB S2**\n1. Crude Oil & Alkanes   2. Fractional Distillation\n3. Cracking & Bromine Water   4. Combustion (C–H–O)\n5. Acid Rain, Greenhouse Effect & Clean Solutions', {
    w: 710, size: 24, stroke: SCI9.accent, boldFill: '#FFE45C',
  });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('neel1') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'happy' }, beaker: { x: 1040, y: 465, s: 0.82, mood: 'shock' } } })
    .shot(at('beaker1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 430, s: 1.05, mood: 'shock' } } })
    .shot(at('neel2') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'smug' } } })
    .shot(at('spark1') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 430, s: 1.05, mood: 'annoyed' } } })
    .shot(at('helix1') - 0.05, { set: 'room', cast: { helix: { x: 210, y: 465, s: 0.94, mood: 'neutral' } } })
    .shot(at('wong1') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.95, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      neel:    { x: 200, y: 625, s: 0.45, mood: 'happy' },
      ms_wong: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      helix:   { x: 600, y: 625, s: 0.43, mood: 'happy' },
      beaker:  { x: 800, y: 625, s: 0.43, mood: 'smug' },
      spark:   { x: 1000, y: 625, s: 0.43, mood: 'happy' },
    } });

  d.lower('neel', at('neel1') + 0.1, 2.7);
  d.lower('beaker', at('beaker1') + 0.1, 2.7);
  d.lower('spark', at('spark1') + 0.1, 2.7);
  d.lower('helix', at('helix1') + 0.1, 2.7);
  d.lower('ms_wong', at('wong1') + 0.1, 2.7);
  d.shake(at('beaker1') + 0.06, 9);
  d.shake(at('spark1') + 0.06, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 640, 520);
  d.pop(prevTower, at('open') + 0.35, end('open') + 0.25, 645, 280);
  d.pop(board1, at('neel1') + 0.08, end('neel1') + 0.2, 650, 325);
  d.pop(beakerCard, at('beaker1') + 0.08, end('beaker1') + 0.2, 780, 295);
  d.pop(board2, at('neel2') + 0.08, end('neel2') + 0.2, 770, 340);
  d.pop(sparkCard, at('spark1') + 0.08, end('spark1') + 0.2, 780, 345);
  d.pop(helixCard, at('helix1') + 0.08, end('helix1') + 0.2, 775, 345);
  d.pop(roadmap, at('wong1') + 0.08, end('wong1') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    op(x1, P(t, mid('neel1', 0.25), 0.25, pop));
    op(x2, P(t, mid('neel1', 0.55), 0.25, pop));
    op(x3, P(t, mid('neel1', 0.80), 0.25, pop));

    const showSt = t >= mid('beaker1', 0.50) && t < end('beaker1') + 0.2;
    if (showSt) {
      tr(stampAlert, 780, 515);
      stampAlert.set(P(t, mid('beaker1', 0.50), 0.35, linear));
    } else op(stampAlert, 0);
  };
});
