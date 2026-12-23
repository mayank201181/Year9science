/* Scene 0: Cold open (no card). Lab S2 panic when Neel unveils his handmade revision poster
   claiming pale moths "decided" to turn black, sperm + egg = 92 chromosomes, and baby 4 is guaranteed
   blue eyes -> Helix chromosome-doubling alert -> Beaker coin-toss callout -> Spark DNA reality check ->
   Ms Wong frames the 37 trillion cells / 2 m DNA zoom -> BEAKER BREAKERS title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('title', sci9Title(d.bg, 'Episode 2: The Moth That Chose To Turn Black'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* Location pill */
  const loc = ep2Pill(d.fg, 'Lab S2 · Year 9 Science · Singapore', { size: 25, stroke: SCI9.accent });

  /* Neel's disastrous biology revision poster */
  const poster = G(d.fg);
  E('rect', { x: -255, y: -150, width: 510, height: 300, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, poster);
  const pTab = chip(poster, "NEEL'S POSTER", { size: 22, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(pTab, -255 + 26 + pTab.w / 2, -150, 1, -2);
  // Two mini moths + arrow
  const mPale = ep2Moth(poster, false, 0.9); tr(mPale, -150, -64);
  arrow(poster, -94, -64, -14, -64, { color: '#FFE45C', width: 4, head: 11 });
  T(poster, -54, -80, '"Decided!"', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const mDark = ep2Moth(poster, true, 0.9); tr(mDark, 42, -64);
  T(poster, 152, -60, '✗ Myth #1', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const sl1 = strike(poster, -210, -64, 96, '#EF4444');
  // Blunder 2 & 3 rows
  E('rect', { x: -230, y: -4, width: 460, height: 54, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#F87171', 'stroke-width': 2 }, poster);
  T(poster, 0, 30, '46 (sperm) + 46 (egg) = 92 chromosomes?!', { size: 19, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });
  E('rect', { x: -230, y: 66, width: 460, height: 54, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: SCI9.gold, 'stroke-width': 2 }, poster);
  T(poster, 0, 100, '3 brown-eyed kids → Baby 4 GUARANTEED blue!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* Helix chromosome doubling horror card */
  const helixCard = sci9Card(d.fg, '**If gametes carried 46 each:**\n**46 → 92 → 184 → 368** chromosomes!\nCounts would double every generation!', {
    w: 650, size: 28, stroke: SCI9.emerald, boldFill: '#FFE45C', tab: 'CHROMOSOME ALERT', tabCol: '#15803D',
  });
  const stampErr = sci9Stamp(d.fg, 'BIOLOGY ALERT!', '#EF4444');

  /* Beaker probability card */
  const beakerCard = sci9Card(d.fg, '**Punnett Probability Myth:**\n3 brown-eyed kids NEVER force Baby 4 to be blue!\nTwo **Bb** parents: every baby has a fresh **25%** chance of blue eyes.', {
    w: 640, size: 27, stroke: SCI9.violet, boldFill: '#FFE45C', tab: 'PROBABILITY CHECK', tabCol: '#6D28D9',
  });

  /* Spark moth myth card */
  const sparkCard = sci9Card(d.fg, '**Moths CANNOT choose their DNA!**\nIndividuals do not rewrite genes on command.\nLab S2 emergency biology rewrite starts now!', {
    w: 640, size: 27, stroke: SCI9.gold, boldFill: '#FFE45C', tab: 'MYTH BUSTED', tabCol: '#B45309',
  });

  /* Ms Wong roadmap card */
  const roadmap = sci9Card(d.fg, '**~2 METRES OF DNA PER BODY-CELL NUCLEUS**\nDNA & Genes · Variation · Punnett Squares · Natural Selection · Fossils & Biodiversity', {
    w: 700, size: 26, stroke: SCI9.accent, boldFill: '#56D69B',
  });

  /* Camera & Cast Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('neel1') - 0.05, { set: 'room', cast: { neel: { x: 205, y: 480, s: 0.96, mood: 'happy' }, helix: { x: 1015, y: 465, s: 0.88, mood: 'shock' } } })
    .shot(at('helix1') - 0.05, { conf: 'helix', cast: { helix: { x: 255, y: 425, s: 1.06, mood: 'shock' } } })
    .shot(at('beaker1') - 0.05, { set: 'room', cast: { beaker: { x: 220, y: 465, s: 0.94, mood: 'annoyed' } } })
    .shot(at('spark1') - 0.05, { conf: 'spark', cast: { spark: { x: 255, y: 425, s: 1.06, mood: 'annoyed' } } })
    .shot(at('wong1') - 0.05, { set: 'room', cast: { ms_wong: { x: 205, y: 480, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      neel:    { x: 200, y: 625, s: 0.45, mood: 'happy' },
      ms_wong: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      helix:   { x: 600, y: 625, s: 0.43, mood: 'smug' },
      beaker:  { x: 800, y: 625, s: 0.43, mood: 'happy' },
      spark:   { x: 1000, y: 625, s: 0.43, mood: 'happy' },
    } });

  d.lower('neel', at('neel1') + 0.1, 2.8);
  d.lower('helix', at('helix1') + 0.1, 2.8);
  d.lower('beaker', at('beaker1') + 0.1, 2.8);
  d.lower('spark', at('spark1') + 0.1, 2.8);
  d.lower('ms_wong', at('wong1') + 0.1, 2.8);
  d.shake(at('helix1') + 0.06, 9);
  d.shake(at('spark1') + 0.06, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(poster, at('neel1') + 0.08, end('neel1') + 0.2, 625, 315);
  d.pop(helixCard, at('helix1') + 0.08, end('helix1') + 0.2, 785, 305);
  d.pop(beakerCard, at('beaker1') + 0.08, end('beaker1') + 0.2, 775, 345);
  d.pop(sparkCard, at('spark1') + 0.08, end('spark1') + 0.2, 785, 355);
  d.pop(roadmap, at('wong1') + 0.08, end('wong1') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    sl1.set(P(t, mid('neel1', 0.45), 0.35, easeOut));

    const showSt = t >= mid('helix1', 0.55) && t < end('helix1') + 0.2;
    if (showSt) {
      tr(stampErr, 785, 505);
      stampErr.set(P(t, mid('helix1', 0.55), 0.35, linear));
    } else op(stampErr, 0);
  };
});
