/* Scene 5: Hooke's law & stretching springs.
   Extension definition + "E is Extra, never Entire!" -> Hooke's Law F = k x e (spring constant k = stiffness = gradient) ->
   SHOWPIECE Animated Helical Spring + Live Force-Extension Graph (Elastic straight line -> Limit of Proportionality -> Plastic curve!) ->
   Steel spring worked example (L0 = 12 cm, 6.0 N -> 27 cm: e = 0.15 m, k = 40 N/m; 10 N -> e = 0.25 m, total 37 cm) ->
   Car suspension coil springs real-world link. */
scene('hooke', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Extension Definition & Mnemonic ('ext') */
  const extPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, extPanel);
  T(extPanel, 0, -180, 'WHAT IS EXTENSION (e)?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Unstretched spring on left
  const sp0 = ep8Spring(extPanel, { len: 86, load: '0 N', loadCol: '#64748B' });
  tr(sp0, -170, -124);
  T(extPanel, -262, -78, 'Original\nL₀', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', lh: 22 });

  // Stretched spring on right
  const sp1 = ep8Spring(extPanel, { len: 162, load: 'F', loadCol: '#F59E0B', col: '#56D69B' });
  tr(sp1, 60, -124);
  // Dashed baseline from original bottom (-124 + 86 = -38)
  E('line', { x1: -140, y1: -38, x2: 196, y2: -38, stroke: '#94A3B8', 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }, extPanel);
  // Extension bracket from y = -38 to y = +38 (76 px)
  E('line', { x1: 158, y1: -38, x2: 158, y2: 38, stroke: '#56D69B', 'stroke-width': 4 }, extPanel);
  E('line', { x1: 146, y1: -38, x2: 170, y2: -38, stroke: '#56D69B', 'stroke-width': 3 }, extPanel);
  E('line', { x1: 146, y1: 38, x2: 170, y2: 38, stroke: '#56D69B', 'stroke-width': 3 }, extPanel);
  T(extPanel, 242, 6, 'EXTENSION e\n(Extra stretch!)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 23 });

  E('rect', { x: -324, y: 92, width: 648, height: 108, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.8 }, extPanel);
  T(extPanel, 0, 130, 'e  =  stretched length  −  original (unstretched) length', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const extHook = ep8Pill(extPanel, 'E IS EXTRA, NEVER ENTIRE!', { size: 20, stroke: SCI9.gold, color: '#FFE45C' });
  tr(extHook, 0, 174);

  /* 2. Hooke's Law Formula & Spring Constant k ('law') */
  const lawPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, lawPanel);
  T(lawPanel, 0, -178, "HOOKE'S LAW:  F = k × e", { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -144, width: 648, height: 112, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: SCI9.accent, 'stroke-width': 2.8 }, lawPanel);
  T(lawPanel, 0, -104, 'Extension is **directly proportional** to stretching force', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(lawPanel, 0, -64, '(provided the **limit of proportionality** is not exceeded!)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // Variables + Stiff vs Soft comparison
  E('rect', { x: -324, y: -10, width: 312, height: 204, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lawPanel);
  T(lawPanel, -168, 26, 'THE 3 VARIABLES', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(lawPanel, -168, 66, '**F** = force (N)\n**k** = spring constant (N/m)\n**e** = extension (m)\n\nk = gradient of F–e graph!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });

  E('rect', { x: 12, y: -10, width: 312, height: 204, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, lawPanel);
  T(lawPanel, 168, 26, 'STIFF vs SOFT SPRING', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 52, y1: 162, x2: 284, y2: 162, stroke: '#CBD5E1', 'stroke-width': 2.5 }, lawPanel);
  E('line', { x1: 52, y1: 162, x2: 52, y2: 50, stroke: '#CBD5E1', 'stroke-width': 2.5 }, lawPanel);
  E('line', { x1: 52, y1: 162, x2: 162, y2: 58, stroke: '#56D69B', 'stroke-width': 4 }, lawPanel);
  T(lawPanel, 172, 74, 'Stiffer\n(larger k)', { size: 15, weight: 800, fill: '#56D69B', font: FB, lh: 18 });
  E('line', { x1: 52, y1: 162, x2: 264, y2: 118, stroke: '#FFE45C', 'stroke-width': 4 }, lawPanel);
  T(lawPanel, 248, 144, 'Softer\n(small k)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 17 });

  /* 3. SHOWPIECE: Animated Coil Spring + Live Force-Extension Graph ('graph') */
  const grPanel = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.violet, 'stroke-width': 4 }, grPanel);
  T(grPanel, 0, -184, 'ELASTIC vs PLASTIC (INELASTIC) DEFORMATION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: live animated coil spring
  E('rect', { x: -332, y: -152, width: 204, height: 344, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#475569', 'stroke-width': 2 }, grPanel);
  T(grPanel, -230, -122, 'Live Spring', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const liveSp = ep8Spring(grPanel, { len: 74, load: '0 N', turns: 7, w: 20 });
  tr(liveSp, -230, -96);
  const spModeTxt = T(grPanel, -230, 170, 'Elastic (snaps back)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Force-Extension Graph
  E('rect', { x: -108, y: -152, width: 440, height: 344, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#475569', 'stroke-width': 2 }, grPanel);
  // Axes inside right box: origin at (-46, 118), x -> 296, y -> -116
  E('line', { x1: -46, y1: 118, x2: 304, y2: 118, stroke: '#F8FAFC', 'stroke-width': 3 }, grPanel);
  E('line', { x1: -46, y1: 118, x2: -46, y2: -122, stroke: '#F8FAFC', 'stroke-width': 3 }, grPanel);
  T(grPanel, 130, 148, 'Extension e (m)', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(grPanel, -78, 0, 'F\n(N)', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });
  // Straight elastic section: (-46,118) -> (144,-46)
  const elLine = E('path', { d: 'M-46,118 L144,-46', fill: 'none', stroke: '#56D69B', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, grPanel);
  // Curved plastic section: (144,-46) -> (288,-88)
  const plCurve = E('path', { d: 'M144,-46 Q216,-84 288,-88', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 5, 'stroke-dasharray': '10 6' }, grPanel);
  const limDot = E('circle', { cx: 144, cy: -46, r: 9, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, grPanel);
  const limLbl = G(grPanel);
  T(limLbl, 152, -16, 'Limit of\nproportionality', { size: 16, weight: 800, fill: '#FCA5A5', font: FB, lh: 20 });
  E('circle', { cx: 187, cy: -66, r: 7, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, limLbl);
  T(limLbl, 200, -46, 'Elastic limit', { size: 15, weight: 800, fill: '#FDE68A', font: FB });
  const elLbl = T(grPanel, 34, 62, 'Elastic\n(F = ke)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 21 });
  const plLbl = T(grPanel, 232, -104, 'Plastic (permanent!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  /* 4. Steel Spring Worked Example ('springex') */
  const spSteps = sci9Steps(d.fg, 'STEEL SPRING: L₀ = 12 cm → 27 cm WITH 6.0 N', [
    ['(a) EXT.', 'e = **27 − 12 = 15 cm = 0.15 m** (NEVER 27 cm!)'],
    ['(b) CONST.', 'k = F ÷ e = **6.0 ÷ 0.15 = 40 N/m**'],
    ['(c) 10 N', 'e = F ÷ k = **10 ÷ 40 = 0.25 m** (25 cm)'],
    ['TOTAL LEN', 'New total length = **12 + 25 = 37 cm** ✓'],
  ], { w: 720, stroke: SCI9.sky });

  /* 5. Car Suspension Real-World Card ('carsusp') */
  const suspCard = sci9Card(d.fg, '**REAL WORLD: CAR SUSPENSION COIL SPRINGS**\nCar suspension springs are engineered with:\n• High **spring constant k** (stiff enough to support heavy car weight)\n• Wide **elastic limit** (absorb pothole bumps elastically)\n\nSo the spring bounces right back without permanent **plastic deformation**!', {
    w: 700, size: 22.5, stroke: SCI9.emerald, boldFill: '#FFE45C', tab: "ENGINEERING HOOKE'S LAW", tabCol: '#15803D',
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('law') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('graph') - 0.05, { set: 'stage', cast: { beaker: { x: 190, y: 470, s: 0.92, mood: 'happy' } } })
    .shot(at('springex') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('carsusp') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(extPanel, at('ext') + 0.05, end('ext') + 0.2, 780, 385);
  d.pop(lawPanel, at('law') + 0.05, end('law') + 0.2, 780, 385);
  d.pop(grPanel, at('graph') + 0.05, end('graph') + 0.2, 785, 385);
  d.pop(spSteps, at('springex') + 0.05, end('springex') + 0.2, 780, 380);
  d.pop(suspCard, at('carsusp') + 0.05, end('carsusp') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('ext') && t <= end('ext') + 0.3) {
      const pSt = P(t, mid('ext', 0.14), 0.9, easeOut);
      sp1.set(lerp(86, 162, pSt), 'F');
      op(extHook, P(t, mid('ext', 0.45), 0.35, pop));
    }
    if (t >= at('graph') && t <= end('graph') + 0.3) {
      const pEl = P(t, mid('graph', 0.08), 1.8, easeOut);
      const pPl = P(t, mid('graph', 0.56), 1.4, easeOut);
      attr(elLine, 'stroke-dashoffset', (1 - pEl).toFixed(4));
      op(elLbl, P(t, mid('graph', 0.25), 0.3, linear));
      op(limDot, P(t, mid('graph', 0.50), 0.3, pop));
      op(limLbl, P(t, mid('graph', 0.52), 0.3, linear));
      op(plCurve, pPl);
      op(plLbl, P(t, mid('graph', 0.72), 0.3, pop));
      if (pPl < 0.05) {
        liveSp.set(lerp(74, 156, pEl), `${Math.round(pEl * 8)} N`, '#56D69B');
        setText(spModeTxt, 'Elastic (snaps back)');
        spModeTxt.setAttribute('fill', '#56D69B');
      } else {
        liveSp.set(lerp(156, 206, pPl), `${8 + Math.round(pPl * 4)} N`, '#FF6B6B');
        setText(spModeTxt, 'Plastic (stays stretched!)');
        spModeTxt.setAttribute('fill', '#FF6B6B');
      }
    }
    spSteps.step(
      P(t, mid('springex', 0.12), 0.22, linear) +
      P(t, mid('springex', 0.38), 0.22, linear) +
      P(t, mid('springex', 0.64), 0.22, linear) +
      P(t, mid('springex', 0.82), 0.22, linear)
    );
  };
});
