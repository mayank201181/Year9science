/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Year 9 exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const banner = sci9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 Year 9 Chemistry exam traps', {
    w: 700, size: 30, stroke: SCI9.gold, boldFill: '#FFE45C',
  });
  const hk1 = sci9Card(d.fg, '**Monkeys Eat Peeled Bananas** → CH₄, C₂H₆, C₃H₈, C₄H₁₀', {
    w: 710, size: 23, icon: 'tick', stroke: SCI9.sky, boldFill: '#7DD3FC',
  });
  const hk2 = sci9Card(d.fg, '**Really Polite Kids Don\'t Fight Bullies** → Top to Bottom fractions', {
    w: 710, size: 23, icon: 'tick', stroke: SCI9.emerald, boldFill: '#56D69B',
  });
  const hk3 = sci9Card(d.fg, '**C → H → O** → Balance combustion Carbon, Hydrogen, Oxygen LAST!', {
    w: 710, size: 23, icon: 'tick', stroke: SCI9.rose, boldFill: '#FDA4AF',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  "Hydrocarbons contain carbon and hydrogen" (forgetting ONLY)\n✓  Hydrogen and carbon atoms **ONLY** — ethanol (**C₂H₅OH**) has O!'],
    ['t2', 'TRAP 2', '✗  "Long alkanes boil higher because covalent C–C bonds break"\n✓  Stronger **intermolecular forces** (higher b.p., **higher viscosity**, **lower flammability**)!'],
    ['t3', 'TRAP 3', '✗  Cool bottom / hot top · "distillation cracks long molecules"\n✓  **HOT bottom (~350 °C) → COOL top (~25 °C)** · physical separation (**cracking** breaks C–C)!'],
    ['t4', 'TRAP 4', '✗  "Alkenes turn bromine water clear" · unbalanced cracking H counts\n✓  **Orange → COLOURLESS** (never clear!) · check BOTH **C** and **H** atoms!'],
    ['t5', 'TRAP 5', '✗  Swapping toxic CO with CO₂ · saying CO₂ causes acid rain / ozone hole\n✓  **CO** = toxic haemoglobin blocker · **CO₂** = greenhouse gas (global warming)!'],
    ['t6', 'TRAP 6', '✗  "NOₓ comes from petrol" · "catalytic converters stop global warming"\n✓  **SO₂** = fuel sulfur · **NOₓ** = **air N₂ + O₂** in hot engines · converters still emit **CO₂**!'],
  ].map(([id, tab, text]) => [id, sci9Card(d.fg, text, {
    w: 715, size: 22.5, tab, tabCol: '#C62828', stroke: SCI9.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 775, 205);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 775, 355);
  d.pop(hk3, mid('hooks', 0.66), end('hooks') + 0.25, 775, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
