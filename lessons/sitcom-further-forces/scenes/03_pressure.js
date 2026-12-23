/* Scene 3: Pressure in solids, liquids & gases.
   Hiker Boots vs Snowshoes discovery & calculation (600 N: 15 000 Pa vs 2500 Pa) ->
   Solid Pressure P = F/A (high vs low examples + x2 shoes / x4 tyres check) ->
   Brick unit conversion worked example (36 N, 120 cm^2 -> 0.30 N/cm^2 -> 3000 Pa; 1 m^2 = 10 000 cm^2!) ->
   SHOWPIECE Spouting Water Tank & Marina Barrage Dam (depth, density, all directions, width cancels) ->
   SHOWPIECE Animated Gas Particle Collisions Box (higher T & smaller V raise pressure) ->
   Atmospheric pressure altitude gauge (101 000 Pa -> 11 km cabin) & collapsing juice carton. */
scene('pressure', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Hiker Boots vs Snowshoes ('snow') */
  const snowPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, snowPanel);
  T(snowPanel, 0, -180, 'SAME 600 N HIKER: BOOTS vs SNOWSHOES (P = F ÷ A)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Hiking Boots
  E('rect', { x: -326, y: -144, width: 310, height: 274, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, snowPanel);
  T(snowPanel, -171, -112, 'Hiking Boots (Small A)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ep8ForceArrow(snowPanel, -171, -92, -171, -46, '#FF6B6B', 5);
  T(snowPanel, -120, -68, '600 N', { size: 17, weight: 800, fill: '#FFE45C', font: FB });
  E('rect', { x: -206, y: -42, width: 70, height: 26, rx: 6, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2.5 }, snowPanel);
  E('line', { x1: -292, y1: -14, x2: -50, y2: -14, stroke: '#E2E8F0', 'stroke-width': 3 }, snowPanel);
  T(snowPanel, -171, 20, 'Total area = **0.04 m²**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(snowPanel, -171, 56, 'P = 600 ÷ 0.04', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const pBoot = ep8Pill(snowPanel, '15 000 Pa (SINKS!)', { size: 19, stroke: '#FF6B6B', color: '#FF6B6B' }); tr(pBoot, -171, 98);

  // Right: Wide Snowshoes
  E('rect', { x: 16, y: -144, width: 310, height: 274, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, snowPanel);
  T(snowPanel, 171, -112, 'Snowshoes (6× Area!)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  ep8ForceArrow(snowPanel, 171, -92, 171, -46, '#56D69B', 5);
  T(snowPanel, 222, -68, '600 N', { size: 17, weight: 800, fill: '#FFE45C', font: FB });
  E('rect', { x: 76, y: -38, width: 190, height: 22, rx: 10, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 2.5 }, snowPanel);
  E('line', { x1: 50, y1: -14, x2: 292, y2: -14, stroke: '#E2E8F0', 'stroke-width': 3 }, snowPanel);
  T(snowPanel, 171, 20, 'Total area = **0.24 m²**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(snowPanel, 171, 56, 'P = 600 ÷ 0.24', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const pShoe = ep8Pill(snowPanel, '2500 Pa (GLIDES!)', { size: 19, stroke: '#56D69B', color: '#56D69B' }); tr(pShoe, 171, 98);

  E('rect', { x: -326, y: 146, width: 652, height: 54, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, snowPanel);
  T(snowPanel, 0, 180, '6× larger contact area → cuts pressure to **one-sixth** (same weight)!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Solid Pressure Formula & Examples ('solid') */
  const solidPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, solidPanel);
  T(solidPanel, 0, -180, 'PRESSURE IN SOLIDS:  P = F ÷ A', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(solidPanel, 0, -144, '1 pascal (Pa) = 1 N/m²   ·   or N/cm² if area is in cm²', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -326, y: -116, width: 310, height: 222, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, solidPanel);
  T(solidPanel, -171, -82, 'HIGH PRESSURE (Small A)', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(solidPanel, -171, -40, 'Sharp knives & pins\nNails & thumbtacks\nIce skate blades\nFootball boot studs', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 32 });

  E('rect', { x: 16, y: -116, width: 310, height: 222, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, solidPanel);
  T(solidPanel, 171, -82, 'LOW PRESSURE (Large A)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(solidPanel, 171, -40, 'Wide snowshoes\nBulldozer caterpillar tracks\nBroad camel feet\nThick rucksack straps', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 32 });

  E('rect', { x: -326, y: 126, width: 652, height: 70, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, solidPanel);
  T(solidPanel, 0, 158, 'EXAM CHECK: Given ONE shoe or ONE car tyre?', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(solidPanel, 0, 184, 'Multiply area by **2** (both feet) or **4** (all four tyres) FIRST!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 3. Brick Conversion Worked Example ('brick') */
  const brickSteps = sci9Steps(d.fg, 'BRICK CONVERSION: 36 N ON 15 cm × 8 cm', [
    ['AREA', 'Contact area = **15 × 8 = 120 cm²**'],
    ['N/cm²', 'Pressure = **36 ÷ 120 = 0.30 N/cm²**'],
    ['TO m²', '1 m² = **10 000 cm²** → **120 ÷ 10 000 = 0.012 m²**'],
    ['PASCALS', 'P = **36 ÷ 0.012 = 3000 Pa**  (NEVER ÷ 100!)'],
  ], { w: 720, stroke: SCI9.gold });

  /* 4. SHOWPIECE: Spouting Water Tank & Marina Barrage Dam ('liquid') */
  const liqPanel = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.accent, 'stroke-width': 4 }, liqPanel);
  T(liqPanel, 0, -184, 'LIQUID PRESSURE: DEPTH, DENSITY & ALL DIRECTIONS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Spouting water tank
  E('rect', { x: -332, y: -152, width: 324, height: 296, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2.5 }, liqPanel);
  T(liqPanel, -170, -124, 'Spouting Bottle Test', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: -306, y: -96, width: 92, height: 210, fill: 'rgba(56,189,248,0.34)', stroke: '#E2E8F0', 'stroke-width': 3 }, liqPanel);
  // 3 animated water jets shooting further with depth
  const jet1 = E('path', { d: 'M-214,-56 Q-164.5,-56 -115,114', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, liqPanel);
  const jet2 = E('path', { d: 'M-214,6 Q-151,6 -88,114', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.2, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, liqPanel);
  const jet3 = E('path', { d: 'M-214,68 Q-162,68 -110,114', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 5.2, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, liqPanel);
  T(liqPanel, -148, -62, 'Low P', { size: 15, weight: 800, fill: '#94A3B8', font: FB });
  T(liqPanel, -102, 44, 'HIGHEST P!\nfastest jet', { size: 16, weight: 800, fill: '#FF6B6B', font: FB, lh: 19 });
  E('line', { x1: -316, y1: 114, x2: -22, y2: 114, stroke: '#94A3B8', 'stroke-width': 3 }, liqPanel);

  // Right half: Marina Barrage / Dam Wall cross-section
  E('rect', { x: 8, y: -152, width: 324, height: 296, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#56D69B', 'stroke-width': 2.5 }, liqPanel);
  T(liqPanel, 170, -124, 'Reservoir Dam Walls', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Reservoir water
  E('rect', { x: 26, y: -88, width: 120, height: 196, fill: 'rgba(56,189,248,0.32)' }, liqPanel);
  // Sloped thick-base concrete dam wall
  E('polygon', { points: '146,-96 184,-96 254,108 146,108', fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 3 }, liqPanel);
  ep8ForceArrow(liqPanel, 94, -56, 144, -56, '#7DD3FC', 3.5);
  ep8ForceArrow(liqPanel, 66, 8, 144, 8, '#38BDF8', 4.5);
  ep8ForceArrow(liqPanel, 34, 72, 144, 72, '#FF6B6B', 5.5);
  T(liqPanel, 240, -28, 'Thin top', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(liqPanel, 272, 74, 'THICK\nBASE!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });

  E('rect', { x: -332, y: 158, width: 664, height: 48, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.2 }, liqPanel);
  T(liqPanel, 0, 189, 'Depends ONLY on **depth** & **density** (acts in all directions · width cancels!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. SHOWPIECE: Animated Gas Particle Collisions ('gas') */
  const gasPanel = G(d.fg);
  E('rect', { x: -360, y: -222, width: 720, height: 444, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.violet, 'stroke-width': 4 }, gasPanel);
  T(gasPanel, 0, -180, 'GAS PRESSURE = PARTICLE COLLISIONS WITH WALLS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Live bouncing gas box on left
  const gBox = particleBox(gasPanel, 260, 224, { n: 22, r: 9, color: '#38BDF8', dark: '#0369A1', state: 'gas', seed: 88 });
  tr(gBox, -322, -134);
  const pGauge = meter(gasPanel, { w: 260, h: 24, color: '#FF6B6B', label: 'Pressure gauge', labelSize: 18, labelFill: '#FFE45C' });
  tr(pGauge, -322, 146);

  // Two causes on right
  E('rect', { x: -24, y: -140, width: 350, height: 140, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, gasPanel);
  T(gasPanel, 151, -104, '1. HIGHER TEMPERATURE', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gasPanel, 151, -66, 'Particles move **faster**\nHit walls **more often & harder**\n→ Pressure **increases**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 26 });

  E('rect', { x: -24, y: 20, width: 350, height: 152, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, gasPanel);
  T(gasPanel, 151, 56, '2. SMALLER VOLUME / MORE GAS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gasPanel, 151, 94, 'More particles per unit volume\n**More frequent wall collisions**\n→ Pressure **increases**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 26 });

  /* 6. Atmospheric Pressure & Collapsing Carton ('atmo') */
  const atmoCard = sci9Card(d.fg, '**ATMOSPHERIC PRESSURE (FROM THE WEIGHT OF AIR)**\nSea level: ~**101 000 Pa** (**101 kPa**)\nHigher **altitude** → less air above & lower density → pressure **drops**!\n\n**11 km Aircraft Cabins:** sealed & pressurised (outside < ¼ sea level)!\n**Collapsed Juice Carton:** sucking removes inside air → higher **external atmospheric pressure** pushes walls inward!', {
    w: 700, size: 21.5, stroke: SCI9.emerald, boldFill: '#FFE45C', tab: 'ATMOSPHERE & ALTITUDE', tabCol: '#15803D',
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('solid') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('brick') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('liquid') - 0.05, { set: 'stage', cast: { spark: { x: 190, y: 470, s: 0.92, mood: 'happy' } } })
    .shot(at('gas') - 0.05, { set: 'stage', cast: { beaker: { x: 190, y: 470, s: 0.92, mood: 'smug' } } })
    .shot(at('atmo') - 0.05, { set: 'room', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(snowPanel, at('snow') + 0.05, end('snow') + 0.2, 780, 385);
  d.pop(solidPanel, at('solid') + 0.05, end('solid') + 0.2, 780, 385);
  d.pop(brickSteps, at('brick') + 0.05, end('brick') + 0.2, 780, 380);
  d.pop(liqPanel, at('liquid') + 0.05, end('liquid') + 0.2, 785, 385);
  d.pop(gasPanel, at('gas') + 0.05, end('gas') + 0.2, 785, 385);
  d.pop(atmoCard, at('atmo') + 0.05, end('atmo') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    brickSteps.step(
      P(t, mid('brick', 0.08), 0.22, linear) +
      P(t, mid('brick', 0.28), 0.22, linear) +
      P(t, mid('brick', 0.54), 0.22, linear) +
      P(t, mid('brick', 0.78), 0.22, linear)
    );
    if (t >= at('liquid') && t <= end('liquid') + 0.3) {
      attr(jet1, 'stroke-dashoffset', (1 - P(t, mid('liquid', 0.14), 0.6, easeOut)).toFixed(4));
      attr(jet2, 'stroke-dashoffset', (1 - P(t, mid('liquid', 0.28), 0.6, easeOut)).toFixed(4));
      attr(jet3, 'stroke-dashoffset', (1 - P(t, mid('liquid', 0.42), 0.6, easeOut)).toFixed(4));
    }
    if (t >= at('gas') && t <= end('gas') + 0.3) {
      const heatP = P(t, mid('gas', 0.28), 2.5, linear);
      gBox.set('gas', S.reduce ? 0 : t, 0.25 + 0.72 * heatP);
      pGauge.set(0.30 + 0.62 * heatP);
    }
  };
});
