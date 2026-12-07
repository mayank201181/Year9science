/* Scene 5: Static electricity & charging by friction.
   Atomic rule: ONLY negative electrons move (protons locked in nuclei!) ->
   SHOWPIECE Animated Polythene Rod + Dry Cloth friction (e- jump cloth -> rod: cloth +, rod -) ->
   Perspex (Acrylic) Rod + Dry Woollen Cloth (e- jump rod -> cloth: rod +, cloth -; NEVER "gained protons"!) ->
   Electrostatic Force Rules (Like Repel / Unlike Attract animated spheres) ->
   Changi Airport Aircraft Refuelling & Copper Earthing Strap Safety. */
scene('static', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Atomic Rule: Protons Locked, Electrons Move ('friction') */
  const atomPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, atomPanel);
  T(atomPanel, 0, -178, 'STATIC ELECTRICITY: CHARGING INSULATORS BY FRICTION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Atom diagram on left
  const ax = -155, ay = -14;
  E('circle', { cx: ax, cy: ay, r: 108, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, atomPanel);
  E('circle', { cx: ax, cy: ay, r: 44, fill: 'rgba(239,68,68,0.2)', stroke: '#FF6B6B', 'stroke-width': 3 }, atomPanel);
  // Locked protons in nucleus
  [[-12, -10], [12, -8], [0, 12]].forEach(([dx, dy]) => {
    const p = ep9Charge(atomPanel, '+', 11); tr(p, ax + dx, ay + dy);
  });
  T(atomPanel, ax, ay + 64, 'Nucleus: LOCKED!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Orbiting outer electrons
  const orbE = [0, 1, 2].map(i => ({ el: ep9Charge(atomPanel, '-', 11), a0: i * TAU / 3 }));

  // Right callout boxes
  E('rect', { x: 10, y: -136, width: 318, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, atomPanel);
  T(atomPanel, 169, -100, 'ELECTRONS (e⁻) MOVE! ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(atomPanel, 169, -62, 'Rubbing two **insulators** transfers\nONLY negative **electrons**!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  E('rect', { x: 10, y: -2, width: 318, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, atomPanel);
  T(atomPanel, 169, 34, 'PROTONS (+) NEVER MOVE! ✗', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(atomPanel, 169, 72, 'Locked tight inside atomic nuclei!\nNEVER write "protons moved"!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB, lh: 24 });

  E('rect', { x: -326, y: 138, width: 652, height: 58, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.2 }, atomPanel);
  T(atomPanel, 0, 174, 'Gain electrons → **Negative (−)**     ·     Lose electrons → **Positive (+)**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. SHOWPIECE: Polythene Rod + Dry Cloth ('polythene') */
  const polyPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.sky, 'stroke-width': 4 }, polyPanel);
  T(polyPanel, 0, -178, 'EXAMPLE 1: POLYTHENE ROD + DRY CLOTH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Dry Cloth (left, loses e-, turns +)
  E('rect', { x: -316, y: -96, width: 196, height: 144, rx: 20, fill: 'rgba(255,107,107,0.16)', stroke: '#FF6B6B', 'stroke-width': 3.5 }, polyPanel);
  T(polyPanel, -218, -50, 'DRY CLOTH', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(polyPanel, -218, -12, '+   +   +', { size: 28, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(polyPanel, -218, 28, 'Loses e⁻ → Positive (+)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Polythene Rod (right, gains e-, turns -)
  E('rect', { x: 110, y: -64, width: 212, height: 80, rx: 32, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3.5 }, polyPanel);
  T(polyPanel, 216, -28, 'POLYTHENE ROD', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(polyPanel, 216, 4, '−   −   −', { size: 28, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(polyPanel, 216, 46, 'Gains e⁻ → Negative (−)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Transfer arrow + animated jumping electrons
  ep9Arrow(polyPanel, -104, -24, 96, -24, '#38BDF8', 5);
  T(polyPanel, -4, -76, 'Electrons (e⁻) jump!', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const polyE = [0, 1, 2].map(i => ({ el: ep9Charge(polyPanel, '-', 12), ph: i / 3 }));

  E('rect', { x: -324, y: 108, width: 648, height: 84, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.2 }, polyPanel);
  T(polyPanel, 0, 142, 'Friction transfers **electrons** from the dry cloth onto the polythene rod.', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(polyPanel, 0, 174, 'Polythene gains negative charge (**−**) · Cloth left positively charged (**+**)!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 3. Perspex (Acrylic) Rod + Dry Woollen Cloth ('perspex') */
  const perPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.emerald, 'stroke-width': 4 }, perPanel);
  T(perPanel, 0, -178, 'EXAMPLE 2: PERSPEX ROD + WOOLLEN CLOTH', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Perspex Rod (left, LOSES e-, turns +)
  E('rect', { x: -322, y: -64, width: 212, height: 80, rx: 32, fill: 'rgba(255,107,107,0.18)', stroke: '#FF6B6B', 'stroke-width': 3.5 }, perPanel);
  T(perPanel, -216, -28, 'PERSPEX ROD', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(perPanel, -216, 4, '+   +   +', { size: 28, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(perPanel, -216, 46, 'Loses e⁻ → Positive (+)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Woollen Cloth (right, GAINS e-, turns -)
  E('rect', { x: 120, y: -96, width: 196, height: 144, rx: 20, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3.5 }, perPanel);
  T(perPanel, 218, -50, 'WOOLLEN CLOTH', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(perPanel, 218, -12, '−   −   −', { size: 28, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(perPanel, 218, 28, 'Gains e⁻ → Negative (−)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  ep9Arrow(perPanel, -96, -24, 104, -24, '#38BDF8', 5);
  T(perPanel, 4, -76, 'Electrons move OFF rod!', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const perE = [0, 1, 2].map(i => ({ el: ep9Charge(perPanel, '-', 12), ph: i / 3 }));

  E('rect', { x: -324, y: 108, width: 648, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, perPanel);
  T(perPanel, 0, 142, 'Exam phrasing: "**Electrons move OFF the perspex rod** onto the woollen cloth."', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(perPanel, 0, 174, 'NEVER say "it gained protons" — protons NEVER move!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 4. Electrostatic Force Rules ('forces') */
  const forcePanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, forcePanel);
  T(forcePanel, 0, -178, 'ELECTROSTATIC FORCE RULES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Row 1: Like charges repel (+ / + and - / -)
  E('rect', { x: -326, y: -144, width: 652, height: 156, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.8 }, forcePanel);
  T(forcePanel, 0, -108, 'LIKE CHARGES REPEL (PUSH APART)', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const repL1 = ep9Charge(forcePanel, '+', 26), repR1 = ep9Charge(forcePanel, '+', 26);
  const repL2 = ep9Charge(forcePanel, '-', 26), repR2 = ep9Charge(forcePanel, '-', 26);
  ep9Arrow(forcePanel, -214, -46, -284, -46, '#FF6B6B', 4.5);
  ep9Arrow(forcePanel, -106, -46, -36, -46, '#FF6B6B', 4.5);
  ep9Arrow(forcePanel, 106, -46, 36, -46, '#38BDF8', 4.5);
  ep9Arrow(forcePanel, 214, -46, 284, -46, '#38BDF8', 4.5);

  // Row 2: Unlike charges attract (+ -> <- -)
  E('rect', { x: -326, y: 30, width: 652, height: 156, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.8 }, forcePanel);
  T(forcePanel, 0, 66, 'UNLIKE (OPPOSITE) CHARGES ATTRACT (PULL TOGETHER)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const attL = ep9Charge(forcePanel, '+', 28), attR = ep9Charge(forcePanel, '-', 28);
  ep9Arrow(forcePanel, -124, 128, -42, 128, '#56D69B', 5);
  ep9Arrow(forcePanel, 124, 128, 42, 128, '#56D69B', 5);

  /* 5. Changi Airport Refuelling & Earthing Cable ('changi') */
  const chgPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, chgPanel);
  T(chgPanel, 0, -178, 'CHANGI AIRPORT: AIRCRAFT REFUELLING EARTHING STRAP', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Fuel Tanker (left) + Aircraft Wing (right)
  E('rect', { x: -316, y: -116, width: 176, height: 90, rx: 12, fill: '#1E293B', stroke: '#F59E0B', 'stroke-width': 3 }, chgPanel);
  T(chgPanel, -228, -76, 'FUEL TANKER', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chgPanel, -228, -48, 'Aviation fuel', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Aircraft body + wing
  E('path', { d: 'M94,-78 L314,-118 L314,-42 L94,-58 Z', fill: '#E2E8F0', stroke: '#38BDF8', 'stroke-width': 3 }, chgPanel);
  T(chgPanel, 224, -74, 'AIRCRAFT WING', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Fuel hose (top)
  const fuelHose = wire(chgPanel, [[-140, -92], [94, -76]], { color: '#64748B', width: 8, dot: 5, dotColor: '#F59E0B', spacing: 42 });
  T(chgPanel, -22, -108, 'Fuel flow friction → static!', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Copper Earthing Cable draining electrons safely down to Ground
  const earthCable = wire(chgPanel, [[146, -54], [20, 42], [-20, 42], [-20, 96]], { color: '#F59E0B', width: 5, dot: 5.5, dotColor: '#38BDF8', spacing: 38 });
  // Ground symbol
  E('line', { x1: -50, y1: 96, x2: 10, y2: 96, stroke: '#56D69B', 'stroke-width': 4 }, chgPanel);
  E('line', { x1: -38, y1: 106, x2: -2, y2: 106, stroke: '#56D69B', 'stroke-width': 4 }, chgPanel);
  E('line', { x1: -28, y1: 116, x2: -12, y2: 116, stroke: '#56D69B', 'stroke-width': 4 }, chgPanel);
  T(chgPanel, 128, 36, 'Copper earthing cable\ndrains e⁻ safely to ground!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 22 });

  E('rect', { x: -326, y: 136, width: 652, height: 64, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.2 }, chgPanel);
  T(chgPanel, 0, 174, 'Earthing prevents static voltage build-up → **ZERO fuel-vapour sparks!** ✓', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'annoyed' } } })
    .shot(at('polythene') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('perspex') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('forces') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('changi') - 0.05, { set: 'room', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(atomPanel, at('friction') + 0.05, end('friction') + 0.2, 780, 385);
  d.pop(polyPanel, at('polythene') + 0.05, end('polythene') + 0.2, 780, 385);
  d.pop(perPanel, at('perspex') + 0.05, end('perspex') + 0.2, 780, 385);
  d.pop(forcePanel, at('forces') + 0.05, end('forces') + 0.2, 780, 385);
  d.pop(chgPanel, at('changi') + 0.05, end('changi') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    const sp = S.reduce ? 0 : 1;
    if (t >= at('friction') && t <= end('friction') + 0.3) {
      orbE.forEach(({ el, a0 }) => {
        const a = a0 + t * 1.3 * sp;
        tr(el, ax + Math.cos(a) * 108, ay + Math.sin(a) * 108);
      });
    }
    if (t >= at('polythene') && t <= end('polythene') + 0.3) {
      polyE.forEach(({ el, ph }) => {
        const p = (t * 0.65 * sp + ph) % 1;
        tr(el, lerp(-112, 108, p), -24 - Math.sin(p * Math.PI) * 24);
      });
    }
    if (t >= at('perspex') && t <= end('perspex') + 0.3) {
      perE.forEach(({ el, ph }) => {
        const p = (t * 0.65 * sp + ph) % 1;
        tr(el, lerp(-108, 114, p), -24 - Math.sin(p * Math.PI) * 24);
      });
    }
    if (t >= at('forces') && t <= end('forces') + 0.3) {
      const k = Math.sin(t * 2.8 * sp) * 10;
      tr(repL1, -186 - k, -46); tr(repR1, -134 + k, -46);
      tr(repL2, 134 - k, -46);  tr(repR2, 186 + k, -46);
      tr(attL, -162 + k, 128);  tr(attR, 162 - k, 128);
    }
    if (t >= at('changi') && t <= end('changi') + 0.3) {
      fuelHose.upd(t, 48 * sp);
      earthCable.upd(t, 76 * sp);
    }
  };
});
