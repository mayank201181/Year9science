/* Scene 0: Cold open (no card). Lab S2 Monday morning:
   Blunder 1: Neel parks Helium (2) in Group 2 above Mg & Ca -> Beaker highlights full 1st shell + GROUP 0! stamp,
   Blunder 2: Neel draws Potassium (Z=19) as 2, 8, 9 -> Helix crosses out 2,8,9 and expands 4th shell 2,8,8,1,
   Blunder 3: Neel adds Br2 to NaCl expecting Cl2 & writes Na + H2O -> sodium oxide + oxygen,
   Ms Wong unveils the Periodic Table Prediction Engine hub, and BEAKER BREAKERS Episode 4 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(15,23,42,0.94)', stroke: o.stroke || SCI9.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.add('title', sci9Title(d.bg, 'Episode 4: The Potassium Panic'), (t, g) => g.set(clamp((t - at('title')) / 1.4)));

  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const loc = pill('Lab S2 · Year 9 Science Lab', { stroke: SCI9.accent });

  // Blunder 1: Neel's Group 2 card with Helium shoved on top
  const heCard = G(d.fg);
  E('rect', { x: -285, y: -155, width: 570, height: 310, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, heCard);
  T(heCard, 0, -112, 'BLUNDER 1: NEEL’S “NEW” GROUP 2', { size: 22, weight: 800, anchor: 'middle', fill: SCI9.gold });
  [
    [-165, 'He', '2 outer e⁻?', '#EF4444', true],
    [0, 'Mg', '2, 8, 2', '#38BDF8', false],
    [165, 'Ca', '2, 8, 8, 2', '#38BDF8', false],
  ].forEach(([x, sym, sub, col, bad]) => {
    const g = G(heCard); tr(g, x, 2);
    E('rect', { x: -70, y: -74, width: 140, height: 148, rx: 14, fill: bad ? 'rgba(239,68,68,0.18)' : 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -40, 'GROUP 2', { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 12, sym, { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 52, sub, { size: 18, weight: 700, anchor: 'middle', fill: bad ? '#FCA5A5' : '#94A3B8', font: FB });
  });
  T(heCard, 0, 118, '“Two outer electrons = Group 2, right?” — Neel', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Beaker confessional: Helium Bohr shell + FULL SHELL -> GROUP 0!
  const heFix = G(d.fg);
  E('rect', { x: -335, y: -190, width: 670, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, heFix);
  T(heFix, 0, -142, 'HELIUM (Z = 2): FULL 1st SHELL EXCEPTION!', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Bohr Helium on left
  const heAtom = G(heFix); tr(heAtom, -155, 8);
  E('circle', { r: 74, fill: 'none', stroke: SCI9.accent, 'stroke-width': 4, 'stroke-dasharray': '7 5' }, heAtom);
  E('circle', { r: 28, fill: ball('#2DD4BF', '#0F766E'), stroke: '#CCFBF1', 'stroke-width': 2.5 }, heAtom);
  T(heAtom, 0, 9, 'He', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const heOrbit = G(heAtom);
  E('circle', { cx: 0, cy: -74, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, heOrbit);
  E('circle', { cx: 0, cy: 74, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, heOrbit);
  T(heAtom, 0, 112, '1st shell max = 2 (FULL!)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Right text
  T(heFix, 130, -54, '2 electrons completely', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(heFix, 130, -20, 'FILL the 1st shell!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(heFix, 130, 26, 'Unreactive (inert) like', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(heFix, 130, 56, 'Neon & Argon → Group 0!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const grp0Stamp = sci9Stamp(d.fg, 'GROUP 0, NOT 2!', '#EF4444');

  // Blunder 2: Neel's Potassium 2, 8, 9 sketch
  const kBad = G(d.fg);
  E('rect', { x: -285, y: -155, width: 570, height: 310, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, kBad);
  T(kBad, 0, -112, 'BLUNDER 2: POTASSIUM (Z = 19) IN 3 RINGS?', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const kbAtom = G(kBad); tr(kbAtom, -118, 12);
  [30, 56, 84].forEach((r, idx) => E('circle', { r, fill: 'none', stroke: idx === 2 ? '#EF4444' : '#64748B', 'stroke-width': idx === 2 ? 3.5 : 2 }, kbAtom));
  E('circle', { r: 16, fill: '#7C3AED', stroke: '#DDD6FE', 'stroke-width': 2 }, kbAtom);
  T(kbAtom, 0, 6, 'K', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + i * TAU / 9;
    E('circle', { cx: Math.cos(a) * 84, cy: Math.sin(a) * 84, r: 5.5, fill: '#EF4444' }, kbAtom);
  }
  T(kBad, 118, -32, 'Neel wrote:', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(kBad, 118, 18, '2, 8, 9', { size: 46, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const kStrike = strike(kBad, 36, 4, 200, '#EF4444');
  T(kBad, 118, 72, '“Saves drawing a 4th circle!”', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Helix confessional: Correct Potassium 2, 8, 8, 1 (4 shells)
  const kFix = G(d.fg);
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, kFix);
  T(kFix, 0, -142, '2, 8, 8, 2 RULE → POTASSIUM IS 2, 8, 8, 1!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const kfAtom = G(kFix); tr(kfAtom, -150, 18);
  [26, 48, 70].forEach(r => E('circle', { r, fill: 'none', stroke: '#64748B', 'stroke-width': 2.2 }, kfAtom));
  const kfShell4 = G(kfAtom);
  E('circle', { r: 94, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, kfShell4);
  E('circle', { cx: 0, cy: -94, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, kfShell4);
  E('circle', { r: 15, fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 2 }, kfAtom);
  T(kfAtom, 0, 5, 'K', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kFix, 130, -64, '3rd shell fills to 8 first!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kFix, 130, -16, '2, 8, 8, 1', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kFix, 130, 34, '4 shells  →  Period 4', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(kFix, 130, 72, '1 outer e⁻  →  Group 1', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Blunder 3: Spark's double chemistry blunder board
  const spG = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, spG);
  T(spG, 0, -138, 'BLUNDER 3: DOUBLE REACTION FAIL!', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Left fail: Br2 + NaCl
  E('rect', { x: -315, y: -96, width: 300, height: 246, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2.5 }, spG);
  const tt = testTube(spG, 40, 108, { level: 0.65, liquid: '#B45309' }); tr(tt, -165, -24);
  T(spG, -165, 58, 'Br₂ + NaCl → Cl₂?!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(spG, -165, 92, '✗ Bromine is LESS reactive', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(spG, -165, 118, '→ NO REACTION!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Right fail: Na + H2O
  E('rect', { x: 15, y: -96, width: 300, height: 246, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2.5 }, spG);
  const bk = beaker(spG, 88, 102, { level: 0.6, liquid: '#38BDF8' }); tr(bk, 165, -26);
  T(spG, 165, 58, 'Na + H₂O → oxide + O₂?!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(spG, 165, 92, '✗ Makes metal HYDROXIDE', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(spG, 165, 118, '+ HYDROGEN gas!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Ms Wong hub: Periodic Table Prediction Engine
  const hubG = G(d.fg);
  E('rect', { x: -345, y: -180, width: 690, height: 360, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -130, 'PROTONS + 2, 8, 8, 2 SHELLS', { size: 24, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const core = chip(hubG, 'PERIODIC TABLE PREDICTION ENGINE', { size: 23, fill: '#0F766E', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(core, 0, 6);
  const nodes = [
    ['Atoms & Isotopes', -188, -64, SCI9.sky],
    ['Mendeleev & Metals', 188, -64, SCI9.gold],
    ['Group 1 Alkali Metals', -188, 92, SCI9.rose],
    ['Group 7 & Group 0', 188, 92, SCI9.violet],
  ].map(([txt, x, y, col]) => {
    const ch = chip(hubG, txt, { size: 20, fill: 'rgba(30,41,59,0.95)', stroke: col, sw: 3, color: '#FFFFFF' });
    tr(ch, x, y);
    return ch;
  });

  d.shot(0, { set: 'room', cam: [1, 1.04, 600, 350] })
    .shot(at('neel1') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 495, s: 0.92, mood: 'smug' }, beaker: { x: 1005, y: 475, s: 0.9, mood: 'shock' } } })
    .shot(at('beaker1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'annoyed', sweat: 0.6 } } })
    .shot(at('neel2') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 495, s: 0.92, mood: 'happy' }, helix: { x: 1005, y: 475, s: 0.9, mood: 'shock' } } })
    .shot(at('helix1') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('spark1') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.0, mood: 'shock', sweat: 0.7 } } })
    .shot(at('wong1') - 0.05, { set: 'stage', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      neel: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      ms_wong: { x: 400, y: 635, s: 0.44, mood: 'happy' },
      helix: { x: 600, y: 635, s: 0.43, mood: 'happy' },
      beaker: { x: 800, y: 635, s: 0.43, mood: 'happy' },
      spark: { x: 1000, y: 635, s: 0.43, mood: 'happy' },
    } });

  d.lower('neel', at('neel1') + 0.1, 2.7);
  d.lower('beaker', at('beaker1') + 0.1, 2.6);
  d.lower('helix', at('helix1') + 0.1, 2.6);
  d.lower('spark', at('spark1') + 0.1, 2.6);
  d.lower('ms_wong', at('wong1') + 0.1, 2.8);
  d.shake(at('beaker1') + 0.06, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(heCard, at('neel1') + 0.06, end('neel1') + 0.2, 600, 275);
  d.pop(heFix, at('beaker1') + 0.06, end('beaker1') + 0.2, 770, 365);
  d.pop(kBad, at('neel2') + 0.06, end('neel2') + 0.2, 600, 275);
  d.pop(kFix, at('helix1') + 0.06, end('helix1') + 0.2, 770, 375);
  d.pop(spG, at('spark1') + 0.06, end('spark1') + 0.2, 770, 375);
  d.pop(hubG, at('wong1') + 0.06, end('wong1') + 0.25, 760, 385);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    tr(heOrbit, 0, 0, 1, S.reduce ? 0 : (t * 42) % 360);
    const st = win(t, mid('beaker1', 0.55), end('beaker1') + 0.18, 0.15);
    op(grp0Stamp, st);
    if (st > 0) { tr(grp0Stamp, 770, 565); grp0Stamp.set(P(t, mid('beaker1', 0.55), 0.35, linear)); }
    kStrike.set(P(t, mid('neel2', 0.55), 0.35, linear));
    op(kfShell4, P(t, mid('helix1', 0.35), 0.4, pop));
    nodes.forEach((n, i) => op(n, P(t, at('wong1') + 0.2 + i * 0.22, 0.35, pop)));
  };
});
