/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Year 9 exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const banner = sci9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six Year 9 practical traps to dodge', { w: 710, size: 30, stroke: SCI9.gold, boldFill: '#FFE45C' });
  const hk1 = sci9Card(d.fg, '**CORMS** — Change · Object · Repeats (3+) · Measure · Same CVs', { w: 700, size: 25, icon: 'tick', stroke: SCI9.sky, boldFill: SCI9.sky });
  const hk2 = sci9Card(d.fg, '**DRY MIX** — Dependent (Responding) on Y · Manipulated (IV) on X', { w: 700, size: 25, icon: 'tick', stroke: SCI9.good, boldFill: SCI9.good });
  const hk3 = sci9Card(d.fg, '**SLAPUK** — Scale · Line of best fit · Axes · Points (×) · Units · Key', { w: 700, size: 25, icon: 'tick', stroke: SCI9.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  “Keep the amount of acid the same”\n✓  Specify **volume** (**25 cm³**), **mass** (**2.0 g**), or **concentration**!'],
    ['t2', 'TRAP 2', '✗  Units inside data cells · dividing mean by original trial count\n✓  Units in **headers ONLY** · drop **anomalies** · divide by **concordant** count!'],
    ['t3', 'TRAP 3', '✗  Swapped axes · dot-to-dot zig-zag · any straight line = proportional\n✓  **IV on x, DV on y** · smooth best-fit · **straight through (0, 0)**!'],
    ['t4', 'TRAP 4', '✗  Conclusion says only “it went up” with zero numbers\n✓  **PEE**: name BOTH variables + quote **2+ numbers with units** + explain!'],
    ['t5', 'TRAP 5', '✗  Mixing up precise vs accurate · repeatable vs reproducible\n✓  **Precise** = tight cluster · **Accurate** = near true · **Re-p-eatable** = same **p**erson!'],
    ['t6', 'TRAP 6', '✗  “Do more repeats to fix zero error” · “be more careful”\n✓  **True = Measured − Zero error** (watch signs!) · name **water bath / light gate**!'],
  ].map(([id, tab, text]) => [id, sci9Card(d.fg, text, { w: 700, size: 25, tab, tabCol: '#C62828', stroke: SCI9.gold, boldFill: '#56D69B' })]);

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
