/* Scene 4: Paper chromatography & Rf values.
   Stationary vs mobile phases -> Solubility & attraction partition ->
   P-B-S-F 4 practical rules -> SHOWPIECE live climbing 3-lane chromatogram (Pure A 1 spot, Mixture B 2 spots, Ref C match) ->
   Think Deeper different solvent test (black dye Rf=0.40 splits in ethanol) ->
   Rf formula + ruler + 0<Rf<1 + NO UNITS -> Worked Rf (3.6/8.0=0.45, 0.45*12=5.4 cm, 4.2/7.0=0.6) ->
   Real-world forensic ink & anti-doping labs. */
scene('chroma', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Phases & Solubility Panel ('phases' + 'solubility') */
  const phPanel = ep5Panel(d.fg, 710, 444, SCI9.accent, 'PAPER CHROMATOGRAPHY: TWO PHASES');
  // Tank drawing on left
  E('rect', { x: -312, y: -152, width: 204, height: 294, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: GLASS.stroke, 'stroke-width': 3 }, phPanel);
  E('rect', { x: -320, y: -162, width: 220, height: 14, rx: 5, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, phPanel);
  // Solvent pool at bottom
  E('rect', { x: -308, y: 98, width: 196, height: 40, rx: 6, fill: 'rgba(56,189,248,0.45)' }, phPanel);
  // Paper strip
  E('rect', { x: -270, y: -136, width: 120, height: 258, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2.5 }, phPanel);
  // Pencil baseline above solvent
  E('line', { x1: -270, y1: 82, x2: -150, y2: 82, stroke: '#475569', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' }, phPanel);
  // Rising solvent tint & moving dye spots
  const phSolv = E('rect', { x: -268, y: 82, width: 116, height: 16, fill: 'rgba(56,189,248,0.2)' }, phPanel);
  const hiSpot = E('circle', { cx: -234, cy: 82, r: 10, fill: '#06B6D4', stroke: '#0E7490', 'stroke-width': 2 }, phPanel);
  const loSpot = E('circle', { cx: -186, cy: 82, r: 10, fill: '#F06A8A', stroke: '#9D174D', 'stroke-width': 2 }, phPanel);
  T(phPanel, -210, 166, 'Paper + moving solvent', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right explanation boxes
  E('rect', { x: -82, y: -152, width: 406, height: 108, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: SCI9.gold, 'stroke-width': 2.5 }, phPanel);
  T(phPanel, 121, -118, 'STATIONARY PHASE (does NOT move)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(phPanel, 121, -86, 'Chromatography paper (water trapped', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(phPanel, 121, -60, 'inside its cellulose fibres).', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -82, y: -28, width: 406, height: 90, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2.5 }, phPanel);
  T(phPanel, 121, 6, 'MOBILE PHASE (moves upwards)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(phPanel, 121, 40, 'The solvent (e.g. water or ethanol) carrying dyes.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const solBox = G(phPanel);
  E('rect', { x: -82, y: 78, width: 406, height: 102, rx: 14, fill: 'rgba(34,197,94,0.15)', stroke: '#56D69B', 'stroke-width': 2.5 }, solBox);
  T(solBox, 121, 112, 'WHO TRAVELS FURTHER UP?', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(solBox, 121, 144, '**More soluble** in mobile phase & **less attracted**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(solBox, 121, 168, 'to stationary paper → climbs higher! (cyan > pink)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* 2. P-B-S-F Four Practical Rules ('rules') */
  const ruleSteps = sci9Steps(d.fg, 'CHROMATOGRAPHY RULES — HOOK: P-B-S-F', [
    ['1. PENCIL', '**Insoluble** graphite (pen ink dissolves!)'],
    ['2. BELOW', 'Solvent **below** line so spots stay put'],
    ['3. LID ON', 'Stops volatile **ethanol** evaporating'],
    ['4. MARK', 'Mark **solvent front** before it dries!'],
  ], { w: 710, stroke: SCI9.gold });
  const rulePanel = ruleSteps;

  /* 3. SHOWPIECE: Live 3-Lane Chromatogram Reading ('reading' + 'diffsolv') */
  const chPanel = ep5Panel(d.fg, 720, 456, SCI9.sky, 'READING A CHROMATOGRAM: PURE vs MIXTURE');
  // Big paper strip on left (x = -316..-44, y = -152..156)
  E('rect', { x: -316, y: -152, width: 272, height: 308, rx: 8, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3 }, chPanel);
  E('rect', { x: -314, y: 126, width: 268, height: 28, fill: 'rgba(56,189,248,0.42)' }, chPanel);
  // Pencil baseline y=108
  E('line', { x1: -316, y1: 108, x2: -44, y2: 108, stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, chPanel);
  // Solvent front line (animated y from 108 to -112)
  const sfLine = E('line', { x1: -316, y1: -112, x2: -44, y2: -112, stroke: '#0284C7', 'stroke-width': 3, 'stroke-dasharray': '8 4' }, chPanel);
  const sfTag = T(chPanel, -48, -120, 'Solvent front', { size: 15, weight: 800, anchor: 'end', fill: '#0284C7' });

  // Lane labels at bottom of paper
  T(chPanel, -258, 146, 'A (Pure)', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(chPanel, -180, 146, 'B (Mix)', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(chPanel, -102, 146, 'C (Ref)', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Animated spots
  const spA = E('circle', { cx: -258, cy: 108, r: 11, fill: '#14B8A6', stroke: '#0F766E', 'stroke-width': 2.5 }, chPanel);
  const spB1 = E('circle', { cx: -180, cy: 108, r: 11, fill: '#EF4444', stroke: '#991B1B', 'stroke-width': 2.5 }, chPanel);
  const spB2 = E('circle', { cx: -180, cy: 108, r: 11, fill: '#F59E0B', stroke: '#B45309', 'stroke-width': 2.5 }, chPanel);
  const spC = E('circle', { cx: -102, cy: 108, r: 11, fill: '#F59E0B', stroke: '#B45309', 'stroke-width': 2.5 }, chPanel);
  // Matching height dashed connector between B2 and C
  const matchLine = E('line', { x1: -180, y1: -48, x2: -102, y2: -48, stroke: '#D97706', 'stroke-width': 2.5, 'stroke-dasharray': '5 3' }, chPanel);

  // Right side A: Reading rules ('reading')
  const readInfo = G(chPanel);
  E('rect', { x: -16, y: -152, width: 350, height: 308, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, readInfo);
  T(readInfo, 159, -114, 'INTERPRETING SPOTS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(readInfo, 6, -68, '• **Lane A (1 spot):** Pure substance\n   (in this solvent).', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 26 });
  T(readInfo, 6, 8, '• **Lane B (2 spots):** Mixture of at\n   least two different dyes!', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB, lh: 26 });
  T(readInfo, 6, 84, '• **B & C same height:** Same Rf →\n   likely the **same substance**!', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FDE68A', font: FB, lh: 26 });

  // Right side B: Think Deeper different solvent ('diffsolv')
  const diffInfo = G(chPanel);
  E('rect', { x: -16, y: -152, width: 350, height: 308, rx: 16, fill: 'rgba(15,118,110,0.22)', stroke: '#2DD4BF', 'stroke-width': 3 }, diffInfo);
  T(diffInfo, 159, -116, 'THINK DEEPER: HIDDEN MIX!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(diffInfo, 159, -76, '1 spot in water (Rf = 0.40)\n≠ 100% proved pure!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 25 });
  // Mini split graphic: Water (1 black spot) -> Ethanol (2 spots!)
  E('rect', { x: 18, y: -20, width: 92, height: 102, rx: 6, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2 }, diffInfo);
  E('circle', { cx: 64, cy: 32, r: 9, fill: '#1E293B' }, diffInfo);
  T(diffInfo, 64, 72, 'Water: 1', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  arrow(diffInfo, 122, 32, 186, 32, { color: '#FFE45C', width: 4, head: 11 });
  E('rect', { x: 198, y: -20, width: 102, height: 102, rx: 6, fill: '#F8FAFC', stroke: '#56D69B', 'stroke-width': 2.5 }, diffInfo);
  E('circle', { cx: 249, cy: 10, r: 8.5, fill: '#2563EB' }, diffInfo);
  E('circle', { cx: 249, cy: 48, r: 8.5, fill: '#DC2626' }, diffInfo);
  T(diffInfo, 249, 72, 'Ethanol: 2!', { size: 14, weight: 800, anchor: 'middle', fill: '#15803D' });
  T(diffInfo, 159, 124, 'Repeat in a **different solvent** to check!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. Rf Formula & Sanity Check ('rfformula') */
  const rfPanel = ep5Panel(d.fg, 710, 434, SCI9.violet, 'RETENTION FACTOR (Rf) FORMULA');
  E('rect', { x: -322, y: -152, width: 644, height: 112, rx: 16, fill: 'rgba(139,92,246,0.2)', stroke: '#A78BFA', 'stroke-width': 3 }, rfPanel);
  T(rfPanel, 0, -108, 'distance moved by spot (from pencil baseline)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -230, y1: -94, x2: 230, y2: -94, stroke: '#FFFFFF', 'stroke-width': 3 }, rfPanel);
  T(rfPanel, -264, -86, 'Rf =', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rfPanel, 0, -64, 'distance moved by solvent front (from pencil baseline)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // 3 property badges
  [['0 < Rf < 1', 'Spot NEVER overtakes\nsolvent! (>1 means\ndivided upside down)', '#56D69B'],
   ['NO UNITS', 'cm ÷ cm cancel out!\nNever write\n"0.45 cm"', '#FFE45C'],
   ['FIXED RATIO', 'Constant in same\nsolvent & temp.\nChanges if altered!', '#38BDF8'],
  ].forEach(([hd, desc, col], i) => {
    const cx = -214 + i * 214;
    E('rect', { x: cx - 98, y: -16, width: 196, height: 186, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, rfPanel);
    T(rfPanel, cx, 24, hd, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(rfPanel, cx, 64, desc, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  });

  /* 5. Worked Rf Calculations ('rfworked') */
  const rfSteps = sci9Steps(d.fg, 'WORKED Rf: BLUE DYE & GREEN DYE', [
    ['PART (a)', '3.6 cm ÷ 8.0 cm = **0.45** (no units!)'],
    ['CHECK', '0 < **0.45** < 1 ✓ (spot below front)'],
    ['PART (b)', '12.0 cm run: 0.45 × 12.0 = **5.4 cm**!'],
    ['GREEN DYE', '4.2 cm ÷ 7.0 cm = **0.6** (no units!)'],
  ], { w: 710, stroke: SCI9.gold });
  const workPanel = rfSteps;

  /* 6. Real World: Forensic Ink & Anti-Doping ('forensic') */
  const forCmp = sci9Compare(d.fg,
    { title: 'FORENSIC INK ANALYSIS', col: '#38BDF8', body: '• Ink from a **forged cheque** is separated by chromatography\n• Matching **Rf values** and spot patterns link ink to a suspect pen!' },
    { title: 'SPORTS ANTI-DOPING', col: '#56D69B', body: '• Sports laboratories use advanced chromatography on **athletes\' samples**\n• Pinpoints tiny traces of banned substances by retention time and mass!' },
    { w: 710 }
  );

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('solubility') - 0.05, { set: 'stage', cast: { helix: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('rules') - 0.05, { set: 'room', cast: { beaker: { x: 210, y: 465, s: 0.94, mood: 'smug' } } })
    .shot(at('reading') - 0.05, { set: 'stage', cast: { spark: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('diffsolv') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('rfformula') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'happy' } } })
    .shot(at('rfworked') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('forensic') - 0.05, { set: 'room', cast: { helix: { x: 210, y: 465, s: 0.94, mood: 'happy' } } });

  d.pop(phPanel, at('phases') + 0.06, end('solubility') + 0.2, 775, 365);
  d.pop(rulePanel, at('rules') + 0.06, end('rules') + 0.2, 775, 365);
  d.pop(chPanel, at('reading') + 0.06, end('diffsolv') + 0.2, 775, 365);
  d.pop(rfPanel, at('rfformula') + 0.06, end('rfformula') + 0.2, 780, 365);
  d.pop(workPanel, at('rfworked') + 0.06, end('rfworked') + 0.2, 780, 365);
  d.pop(forCmp, at('forensic') + 0.06, end('forensic') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    // Phase panel rising solvent & two dyes
    const pSol = P(t, at('solubility') + 0.1, 2.2, easeOut);
    attr(phSolv, 'y', lerp(82, -102, pSol));
    attr(phSolv, 'height', 98 - lerp(82, -102, pSol));
    attr(hiSpot, 'cy', lerp(82, -62, pSol));
    attr(loSpot, 'cy', lerp(82, 26, pSol));
    op(solBox, P(t, at('solubility') + 0.1, 0.4, easeOut));

    // Rules steps
    ruleSteps.step(1 + P(t, mid('rules', 0.18), 0.3) + P(t, mid('rules', 0.38), 0.3) + P(t, mid('rules', 0.56), 0.3));

    // Live 3-lane chromatogram climbing
    const pRun = P(t, at('reading') + 0.15, 2.4, easeOut);
    const sfY = lerp(108, -112, pRun);
    attr(sfLine, 'y1', sfY); attr(sfLine, 'y2', sfY);
    attr(sfTag, 'y', sfY - 8);
    attr(spA, 'cy', lerp(108, -10, pRun));
    attr(spB1, 'cy', lerp(108, 36, pRun));
    attr(spB2, 'cy', lerp(108, -48, pRun));
    attr(spC, 'cy', lerp(108, -48, pRun));
    op(matchLine, P(t, mid('reading', 0.62), 0.35, easeOut));

    const inDiff = t >= at('diffsolv') - 0.05;
    op(readInfo, inDiff ? 0 : 1);
    op(diffInfo, inDiff ? 1 : 0);

    // Worked Rf steps
    rfSteps.step(1 + P(t, mid('rfworked', 0.18), 0.3) + P(t, mid('rfworked', 0.38), 0.3) + P(t, mid('rfworked', 0.56), 0.3));
  };
});
