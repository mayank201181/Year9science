/* Scene 3: Simple & fractional distillation.
   Ethanol (78 C) spilled into water (100 C) ->
   SHOWPIECE 1: Simple distillation rig + zoomed Liebig condenser counter-current flow (cold IN bottom, warm OUT top) ->
   SHOWPIECE 2: Fractional distillation glass-bead fractionating column with temperature gradient (hot bottom, cool top)
   and live separating water vs ethanol vapour -> Worked propanone (56 C) + water (100 C) ->
   Singapore Desalination & NEWater card. */
scene('distill', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Discovery Spill: Ethanol + Water ('spill') */
  const spillPanel = ep5Panel(d.fg, 700, 422, SCI9.gold, 'THE SPILL: ETHANOL (78 °C) + WATER (100 °C)');
  const spBk = beaker(spillPanel, 140, 160, { level: 0.68, liquid: '#A78BFA', marks: false }); tr(spBk, -210, 6);
  T(spillPanel, -210, 120, 'One clear miscible liquid', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });
  // Right checklist
  E('rect', { x: -82, y: -146, width: 400, height: 112, rx: 14, fill: 'rgba(139,92,246,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, spillPanel);
  T(spillPanel, 118, -108, '**Miscible** = liquids mix completely', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(spillPanel, 118, -74, '• Ethanol b.p. = **78 °C**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', boldFill: '#C4B5FD', font: FB });
  T(spillPanel, 118, -46, '• Water b.p. = **100 °C**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#38BDF8', font: FB });

  E('rect', { x: -82, y: -14, width: 400, height: 140, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, spillPanel);
  T(spillPanel, 118, 28, '✗ Filtration fails (no insoluble solid!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(spillPanel, 118, 66, '✗ Separating funnel fails (no layers!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(spillPanel, 118, 106, '✓ Use their different **boiling points**!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  /* 2. SHOWPIECE 1: Simple Distillation & Liebig Condenser ('simple' + 'liebig') */
  const simpPanel = ep5Panel(d.fg, 720, 456, SCI9.sky, 'SIMPLE DISTILLATION & LIEBIG CONDENSER');
  // Round-bottom flask
  E('circle', { cx: -222, cy: 52, r: 54, fill: 'rgba(56,189,248,0.28)', stroke: GLASS.stroke, 'stroke-width': 3.5 }, simpPanel);
  E('rect', { x: -236, y: -88, width: 28, height: 92, fill: 'rgba(200,230,250,0.12)', stroke: GLASS.stroke, 'stroke-width': 3.5 }, simpPanel);
  const sBuns = bunsen(simpPanel, 0.56); tr(sBuns, -222, 166); sBuns.set('blue');
  T(simpPanel, -222, 196, 'Solution (e.g. seawater)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Thermometer at side arm
  E('line', { x1: -222, y1: -144, x2: -222, y2: -54, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, simpPanel);
  E('circle', { cx: -222, cy: -52, r: 7, fill: '#EF4444' }, simpPanel);
  T(simpPanel, -222, -154, 'Thermometer', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Inner condenser tube + water jacket
  E('line', { x1: -208, y1: -56, x2: 196, y2: 34, stroke: GLASS.stroke, 'stroke-width': 9, 'stroke-linecap': 'round' }, simpPanel);
  const jacket = E('polygon', {
    points: '-134,-62 140,0 130,42 -144,-20',
    fill: 'rgba(45,212,191,0.34)', stroke: '#2DD4BF', 'stroke-width': 3.5,
  }, simpPanel);
  const jacketGlow = E('polygon', {
    points: '-134,-62 140,0 130,42 -144,-20',
    fill: 'none', stroke: '#FFE45C', 'stroke-width': 5,
  }, simpPanel);

  // Moving vapour/condensate dots inside inner tube
  const vDots = [0, 1, 2, 3, 4].map(i => E('circle', { r: 4.5, fill: i < 2 ? '#E0F2FE' : '#38BDF8' }, simpPanel));

  // Water IN (bottom) & OUT (top) arrows
  const wInG = G(simpPanel);
  arrow(wInG, 100, 114, 100, 38, { color: '#38BDF8', width: 5, head: 13 });
  T(wInG, 100, 138, 'Cold H₂O IN', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(wInG, 100, 160, '(BOTTOM!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wOutG = G(simpPanel);
  arrow(wOutG, -96, -54, -96, -124, { color: '#FB923C', width: 5, head: 13 });
  T(wOutG, -96, -134, 'Warm H₂O OUT (TOP)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  // Receiving beaker + distillate drop
  const recBk = beaker(simpPanel, 104, 108, { level: 0.35, liquid: '#38BDF8', marks: false }); tr(recBk, 236, 118);
  const dDrop = E('circle', { cx: 204, cy: 52, r: 4.5, fill: '#38BDF8' }, simpPanel);
  T(simpPanel, 236, 196, 'Pure distillate', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Counter-current callout box (appears on 'liebig' at top-right, clear of Warm H2O OUT)
  const liebigNote = G(simpPanel);
  E('rect', { x: 42, y: -158, width: 298, height: 84, rx: 12, fill: 'rgba(15,23,42,0.95)', stroke: SCI9.gold, 'stroke-width': 3 }, liebigNote);
  T(liebigNote, 191, -126, 'BOTTOM IN → TOP OUT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(liebigNote, 191, -98, 'Jacket stays FULL for max\ncounter-current cooling!', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 20 });

  /* 3. SHOWPIECE 2: Fractional Distillation Column ('fractional' + 'gradient') */
  const fracPanel = ep5Panel(d.fg, 720, 456, SCI9.violet, 'FRACTIONAL DISTILLATION: ETHANOL (78 °C) + WATER (100 °C)');
  // Round-bottom flask at bottom left
  E('circle', { cx: -210, cy: 102, r: 48, fill: 'rgba(167,139,250,0.34)', stroke: GLASS.stroke, 'stroke-width': 3.5 }, fracPanel);
  const fHeat = heatWaves(fracPanel, { n: 3, h: 28, spacing: 18, width: 3.5 }); tr(fHeat, -210, 174);
  T(fracPanel, -210, 198, 'Ethanol + Water', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });

  // Tall Fractionating Column with temperature gradient fill (cool blue top -> hot red bottom)
  E('rect', {
    x: -238, y: -122, width: 56, height: 182, rx: 8,
    fill: linGrad('#1E3A8A', '#991B1B', true), stroke: GLASS.stroke, 'stroke-width': 3.5, opacity: 0.9,
  }, fracPanel);
  // Glass beads packed inside column
  const beads = [];
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 3; col++) {
      const bx = -224 + col * 14 + (row % 2 ? 3 : -2);
      const by = -96 + row * 25;
      beads.push(E('circle', { cx: bx, cy: by, r: 6, fill: 'rgba(255,255,255,0.28)', stroke: '#E2E8F0', 'stroke-width': 1.3 }, fracPanel));
    }
  }
  // Temperature gradient tags
  T(fracPanel, -310, -104, 'Cooler', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(fracPanel, -310, -82, '78 °C', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fracPanel, -310, 26, 'Hotter', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fracPanel, -310, 48, '~100 °C', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Thermometer bulb at top of column
  E('line', { x1: -210, y1: -162, x2: -210, y2: -106, stroke: '#EF4444', 'stroke-width': 4.5 }, fracPanel);
  E('circle', { cx: -210, cy: -104, r: 6, fill: '#EF4444' }, fracPanel);

  // Side arm -> condenser -> pure ethanol flask
  E('line', { x1: -182, y1: -104, x2: 72, y2: -44, stroke: GLASS.stroke, 'stroke-width': 7, 'stroke-linecap': 'round' }, fracPanel);
  E('polygon', { points: '-142,-110 46,-66 38,-34 -150,-78', fill: 'rgba(45,212,191,0.3)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, fracPanel);
  const ethBk = beaker(fracPanel, 86, 90, { level: 0.45, liquid: '#C4B5FD', marks: false }); tr(ethBk, 96, 20);
  T(fracPanel, 96, 86, 'Pure Ethanol', { size: 16.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(fracPanel, 96, 108, '(78 °C — FIRST!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Animated ethanol dots rising all the way + water dots condensing & falling back!
  const ethDots = [0, 1, 2].map(() => E('circle', { r: 5.5, fill: '#C4B5FD', stroke: '#FFFFFF', 'stroke-width': 1.2 }, fracPanel));
  const watDots = [0, 1, 2].map(() => E('circle', { r: 5.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.2 }, fracPanel));

  // Right explanation cards
  E('rect', { x: 164, y: -158, width: 174, height: 156, rx: 14, fill: 'rgba(139,92,246,0.18)', stroke: '#A78BFA', 'stroke-width': 2.5 }, fracPanel);
  T(fracPanel, 251, -126, 'GLASS BEADS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fracPanel, 251, -92, 'Huge surface\narea + temp.\ngradient!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  const gradNote = G(fracPanel);
  E('rect', { x: 164, y: 12, width: 174, height: 178, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, gradNote);
  T(gradNote, 251, 40, 'WHO WINS?', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gradNote, 251, 68, 'Water (100 °C)\ncondenses &\ndrips back.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB, lh: 20 });
  T(gradNote, 251, 140, 'Ethanol (78 °C)\ndistils FIRST!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 21 });

  /* 4. Worked Example: Propanone (56 C) + Water (100 C) ('propanone') */
  const propSteps = sci9Steps(d.fg, 'WORKED: PROPANONE (56 °C) + WATER (100 °C)', [
    ['MIXTURE', 'Two **miscible liquids** (different b.p.)'],
    ['METHOD', '**Fractional distillation** (column + beads)'],
    ['COMPARE', 'Propanone **56 °C** < Water **100 °C**'],
    ['FIRST OUT', '**Propanone** reaches top & condenses **first**!'],
  ], { w: 710, stroke: SCI9.gold });
  const propPanel = propSteps;

  /* 5. Real World: Singapore Desalination & NEWater ('newater') */
  const sgPanel = ep5Panel(d.fg, 700, 404, SCI9.accent, 'SINGAPORE DESALINATION & NEWATER');
  E('rect', { x: -320, y: -138, width: 640, height: 126, rx: 16, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sgPanel);
  T(sgPanel, 0, -96, 'Seawater & Reclaimed Water  →  Ultra-Clean Drinking Water', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sgPanel, 0, -54, 'Uses **membrane filtration** + **reverse osmosis** (no distilling)', {
    size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB,
  });

  E('rect', { x: -320, y: 8, width: 640, height: 146, rx: 16, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, sgPanel);
  T(sgPanel, 0, 48, 'CONTINUOUS PURITY TESTING', { size: 19, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(sgPanel, 0, 88, '• Electrical **conductivity** checks (dissolved ions removed)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(sgPanel, 0, 122, '• Samples also tested for **bacteria** and other **chemicals**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  /* Shots */
  d.shot(0, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'shock', sweat: 1 } } })
    .shot(at('simple') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('liebig') - 0.05, { set: 'stage', cast: { spark: { x: 210, y: 465, s: 0.94, mood: 'smug' } } })
    .shot(at('fractional') - 0.05, { set: 'stage', cast: { beaker: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('gradient') - 0.05, { set: 'stage', cast: { helix: { x: 210, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('propanone') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('newater') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } });

  d.pop(spillPanel, at('spill') + 0.06, end('spill') + 0.2, 775, 365);
  d.pop(simpPanel, at('simple') + 0.06, end('liebig') + 0.2, 775, 365);
  d.pop(fracPanel, at('fractional') + 0.06, end('gradient') + 0.2, 775, 365);
  d.pop(propPanel, at('propanone') + 0.06, end('propanone') + 0.2, 780, 365);
  d.pop(sgPanel, at('newater') + 0.06, end('newater') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    sBuns.upd(t);
    fHeat.upd(t);

    // Simple distillation moving vapour & distillate drop
    vDots.forEach((dot, i) => {
      const f = ((t * 0.45 + i * 0.2) % 1);
      attr(dot, 'cx', lerp(-204, 192, f));
      attr(dot, 'cy', lerp(-54, 34, f));
      op(dot, Math.sin(f * Math.PI));
    });
    const df = (t * 1.2) % 1;
    attr(dDrop, 'cy', 38 + df * 52);
    op(dDrop, 1 - df * 0.4);

    // Liebig condenser highlight pulse
    const onLiebig = t >= at('liebig') - 0.05;
    op(jacketGlow, onLiebig ? 0.55 + 0.45 * wave(t, 1.0) : 0);
    op(liebigNote, P(t, at('liebig') + 0.15, 0.4, easeOut));

    // Fractional column live separation
    op(gradNote, P(t, at('gradient') + 0.1, 0.4, easeOut));
    ethDots.forEach((dot, i) => {
      const f = ((t * 0.4 + i * 0.33) % 1);
      if (f < 0.55) {
        const u = f / 0.55;
        attr(dot, 'cx', -210 + Math.sin(u * 12) * 10);
        attr(dot, 'cy', lerp(56, -104, u));
      } else {
        const u = (f - 0.55) / 0.45;
        attr(dot, 'cx', lerp(-182, 76, u));
        attr(dot, 'cy', lerp(-104, -44, u));
      }
      op(dot, t >= at('fractional') ? 1 : 0);
    });
    watDots.forEach((dot, i) => {
      const f = ((t * 0.5 + i * 0.33) % 1);
      // Rise halfway up column, then drip back down!
      const y = f < 0.5 ? lerp(56, -24, f * 2) : lerp(-24, 56, (f - 0.5) * 2);
      attr(dot, 'cx', -222 + i * 12);
      attr(dot, 'cy', y);
      op(dot, t >= at('gradient') - 0.1 ? 1 : 0);
    });

    propSteps.step(1 + P(t, mid('propanone', 0.18), 0.3) + P(t, mid('propanone', 0.38), 0.3) + P(t, mid('propanone', 0.56), 0.3));
  };
});
