/* Scene 0: Cold open (no card). Lab S2 panic when Neel unveils his Eco-Gadget blueprint claiming
   120% efficiency, "light & electricity" energy stores, a matt-black thermos, and "renewable nuclear" ->
   Spark conservation alert + stamp -> Helix pathways callout -> Beaker black-flask & uranium reality check ->
   Ms Wong frames the universal currency of energy -> BEAKER BREAKERS Episode 7 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('title', sci9Title(d.bg, 'Episode 7: The 120% Efficiency Machine'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* Location pill */
  const loc = ep7Pill(d.fg, 'Lab S2 · Year 9 Science · Singapore', { size: 25, stroke: SCI9.accent });

  /* Neel's disastrous Eco-Gadget blueprint */
  const bp = G(d.fg);
  E('rect', { x: -275, y: -158, width: 550, height: 316, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, bp);
  const bpTab = chip(bp, "NEEL'S ECO-GADGET", { size: 22, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(bpTab, -275 + 26 + bpTab.w / 2, -158, 1, -2);

  // Blunder 1: 120% Efficiency gauge
  E('rect', { x: -248, y: -116, width: 496, height: 60, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2.5 }, bp);
  T(bp, -110, -78, '120% EFFICIENCY!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bp, 130, -78, '✗ Impossible (>100%)', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  const sl1 = strike(bp, -230, -86, 12, '#EF4444');

  // Blunder 2: Light & electricity as stores
  E('rect', { x: -248, y: -44, width: 496, height: 54, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, bp);
  T(bp, 0, -10, 'Stores: "Light & Electricity"?!  (Pathways!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Blunder 3: Matt black flask + Nuclear renewable
  const mf = ep7MiniFlask(bp, { body: '#0F172A', stroke: '#64748B', cap: '#EF4444', s: 0.72 });
  tr(mf, -196, 78);
  E('rect', { x: -146, y: 22, width: 394, height: 52, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: SCI9.gold, 'stroke-width': 2 }, bp);
  T(bp, 51, 55, 'Matt black soup flask → radiates faster!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: -146, y: 84, width: 394, height: 52, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: SCI9.violet, 'stroke-width': 2 }, bp);
  T(bp, 51, 117, '"Renewable nuclear?!"  (Uranium is finite!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });

  /* Spark conservation horror card */
  const sparkCard = sci9Card(d.fg, '**Efficiency can NEVER exceed 100%!**\n120% creates energy out of nothing — breaking the **Law of Conservation of Energy**!', {
    w: 650, size: 27, stroke: SCI9.gold, boldFill: '#FFE45C', tab: 'PHYSICS ALERT', tabCol: '#B91C1C',
  });
  const stampErr = sci9Stamp(d.fg, 'IMPOSSIBLE!', '#EF4444');

  /* Helix stores vs pathways card */
  const helixCard = sci9Card(d.fg, '**Light, sound & electricity are PATHWAYS!**\nNever list them as energy **stores**.\nWasted energy is **dissipated**, never destroyed!', {
    w: 650, size: 26, stroke: SCI9.emerald, boldFill: '#56D69B', tab: 'STORES vs PATHWAYS', tabCol: '#15803D',
  });

  /* Beaker black flask & nuclear card */
  const beakerCard = sci9Card(d.fg, '**Two more blunders busted:**\n**Matt black** is the best **emitter** of infrared!\n**Nuclear** uranium is finite → **non-renewable**!', {
    w: 650, size: 26, stroke: SCI9.violet, boldFill: '#FFE45C', tab: 'THERMAL & NUCLEAR', tabCol: '#6D28D9',
  });

  /* Ms Wong roadmap card */
  const roadmap = sci9Card(d.fg, "**ENERGY: PHYSICS' UNIVERSAL CURRENCY**\n8 Stores & 4 Pathways · Sankey & Efficiency · Conduction, Convection & IR · Work, Power & Resources", {
    w: 700, size: 25, stroke: SCI9.accent, boldFill: '#56D69B',
  });

  /* Camera & Cast Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('neel1') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'happy' }, spark: { x: 1030, y: 465, s: 0.86, mood: 'shock' } } })
    .shot(at('spark1') - 0.05, { conf: 'spark', cast: { spark: { x: 255, y: 425, s: 1.06, mood: 'shock' } } })
    .shot(at('helix1') - 0.05, { set: 'room', cast: { helix: { x: 215, y: 465, s: 0.94, mood: 'annoyed' } } })
    .shot(at('beaker1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 255, y: 425, s: 1.06, mood: 'annoyed' } } })
    .shot(at('wong1') - 0.05, { set: 'room', cast: { ms_wong: { x: 205, y: 480, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      neel:    { x: 200, y: 625, s: 0.45, mood: 'happy' },
      ms_wong: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      helix:   { x: 600, y: 625, s: 0.43, mood: 'happy' },
      beaker:  { x: 800, y: 625, s: 0.43, mood: 'happy' },
      spark:   { x: 1000, y: 625, s: 0.43, mood: 'smug' },
    } });

  d.lower('neel', at('neel1') + 0.1, 2.8);
  d.lower('spark', at('spark1') + 0.1, 2.8);
  d.lower('helix', at('helix1') + 0.1, 2.8);
  d.lower('beaker', at('beaker1') + 0.1, 2.8);
  d.lower('ms_wong', at('wong1') + 0.1, 2.8);
  d.shake(at('spark1') + 0.06, 9);
  d.shake(at('beaker1') + 0.06, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(bp, at('neel1') + 0.08, end('neel1') + 0.2, 625, 315);
  d.pop(sparkCard, at('spark1') + 0.08, end('spark1') + 0.2, 785, 305);
  d.pop(helixCard, at('helix1') + 0.08, end('helix1') + 0.2, 775, 345);
  d.pop(beakerCard, at('beaker1') + 0.08, end('beaker1') + 0.2, 785, 355);
  d.pop(roadmap, at('wong1') + 0.08, end('wong1') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    sl1.set(P(t, mid('neel1', 0.35), 0.35, easeOut));

    const showSt = t >= mid('spark1', 0.52) && t < end('spark1') + 0.2;
    if (showSt) {
      tr(stampErr, 785, 505);
      stampErr.set(P(t, mid('spark1', 0.52), 0.35, linear));
    } else op(stampErr, 0);
  };
});
