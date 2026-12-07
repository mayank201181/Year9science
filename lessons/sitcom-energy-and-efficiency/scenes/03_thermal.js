/* Scene 3: Conduction, convection & infrared radiation.
   Steel vs Wood at 22°C discovery -> SHOWPIECE Conduction rod (vibrations + zipping free electrons) ->
   SHOWPIECE Live Convection Current Beaker + H-E-D-R-S -> "NEVER WRITE HEAT RISES" myth smasher + SG air-con vs UK radiator ->
   SHOWPIECE Infrared EM waves across vacuum -> Matt Black vs Shiny Silver surface comparison ->
   SHOWPIECE Vacuum Flask cross-section callout -> Cavity Wall Insulation savings (2400 W -> 1560 W saved -> 840 W). */
scene('thermal', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Steel vs Wood at 22°C ('touch') */
  const touchCmp = sci9Compare(d.fg,
    { title: 'STEEL LEG (22 °C)', col: SCI9.sky, body: 'Feels **icy cold**!\n\nPacked with **free electrons** → pulls thermal energy out of your **37 °C** hand rapidly.' },
    { title: 'WOODEN LEG (22 °C)', col: SCI9.gold, body: 'Feels **warm**!\n\n**Thermal insulator** → conducts thermal energy out of your hand very slowly.\n\n**Both are 22 °C!**' },
    { w: 720 }
  );

  /* 2. SHOWPIECE: Conduction in a Metal Rod ('cond') */
  const condPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, condPanel);
  T(condPanel, 0, -182, '1. CONDUCTION (MAINLY SOLIDS — SUPERFAST IN METALS)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Metal rod frame
  E('rect', { x: -308, y: -112, width: 616, height: 118, rx: 14, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, condPanel);
  const rodBurn = bunsen(condPanel, 0.72); tr(rodBurn, -264, 118); rodBurn.set('yellow');
  T(condPanel, -264, -124, 'HOT END', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(condPanel, 256, -124, 'COLD END', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // 2 rows x 9 lattice ions
  const ions = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 9; c++) {
      const bx = -264 + c * 66, by = -78 + r * 52;
      const hot = 1 - c / 8;
      const col = c < 3 ? '#FF6B6B' : (c < 6 ? '#F5B731' : '#38BDF8');
      const el = E('circle', { cx: bx, cy: by, r: 16, fill: ball(col, '#0F172A'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, condPanel);
      ions.push({ el, bx, by, hot, ph: c * 0.9 + r * 2.1 });
    }
  }
  // Free delocalised electrons darting left -> right
  const elecs = [];
  for (let i = 0; i < 6; i++) {
    const g = G(condPanel);
    E('circle', { r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 1.5 }, g);
    T(g, 0, 3.5, '−', { size: 13, weight: 800, anchor: 'middle', fill: '#0C1826' });
    elecs.push({ g, y: -96 + (i % 3) * 42, ph: i / 6, sp: 0.28 + (i % 2) * 0.08 });
  }
  E('rect', { x: -178, y: 24, width: 488, height: 170, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, condPanel);
  T(condPanel, 66, 62, '**Particles vibrate** & collide with neighbours.', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF8A3D', font: FB });
  T(condPanel, 66, 102, '**Metals:** **delocalised (free) electrons** zip fast\nthrough the lattice transferring kinetic energy!', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB, lh: 24 });
  T(condPanel, 66, 166, '**Insulators** (wood, plastic, glass, **air**): no free e⁻', { size: 17.5, weight: 700, anchor: 'middle', fill: '#94A3B8', boldFill: '#38BDF8', font: FB });

  /* 3. SHOWPIECE: Convection Current Beaker + H-E-D-R-S ('conv') */
  const convPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, convPanel);
  T(convPanel, 0, -182, '2. CONVECTION (FLUIDS: LIQUIDS & GASES ONLY)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Beaker on left
  const cBeak = beaker(convPanel, 224, 218, { level: 0.85, liquid: '#0E4A6B' }); tr(cBeak, -188, -14);
  E('rect', { x: -242, y: 102, width: 96, height: 18, rx: 6, fill: '#EF4444' }, convPanel);
  T(convPanel, -194, 144, 'Heat source', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Circulation arrows inside beaker
  arrow(convPanel, -220, 62, -220, -68, { color: '#FF6B6B', width: 5, head: 13 });
  arrow(convPanel, -152, -68, -152, 62, { color: '#38BDF8', width: 5, head: 13 });
  // Animated fluid packets looping around
  const fluidDots = [];
  for (let i = 0; i < 8; i++) {
    fluidDots.push({ el: E('circle', { r: 7.5, fill: '#FF8A3D', stroke: '#FFFFFF', 'stroke-width': 1.2 }, convPanel), ph: i / 8 });
  }
  T(convPanel, -258, -2, 'Warm\nrises', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 16 });
  T(convPanel, -114, -2, 'Cool\nsinks', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB, lh: 16 });

  // Right side: H-E-D-R-S 5-step chain
  const HEDRS = [
    ['H', 'Heated near source (more kinetic energy)', '#FF6B6B'],
    ['E', 'Expands as particles spread further apart', '#FF8A3D'],
    ['D', 'Density decreases (same mass, larger vol.)', '#F5B731'],
    ['R', 'Warm, less-dense fluid Rises', '#56D69B'],
    ['S', 'Cooler, denser fluid Sinks → current!', '#38BDF8'],
  ];
  const hedrsRows = HEDRS.map(([lt, tx, col], i) => {
    const g = G(convPanel), y = -134 + i * 58;
    E('rect', { x: -46, y, width: 374, height: 48, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, g);
    T(g, -22, y + 32, lt, { size: 23, weight: 800, anchor: 'middle', fill: col });
    T(g, 2, y + 30, tx, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });
  T(convPanel, 0, 188, 'Mnemonic: **H**ot **E**lephants **D**ance **R**ight **S**kyward  (NEVER in solids!)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. NEVER WRITE "HEAT RISES" + Singapore Air-Con vs UK Radiator ('myth') */
  const mythPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, mythPanel);
  T(mythPanel, 0, -172, 'EXAM TRAP: NEVER WRITE "HEAT RISES"!', { size: 23, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('rect', { x: -318, y: -140, width: 636, height: 68, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, mythPanel);
  T(mythPanel, 0, -108, 'Write: **Warm, LESS DENSE fluid rises**!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(mythPanel, 0, -82, '(Molecules keep the same mass — spacing increases!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left room: Singapore Air-Con HIGH
  E('rect', { x: -318, y: -50, width: 304, height: 226, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, mythPanel);
  T(mythPanel, -166, -18, 'Singapore Air-Con (HIGH)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: -242, y: -2, width: 152, height: 28, rx: 6, fill: '#E2E8F0', stroke: '#38BDF8', 'stroke-width': 2 }, mythPanel);
  T(mythPanel, -166, 17, 'AC UNIT', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  arrow(mythPanel, -166, 34, -166, 108, { color: '#38BDF8', width: 5, head: 13 });
  T(mythPanel, -166, 138, 'Cool, denser air **sinks**\nacross the whole room!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB, lh: 21 });

  // Right room: UK Radiator LOW
  E('rect', { x: 14, y: -50, width: 304, height: 226, rx: 14, fill: 'rgba(255,138,61,0.12)', stroke: '#FF8A3D', 'stroke-width': 2.5 }, mythPanel);
  T(mythPanel, 166, -18, 'UK Radiator (LOW)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  arrow(mythPanel, 166, 100, 166, 26, { color: '#FF8A3D', width: 5, head: 13 });
  E('rect', { x: 96, y: 108, width: 140, height: 26, rx: 6, fill: '#F8FAFC', stroke: '#FF8A3D', 'stroke-width': 2 }, mythPanel);
  T(mythPanel, 166, 126, 'RADIATOR', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(mythPanel, 166, 158, 'Warm, less-dense air **rises**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDBA74', font: FB });

  /* 5. SHOWPIECE: Infrared Radiation Across Vacuum ('ir') */
  const irPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, irPanel);
  T(irPanel, 0, -172, '3. INFRARED (IR) RADIATION — ELECTROMAGNETIC WAVES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const irSun = sun(irPanel, 46); tr(irSun, -242, -20);
  T(irPanel, -242, 66, 'SUN', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const irWaves = [0, 1, 2].map(i => {
    const w = sineWave(irPanel, { w: 300, amp: 12, wl: 60, color: '#FF6B6B', width: 4.5 });
    tr(w, -166, -64 + i * 44);
    return w;
  });
  T(irPanel, -16, -98, 'EMPTY SPACE (VACUUM — NO PARTICLES)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('circle', { cx: 226, cy: -20, r: 54, fill: ball('#38BDF8', '#1D4ED8'), stroke: '#56D69B', 'stroke-width': 3 }, irPanel);
  T(irPanel, 226, -12, 'EARTH', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -318, y: 92, width: 636, height: 92, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: SCI9.rose, 'stroke-width': 2.5 }, irPanel);
  T(irPanel, 0, 128, 'ONLY mechanism that travels through a **vacuum**!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(irPanel, 0, 162, 'Every object above absolute zero emits IR — hotter emits MORE!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FBCFE8', font: FB });

  /* 6. Matt Black vs Shiny Silver ('surfaces') */
  const surfCmp = sci9Compare(d.fg,
    { title: 'MATT (DULL) BLACK', col: SCI9.bad, body: '**Best absorber** of IR\n**Best emitter** of IR\n\nA hot matt-black kettle cools **faster** than a silver one!' },
    { title: 'SHINY SILVER / WHITE', col: SCI9.sky, body: '**Best reflector** of IR\n**Poorest absorber & emitter**\n\nUsed on NASA spacecraft foil & marathon thermal wraps!' },
    { w: 720 }
  );

  /* 7. SHOWPIECE: Vacuum Flask Cross-Section ('flask') */
  const flaskPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, flaskPanel);
  T(flaskPanel, 0, -182, 'VACUUM FLASK: STOPPING ALL THREE TRANSFERS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cross-section left
  const fx = -212;
  // Outer wall
  E('rect', { x: fx - 74, y: -102, width: 148, height: 254, rx: 24, fill: '#090F1A', stroke: '#94A3B8', 'stroke-width': 4 }, flaskPanel);
  // Vacuum gap label
  T(flaskPanel, fx, 126, 'VACUUM GAP', { size: 14.5, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Inner silvered bottle
  E('rect', { x: fx - 50, y: -88, width: 100, height: 196, rx: 16, fill: linGrad('#E2E8F0', '#94A3B8'), stroke: '#FFFFFF', 'stroke-width': 3 }, flaskPanel);
  // Hot soup inside
  E('rect', { x: fx - 40, y: -24, width: 80, height: 122, rx: 10, fill: '#EA580C' }, flaskPanel);
  T(flaskPanel, fx, 46, 'HOT\nSOUP', { size: 18, weight: 800, anchor: 'middle', fill: '#FEF3C7', lh: 22 });
  // Plastic stopper
  E('rect', { x: fx - 44, y: -132, width: 88, height: 44, rx: 10, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 3 }, flaskPanel);
  T(flaskPanel, fx, -104, 'LID', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Callout rows on right
  const FROWS = [
    ['1. Plastic Lid / Stopper', 'Stops **convection** & evaporation;\nplastic is a poor thermal conductor.', '#F5B731', -126],
    ['2. Silvered Inner Walls', 'Reflects **infrared radiation** back\ninside (shiny = poor emitter).', '#38BDF8', -16],
    ['3. Vacuum Between Walls', 'No particles → stops **conduction**\nand **convection** completely!', '#56D69B', 94],
  ];
  const flaskRows = FROWS.map(([h1, h2, col, y]) => {
    const g = G(flaskPanel);
    E('rect', { x: -94, y, width: 422, height: 94, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -74, y + 30, h1, { size: 18.5, weight: 800, fill: col });
    T(g, -74, y + 56, h2, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 21 });
    return g;
  });

  /* 8. Cavity Wall Insulation Savings ('house') */
  const houseSteps = sci9Steps(d.fg, 'INSULATION SAVINGS: 2400 W WALL (−65% WITH FOAM)', [
    ['BEFORE', 'Uninsulated wall loses **2400 W** (**2400 J/s**)'],
    ['SAVED', '65% cut: **0.65 × 2400 = 1560 W** saved!'],
    ['NEW LOSS', '**2400 − 1560 = 840 W** (or **0.35 × 2400**)!'],
    ['TROPICS', 'Double glazing + pale roofs cut AC demand!'],
  ], { w: 720, stroke: SCI9.emerald });

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('cond') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('conv') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('myth') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('ir') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('surfaces') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('flask') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('house') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(touchCmp, at('touch') + 0.05, end('touch') + 0.2, 780, 380);
  d.pop(condPanel, at('cond') + 0.05, end('cond') + 0.2, 780, 385);
  d.pop(convPanel, at('conv') + 0.05, end('conv') + 0.2, 780, 385);
  d.pop(mythPanel, at('myth') + 0.05, end('myth') + 0.2, 780, 385);
  d.pop(irPanel, at('ir') + 0.05, end('ir') + 0.2, 780, 385);
  d.pop(surfCmp, at('surfaces') + 0.05, end('surfaces') + 0.2, 780, 380);
  d.pop(flaskPanel, at('flask') + 0.05, end('flask') + 0.2, 780, 385);
  d.pop(houseSteps, at('house') + 0.05, end('house') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    // 2. Conduction lattice vibration + zipping free electrons
    if (t >= at('cond') && t <= end('cond') + 0.3) {
      rodBurn.upd(t);
      ions.forEach(p => {
        const amp = 1.5 + p.hot * 6.5;
        attr(p.el, 'cx', p.bx + Math.sin(t * 24 + p.ph) * amp);
        attr(p.el, 'cy', p.by + Math.cos(t * 27 + p.ph) * amp);
      });
      elecs.forEach(e => {
        const f = (t * e.sp + e.ph) % 1;
        tr(e.g, lerp(-285, 285, f), e.y + Math.sin(t * 10 + e.ph * 8) * 10);
      });
    }
    // 3. Convection loop + H-E-D-R-S cascade
    if (t >= at('conv') && t <= end('conv') + 0.3) {
      fluidDots.forEach(fd => {
        const p = (t * 0.28 + fd.ph) % 1;
        let x, y, col;
        if (p < 0.35) { const q = p / 0.35; x = -220; y = lerp(70, -72, q); col = '#FF6B6B'; }
        else if (p < 0.5) { const q = (p - 0.35) / 0.15; x = lerp(-220, -152, q); y = -72; col = '#F5B731'; }
        else if (p < 0.85) { const q = (p - 0.5) / 0.35; x = -152; y = lerp(-72, 70, q); col = '#38BDF8'; }
        else { const q = (p - 0.85) / 0.15; x = lerp(-152, -220, q); y = 70; col = '#F5B731'; }
        attr(fd.el, 'cx', x); attr(fd.el, 'cy', y); attr(fd.el, 'fill', col);
      });
      hedrsRows.forEach((g, i) => op(g, P(t, mid('conv', 0.10 + i * 0.11), 0.22, pop)));
    }
    // 5. IR waves marching across vacuum
    if (t >= at('ir') && t <= end('ir') + 0.3) {
      irSun.upd(t);
      irWaves.forEach((w, i) => w.set({ phase: (t * 1.4 + i * 0.22) % 10 }));
    }
    // 7. Vacuum flask callout cascade
    if (t >= at('flask') && t <= end('flask') + 0.3) {
      flaskRows.forEach((g, i) => op(g, P(t, mid('flask', 0.08 + i * 0.20), 0.26, pop)));
    }
    // 8. House insulation steps
    houseSteps.step(
      P(t, mid('house', 0.06), 0.20, linear) +
      P(t, mid('house', 0.22), 0.20, linear) +
      P(t, mid('house', 0.38), 0.20, linear) +
      P(t, mid('house', 0.54), 0.20, linear)
    );
  };
});
