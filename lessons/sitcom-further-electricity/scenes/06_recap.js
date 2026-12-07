/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Year 9 Electricity exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const banner = sci9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\n3 memory hooks + 6 Year 9 Electricity exam traps', {
    w: 700, size: 30, stroke: SCI9.gold, boldFill: '#FFE45C',
  });
  const hk1 = sci9Card(d.fg, '**Q = It** (Quit)  ·  **V = IR** (Vir)  ·  **P = IV** (Piv)', {
    w: 710, size: 24, icon: 'tick', stroke: SCI9.sky, boldFill: '#7DD3FC',
  });
  const hk2 = sci9Card(d.fg, '**L-U-R-D** (Light↑ R↓)  &  **T-U-R-D** (Temp↑ R↓)', {
    w: 710, size: 24, icon: 'tick', stroke: SCI9.emerald, boldFill: '#56D69B',
  });
  const hk3 = sci9Card(d.fg, '**bLue Left** (Neutral) · **bRown Right** (Live+Fuse) · **sTriped Top** (Earth)', {
    w: 710, size: 22.5, icon: 'tick', stroke: SCI9.gold, boldFill: '#FFE45C',
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Plugging minutes, milliamps, or kilowatts straight into formulas\n✓  Convert FIRST: **min × 60 → s**, **mA ÷ 1000 → A**, **kW × 1000 → W**!'],
    ['t2', 'TRAP 2', '✗  Saying series current gets "used up" · adding parallel R₁ + R₂\n✓  Series I is **identical** · parallel **R_total < smallest branch**!'],
    ['t3', 'TRAP 3', '✗  Reading steep I–V slope as big R · treating thermistor like a filament\n✓  Steeper I–V = **LOWER R** (1÷R) · hot filament **R↑**, hot thermistor **R↓**!'],
    ['t4', 'TRAP 4', '✗  Wiring a voltmeter in series · leaving gaps at circuit corners\n✓  **Ammeter in SERIES** (low R) · **Voltmeter in PARALLEL** (high R)!'],
    ['t5', 'TRAP 5', '✗  Putting fuse/switch in neutral · thinking 13 A is safer on a 1 A lamp\n✓  Fuse & switch in **brown LIVE wire** · pick rating **just above** normal I!'],
    ['t6', 'TRAP 6', '✗  Writing "protons moved" or "gained protons" in static electricity\n✓  Protons stay locked — positive means it **lost negative electrons**!'],
  ].map(([id, tab, text]) => [id, sci9Card(d.fg, text, {
    w: 700, size: 23, tab, tabCol: '#C62828', stroke: SCI9.gold, boldFill: '#56D69B',
  })]);

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 445, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 775, 195);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 775, 355);
  d.pop(hk3, mid('hooks', 0.66), end('hooks') + 0.25, 775, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.22, 780, 380));

  return t => { d.upd(t); };
});
