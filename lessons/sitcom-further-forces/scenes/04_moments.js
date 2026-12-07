/* Scene 4: Moments, levers & equilibrium.
   Door hinge vs handle discovery + M = F x d -> Crowbar Force Multiplier (200 N x 5d = 1000 N x d) ->
   Principle of Moments & "Clock = Anti-Clock at the Pivot" ->
   SHOWPIECE Animated Balanced Seesaw (Maya 400 N x 1.8 m = 720 Nm ACW vs Brother 600 N x 1.2 m = 720 Nm CW) ->
   Singapore Skyline Tower Cranes counterweight real-world link. */
scene('moments', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Door Discovery & Moment Formula ('door') */
  const doorPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, doorPanel);
  T(doorPanel, 0, -180, 'MOMENT OF A FORCE:  M = F × d', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top-down door visual
  E('rect', { x: -324, y: -146, width: 648, height: 186, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, doorPanel);
  // Hinge pivot on left
  E('circle', { cx: -252, cy: -52, r: 16, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 3 }, doorPanel);
  T(doorPanel, -252, -16, 'HINGE\n(Pivot)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 18 });
  // Door plank
  E('rect', { x: -236, y: -62, width: 460, height: 20, rx: 6, fill: '#94A3B8', stroke: '#F8FAFC', 'stroke-width': 2.5 }, doorPanel);
  E('circle', { cx: 206, cy: -52, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, doorPanel);
  // Small d push near hinge
  ep8ForceArrow(doorPanel, -168, -134, -168, -68, '#FF6B6B', 5);
  T(doorPanel, -168, -124, '', { size: 14 });
  T(doorPanel, -80, -108, 'Near hinge (small d)\nHuge force needed!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 20 });
  // Large d push at handle
  ep8ForceArrow(doorPanel, 206, -134, 206, -68, '#56D69B', 5);
  T(doorPanel, 120, -108, 'At handle (large d)\nEffortless turn!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 20 });
  // Distance line
  E('line', { x1: -236, y1: -24, x2: 206, y2: -24, stroke: '#7DD3FC', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, doorPanel);
  T(doorPanel, -15, -4, 'Perpendicular distance d from pivot (m)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Formula box
  E('rect', { x: -324, y: 58, width: 648, height: 140, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: SCI9.accent, 'stroke-width': 2.8 }, doorPanel);
  T(doorPanel, 0, 102, 'Moment (Nm)  =  Force (N)  ×  perpendicular distance (m)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(doorPanel, 0, 140, 'Unit: **newton-metres (N m or Nm)**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(doorPanel, 0, 174, 'Doubling distance d halves the force needed for the same turning effect!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* 2. Crowbar Force Multiplier ('lever') */
  const levPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, levPanel);
  T(levPanel, 0, -180, 'LEVERS: FORCE MULTIPLIERS (NEVER ENERGY!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Crowbar diagram
  E('rect', { x: -324, y: -146, width: 648, height: 214, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, levPanel);
  // Fulcrum triangle at x = -140
  E('polygon', { points: '-140,-24 -164,20 -116,20', fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2.5 }, levPanel);
  T(levPanel, -140, 44, 'Pivot', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Beam slightly tilted
  E('line', { x1: -230, y1: -12, x2: 260, y2: -54, stroke: '#CBD5E1', 'stroke-width': 11, 'stroke-linecap': 'round' }, levPanel);
  // Boulder on left (distance d)
  E('circle', { cx: -224, cy: -52, r: 34, fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 3 }, levPanel);
  T(levPanel, -224, -46, '1000 N', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(levPanel, -184, 16, 'd', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  // Small effort on right (distance 5d)
  ep8ForceArrow(levPanel, 248, -126, 248, -62, '#56D69B', 5);
  T(levPanel, 152, -98, 'Small effort: **200 N**', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(levPanel, 62, -4, '5 × further (5d)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  E('rect', { x: -324, y: 86, width: 648, height: 112, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, levPanel);
  T(levPanel, 0, 122, 'Work in (**200 × 5d**) = Work out (**1000 × d**) → multiplies **force**, never energy!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(levPanel, 0, 162, 'Crowbar, spanner, wheelbarrow · **Convert cm → m (÷ 100)!**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  /* 3. Principle of Moments ('principle') */
  const prinCard = sci9Card(d.fg, "**PRINCIPLE OF MOMENTS (ROTATIONAL EQUILIBRIUM)**\nFor any balanced object (not turning):\n**Sum of clockwise moments = Sum of anticlockwise moments**\n\n**CLOCK = ANTI-CLOCK AT THE PIVOT!**\nPin your finger on the pivot, check each force's spin, and **ADD** multiple moments on the same side!", {
    w: 700, size: 23, stroke: SCI9.violet, boldFill: '#FFE45C', tab: 'EQUILIBRIUM RULE', tabCol: '#6D28D9',
  });

  /* 4. SHOWPIECE: Animated Balanced Seesaw ('seesaw') */
  const seePanel = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.gold, 'stroke-width': 4 }, seePanel);
  T(seePanel, 0, -184, 'WORKED EXAMPLE: BALANCING MAYA & HER BROTHER', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Seesaw stage area (pivot at (20, -28))
  const pivotX = 20, pivotY = -28;
  E('polygon', { points: `${pivotX},${pivotY} ${pivotX - 24},${pivotY + 46} ${pivotX + 24},${pivotY + 46}`, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2.5 }, seePanel);
  const beamG = G(seePanel);
  tr(beamG, pivotX, pivotY);
  // Beam relative to pivot: left extends to -248 (1.8m), right extends to +184 (1.2m -> 150px)
  E('rect', { x: -260, y: -10, width: 460, height: 14, rx: 5, fill: '#CBD5E1', stroke: '#FFFFFF', 'stroke-width': 2 }, beamG);
  // Maya (400 N) at x = -216 (1.8 m -> 120px per m -> 216px!)
  E('rect', { x: -248, y: -64, width: 64, height: 54, rx: 10, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2.8 }, beamG);
  T(beamG, -216, -42, 'Maya', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(beamG, -216, -21, '400 N', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  ep8ForceArrow(beamG, -216, 8, -216, 56, '#38BDF8', 4.5);
  // Brother (600 N) at x = +144 (1.2 m * 120px = 144px!)
  const broG = G(beamG);
  E('rect', { x: -36, y: -72, width: 72, height: 62, rx: 10, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 2.8 }, broG);
  T(broG, 0, -48, 'Brother', { size: 15, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });
  T(broG, 0, -24, '600 N', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  ep8ForceArrow(broG, 0, 8, 0, 56, '#FF6B6B', 4.5);
  // Distance brackets above beam
  E('line', { x1: -216, y1: -88, x2: 0, y2: -88, stroke: '#38BDF8', 'stroke-width': 2.5 }, beamG);
  T(beamG, -108, -98, '1.8 m (ACW)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const cwDist = G(beamG);
  E('line', { x1: 0, y1: -88, x2: 144, y2: -88, stroke: '#FF6B6B', 'stroke-width': 2.5 }, cwDist);
  const cwLbl = T(cwDist, 72, -98, 'd = 1.2 m (CW)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom equation working card (draw background rect BEFORE text groups!)
  E('rect', { x: -332, y: 54, width: 664, height: 148, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: SCI9.accent, 'stroke-width': 2.5 }, seePanel);
  const sStep1 = G(seePanel), sStep2 = G(seePanel), sStep3 = G(seePanel);
  T(sStep1, 0, 90, '1. Anticlockwise moment (Maya) = **400 × 1.8 = 720 Nm**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(sStep2, 0, 130, '2. Clockwise moment must match: **600 × d = 720 Nm**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(sStep3, 0, 174, '3. d = **720 ÷ 600 = 1.2 m** right (heavier sits closer!) ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 5. Singapore Skyline Tower Cranes ('crane') */
  const craneCard = sci9Card(d.fg, '**SINGAPORE REAL WORLD: TOWER CRANES**\nLook up at any Singapore construction skyline:\n\nMassive **concrete counterweights** sit on the short rear arm so their **anticlockwise moment** balances the **clockwise moment** of heavy steel loads lifted far out on the jib!', {
    w: 700, size: 24, stroke: SCI9.emerald, boldFill: '#FFE45C', tab: 'REAL-WORLD MOMENTS', tabCol: '#15803D',
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('lever') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('principle') - 0.05, { set: 'room', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('seesaw') - 0.05, { set: 'stage', cast: { neel: { x: 190, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('crane') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(doorPanel, at('door') + 0.05, end('door') + 0.2, 780, 385);
  d.pop(levPanel, at('lever') + 0.05, end('lever') + 0.2, 780, 385);
  d.pop(prinCard, at('principle') + 0.05, end('principle') + 0.2, 780, 380);
  d.pop(seePanel, at('seesaw') + 0.05, end('seesaw') + 0.2, 785, 385);
  d.pop(craneCard, at('crane') + 0.05, end('crane') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('seesaw') && t <= end('seesaw') + 0.3) {
      const pBal = P(t, mid('seesaw', 0.45), 1.4, easeOut);
      // Starts tilted left (-9 deg) until brother slides from x=190 in to x=144 and balances to 0 deg!
      const bx = lerp(186, 144, pBal);
      const ang = lerp(-9, 0, pBal);
      tr(broG, bx, 0);
      tr(beamG, pivotX, pivotY, 1, ang);
      op(sStep1, P(t, mid('seesaw', 0.14), 0.3, linear));
      op(sStep2, P(t, mid('seesaw', 0.44), 0.3, linear));
      op(sStep3, P(t, mid('seesaw', 0.72), 0.3, pop));
      op(cwDist, P(t, mid('seesaw', 0.66), 0.3, linear));
    }
  };
});
