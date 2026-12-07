/* Scene 2: Mendeleev & metals vs non-metals.
   1869 Newlands mass-order clash (Te 128 vs I 127),
   SHOWPIECE: Mendeleev's animated Te/I swap + predicted gaps (Gallium & Germanium),
   Modern atomic-number ordering (isotopes explain Te/I and Ar/K),
   Worked Example 1: Midpoint prediction for Gallium (71 vs 69.7) & Germanium (73.5 vs 72.6),
   Stepped staircase + Metals vs Non-Metals compare + Graphite/Mercury exceptions,
   Ion formation & Basic vs Acidic oxides,
   Worked Example 2: Classifying Element Y (yellow brittle non-conductor, pH 3 -> Non-metal sulfur). */
scene('mendeleev', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('ms_wong'); d.who('beaker'); d.who('helix'); d.who('neel'); d.who('spark');

  // 1. 1869 Mass-Order Clash
  const puzG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, puzG);
  T(puzG, 0, -138, '1869 PUZZLE: STRICT ATOMIC MASS FAILS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(puzG, 0, -96, 'John Newlands left NO gaps → metals & non-metals clashed!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Clash boxes
  E('rect', { x: -290, y: -56, width: 260, height: 150, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, puzG);
  T(puzG, -160, -20, 'GROUP 6 (O, S)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzG, -160, 26, 'Iodine (127)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(puzG, -160, 66, '✗ Acts like a HALOGEN!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 30, y: -56, width: 260, height: 150, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, puzG);
  T(puzG, 160, -20, 'GROUP 7 (F, Cl, Br)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzG, 160, 26, 'Tellurium (128)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(puzG, 160, 66, '✗ NOT a halogen!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(puzG, 0, 140, 'Protons were not yet discovered — only atomic mass was known!', { size: 19, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // 2. SHOWPIECE: Mendeleev's Two Bold Moves (Animated Swap + Predicted Gaps)
  const movG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, movG);
  T(movG, 0, -150, 'MENDELEEV’S TWO GENIUS MOVES (1869 · 63 ELEMENTS)', { size: 21, weight: 800, anchor: 'middle', fill: SCI9.gold });
  // Move 1: Gaps on left
  E('rect', { x: -328, y: -112, width: 320, height: 272, rx: 16, fill: 'rgba(20,184,166,0.12)', stroke: SCI9.accent, 'stroke-width': 2.5 }, movG);
  T(movG, -168, -76, '1. LEFT GAPS & PREDICTED', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const gap1 = G(movG); tr(gap1, -242, 4);
  E('rect', { x: -64, y: -56, width: 128, height: 112, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, gap1);
  T(gap1, 0, -18, 'Ga?', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gap1, 0, 16, 'Gallium', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gap1, 0, 40, '(1875!)', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const gap2 = G(movG); tr(gap2, -94, 4);
  E('rect', { x: -64, y: -56, width: 128, height: 112, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, gap2);
  T(gap2, 0, -18, 'Ge?', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gap2, 0, 16, 'Germanium', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gap2, 0, 40, 'matched!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(movG, -168, 108, 'Predicted density & m.p.', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(movG, -168, 136, 'before discovery!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Move 2: Animated Te / I Swap on right
  E('rect', { x: 8, y: -112, width: 320, height: 272, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: SCI9.sky, 'stroke-width': 2.5 }, movG);
  T(movG, 168, -76, '2. SWAPPED MASS ORDER', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(movG, 94, -40, 'Group 6', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(movG, 242, -40, 'Group 7', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const tileI = G(movG);
  E('rect', { x: -58, y: -44, width: 116, height: 92, rx: 12, fill: '#1E293B', stroke: '#56D69B', 'stroke-width': 3 }, tileI);
  T(tileI, 0, -6, 'I', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tileI, 0, 26, 'mass 127', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const tileTe = G(movG);
  E('rect', { x: -58, y: -44, width: 116, height: 92, rx: 12, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3 }, tileTe);
  T(tileTe, 0, -6, 'Te', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tileTe, 0, 26, 'mass 128', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(movG, 168, 108, 'Trusted chemical family', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(movG, 168, 136, 'over strict mass order!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Modern Table: Atomic Number + Isotopes Proof
  const modCard = sci9Card(d.fg, '**MODERN PERIODIC TABLE = ATOMIC (PROTON) NUMBER**\n• **Te (52 p⁺, 128)** has heavier common isotopes than **I (53 p⁺, 127)**!\n• **Ar (18 p⁺, 39.9)** outweighs **K (19 p⁺, 39.1)** for the same reason!\n• Ordering by **increasing atomic number** puts every element in its true group!', { w: 690, size: 25, stroke: SCI9.emerald, tab: 'ISOTOPE PROOF', tabCol: '#15803D', boldFill: '#56D69B' });

  // 4. Worked Example 1: Midpoint prediction
  const midSteps = sci9Steps(d.fg, 'WORKED EXAMPLE 1: PREDICTING GALLIUM LIKE MENDELEEV', [
    ['Neighbours', 'Above: **Al (27)**  ·  Below: **In (115)**'],
    ['Midpoint', '**(27 + 115) ÷ 2 = 142 ÷ 2 = 71**'],
    ['True value', 'Actual **Gallium = 69.7** (Mendeleev predicted ~68!)'],
    ['Your turn', 'Between **Si (28)** & **Sn (119)** → **73.5** (true Ge: **72.6**)'],
  ], { w: 720, stroke: SCI9.gold });

  // 5. Stepped Line + Metals vs Non-Metals Compare + Exceptions
  const stG = G(d.fg);
  const comp = sci9Compare(stG,
    { title: 'METALS (LEFT & CENTRE)', body: '• **Good** heat & electrical conductors\n• Shiny, **malleable** & **ductile**\n• Mostly high m.p. & density\n• Exception: **mercury** is liquid!', col: SCI9.sky },
    { title: 'NON-METALS (TOP RIGHT)', body: '• **Poor** conductors / insulators\n• Dull, **brittle** (shatter on impact)\n• Mostly low m.p./b.p. (gases/liquids)\n• Exception: **graphite** conducts!', col: SCI9.gold },
    { w: 720 });
  tr(comp, 0, -34);
  const stChip = chip(stG, 'Diagonal STEPPED LINE (B/Al → At) separates ~3/4 Metals from Non-Metals', { size: 19, fill: '#1E293B', stroke: SCI9.accent, sw: 2.5, color: '#5EEAD4' });
  tr(stChip, 0, 178);

  // 6. Ions & Oxides Compare
  const oxComp = sci9Compare(d.fg,
    { title: 'METALS: 1–3 OUTER e⁻', body: '• **Lose** outer electrons\n• Form **positive ions** (cations)\n• Form **basic / alkaline oxides**\n• **pH > 7** (e.g. **Na₂O, MgO**)', col: SCI9.sky },
    { title: 'NON-METALS: 5–7 OUTER e⁻', body: '• **Gain or share** electrons\n• Form **negative ions** or covalent bonds\n• Form **acidic oxides**\n• **pH < 7** (e.g. **CO₂, SO₂, NO₂**)', col: SCI9.rose },
    { w: 720 });

  // 7. Worked Example 2: Classifying Element Y (Sulfur)
  const clsG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, clsG);
  T(clsG, 0, -142, 'WORKED EXAMPLE 2: CLASSIFYING ELEMENT Y', { size: 23, weight: 800, anchor: 'middle', fill: SCI9.gold });
  const clues = [
    [-218, 'HAMMER TEST', 'Yellow solid\nSHATTERS\n→ Brittle', '#F59E0B'],
    [0, 'CIRCUIT TEST', 'Bulb stays\nDARK\n→ Insulator', '#38BDF8'],
    [218, 'OXIDE pH', 'Dissolves to\npH 3 (< 7)\n→ Acidic oxide', '#F87171'],
  ].map(([x, hd, bd, col]) => {
    const g = G(clsG); tr(g, x, -12);
    E('rect', { x: -98, y: -88, width: 196, height: 176, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -52, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -10, bd, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
    return g;
  });
  const clsVerdict = chip(clsG, 'VERDICT: NON-METAL (SULFUR)!', { size: 24, fill: '#15803D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(clsVerdict, 0, 134);

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('moves') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('modern') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('midpoint') - 0.05, { set: 'stage', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('staircase') - 0.05, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('oxides') - 0.05, { set: 'stage', cast: { beaker: { x: 200, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('classify') - 0.05, { set: 'stage', cast: { spark: { x: 200, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(puzG, at('puzzle') + 0.06, end('puzzle') + 0.2, 760, 380);
  d.pop(movG, at('moves') + 0.06, end('moves') + 0.2, 760, 385);
  d.pop(modCard, at('modern') + 0.08, end('modern') + 0.2, 770, 380);
  d.pop(midSteps, at('midpoint') + 0.06, end('midpoint') + 0.2, 760, 385);
  d.pop(stG, at('staircase') + 0.06, end('staircase') + 0.2, 760, 380);
  d.pop(oxComp, at('oxides') + 0.08, end('oxides') + 0.2, 760, 380);
  d.pop(clsG, at('classify') + 0.06, end('classify') + 0.25, 760, 385);

  return t => {
    d.upd(t);
    op(gap1, P(t, mid('moves', 0.25), 0.35, pop));
    op(gap2, P(t, mid('moves', 0.42), 0.35, pop));
    // Smoothly swap I (94 -> 242) and Te (242 -> 94) mid-way through 'moves'
    const sw = P(t, mid('moves', 0.52), 0.85, ease);
    const arc = Math.sin(sw * Math.PI) * 34;
    tr(tileI, lerp(94, 242, sw), 20 - arc);
    tr(tileTe, lerp(242, 94, sw), 20 + arc);
    midSteps.step(P(t, at('midpoint') + 0.12, Math.max(1, (end('midpoint') - at('midpoint')) * 0.78), linear) * 4.5);
    clues.forEach((c, i) => op(c, P(t, mid('classify', 0.1 + i * 0.16), 0.32, pop)));
    op(clsVerdict, P(t, mid('classify', 0.6), 0.35, pop));
  };
});
