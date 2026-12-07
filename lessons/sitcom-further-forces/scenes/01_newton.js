/* Scene 1: Resultant forces, Newton's laws & skydivers.
   Deep-space spacecraft discovery -> Scalars vs Vectors & 1D Resultant -> Newton's 3 Laws ->
   Electric car F=ma worked example (1200 kg, 4200 - 1800 = 2400 N -> 2.0 m/s^2) ->
   Mass vs Weight astronaut (72 kg: 720 N Earth vs 115.2 N Moon) ->
   SHOWPIECE 4-stage Animated Skydiver (Weight = 700 N: jump out, terminal v1, chute opens 1400 N drag -> decelerates down!, terminal v2) ->
   Heavier skydiver & Apollo 15 hammer-and-feather vacuum drop. */
scene('newton', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Deep-Space Spacecraft Discovery ('space') */
  const spacePanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: '#07111E', stroke: SCI9.sky, 'stroke-width': 4 }, spacePanel);
  T(spacePanel, 0, -172, 'DEEP SPACE DISCOVERY: ENGINES OFF (F_res = 0 N)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rStar = rng(81);
  for (let i = 0; i < 28; i++) {
    E('circle', { cx: -320 + rStar() * 640, cy: -135 + rStar() * 210, r: 1.5 + rStar() * 2, fill: '#E2E8F0', opacity: 0.55 + rStar() * 0.4 }, spacePanel);
  }
  const ship = G(spacePanel);
  E('path', { d: 'M-52,-18 L18,-18 L52,0 L18,18 L-52,18 L-40,0 Z', fill: '#E2E8F0', stroke: '#38BDF8', 'stroke-width': 3 }, ship);
  E('circle', { cx: 4, cy: 0, r: 9, fill: '#0EA5E9', stroke: '#FFFFFF', 'stroke-width': 2 }, ship);
  E('rect', { x: -64, y: -12, width: 12, height: 24, rx: 3, fill: '#475569' }, ship);
  T(ship, -58, 40, 'Engines: OFF', { size: 15, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  const velArr = ep8ForceArrow(ship, 62, 0, 146, 0, '#56D69B', 4.5);
  T(ship, 104, -14, 'Constant v →', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -322, y: 98, width: 644, height: 90, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: SCI9.accent, 'stroke-width': 2.5 }, spacePanel);
  T(spacePanel, 0, 134, 'No friction or air resistance → glides at **constant velocity forever**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(spacePanel, 0, 168, 'A **resultant force** is ONLY needed to **change** velocity!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  /* 2. Scalars vs Vectors + Resultant Force ('vec') */
  const vecPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, vecPanel);
  T(vecPanel, 0, -178, 'SCALARS vs VECTORS & 1D RESULTANT FORCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -146, width: 312, height: 176, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: SCI9.sky, 'stroke-width': 2.8 }, vecPanel);
  T(vecPanel, -172, -112, 'SCALARS (Size only)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(vecPanel, -172, -74, 'mass · distance · speed\ntime · energy · temperature', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 28 });
  T(vecPanel, -172, 8, 'No direction needed', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });

  E('rect', { x: 16, y: -146, width: 312, height: 176, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.8 }, vecPanel);
  T(vecPanel, 172, -112, 'VECTORS (Size + Direction)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vecPanel, 172, -74, 'force · weight · displacement\nvelocity · acceleration', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 28 });
  T(vecPanel, 172, 8, 'Always state the direction!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Resultant force strip
  E('rect', { x: -328, y: 48, width: 656, height: 148, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: SCI9.gold, 'stroke-width': 2.5 }, vecPanel);
  T(vecPanel, 0, 82, 'RESULTANT FORCE ALONG ONE LINE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep8ForceArrow(vecPanel, -290, 122, -210, 122, '#56D69B', 4.5);
  ep8ForceArrow(vecPanel, -198, 122, -138, 122, '#56D69B', 4.5);
  T(vecPanel, -214, 166, 'Same way → ADD', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: 0, y1: 100, x2: 0, y2: 182, stroke: '#475569', 'stroke-width': 2 }, vecPanel);
  ep8ForceArrow(vecPanel, 145, 122, 65, 122, '#FF6B6B', 4.5);
  ep8ForceArrow(vecPanel, 175, 122, 285, 122, '#38BDF8', 4.5);
  T(vecPanel, 172, 166, 'Opposite → SUBTRACT (+ direction!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* 3. Newton's Three Laws ('laws') */
  const lawsPanel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, lawsPanel);
  T(lawsPanel, 0, -176, "NEWTON'S THREE LAWS OF MOTION", { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const LAWS = [
    ['1st LAW', 'Balanced forces (F_res = 0)', 'Stationary stays still · Moving stays at **constant velocity**', '#38BDF8'],
    ['2nd LAW', 'Unbalanced forces: F = m × a', 'Resultant force (N) = mass (kg) × acceleration (m/s²)', '#56D69B'],
    ['3rd LAW', 'Interaction pairs (A ↔ B)', 'A pushes B → B pushes A **equally & oppositely** (same type)', '#F5B731'],
  ];
  const lawRows = LAWS.map(([tag, head, sub, col], i) => {
    const g = G(lawsPanel), y = -134 + i * 116;
    E('rect', { x: -324, y, width: 648, height: 98, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    E('rect', { x: -304, y: y + 20, width: 118, height: 58, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -245, y + 57, tag, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(g, -166, y + 40, head, { size: 20.5, weight: 800, fill: '#FFFFFF' });
    T(g, -166, y + 74, sub, { size: 16, weight: 700, fill: '#CBD5E1', boldFill: col, font: FB });
    return g;
  });

  /* 4. Electric Car Worked Example ('car') */
  const carPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, carPanel);
  T(carPanel, 0, -182, 'WORKED EXAMPLE: 1200 kg ELECTRIC CAR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini car free-body diagram at top
  E('rect', { x: -324, y: -154, width: 648, height: 116, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#334155', 'stroke-width': 2 }, carPanel);
  E('rect', { x: -66, y: -116, width: 132, height: 46, rx: 12, fill: '#0284C7', stroke: '#7DD3FC', 'stroke-width': 2.5 }, carPanel);
  E('circle', { cx: -38, cy: -66, r: 12, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, carPanel);
  E('circle', { cx: 38, cy: -66, r: 12, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, carPanel);
  T(carPanel, 0, -86, '1200 kg', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  ep8ForceArrow(carPanel, -72, -93, -210, -93, '#FF6B6B', 5);
  T(carPanel, -196, -114, 'Drag + friction', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(carPanel, -196, -64, '1800 N ←', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  ep8ForceArrow(carPanel, 72, -93, 254, -93, '#56D69B', 5.5);
  T(carPanel, 188, -114, 'Driving force', { size: 15, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(carPanel, 188, -64, '4200 N →', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const carRows = [
    ['STEP 1', 'Resultant force = **4200 − 1800 = 2400 N forward**', '#FFE45C'],
    ['STEP 2', 'Rearrange F = m × a  →  **a = F ÷ m**', '#7DD3FC'],
    ['STEP 3', 'a = **2400 ÷ 1200 = 2.0 m/s² forward** ✓', '#56D69B'],
  ].map(([tag, desc, col], i) => {
    const r = G(carPanel), y = -18 + i * 74;
    E('rect', { x: -324, y, width: 648, height: 58, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, -264, y + 37, tag, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(r, -196, y + 37, desc, { size: 20, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    return r;
  });

  /* 5. Mass vs Weight: Earth vs Moon ('massweight') */
  const mwPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, mwPanel);
  T(mwPanel, 0, -180, 'MASS (kg) vs WEIGHT (W = m × g, in N)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Earth side
  E('rect', { x: -328, y: -146, width: 312, height: 274, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, mwPanel);
  E('circle', { cx: -172, cy: -84, r: 36, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2.5 }, mwPanel);
  T(mwPanel, -172, -77, 'EARTH', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mwPanel, -172, -22, 'g ≈ 9.8 or **10 N/kg**', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(mwPanel, -172, 20, 'Mass = **72 kg**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mwPanel, -172, 62, 'W = 72 × 10 = **720 N**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mwPanel, -172, 102, 'Stronger gravity → heavier!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Moon side
  E('rect', { x: 16, y: -146, width: 312, height: 274, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 3 }, mwPanel);
  E('circle', { cx: 172, cy: -84, r: 30, fill: ball('#CBD5E1', '#64748B'), stroke: '#F1F5F9', 'stroke-width': 2.5 }, mwPanel);
  T(mwPanel, 172, -77, 'MOON', { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(mwPanel, 172, -22, 'g = **1.6 N/kg**', { size: 18, weight: 700, anchor: 'middle', fill: '#DDD6FE', boldFill: '#FFE45C', font: FB });
  T(mwPanel, 172, 20, 'Mass = **72 kg** (SAME!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mwPanel, 172, 62, 'W = 72 × 1.6 = **115.2 N**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mwPanel, 172, 102, 'Weaker gravity → smaller W', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  E('rect', { x: -328, y: 144, width: 656, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2.5 }, mwPanel);
  T(mwPanel, 0, 179, 'Mass (amount of matter) NEVER changes · Weight (N) varies with g!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 6. SHOWPIECE: 4-Stage Animated Skydiver Panel ('sky1' + 'sky2') */
  const skyPanel = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI9.gold, 'stroke-width': 4 }, skyPanel);
  T(skyPanel, 0, -184, 'SKYDIVER TERMINAL VELOCITY  (WEIGHT = 700 N CONSTANT!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const STAGES = [
    { cx: -264, title: '1. Jump Out', drag: 0, dragLbl: 'Drag 0 N', fres: '700 N ↓', sub: 'Max accel.', col: '#FF6B6B', chute: false },
    { cx: -88,  title: '2. Terminal v₁', drag: 46, dragLbl: '700 N ↑', fres: 'F_res = 0 N', sub: 'High steady v', col: '#56D69B', chute: false },
    { cx: 88,   title: '3. Chute Opens', drag: 60, dragLbl: '1400 N ↑', fres: '700 N ↑', sub: 'Decelerates ↓!', col: '#38BDF8', chute: true },
    { cx: 264,  title: '4. Terminal v₂', drag: 40, dragLbl: '700 N ↑', fres: 'F_res = 0 N', sub: 'Slow safe v', col: '#56D69B', chute: true },
  ];
  const stageCols = STAGES.map(st => {
    const g = G(skyPanel);
    E('rect', { x: st.cx - 80, y: -154, width: 160, height: 320, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: st.col, 'stroke-width': 2.5 }, g);
    T(g, st.cx, -128, st.title, { size: 17, weight: 800, anchor: 'middle', fill: st.col });
    const divY = st.chute ? 10 : 2;
    const arrStart = st.chute ? divY - 36 : divY - 18;
    if (st.drag > 0) {
      ep8ForceArrow(g, st.cx, arrStart, st.cx, arrStart - st.drag, st.col, st.drag > 50 ? 5.5 : 4.2);
      T(g, st.cx, arrStart - st.drag - 10, st.dragLbl, { size: 15, weight: 800, anchor: 'middle', fill: st.col, font: FB });
    } else {
      T(g, st.cx, -64, 'Drag = 0 N', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    }
    const sd = ep8Skydiver(g, { chute: st.chute, chuteCol: st.col, s: st.chute ? 0.58 : 0.68 });
    tr(sd, st.cx, divY);
    ep8ForceArrow(g, st.cx, divY + 14, st.cx, divY + 60, '#FF6B6B', 4.5);
    T(g, st.cx, divY + 80, 'W = 700 N ↓', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
    E('rect', { x: st.cx - 70, y: 102, width: 140, height: 54, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: st.col, 'stroke-width': 1.8 }, g);
    T(g, st.cx, 125, st.fres, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, st.cx, 147, st.sub, { size: 14.5, weight: 700, anchor: 'middle', fill: st.col, font: FB });
    return g;
  });
  const skyFoot = ep8Pill(skyPanel, 'Stage 3 decelerates DOWNWARD — NEVER flies upward!', { size: 18, stroke: '#38BDF8', color: '#BAE6FD' });
  tr(skyFoot, 0, 194);

  /* 7. Heavier Skydiver & Hammer/Feather Vacuum ('heavier') */
  const heavyCard = sci9Card(d.fg, '**WHY HEAVIER SKYDIVERS FALL FASTER**\nBigger weight needs **more air resistance** to balance → must fall faster until drag matches weight!\n\n**IN A VACUUM (NO AIR RESISTANCE):**\nApollo 15 hammer & feather on the Moon: **a = W ÷ m = (m × g) ÷ m = g** — mass cancels, so both hit together!', {
    w: 700, size: 22.5, stroke: SCI9.emerald, boldFill: '#FFE45C', tab: 'THINK DEEPER', tabCol: '#15803D',
  });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('vec') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('laws') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('car') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('massweight') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'annoyed' } } })
    .shot(at('sky1') - 0.05, { set: 'stage', cast: { ms_wong: { x: 190, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('sky2') - 0.05, { set: 'stage', cast: { spark: { x: 190, y: 470, s: 0.92, mood: 'shock' } } })
    .shot(at('heavier') - 0.05, { set: 'room', cast: { helix: { x: 195, y: 470, s: 0.94, mood: 'happy' } } });

  d.pop(spacePanel, at('space') + 0.05, end('space') + 0.2, 780, 385);
  d.pop(vecPanel, at('vec') + 0.05, end('vec') + 0.2, 780, 385);
  d.pop(lawsPanel, at('laws') + 0.05, end('laws') + 0.2, 780, 385);
  d.pop(carPanel, at('car') + 0.05, end('car') + 0.2, 780, 385);
  d.pop(mwPanel, at('massweight') + 0.05, end('massweight') + 0.2, 780, 385);
  d.pop(skyPanel, at('sky1') + 0.05, end('sky2') + 0.2, 785, 385);
  d.pop(heavyCard, at('heavier') + 0.05, end('heavier') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('space') && t <= end('space') + 0.3) {
      const p = clamp((t - at('space')) / Math.max(1, end('space') - at('space')));
      tr(ship, lerp(-205, 165, p), -36);
    }
    if (t >= at('laws') && t <= end('laws') + 0.3) {
      lawRows.forEach((g, i) => op(g, P(t, mid('laws', 0.06 + i * 0.28), 0.3, pop)));
    }
    if (t >= at('car') && t <= end('car') + 0.3) {
      carRows.forEach((r, i) => op(r, P(t, mid('car', 0.26 + i * 0.22), 0.25, pop)));
    }
    if (t >= at('sky1') && t <= end('sky2') + 0.3) {
      op(stageCols[0], P(t, mid('sky1', 0.08), 0.32, pop));
      op(stageCols[1], P(t, mid('sky1', 0.55), 0.32, pop));
      op(stageCols[2], P(t, mid('sky2', 0.08), 0.32, pop));
      op(stageCols[3], P(t, mid('sky2', 0.68), 0.32, pop));
      op(skyFoot, P(t, mid('sky2', 0.38), 0.3, pop));
    }
  };
});
