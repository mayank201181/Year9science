/* Scene 7: Save yourself some marks (3 botany memory hooks + 6 rapid confessional Year 9 exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const banner = sci9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree botany memory hooks + six Year 9 exam traps to dodge', { w: 710, size: 30, stroke: SCI9.gold, boldFill: '#FFE45C' });
  const hk1 = sci9Card(d.fg, '**Wet Umbrellas Protect Sunny Leaves** — Waxy · Upper · Palisade · Spongy · Lower', { w: 705, size: 24, icon: 'tick', stroke: SCI9.emerald, boldFill: '#56D69B' });
  const hk2 = sci9Card(d.fg, '**B-E-R-I** — Boil · Ethanol water bath (flame OFF!) · Rinse · Iodine', { w: 705, size: 24, icon: 'tick', stroke: SCI9.gold, boldFill: '#FFE45C' });
  const hk3 = sci9Card(d.fg, '**XY goes high · Ph for Food** — Xylem = water UP · Phloem = sugars BOTH ways', { w: 705, size: 24, icon: 'tick', stroke: SCI9.sky, boldFill: '#7DD3FC' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  “CO₂ + water → energy + oxygen” · “plants only respire at night”\n✓  Product is **glucose + oxygen** · plants respire **24 hours a day**!'],
    ['t2', 'TRAP 2', '✗  Skipping destarching · heating ethanol directly over a Bunsen\n✓  **Destarch 24–48 h** first · **turn Bunsen OFF** (ethanol is **flammable**)!'],
    ['t3', 'TRAP 3', '✗  “High temperatures above 45 °C kill the enzymes”\n✓  Enzymes aren’t alive — say they **denature** (active site changes shape)!'],
    ['t4', 'TRAP 4', '✗  “Potometer measures transpiration directly” · “wind blows water out”\n✓  Measures **water uptake** · wind keeps a steeper **concentration gradient**!'],
    ['t5', 'TRAP 5', '✗  Swapping **pollination** with **fertilisation**\n✓  **Pollination** = pollen to stigma · **Fertilisation** = nuclei fuse (**ovule → seed**; **ovary → fruit**)!'],
    ['t6', 'TRAP 6', '✗  “0.5 m × 0.5 m = 0.5 m²” · throwing quadrats over your shoulder\n✓  Area = **0.25 m²** · use **random (x, y) coordinates** or a **belt transect**!'],
  ].map(([id, tab, text]) => [id, sci9Card(d.fg, text, { w: 705, size: 24, tab, tabCol: '#C62828', stroke: SCI9.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 760, 210);
  d.pop(hk2, mid('hooks', 0.28), end('hooks') + 0.25, 760, 355);
  d.pop(hk3, mid('hooks', 0.56), end('hooks') + 0.25, 760, 500);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 775, 380));

  return t => { d.upd(t); };
});
