/* Scene 6: Save yourself some marks (3 memory hooks + 7 rapid confessional Year 9 exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  const banner = sci9Card(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + seven Periodic Table exam traps to dodge', { w: 710, size: 30, stroke: SCI9.gold, boldFill: '#FFE45C' });
  const hk1 = sci9Card(d.fg, '**PEN & MAN** — Protons = Electrons = atomic Number · Mass − Atomic = Neutrons', { w: 710, size: 24, icon: 'tick', stroke: SCI9.sky, boldFill: SCI9.sky });
  const hk2 = sci9Card(d.fg, '**Group 1:** Bigger atom = Better Loser (**↑**) · **Group 7:** Smaller = Stronger Grabber (**↓**)', { w: 710, size: 24, icon: 'tick', stroke: SCI9.good, boldFill: SCI9.good });
  const hk3 = sci9Card(d.fg, '**F & Cl Fly** (Gas) · **Br Brews** (Liquid) · **I is Ice-solid** (Solid)', { w: 710, size: 24, icon: 'tick', stroke: SCI9.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  “Isotopes have the same electrons and different protons”\n✓  **Isotopes** have the **SAME protons** and **DIFFERENT neutrons**!'],
    ['t2', 'TRAP 2', '✗  Relying on top vs bottom · writing potassium as 2, 8, 9\n✓  **Smaller = atomic no.**, **larger = mass no.** · K is **2, 8, 8, 1**!'],
    ['t3', 'TRAP 3', '✗  “All Group 0 noble gases have 8 outer electrons”\n✓  **Helium has 2!** Always write **a full outer shell**!'],
    ['t4', 'TRAP 4', '✗  “Group 1 + water → metal oxide + O₂” · assuming m.p. rises\n✓  Makes **metal hydroxide + hydrogen** · Group 1 m.p. **DECREASES**!'],
    ['t5', 'TRAP 5', '✗  Swapping Group 1 (↑) & Group 7 (↓) · skipping “electrostatic”\n✓  Name **shells, distance/shielding, weaker electrostatic pull**, & **lost/gained**!'],
    ['t6', 'TRAP 6', '✗  Writing bare Cl or Br · letting Br₂ displace Cl⁻\n✓  Halogens are **diatomic** (**Cl₂, Br₂, I₂**) · **higher in Group 7 wins**!'],
    ['t7', 'TRAP 7', '✗  Swapping brittle and malleable · forgetting exceptions\n✓  **Brittle** = shatters (non-metal) · **Malleable** = flat (metal) · **Graphite & Hg**!'],
  ].map(([id, tab, text]) => [id, sci9Card(d.fg, text, { w: 700, size: 25, tab, tabCol: '#C62828', stroke: SCI9.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_wong: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { neel: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'helix', cast: { helix: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t7') - 0.05, { conf: 'ms_wong', cast: { ms_wong: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 760, 210);
  d.pop(hk2, mid('hooks', 0.28), end('hooks') + 0.25, 760, 360);
  d.pop(hk3, mid('hooks', 0.56), end('hooks') + 0.25, 760, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 775, 380));

  return t => { d.upd(t); };
});
