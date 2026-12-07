/* Scene 0: Cold open (no card).
   Lab S2 chemistry practical chaos: Neel drops copper wire in H2SO4, boils a dish dry, calls orange juice pure,
   draws a pen chromatography line underwater (Rf = 1.54 cm), and waves a glowing splint at hydrogen ->
   Beaker & Spark bust the blunders -> Helix frames making & purifying -> Ms Wong sets the roadmap ->
   BEAKER BREAKERS Episode 5 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('title', sci9Title(d.bg, 'Episode 5: The Copper Crystal Caper'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* Opening location pill + sparkling crystal preview */
  const loc = ep5Pill(d.fg, 'Lab S2 · Year 9 Science · Singapore', { size: 25, stroke: SCI9.accent });
  const prevCrys = ep5Crystal(d.fg, 1.35);

  /* Neel's Disaster Tray 1 ('neel1'): Cu wire in H2SO4, boiling dry, "100% Pure Orange Juice" */
  const tray1 = ep5Panel(d.fg, 580, 320, '#EF4444');
  const t1Tab = chip(tray1, "NEEL'S BENCH TRAY", { size: 21, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(t1Tab, -290 + 26 + t1Tab.w / 2, -160, 1, -2);

  // Tile 1: Cu wire in H2SO4 (0 bubbles)
  E('rect', { x: -266, y: -116, width: 168, height: 222, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#F87171', 'stroke-width': 2.5 }, tray1);
  const b1 = beaker(tray1, 76, 86, { level: 0.58, liquid: '#BAE6FD', marks: false }); tr(b1, -182, -40);
  E('path', { d: 'M-204,-26 Q-184,-6 -160,-22', fill: 'none', stroke: '#D97706', 'stroke-width': 6, 'stroke-linecap': 'round' }, tray1);
  T(tray1, -182, 34, 'Cu wire + H₂SO₄', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(tray1, -182, 60, 'Zero reaction!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const x1 = cross(tray1, 14, '#EF4444'); tr(x1, -182, 86);

  // Tile 2: Boiling fiercely dry
  E('rect', { x: -84, y: -116, width: 168, height: 222, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#F87171', 'stroke-width': 2.5 }, tray1);
  E('path', { d: 'M-44,-46 Q-44,-14 0,-14 Q44,-14 44,-46 Z', fill: '#E2E8F0', stroke: '#CBD5E1', 'stroke-width': 3 }, tray1);
  const fl1 = bunsen(tray1, 0.42); tr(fl1, 0, 12); fl1.set('yellow');
  T(tray1, 0, 34, 'Boiled fierce dry', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(tray1, 0, 60, 'Spits + powder!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const x2 = cross(tray1, 14, '#EF4444'); tr(x2, 0, 86);

  // Tile 3: "100% Pure Orange Juice" carton
  E('rect', { x: 98, y: -116, width: 168, height: 222, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#F87171', 'stroke-width': 2.5 }, tray1);
  E('rect', { x: 146, y: -88, width: 72, height: 86, rx: 8, fill: '#F97316', stroke: '#FED7AA', 'stroke-width': 3 }, tray1);
  E('polygon', { points: '146,-88 182,-106 218,-88', fill: '#EA580C', stroke: '#FED7AA', 'stroke-width': 2.5 }, tray1);
  T(tray1, 182, -52, '100%', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(tray1, 182, -28, 'PURE', { size: 16, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(tray1, 182, 34, 'Orange Juice', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(tray1, 182, 60, 'Actually a mixture!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const x3 = cross(tray1, 14, '#EF4444'); tr(x3, 182, 86);

  /* Beaker confessional card + CHEMISTRY ALERT stamp ('beaker1') */
  const beakerCard = sci9Card(d.fg, '**THREE CHEMISTRY BLUNDERS!**\n• **Copper metal** is too unreactive for dilute acid\n• Boiling dry makes spitting **anhydrous powder**\n• Orange juice is a **mixture**, not chemically pure!', {
    w: 650, size: 25, stroke: SCI9.violet, boldFill: '#FFE45C', tab: 'BEAKER CHECK', tabCol: '#6D28D9',
  });
  const stampAlert = sci9Stamp(d.fg, 'CHEMISTRY ALERT!', '#EF4444');

  /* Neel's Disaster Tray 2 ('neel2'): Pen baseline underwater + Rf = 1.54 cm + glowing splint at H2 */
  const tray2 = ep5Panel(d.fg, 620, 320, '#F59E0B');
  const t2Tab = chip(tray2, 'WAIT — IT GETS WORSE!', { size: 21, fill: '#B45309', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(t2Tab, -310 + 26 + t2Tab.w / 2, -160, 1, -2);

  // Left half: Ruined chromatogram
  E('rect', { x: -286, y: -116, width: 274, height: 220, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#F59E0B', 'stroke-width': 2.5 }, tray2);
  E('rect', { x: -252, y: -96, width: 92, height: 122, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2.5 }, tray2);
  E('rect', { x: -250, y: -22, width: 88, height: 46, fill: 'rgba(56,189,248,0.45)' }, tray2);
  // Pen line smeared underwater
  E('line', { x1: -252, y1: -8, x2: -160, y2: -8, stroke: '#2563EB', 'stroke-width': 4 }, tray2);
  E('ellipse', { cx: -206, cy: -8, rx: 32, ry: 16, fill: '#3B82F6', opacity: 0.45 }, tray2);
  T(tray2, -90, -56, 'Pen line', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tray2, -90, -30, 'underwater!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -152, y: -8, width: 128, height: 42, rx: 10, fill: '#7F1D1D', stroke: '#EF4444', 'stroke-width': 2 }, tray2);
  T(tray2, -88, 19, 'Rf = 1.54 cm?!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tray2, -149, 76, '✗ Pen dissolves · Rf > 1 · cm!', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  // Right half: Glowing splint at H2
  E('rect', { x: 12, y: -116, width: 274, height: 220, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#F59E0B', 'stroke-width': 2.5 }, tray2);
  const ttH = testTube(tray2, 46, 120, { level: 0 }); tr(ttH, 86, -26);
  const spGlow = ep5Splint(tray2); tr(spGlow, 86, -34, 0.72); spGlow.set('glowing', 0);
  T(tray2, 198, -56, 'H₂ gas +', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tray2, 198, -28, 'glowing splint?!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(tray2, 149, 76, '✗ Wrong splint for hydrogen!', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  /* Spark myth-bust card ('spark1') */
  const sparkCard = sci9Card(d.fg, '**DOUBLE FIX!**\n• Draw baseline in **pencil** — **0 < Rf < 1**, **NO units**!\n• **H₂** = **LIT** splint (pop) · **O₂** = **GLOWING** splint (relights)!', {
    w: 660, size: 25, stroke: SCI9.gold, boldFill: '#FFE45C', tab: 'LAB RULES', tabCol: '#B45309',
  });

  /* Helix real-world card ('helix1') */
  const helixCard = sci9Card(d.fg, '**TWO CORE CHEMISTRY SKILLS**\n**Making** the exact substance you want +\n**Purifying** it so nothing unwanted remains!\n(Medicines · Pure water · Salt crystals)', {
    w: 650, size: 25, stroke: SCI9.emerald, boldFill: '#56D69B', tab: 'WHY IT MATTERS', tabCol: '#15803D',
  });

  /* Ms Wong roadmap card ('wong1') */
  const roadmap = sci9Card(d.fg, '**EPISODE 5 ROADMAP — LAB S2**\n1. Making Soluble Salts   2. Purity & Formulations\n3. Simple & Fractional Distillation   4. Chromatography (Rf)\n5. Chemical Tests for Common Gases', {
    w: 710, size: 24, stroke: SCI9.accent, boldFill: '#FFE45C',
  });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('neel1') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'happy' }, beaker: { x: 1035, y: 465, s: 0.85, mood: 'shock' } } })
    .shot(at('beaker1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 250, y: 430, s: 1.05, mood: 'shock' } } })
    .shot(at('neel2') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'smug' } } })
    .shot(at('spark1') - 0.05, { conf: 'spark', cast: { spark: { x: 250, y: 430, s: 1.05, mood: 'annoyed' } } })
    .shot(at('helix1') - 0.05, { set: 'room', cast: { helix: { x: 215, y: 465, s: 0.94, mood: 'shock', sweat: 1 } } })
    .shot(at('wong1') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 480, s: 0.95, mood: 'happy' } } })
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
  d.pop(prevCrys, at('open') + 0.35, end('open') + 0.25, 650, 275);
  d.pop(tray1, at('neel1') + 0.08, end('neel1') + 0.2, 650, 325);
  d.pop(beakerCard, at('beaker1') + 0.08, end('beaker1') + 0.2, 780, 300);
  d.pop(tray2, at('neel2') + 0.08, end('neel2') + 0.2, 770, 340);
  d.pop(sparkCard, at('spark1') + 0.08, end('spark1') + 0.2, 780, 345);
  d.pop(helixCard, at('helix1') + 0.08, end('helix1') + 0.2, 775, 345);
  d.pop(roadmap, at('wong1') + 0.08, end('wong1') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    fl1.upd(t);
    spGlow.set('glowing', t);
    op(x1, P(t, mid('neel1', 0.28), 0.25, pop));
    op(x2, P(t, mid('neel1', 0.56), 0.25, pop));
    op(x3, P(t, mid('neel1', 0.80), 0.25, pop));

    const showSt = t >= mid('beaker1', 0.50) && t < end('beaker1') + 0.2;
    if (showSt) {
      tr(stampAlert, 780, 515);
      stampAlert.set(P(t, mid('beaker1', 0.50), 0.35, linear));
    } else op(stampAlert, 0);
  };
});
