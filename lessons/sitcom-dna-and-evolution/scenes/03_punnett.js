/* Scene 3: Alleles, dominance & Punnett squares.
   6-card Genetics Vocabulary grid ('terms1' + 'terms2') ->
   SHOWPIECE Live Animated 2x2 Punnett Square Builder: Bb x Bb (1:2:1 genotype vs 3:1 phenotype) &
   Worked Pea Plant Test Cross Tt x tt (1:1, 50% short) ->
   Bonus BB x bb (100% Bb) & expected count (25% of 200 = 50) ->
   Independent Probability Coin-Toss Myth Smasher (4th baby still 25%!). */
scene('punnett', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Six-Card Genetics Vocabulary Grid ('terms1' + 'terms2') */
  const vocPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, vocPanel);
  T(vocPanel, 0, -180, 'GENETICS TOOLKIT — SIX ESSENTIAL TERMS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vData = [
    ['Alleles', 'Different versions of 1 gene (B / b)', '#38BDF8', -172, -94],
    ['Dominant (B)', 'Capital · Shows with just 1 copy', '#56D69B', 172, -94],
    ['Recessive (b)', 'Lower-case · Needs 2 copies (bb)', '#F06A8A', -172, 16],
    ['Genotype', 'Pair of allele letters (BB, Bb, bb)', '#F5B731', 172, 16],
    ['Homo- / Heterozygous', 'BB or bb (same) · Bb (carrier)', '#A78BFA', -172, 126],
    ['Phenotype', 'Observable physical trait seen', '#2DD4BF', 172, 126],
  ];
  const vCards = vData.map(([hd, desc, col, cx, cy]) => {
    const g = G(vocPanel);
    E('rect', { x: cx - 160, y: cy - 42, width: 320, height: 88, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, cx, cy - 8, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, cy + 25, desc, { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  /* 2. SHOWPIECE: Live 2x2 Punnett Square Builder ('bbsetup', 'bbfill', 'peaex') */
  const punPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, punPanel);
  const punHead = T(punPanel, 0, -182, 'PUNNETT SQUARE: Bb × Bb (BROWN vs BLUE EYES)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  function makeGrid(parent, topG, leftG, cells) {
    const g = G(parent);
    topG.forEach((txt, c) => {
      E('circle', { cx: -115 + c * 140, cy: -116, r: 24, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, g);
      T(g, -115 + c * 140, -108, txt, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    });
    leftG.forEach((txt, r) => {
      E('circle', { cx: -222, cy: -34 + r * 92, r: 24, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, g);
      T(g, -222, -26 + r * 92, txt, { size: 24, weight: 800, anchor: 'middle', fill: '#BBF7D0' });
    });
    const boxes = cells.map((cd, idx) => {
      const r = Math.floor(idx / 2), c = idx % 2;
      const bx = -185 + c * 140, by = -80 + r * 92;
      E('rect', { x: bx, y: by, width: 140, height: 92, fill: cd.bg, stroke: '#38BDF8', 'stroke-width': 3 }, g);
      const inner = G(g);
      T(inner, bx + 70, by + 44, cd.geno, { size: 30, weight: 800, anchor: 'middle', fill: cd.col });
      T(inner, bx + 70, by + 74, cd.pheno, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
      return inner;
    });
    g.boxes = boxes;
    return g;
  }

  // Sub-layer A: Bb x Bb
  const gBb = makeGrid(punPanel, ['B', 'b'], ['B', 'b'], [
    { geno: 'BB', pheno: 'Brown', bg: '#16324F', col: '#56D69B' },
    { geno: 'Bb', pheno: 'Brown', bg: '#16324F', col: '#56D69B' },
    { geno: 'Bb', pheno: 'Brown', bg: '#16324F', col: '#56D69B' },
    { geno: 'bb', pheno: 'Blue',  bg: '#4C1D42', col: '#FB7185' },
  ]);
  const bbRight = G(gBb);
  E('rect', { x: 112, y: -124, width: 222, height: 110, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bbRight);
  T(bbRight, 223, -92, 'GENOTYPE RATIO', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(bbRight, 223, -58, '1 BB : 2 Bb : 1 bb', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bbRight, 223, -28, '25% : 50% : 25%', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 112, y: 0, width: 222, height: 110, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, bbRight);
  T(bbRight, 223, 32, 'PHENOTYPE RATIO', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bbRight, 223, 66, '3 Brown : 1 Blue', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bbRight, 223, 94, '75% dom. : 25% rec.', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185' });

  T(gBb, 0, 174, 'Check whether exam asks for **GENOTYPE** (letters) or **PHENOTYPE** (trait)!', {
    size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB,
  });

  // Sub-layer B: Pea plant test cross Tt x tt
  const gPea = makeGrid(punPanel, ['T', 't'], ['t', 't'], [
    { geno: 'Tt', pheno: 'Tall',  bg: '#16324F', col: '#56D69B' },
    { geno: 'tt', pheno: 'Short', bg: '#4C1D42', col: '#FB7185' },
    { geno: 'Tt', pheno: 'Tall',  bg: '#16324F', col: '#56D69B' },
    { geno: 'tt', pheno: 'Short', bg: '#4C1D42', col: '#FB7185' },
  ]);
  E('rect', { x: 112, y: -116, width: 222, height: 218, rx: 16, fill: 'rgba(139,92,246,0.18)', stroke: '#A78BFA', 'stroke-width': 3 }, gPea);
  T(gPea, 223, -80, 'WORKED EXAMPLE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gPea, 223, -44, 'Tt × tt', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gPea, 223, -4, '2 Tall : 2 Short', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gPea, 223, 30, 'Ratio = 1 : 1', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gPea, 223, 68, 'Short (tt) = 2 ÷ 4\n= 50% probability!', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185', font: FB, lh: 23 });
  T(gPea, 0, 174, 'Test cross (heterozygous × homozygous recessive) gives a clean **1 : 1** split!', {
    size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB,
  });

  /* 3. Bonus Cross & Expected Count ('extracross') */
  const bonusCmp = sci9Compare(d.fg,
    { title: 'BB × bb Cross', col: SCI9.violet, body: 'Gametes: **B, B** × **b, b**\n\n**100% Bb** — every offspring is a heterozygous carrier showing the **dominant** trait!' },
    { title: 'Expected Offspring', col: SCI9.gold, body: '**Probability × Total offspring**\n\nExample: **25%** short × **200** pea seeds = **50** short plants expected!' },
    { w: 720 }
  );

  /* 4. Independent Coin-Toss Probability Smasher ('cointoss') */
  const coinPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.rose, 'stroke-width': 4 }, coinPanel);
  T(coinPanel, 0, -168, 'PROBABILITY MYTH SMASHER — INDEPENDENT COIN TOSS!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ['Child 1: Brown', 'Child 2: Brown', 'Child 3: Brown'].forEach((lbl, i) => {
    const b = chip(coinPanel, lbl, { size: 17.5, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
    tr(b, -214 + i * 172, -92);
  });
  const c4 = chip(coinPanel, 'Child 4: ?', { size: 18, fill: '#4C1D95', stroke: '#FFE45C', sw: 3, color: '#FFE45C' }); tr(c4, 268, -92);
  const badMyth = G(coinPanel);
  T(badMyth, 0, -12, '✗  "Child 4 is GUARANTEED blue eyes (bb)!"', { size: 25, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const mythStrike = strike(badMyth, -270, -20, 270, '#EF4444');
  const truthChip = chip(coinPanel, 'STILL 25% BLUE (1 IN 4) · 75% BROWN!', { size: 24, fill: '#14532D', stroke: '#56D69B', sw: 3.5, color: '#FFFFFF' }); tr(truthChip, 0, 74);
  T(coinPanel, 0, 150, 'Each fertilisation is an **independent** probability — DNA has no memory!', {
    size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB,
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('terms2') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('bbsetup') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('bbfill') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('peaex') - 0.05, { set: 'stage', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('extracross') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('cointoss') - 0.05, { conf: 'spark', cast: { spark: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } });

  d.pop(vocPanel, at('terms1') + 0.05, end('terms2') + 0.2, 780, 385);
  d.pop(punPanel, at('bbsetup') + 0.05, end('peaex') + 0.2, 780, 385);
  d.pop(bonusCmp, at('extracross') + 0.06, end('extracross') + 0.2, 780, 380);
  d.pop(coinPanel, at('cointoss') + 0.06, end('cointoss') + 0.25, 785, 385);

  return t => {
    d.upd(t);
    // 1. Stagger vocabulary cards across terms1 & terms2
    if (t >= at('terms1') && t <= end('terms2') + 0.3) {
      vCards.forEach((vc, i) => {
        const t0 = i < 3 ? mid('terms1', 0.05 + i * 0.28) : mid('terms2', 0.05 + (i - 3) * 0.28);
        op(vc, P(t, t0, 0.3, pop));
      });
    }
    // 2. Live Punnett Square switching & cell pop-in
    if (t >= at('bbsetup') && t <= end('peaex') + 0.3) {
      const onFill = t >= at('bbfill') - 0.05;
      const onPea = t >= at('peaex') - 0.05;
      op(gBb, onPea ? 0 : 1);
      op(gPea, onPea ? 1 : 0);
      if (onPea) {
        setText(punHead, 'WORKED PEA PLANT CROSS: Tt × tt (50% SHORT)');
        gPea.boxes.forEach((b, i) => op(b, P(t, mid('peaex', 0.22 + i * 0.12), 0.3, pop)));
      } else {
        setText(punHead, onFill ? 'PUNNETT SQUARE: Bb × Bb (1:2:1 vs 3:1)' : 'PUNNETT SQUARE SETUP: Bb × Bb');
        gBb.boxes.forEach((b, i) => op(b, onFill ? P(t, at('bbfill') + i * 0.22, 0.3, pop) : 0));
        op(bbRight, onFill ? P(t, mid('bbfill', 0.32), 0.4, pop) : 0);
      }
    }
    // 3. Coin-toss myth strike
    if (t >= at('cointoss') && t <= end('cointoss') + 0.3) {
      mythStrike.set(P(t, mid('cointoss', 0.38), 0.38, easeOut));
      const tp = P(t, mid('cointoss', 0.54), 0.38, pop);
      op(truthChip, clamp(tp * 2)); tr(truthChip, 0, 74, 0.78 + 0.22 * tp);
    }
  };
});
