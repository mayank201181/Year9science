/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Year 9 exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const banner = sci9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 Year 9 Chemistry exam traps', {
    w: 700, size: 30, stroke: SCI9.gold, boldFill: '#FFE45C',
  });
  const hk1 = sci9Card(d.fg, '**Hydro-Chloride · Sulf-Sulfate · Nitri-Nitrate** → acid-to-salt endings', {
    w: 710, size: 23, icon: 'tick', stroke: SCI9.sky, boldFill: '#7DD3FC',
  });
  const hk2 = sci9Card(d.fg, '**P-B-S-F** → Pencil baseline, solvent Below, Spot ÷ Front = Rf', {
    w: 710, size: 23, icon: 'tick', stroke: SCI9.emerald, boldFill: '#56D69B',
  });
  const hk3 = sci9Card(d.fg, '**H-Pop · O-Glow · C-Lime · Cl-Bleach** → all four chemical gas tests!', {
    w: 710, size: 23, icon: 'tick', stroke: SCI9.rose, boldFill: '#FDA4AF',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Reacting copper metal with acid · swapping residue & filtrate\n✓  Use **CuO** or **CuCO₃ in excess** · **residue** = trapped solid, **filtrate** = liquid!'],
    ['t2', 'TRAP 2', '✗  Boiling salt solution fiercely dry on a roaring flame\n✓  Evaporate gently over a **water bath** to **crystallisation point**, cool & pat dry!'],
    ['t3', 'TRAP 3', '✗  "Impurities change m.p." · calling orange juice pure\n✓  Impurities **LOWER m.p.** & **RAISE b.p.** over a **range** · juice is a **mixture**!'],
    ['t4', 'TRAP 4', '✗  Cold water into top of Liebig condenser · simple for ethanol/water\n✓  Cold water **IN bottom → OUT top** · **fractional** (lowest b.p. distils **first**)!'],
    ['t5', 'TRAP 5', '✗  Pen baseline · measuring from paper edge · Rf = 1.54 cm\n✓  **Pencil** line, solvent **below**, measure from **baseline** · **0 < Rf < 1**, **NO units**!'],
    ['t6', 'TRAP 6', '✗  Swapping lit/glowing splints · forgetting "limewater" or "damp"\n✓  H₂ = **lit** pop · O₂ = **glowing** relights · CO₂ = **limewater** · Cl₂ = **damp** red→white!'],
  ].map(([id, tab, text]) => [id, sci9Card(d.fg, text, {
    w: 710, size: 23, tab, tabCol: '#C62828', stroke: SCI9.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 775, 205);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 775, 355);
  d.pop(hk3, mid('hooks', 0.66), end('hooks') + 0.25, 775, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
