/* Scene 1: Energy stores, pathways & conservation.
   Slingshot discovery -> SHOWPIECE 8 Energy Stores grid (Kids Get Extra Treats Causing Nasty Messy Explosions) ->
   4 Transfer Pathways (M-E-H-R) vs stores -> Box-and-Arrow Check & Joules (kJ, MJ) ->
   Law of Conservation of Energy & Dissipation -> SHOWPIECE Electric Winch 200 J diagram (140 J + 60 J) ->
   Toy Car worked example (200 - 75 = 125 J) -> Ideal Closed System Falling Ball (180 - 65 = 115 J) ->
   Slingshot & slowing pendulum conservation wrap. */
scene('stores', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Slingshot Pebble Discovery ('sling') */
  const slingPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, slingPanel);
  T(slingPanel, 0, -176, 'DISCOVERY: DID THE SLINGSHOT ENERGY VANISH?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sand bed at bottom-right
  E('path', { d: 'M80,104 Q195,84 315,104 L315,134 L80,134 Z', fill: '#B45309', stroke: '#F59E0B', 'stroke-width': 2.5 }, slingPanel);
  T(slingPanel, 198, 124, 'Sand pit', { size: 16, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB });
  // Slingshot fork on left
  E('path', { d: 'M-250,126 L-250,62 M-250,62 L-274,26 M-250,62 L-226,26', fill: 'none', stroke: '#D97706', 'stroke-width': 8, 'stroke-linecap': 'round' }, slingPanel);
  const band = E('path', { d: 'M-274,26 L-295,62 L-226,26', fill: 'none', stroke: '#F06A8A', 'stroke-width': 4 }, slingPanel);
  // Trajectory arc
  E('path', { d: 'M-250,26 Q-30,-150 190,94', fill: 'none', stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 3, 'stroke-dasharray': '7 6' }, slingPanel);
  const pebble = E('circle', { cx: -250, cy: 26, r: 12, fill: ball('#94A3B8', '#334155'), stroke: '#FFFFFF', 'stroke-width': 2 }, slingPanel);
  const sandHeat = heatWaves(slingPanel, { n: 3, h: 42, spacing: 18, color: '#FF8A3D', width: 4 });
  tr(sandHeat, 190, 92);
  // Stage labels along path
  T(slingPanel, -250, 152, 'Elastic store', { size: 17, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(slingPanel, -125, -44, 'Kinetic', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(slingPanel, -25, -108, 'GPE (top)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(slingPanel, 195, 160, 'Thermal store (sand + air)', { size: 17, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  const slingAns = ep7Pill(slingPanel, 'NO! Energy only moved stores — ending as thermal!', { size: 20, stroke: '#56D69B', color: '#56D69B' });
  tr(slingAns, 0, 192);

  /* 2. SHOWPIECE: 8 Energy Stores Grid ('eight') */
  const storesPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, storesPanel);
  T(storesPanel, 0, -182, 'THE 8 ENERGY STORES (WHERE ENERGY IS KEPT)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const STORES = [
    ['K  Kinetic', 'Moving cyclist', '#38BDF8'],
    ['G  Gravitational', 'Water behind dam', '#56D69B'],
    ['E  Elastic', 'Stretched spring', '#F06A8A'],
    ['T  Thermal', 'Hot kopi · warm air', '#FF8A3D'],
    ['C  Chemical', 'Fuels · food · battery', '#F5B731'],
    ['N  Nuclear', 'Atomic nuclei · Sun', '#A78BFA'],
    ['M  Magnetic', 'Magnetic poles', '#FB7185'],
    ['E  Electrostatic', 'Charged balloon', '#2DD4BF'],
  ];
  const storeTiles = STORES.map(([nm, ex, col], i) => {
    const g = G(storesPanel);
    const colIdx = i % 4, rowIdx = Math.floor(i / 4);
    const cx = -246 + colIdx * 164, cy = -92 + rowIdx * 136;
    E('rect', { x: cx - 75, y: cy - 52, width: 150, height: 108, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, cx, cy - 12, nm, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, cy + 26, ex, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });
  E('rect', { x: -332, y: 126, width: 664, height: 76, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: SCI9.gold, 'stroke-width': 2.5 }, storesPanel);
  T(storesPanel, 0, 156, 'MEMORY HOOK:', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(storesPanel, 0, 186, '**K**ids **G**et **E**xtra **T**reats **C**ausing **N**asty **M**essy **E**xplosions', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 3. 4 Transfer Pathways ('four') */
  const pathPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, pathPanel);
  T(pathPanel, 0, -182, 'THE 4 TRANSFER PATHWAYS — M-E-H-R (NOT STORES!)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const PATHS = [
    ['M  Mechanical working', 'Force moves an object through a distance (gravity, friction)', '#38BDF8'],
    ['E  Electrical working', 'Electric current does work in a circuit (battery → motor)', '#F5B731'],
    ['H  Heating', 'Hotter → colder by conduction, convection or IR radiation', '#FF8A3D'],
    ['R  Radiation (waves)', 'Carried by waves such as light (sunlight) or sound (drum)', '#A78BFA'],
  ];
  const pathRows = PATHS.map(([nm, desc, col], i) => {
    const g = G(pathPanel), y = -132 + i * 68;
    E('rect', { x: -324, y, width: 648, height: 56, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, g);
    arrow(g, -304, y + 28, -258, y + 28, { color: col, width: 5, head: 12 });
    T(g, -244, y + 24, nm, { size: 18.5, weight: 800, fill: col });
    T(g, -244, y + 46, desc, { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });
    return g;
  });
  E('rect', { x: -324, y: 146, width: 648, height: 58, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, pathPanel);
  T(pathPanel, 0, 182, '✗  NEVER list **light**, **sound**, or **electricity** as energy stores!', { size: 19, weight: 800, anchor: 'middle', fill: '#FECACA', boldFill: '#FFE45C', font: FB });

  /* 4. Box-and-Arrow Check & Joules ('units') */
  const unitPanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, unitPanel);
  T(unitPanel, 0, -164, 'BOX-AND-ARROW CHECK  &  ENERGY UNITS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const b1 = ep7StoreBox(unitPanel, 'STORE BOX', 'State: height, speed, fuel', 'Before', { w: 210, h: 108, col: '#56D69B' }); tr(b1, -210, -56);
  arrow(unitPanel, -95, -56, 95, -56, { color: '#FFE45C', width: 6, head: 16 });
  T(unitPanel, 0, -78, 'PATHWAY ARROW', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(unitPanel, 0, -28, 'Action: force, current,\nheating, light/sound', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });
  const b2 = ep7StoreBox(unitPanel, 'STORE BOX', 'State: warmer, moving', 'After', { w: 210, h: 108, col: '#38BDF8' }); tr(b2, 210, -56);

  // Unit conversions strip
  const uBoxes = [
    ['SI Unit', 'joule (J)', '#56D69B'],
    ['Kilojoule', '1 kJ = 1000 J', '#38BDF8'],
    ['Megajoule', '1 MJ = 1 000 000 J', '#F5B731'],
  ];
  uBoxes.forEach(([k, v, col], i) => {
    const cx = -216 + i * 216;
    E('rect', { x: cx - 98, y: 58, width: 196, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, unitPanel);
    T(unitPanel, cx, 98, k, { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(unitPanel, cx, 142, v, { size: 20, weight: 800, anchor: 'middle', fill: col });
  });

  /* 5. Law of Conservation & Dissipation ('law') */
  const lawCard = sci9Card(d.fg, '**LAW OF CONSERVATION OF ENERGY**\nEnergy cannot be created or destroyed — only transferred usefully, stored, or **dissipated**.\n\nIn a closed system: **E before = E after**\n**Dissipation** = spreading thinly into the **thermal store of the surroundings** (never write lost!).', {
    w: 710, size: 24, stroke: SCI9.accent, boldFill: '#FFE45C', tab: 'CORE PHYSICS LAW', tabCol: '#0F766E',
  });

  /* 6. SHOWPIECE: Electric Winch Conservation Diagram ('winch') */
  const winchPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, winchPanel);
  T(winchPanel, 0, -182, 'CONSERVATION IN ACTION: ELECTRIC WINCH (200 J)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wStart = ep7StoreBox(winchPanel, 'Chemical Store', '(Battery)', '200 J', { w: 170, h: 112, col: '#38BDF8' }); tr(wStart, -242, -16);
  const wArr1 = arrow(winchPanel, -152, -16, -84, -16, { color: '#FFE45C', width: 5, head: 13 });
  T(winchPanel, -118, -36, 'Electrical', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(winchPanel, -118, 10, 'working', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -78, y: -62, width: 120, height: 92, rx: 14, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, winchPanel);
  T(winchPanel, -18, -22, 'Motor &', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(winchPanel, -18, 8, 'Winch', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const wArrUp = arrow(winchPanel, 46, -34, 140, -84, { color: '#56D69B', width: 5.5, head: 14 });
  T(winchPanel, 82, -96, 'Mechanical', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const wGood = ep7StoreBox(winchPanel, 'GPE Store', '(Useful crate lift)', '140 J', { w: 184, h: 102, col: '#56D69B' }); tr(wGood, 244, -94);

  const wArrDn = arrow(winchPanel, 46, 2, 140, 52, { color: '#FF6B6B', width: 4.5, head: 13 });
  T(winchPanel, 76, 68, 'Heating &\nsound', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 16 });
  const wBad = ep7StoreBox(winchPanel, 'Thermal Store', '(Surroundings)', '60 J', { w: 184, h: 102, col: '#FF6B6B' }); tr(wBad, 244, 62);

  E('rect', { x: -316, y: 142, width: 632, height: 56, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, winchPanel);
  T(winchPanel, 0, 178, 'Total Input (200 J) = Useful (140 J) + Dissipated (60 J)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* 7. Toy Car Worked Example ('toycar') */
  const toySteps = sci9Steps(d.fg, 'WORKED EXAMPLE: BATTERY-POWERED TOY CAR', [
    ['START', '**Chemical store** of battery = **200 J**'],
    ['PATHWAYS', '**Electrical** → motor → **mechanical working**'],
    ['USEFUL', '**Kinetic store** of moving car = **75 J**'],
    ['DISSIPATED', '**200 − 75 = 125 J** → thermal surroundings!'],
  ], { w: 720, stroke: SCI9.sky });

  /* 8. Falling Ball Closed System ('ball') */
  const ballPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, ballPanel);
  T(ballPanel, 0, -172, 'IDEAL CLOSED SYSTEM: FALLING 2.0 kg BALL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ballPanel, 0, -140, 'Negligible air resistance → zero dissipation → total stays 180 J!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Vertical drop tower on left
  E('rect', { x: -290, y: -102, width: 108, height: 270, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2.5 }, ballPanel);
  E('line', { x1: -290, y1: -80, x2: -182, y2: -80, stroke: '#56D69B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, ballPanel);
  E('line', { x1: -290, y1: 68, x2: -182, y2: 68, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, ballPanel);
  const fBall = E('circle', { cx: -236, cy: -80, r: 18, fill: ball('#FFE45C', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, ballPanel);
  T(ballPanel, -236, -108, 'Top: 180 J GPE', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(ballPanel, -236, 152, 'Lower: 65 J GPE', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // Energy bars + calculation on right
  T(ballPanel, -134, -84, 'Gravitational Potential (GPE):', { size: 18, weight: 800, fill: '#56D69B', font: FB });
  const mGpe = meter(ballPanel, { w: 360, h: 30, color: '#56D69B' }); tr(mGpe, -134, -68);
  const gpeLbl = T(ballPanel, 314, -46, '180 J', { size: 20, weight: 800, anchor: 'end', fill: '#56D69B' });

  T(ballPanel, -134, 4, 'Kinetic Store (Eₖ):', { size: 18, weight: 800, fill: '#38BDF8', font: FB });
  const mKe = meter(ballPanel, { w: 360, h: 30, color: '#38BDF8' }); tr(mKe, -134, 20);
  const keLbl = T(ballPanel, 314, 42, '0 J', { size: 20, weight: 800, anchor: 'end', fill: '#38BDF8' });

  E('rect', { x: -134, y: 84, width: 446, height: 92, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ballPanel);
  T(ballPanel, 89, 122, 'Eₖ = 180 J − 65 J = 115 J', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ballPanel, 89, 156, 'Check: 65 J + 115 J = 180 J conserved!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 9. Pendulum Wrap ('pendulum') */
  const pendPanel = sci9Card(d.fg, '**SLINGSHOT PEBBLE & CLASSROOM PENDULUM**\nNeither violates conservation when it slows and stops!\n\nFriction & air resistance steadily transfer kinetic energy into the **thermal store of the sand, pivot & surrounding air**.', {
    w: 700, size: 25, stroke: SCI9.emerald, boldFill: '#FFE45C', tab: 'EVERY JOULE ACCOUNTED FOR', tabCol: '#15803D',
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('eight') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('four') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('units') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('law') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'neutral' } } })
    .shot(at('winch') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('toycar') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('ball') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('pendulum') - 0.05, { set: 'room', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(slingPanel, at('sling') + 0.05, end('sling') + 0.2, 780, 385);
  d.pop(storesPanel, at('eight') + 0.05, end('eight') + 0.2, 780, 385);
  d.pop(pathPanel, at('four') + 0.05, end('four') + 0.2, 780, 385);
  d.pop(unitPanel, at('units') + 0.05, end('units') + 0.2, 780, 385);
  d.pop(lawCard, at('law') + 0.05, end('law') + 0.2, 780, 375);
  d.pop(winchPanel, at('winch') + 0.05, end('winch') + 0.2, 780, 385);
  d.pop(toySteps, at('toycar') + 0.05, end('toycar') + 0.2, 780, 380);
  d.pop(ballPanel, at('ball') + 0.05, end('ball') + 0.2, 780, 385);
  d.pop(pendPanel, at('pendulum') + 0.05, end('pendulum') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    // 1. Slingshot pebble motion
    if (t >= at('sling') && t <= end('sling') + 0.3) {
      const f = P(t, mid('sling', 0.1), Math.max(1.2, (end('sling') - at('sling')) * 0.55), ease);
      const bx = (1 - f) * (1 - f) * (-250) + 2 * (1 - f) * f * (-30) + f * f * 190;
      const by = (1 - f) * (1 - f) * 26 + 2 * (1 - f) * f * (-150) + f * f * 94;
      attr(pebble, 'cx', bx); attr(pebble, 'cy', by);
      const pull = clamp(1 - f * 5);
      attr(band, 'd', `M-274,26 L${(-250 - pull * 45).toFixed(1)},${(26 + pull * 36).toFixed(1)} L-226,26`);
      op(sandHeat, P(t, mid('sling', 0.65), 0.3, linear));
      sandHeat.upd(t);
      op(slingAns, P(t, mid('sling', 0.72), 0.3, pop));
    }
    // 2. 8 Stores cascade
    if (t >= at('eight') && t <= end('eight') + 0.3) {
      storeTiles.forEach((g, i) => op(g, P(t, mid('eight', 0.08 + i * 0.07), 0.22, pop)));
    }
    // 3. 4 Pathways cascade
    if (t >= at('four') && t <= end('four') + 0.3) {
      pathRows.forEach((g, i) => op(g, P(t, mid('four', 0.08 + i * 0.13), 0.24, pop)));
    }
    // 6. Winch arrows progressive draw
    if (t >= at('winch') && t <= end('winch') + 0.3) {
      wArr1.set(P(t, mid('winch', 0.14), 0.4, easeOut));
      wArrUp.set(P(t, mid('winch', 0.36), 0.4, easeOut));
      wArrDn.set(P(t, mid('winch', 0.54), 0.4, easeOut));
    }
    // 7. Toy car steps
    toySteps.step(
      P(t, mid('toycar', 0.06), 0.20, linear) +
      P(t, mid('toycar', 0.22), 0.20, linear) +
      P(t, mid('toycar', 0.38), 0.20, linear) +
      P(t, mid('toycar', 0.54), 0.20, linear)
    );
    // 8. Falling ball animation
    if (t >= at('ball') && t <= end('ball') + 0.3) {
      const f = P(t, mid('ball', 0.28), 1.4, ease);
      attr(fBall, 'cy', lerp(-80, 68, f));
      const gpe = Math.round(lerp(180, 65, f));
      const ke = 180 - gpe;
      mGpe.set(gpe / 180);
      mKe.set(ke / 180);
      setText(gpeLbl, gpe + ' J');
      setText(keLbl, ke + ' J');
    }
  };
});
