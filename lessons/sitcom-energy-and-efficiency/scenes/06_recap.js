/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Year 9 Physics exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const banner = sci9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 Year 9 Physics exam traps', {
    w: 700, size: 30, stroke: SCI9.gold, boldFill: '#FFE45C',
  });
  const hk1 = sci9Card(d.fg, '**Kids Get Extra Treats Causing Nasty Messy Explosions** → 8 stores', {
    w: 710, size: 22.5, icon: 'tick', stroke: SCI9.sky, boldFill: '#7DD3FC',
  });
  const hk2 = sci9Card(d.fg, '**M-E-H-R** (Make Every House Run) → 4 transfer pathways', {
    w: 710, size: 24, icon: 'tick', stroke: SCI9.emerald, boldFill: '#56D69B',
  });
  const hk3 = sci9Card(d.fg, '**H-E-D-R-S** (Hot Elephants Dance Right Skyward) → convection', {
    w: 710, size: 23.5, icon: 'tick', stroke: SCI9.rose, boldFill: '#FDA4AF',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Listing light, sound or electricity as stores · saying energy is "lost"\n✓  Those are **pathways**! Wasted energy is **dissipated** thermally!'],
    ['t2', 'TRAP 2', '✗  Dividing wasted by total · efficiency > 100% · writing 0.65%\n✓  **Useful ÷ Total** (always **≤ 1** or **≤ 100%**); **0.65 = 65%**!'],
    ['t3', 'TRAP 3', '✗  Writing "heat rises" in convection questions\n✓  Heated fluid **expands**, becomes **less dense**, and **rises**!'],
    ['t4', 'TRAP 4', '✗  Saying a vacuum stops IR · forgetting matt black emits fast\n✓  **Matt black** absorbs & **emits** best · **IR** crosses a **vacuum**!'],
    ['t5', 'TRAP 5', '✗  Leaving time in minutes, distance in cm, or power in kW\n✓  Convert **min → s (×60)**, **cm → m (÷100)**, **kW → W (×1000)**!'],
    ['t6', 'TRAP 6', '✗  Calling nuclear power renewable because it emits zero CO₂\n✓  **Nuclear** = **zero CO₂** in operation, YET **non-renewable** (finite U)!'],
  ].map(([id, tab, text]) => [id, sci9Card(d.fg, text, {
    w: 700, size: 23.5, tab, tabCol: '#C62828', stroke: SCI9.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 775, 220);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 375);
  d.pop(hk3, mid('hooks', 0.54), end('hooks') + 0.25, 775, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
