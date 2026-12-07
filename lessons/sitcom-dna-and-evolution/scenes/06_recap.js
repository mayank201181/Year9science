/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Year 9 exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const banner = sci9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 Year 9 Biology exam traps', {
    w: 700, size: 30, stroke: SCI9.gold, boldFill: '#FFE45C',
  });
  const hk1 = sci9Card(d.fg, '**Apples in the Tree, Cars in the Garage** → **A–T** and **C–G**', {
    w: 710, size: 24, icon: 'tick', stroke: SCI9.sky, boldFill: '#7DD3FC',
  });
  const hk2 = sci9Card(d.fg, '**V-C-S-R-G** → Variation, Compete, Survive, Reproduce, Generations', {
    w: 710, size: 24, icon: 'tick', stroke: SCI9.emerald, boldFill: '#56D69B',
  });
  const hk3 = sci9Card(d.fg, '**H-C-P-D-C** → Habitat, Climate, Predators, Diseases, Competitors', {
    w: 710, size: 24, icon: 'tick', stroke: SCI9.rose, boldFill: '#FDA4AF',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Gametes = 46 · forgetting to double %A in Chargaff\n✓  Gametes = **half** (**23**) · subtract **2 × %A** from **100%**, then ÷ 2!'],
    ['t2', 'TRAP 2', '✗  Height is purely genetic · bar chart with gaps for height\n✓  Height = **both** genes + env. · Continuous = **histogram** (touching bars)!'],
    ['t3', 'TRAP 3', '✗  Mixing up genotype & phenotype · 3:1 guarantees 1 recessive\n✓  **Genotype** = letters (**Bb**) · **Phenotype** = trait · **25%** per pregnancy!'],
    ['t4', 'TRAP 4', '✗  "Bacteria become immune" or "decide to adapt"\n✓  Random **mutation** → **resistant** bacteria survive & pass **alleles**!'],
    ['t5', 'TRAP 5', '✗  Lamarck: stretched giraffe necks or scars pass to offspring\n✓  Acquired traits do NOT alter DNA — always name **alleles / genes**!'],
    ['t6', 'TRAP 6', '✗  Fossils in igneous rock · confusing endangered with extinct\n✓  **Sedimentary rock** · **soft-bodied** decayed · **extinct = zero left**!'],
  ].map(([id, tab, text]) => [id, sci9Card(d.fg, text, {
    w: 700, size: 24, tab, tabCol: '#C62828', stroke: SCI9.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 775, 205);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 775, 355);
  d.pop(hk3, mid('hooks', 0.66), end('hooks') + 0.25, 775, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
