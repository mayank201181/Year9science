/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Year 9 Forces exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const banner = sci9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 Year 9 Forces exam traps', {
    w: 700, size: 30, stroke: SCI9.gold, boldFill: '#FFE45C',
  });
  const hk1 = sci9Card(d.fg, '**G-A-A-D** → v–t **G**radient = **A**ccel · **A**rea = **D**istance', {
    w: 710, size: 22, icon: 'tick', stroke: SCI9.sky, boldFill: '#7DD3FC',
  });
  const hk2 = sci9Card(d.fg, '**E is Extra, never Entire!** → Hooke\'s Law uses extension (L − L₀)', {
    w: 710, size: 23, icon: 'tick', stroke: SCI9.emerald, boldFill: '#56D69B',
  });
  const hk3 = sci9Card(d.fg, '**Clock = Anti-Clock at the Pivot** → balanced moments equilibrium', {
    w: 710, size: 23, icon: 'tick', stroke: SCI9.rose, boldFill: '#FDA4AF',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Using only driving force in F = m × a · saying parachutes fly upward\n✓  Subtract drag FIRST for **resultant force** · chute **decelerates ↓**!'],
    ['t2', 'TRAP 2', '✗  Skipping the y-axis · dropping ½ on v–t triangles · averaging speeds\n✓  **Circle y-axis** · use **½ b h** · **total distance ÷ total time**!'],
    ['t3', 'TRAP 3', '✗  Dividing cm² by 100 · using only ONE shoe or ONE tyre in P = F ÷ A\n✓  **1 m² = 10 000 cm²** · multiply area by **2** (shoes) or **4** (tyres)!'],
    ['t4', 'TRAP 4', '✗  Plugging total stretched length into F = k × e\n✓  Always subtract first: **extension e = stretched − original**!'],
    ['t5', 'TRAP 5', '✗  Leaving distances or extensions in cm for Nm or N/m\n✓  Convert **cm → m (÷ 100)** whenever answers need **Nm** or **N/m**!'],
    ['t6', 'TRAP 6', '✗  Mixing up mass (kg) & weight (N) · multiplying newtons by g again\n✓  **Mass (kg)** stays constant · **Weight (N) = m × g** (if already N, stop!)'],
  ].map(([id, tab, text]) => [id, sci9Card(d.fg, text, {
    w: 700, size: 23, tab, tabCol: '#C62828', stroke: SCI9.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 775, 195);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 775, 355);
  d.pop(hk3, mid('hooks', 0.66), end('hooks') + 0.25, 775, 510);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
