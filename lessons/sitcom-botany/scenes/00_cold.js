/* Scene 0: Cold open (no card). Lab S2 botany fieldwork prep:
   Disaster 1: Neel tries to feed a hibiscus extra dirt & claims root hair cells are packed with chloroplasts;
   Disaster 2: Neel roars a Bunsen burner right beside a boiling tube of flammable ethanol;
   Disaster 3: Neel throws a 0.5 m x 0.5 m quadrat blindly onto lush dandelions and writes 0.5 m^2;
   Ms Wong's Botany Roadmap Hub + BEAKER BREAKERS Episode 3 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(15,23,42,0.94)', stroke: o.stroke || SCI9.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.add('title', sci9Title(d.bg, 'Episode 3: Leaf It to Lab S2'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const loc = pill('Lab S2 · Tanglin & Gippsland Botany Prep', { stroke: SCI9.emerald });

  // Disaster 1: Potted hibiscus + scoop of dirt + mistaken chloroplast-packed root hair
  const dirtG = G(d.fg);
  E('rect', { x: -290, y: -155, width: 580, height: 310, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, dirtG);
  T(dirtG, 0, -114, 'DISASTER 1: NEEL’S “SOIL-EATING” PLANT', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Potted hibiscus left
  E('path', { d: 'M-210,45 L-130,45 L-142,102 L-198,102 Z', fill: '#B45309', stroke: '#F59E0B', 'stroke-width': 3 }, dirtG);
  E('ellipse', { cx: -170, cy: 45, rx: 40, ry: 10, fill: '#5C3A21' }, dirtG);
  E('line', { x1: -170, y1: 42, x2: -170, y2: -28, stroke: '#22C55E', 'stroke-width': 5 }, dirtG);
  const lf1 = leaf(dirtG, 0.34, { color: '#22C55E' }); tr(lf1, -170, 6, 1, -35);
  const lf2 = leaf(dirtG, 0.34, { color: '#22C55E' }); tr(lf2, -170, 12, 1, -145);
  // Pink hibiscus bloom
  for (let i = 0; i < 5; i++) {
    const a = i * TAU / 5;
    E('circle', { cx: -170 + Math.cos(a) * 16, cy: -34 + Math.sin(a) * 16, r: 12, fill: '#F43F5E', opacity: 0.9 }, dirtG);
  }
  E('circle', { cx: -170, cy: -34, r: 6, fill: '#FDE047' }, dirtG);
  // Falling soil crumbs from trowel
  const crumbs = [];
  for (let i = 0; i < 5; i++) crumbs.push(E('circle', { cx: -182 + i * 7, cy: -52, r: 4, fill: '#92400E' }, dirtG));
  T(dirtG, -170, 130, '“10-tonne tree = 10 t dirt!”', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Mistaken root hair cell right
  E('rect', { x: -30, y: -74, width: 280, height: 176, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#EF4444', 'stroke-width': 2.5 }, dirtG);
  T(dirtG, 110, -44, 'Neel’s Root Hair Cell?', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('path', { d: 'M15,-18 L115,-18 L115,4 L225,4 Q238,18 225,32 L115,32 L115,54 L15,54 Z', fill: 'rgba(148,163,184,0.2)', stroke: '#CBD5E1', 'stroke-width': 3 }, dirtG);
  [36, 62, 88, 50, 76, 140, 174].forEach((cx, i) => {
    E('ellipse', { cx, cy: i < 3 ? 2 : (i < 5 ? 32 : 18), rx: 9, ry: 5, fill: '#22C55E', stroke: '#15803D', 'stroke-width': 1.5 }, dirtG);
  });
  T(dirtG, 110, 86, '✗ Stuffed with green chloroplasts!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Helix confessional card + MYTH BUSTED stamp
  const cHelix1 = sci9Card(d.fg, '**Reality Check:**\n• Almost all dry mass comes from **CO₂ in air** + **water**!\n• Underground roots live in **darkness** — root hair cells have **NO chloroplasts**!', { w: 660, size: 26, stroke: SCI9.emerald, tab: 'BOTANY FACT', tabCol: '#15803D', boldFill: '#56D69B' });
  const mythStamp = sci9Stamp(d.fg, 'MYTH BUSTED!', '#EF4444');

  // Disaster 2: Bunsen roaring right beside ethanol test tube
  const ethG = G(d.fg);
  E('rect', { x: -290, y: -155, width: 580, height: 310, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, ethG);
  T(ethG, 0, -114, 'DISASTER 2: BUNSEN BESIDE ETHANOL!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const bns = bunsen(ethG, 0.92); tr(bns, -110, 84); bns.set('yellow');
  const tube = testTube(ethG, 44, 150, { level: 0.58, liquid: '#A7F3D0' }); tr(tube, 20, 12);
  T(ethG, 20, 118, 'ETHANOL', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ethG, 165, -24, 'OPEN FLAME', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(ethG, 165, 10, '+ ETHANOL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ethG, 165, 48, '= FIRE HAZARD!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ethG, -110, 118, 'ROARING FLAME!', { size: 18, weight: 800, anchor: 'middle', fill: '#FB923C' });

  // Beaker confessional: FLAME OFF + hot water bath
  const safeG = G(d.fg);
  E('rect', { x: -335, y: -175, width: 670, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, safeG);
  T(safeG, 0, -130, 'STARCH TEST SAFETY RULE', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bathBk = beaker(safeG, 140, 150, { level: 0.72, liquid: '#38BDF8' }); tr(bathBk, -170, 26);
  const safeTube = testTube(safeG, 40, 146, { level: 0.55, liquid: '#86EFAC' }); tr(safeTube, -170, 8);
  const safeHeat = heatWaves(safeG, { n: 3, h: 32, spacing: 18, color: '#7DD3FC' }); tr(safeHeat, -170, -64);
  T(safeG, -170, 130, 'Hot water bath (NO flame)', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(safeG, 110, -56, '1. Switch Bunsen OFF first!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(safeG, 110, -10, '2. Ethanol is HIGHLY FLAMMABLE', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(safeG, 110, 36, '3. Warm tube in hot water bath', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(safeG, 110, 80, 'Safely dissolves green chlorophyll!', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const flameStamp = sci9Stamp(d.fg, 'FLAME OFF!', '#EF4444');

  // Disaster 3: Spark confessional — thrown quadrat + 0.5 m^2 mistake
  const quadG = G(d.fg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -140, 'DISASTER 3: THE FLYING QUADRAT', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Lawn patch left
  E('rect', { x: -298, y: -104, width: 256, height: 184, rx: 14, fill: '#14532D', stroke: '#22C55E', 'stroke-width': 2.5 }, quadG);
  // Lush dandelion cluster in corner
  [[-110, -40], [-90, -52], [-80, -30], [-104, -20], [-72, -50], [-96, -34]].forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 7, fill: '#FACC15' }, quadG);
  });
  const flyQuad = E('rect', { x: -130, y: -70, width: 72, height: 72, fill: 'rgba(250,204,21,0.16)', stroke: '#FACC15', 'stroke-width': 4 }, quadG);
  T(quadG, -170, 108, '✗ Thrown at flowers = BIAS!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Right math trap
  T(quadG, 145, -66, '0.5 m × 0.5 m quadrat', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(quadG, 145, -18, 'Neel wrote:  0.5 m²', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const qStrike = strike(quadG, 152, -26, 245, '#EF4444');
  T(quadG, 145, 36, 'REAL AREA = 0.25 m²!', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(quadG, 145, 80, '(4 quadrats fit inside 1 m²)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const warnChip = chip(quadG, 'Use random (x, y) coordinates — NEVER throw!', { size: 19, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(warnChip, 0, 146);

  // Ms Wong Botany Roadmap Hub
  const hubG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -124, 'TANGLIN CAMPUS  ·  GIPPSLAND FORESTS', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const core = chip(hubG, 'BOTANY: PLANT BIOLOGY & FIELDWORK', { size: 23, fill: '#15803D', stroke: '#86EFAC', sw: 3, color: '#FFFFFF' });
  tr(core, 0, 8);
  const nodes = [
    ['Leaf Layers & Cells', -182, -62, SCI9.emerald],
    ['Photosynthesis & Limits', 182, -62, SCI9.gold],
    ['Xylem, Phloem & 90 m Trees', -182, 92, SCI9.sky],
    ['Flowers & Fieldwork', 182, 92, SCI9.violet],
  ].map(([txt, x, y, col]) => {
    const ch = chip(hubG, txt, { size: 19, fill: 'rgba(30,41,59,0.95)', stroke: col, sw: 3, color: '#FFFFFF' });
    tr(ch, x, y);
    return ch;
  });

  d.shot(0, { set: 'room', cam: [1, 1.04, 600, 350] })
    .shot(at('neel1') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 495, s: 0.92, mood: 'smug' }, helix: { x: 1005, y: 475, s: 0.9, mood: 'shock' } } })
    .shot(at('helix1') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('neel2') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 495, s: 0.92, mood: 'happy' }, beaker: { x: 1005, y: 475, s: 0.9, mood: 'shock', sweat: 0.8 } } })
    .shot(at('beaker1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'annoyed', sweat: 0.7 } } })
    .shot(at('spark1') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.0, mood: 'shock' } } })
    .shot(at('wong1') - 0.05, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      neel: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      ms_wong: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      helix: { x: 600, y: 635, s: 0.43, mood: 'happy' },
      beaker: { x: 800, y: 635, s: 0.43, mood: 'happy' },
      spark: { x: 1000, y: 635, s: 0.43, mood: 'happy' },
    } });

  d.lower('neel', at('neel1') + 0.1, 2.6);
  d.lower('helix', at('helix1') + 0.1, 2.6);
  d.lower('beaker', at('beaker1') + 0.1, 2.6);
  d.lower('spark', at('spark1') + 0.1, 2.6);
  d.lower('ms_wong', at('wong1') + 0.1, 2.8);
  d.shake(at('beaker1') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(dirtG, at('neel1') + 0.06, end('neel1') + 0.2, 600, 275);
  d.pop(cHelix1, at('helix1') + 0.06, end('helix1') + 0.2, 770, 345);
  d.pop(ethG, at('neel2') + 0.06, end('neel2') + 0.2, 600, 275);
  d.pop(safeG, at('beaker1') + 0.06, end('beaker1') + 0.2, 770, 355);
  d.pop(quadG, at('spark1') + 0.06, end('spark1') + 0.2, 770, 380);
  d.pop(hubG, at('wong1') + 0.06, end('wong1') + 0.25, 760, 385);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    crumbs.forEach((c, i) => {
      const f = ((t * 1.1 + i * 0.21) % 1);
      attr(c, 'cy', -52 + (S.reduce ? 25 : f * 94));
      op(c, Math.sin(f * Math.PI));
    });
    const mSt = win(t, mid('helix1', 0.42), end('helix1') + 0.18, 0.15);
    op(mythStamp, mSt);
    if (mSt > 0) { tr(mythStamp, 770, 545); mythStamp.set(P(t, mid('helix1', 0.42), 0.35, linear)); }
    bns.upd(S.reduce ? 0 : t);
    safeHeat.upd(S.reduce ? 0 : t);
    const fSt = win(t, at('beaker1') + 0.15, end('beaker1') + 0.18, 0.15);
    op(flameStamp, fSt);
    if (fSt > 0) { tr(flameStamp, 770, 565); flameStamp.set(P(t, at('beaker1') + 0.15, 0.35, linear)); }
    const qP = P(t, mid('spark1', 0.12), 0.55, pop);
    tr(flyQuad, lerp(-110, 0, qP), lerp(-50, 0, qP), 1, lerp(-28, 0, qP));
    qStrike.set(P(t, mid('spark1', 0.55), 0.3, linear));
    op(warnChip, P(t, mid('spark1', 0.65), 0.3, pop));
    nodes.forEach((n, i) => op(n, P(t, at('wong1') + 0.2 + i * 0.22, 0.35, pop)));
  };
});
