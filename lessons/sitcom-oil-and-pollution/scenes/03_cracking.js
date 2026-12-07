/* Scene 3: Cracking & testing for alkenes.
   Supply vs demand bar chart -> Catalytic vs Steam cracking comparison ->
   SHOWPIECE 1: Live animated molecule cracking C10H22 -> C8H18 + C2H4 (glowing C=C bond, atom conservation)
   + multi-alkene C12H26 -> C6H14 + 2C3H6 ->
   Alkene gallery (ethene, propene, butene; no methene; poly(ethene) plastics) ->
   Worked Tetradecane C14H30 cracking subtraction ->
   SHOWPIECE 2: Animated Orange Bromine Water test bench (Alkane stays orange vs Alkene turns COLOURLESS!) ->
   Gold rule "NEVER write clear" -> Worked unlabelled hexane vs hexene bottles. */
scene('cracking', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Supply vs Demand Bar Chart ('demand') */
  const demPanel = ep6Panel(d.fg, 710, 424, SCI9.gold, 'WHY DO REFINERIES CRACK LONG HYDROCARBONS?');
  // Left chart box
  E('rect', { x: -326, y: -146, width: 344, height: 266, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#475569', 'stroke-width': 2 }, demPanel);
  T(demPanel, -154, -118, 'CRUDE OIL SUPPLY vs DEMAND', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Petrol bars (low supply, high demand)
  T(demPanel, -242, 98, 'Petrol (Short)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const barPS = E('rect', { x: -278, y: 12, width: 32, height: 64, rx: 6, fill: '#38BDF8' }, demPanel);
  const barPD = E('rect', { x: -238, y: -88, width: 32, height: 164, rx: 6, fill: '#22C55E' }, demPanel);
  // Heavy oil bars (high supply, low demand)
  T(demPanel, -68, 98, 'Fuel Oil (Long)', { size: 15, weight: 800, anchor: 'middle', fill: '#FB923C' });
  const barHS = E('rect', { x: -104, y: -76, width: 32, height: 152, rx: 6, fill: '#38BDF8' }, demPanel);
  const barHD = E('rect', { x: -64, y: 20, width: 32, height: 56, rx: 6, fill: '#22C55E' }, demPanel);
  // Legend
  E('rect', { x: -306, y: -104, width: 14, height: 14, rx: 3, fill: '#38BDF8' }, demPanel);
  T(demPanel, -286, -92, 'Supply', { size: 14, weight: 700, fill: '#BAE6FD', font: FB });
  E('rect', { x: -214, y: -104, width: 14, height: 14, rx: 3, fill: '#22C55E' }, demPanel);
  T(demPanel, -194, -92, 'Demand', { size: 14, weight: 700, fill: '#BBF7D0', font: FB });

  // Right two reasons
  E('rect', { x: 34, y: -146, width: 292, height: 124, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, demPanel);
  T(demPanel, 180, -114, 'REASON 1: MORE FUEL', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(demPanel, 180, -80, 'Turn surplus heavy oils\ninto high-demand **petrol**\nand **diesel**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  E('rect', { x: 34, y: -4, width: 292, height: 124, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, demPanel);
  T(demPanel, 180, 28, 'REASON 2: PLASTICS', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(demPanel, 180, 62, 'Produces **alkenes**\n(monomers for making\n**polymers / plastics**)!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  T(demPanel, 0, 166, 'Cracking solves BOTH fuel demand AND plastics feedstock!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. Catalytic vs Steam Cracking ('methods') */
  const methPanel = sci9Compare(d.fg,
    { title: 'CATALYTIC CRACKING', body: '• Long alkane vapour passed over a **hot catalyst**\n• Catalyst: **aluminium oxide / zeolite** porous pot\n• Temperature: **~500–600 °C**', col: '#F59E0B' },
    { title: 'STEAM CRACKING', body: '• Long alkane vapour mixed with **steam**\n• **NO catalyst** required\n• Very high temperature: **800–900 °C**', col: '#38BDF8' },
    { w: 720 }
  );

  /* 3. SHOWPIECE 1: Animated Cracking C10H22 -> C8H18 + C2H4 ('decane') */
  const crkPanel = ep6Panel(d.fg, 730, 444, SCI9.violet, 'THERMAL DECOMPOSITION: SNAPPING C–C BONDS');
  // Animated left 8-carbon fragment + right 2-carbon fragment starting joined as 10-C Decane!
  const fragOct = ep6Chain(crkPanel, 8, { step: 34, r: 10.5, showH: false, cFill: ball('#56D69B', '#15803D') });
  const fragEth = ep6Chain(crkPanel, 2, { step: 36, r: 10.5, showH: false, doubleAt: 0, doubleCol: '#38BDF8', cFill: ball('#38BDF8', '#0369A1') });
  const joinBond = E('line', { x1: 96, y1: -66, x2: 130, y2: -66, stroke: '#FFE45C', 'stroke-width': 5 }, crkPanel);
  const snapFlash = spark(crkPanel, 22, { color: '#FFE45C' }); tr(snapFlash, 113, -66);
  const plusSign = T(crkPanel, 134, -56, '+', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const lblDec = T(crkPanel, 0, -118, 'Decane (C₁₀H₂₂) — 10-carbon long alkane', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lblSplit = T(crkPanel, 0, -118, 'C₈H₁₈ (Octane · petrol)   +   C₂H₄ (Ethene · C=C alkene)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Atom conservation check box
  E('rect', { x: -336, y: -12, width: 672, height: 84, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: SCI9.gold, 'stroke-width': 2.5 }, crkPanel);
  T(crkPanel, 0, 22, 'C₁₀H₂₂  →  C₈H₁₈  +  C₂H₄', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(crkPanel, 0, 54, 'Atom check:  **10 C = 8 + 2 ✓**    and    **22 H = 18 + 4 ✓**', {
    size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB,
  });

  // Think Deeper multi-alkene bonus
  const multiBox = G(crkPanel);
  E('rect', { x: -336, y: 92, width: 672, height: 96, rx: 14, fill: 'rgba(139,92,246,0.18)', stroke: '#A78BFA', 'stroke-width': 2.5 }, multiBox);
  T(multiBox, 0, 126, 'CAN CRACKING MAKE MORE THAN ONE ALKENE? YES!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(multiBox, 0, 162, '**C₁₂H₂₆ → C₆H₁₄ + 2C₃H₆**   (12 C = 6 + 6 ✓  ·  26 H = 14 + 12 ✓)', {
    size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB,
  });

  /* 4. Alkene Gallery C_nH_{2n} + Plastics ('alkenes') */
  const alkPanel = ep6Panel(d.fg, 720, 444, SCI9.sky, 'ALKENES: UNSATURATED HYDROCARBONS (CₙH₂ₙ)');
  const alks = [
    [-222, 'Ethene (C₂H₄)', 2],
    [0,    'Propene (C₃H₆)', 3],
    [222,  'Butene (C₄H₈)', 4],
  ];
  alks.forEach(([cx, lbl, n]) => {
    E('rect', { x: cx - 102, y: -152, width: 204, height: 174, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, alkPanel);
    T(alkPanel, cx, -120, lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    const ch = ep6Chain(alkPanel, n, { step: n === 4 ? 34 : 42, r: 9.5, hLen: 22, doubleAt: 0, doubleCol: '#FFE45C' });
    tr(ch, cx, -54);
    T(alkPanel, cx, 4, 'Has C=C double bond', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  });
  E('rect', { x: -324, y: 42, width: 314, height: 148, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, alkPanel);
  T(alkPanel, -167, 76, 'WHY NO "METHENE"?', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(alkPanel, -167, 112, 'A **C=C** double bond needs\nat least **2 carbon atoms**!\n(General formula: **CₙH₂ₙ**)', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });

  E('rect', { x: 10, y: 42, width: 314, height: 148, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, alkPanel);
  T(alkPanel, 167, 76, 'ALKENES → POLYMERS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(alkPanel, 167, 112, 'Ethene monomers join into\n**poly(ethene)** plastics:\nbags, pipes & syringes!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 23 });

  /* 5. Worked Cracking Subtraction ('worked1') */
  const crkSteps = sci9Steps(d.fg, 'WORKED CRACKING: C₁₄H₃₀ → C₈H₁₈ + X', [
    ['CARBONS',   'Conserve C atoms:  14 − 8 = **6 carbons**'],
    ['HYDROGENS', 'Conserve H atoms:  30 − 18 = **12 hydrogens**'],
    ['FORMULA X', '**C₆H₁₂ (hexene)** — check CₙH₂ₙ: 2(6) = 12 ✓!'],
    ['BONUS',     'C₁₂H₂₆ → C₁₀H₂₂ + **C₂H₄ (ethene)** (2 C, 4 H) ✓'],
  ], { w: 720, stroke: SCI9.gold });

  /* 6. SHOWPIECE 2: Animated Bromine Water Test ('bromine' + 'colourless') */
  const brPanel = ep6Panel(d.fg, 720, 444, '#FB923C', 'CHEMICAL TEST FOR ALKENES: ORANGE BROMINE WATER');
  // Left box: Alkane + Bromine water (stays orange)
  E('rect', { x: -332, y: -148, width: 320, height: 266, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#FB923C', 'stroke-width': 3 }, brPanel);
  T(brPanel, -172, -116, 'ALKANE (SATURATED)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const tubeAlkane = testTube(brPanel, 56, 152, { level: 0.62, liquid: '#F97316' }); tr(tubeAlkane, -252, -12);
  T(brPanel, -110, -48, 'STAYS', { size: 22, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(brPanel, -110, -20, 'ORANGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(brPanel, -110, 24, 'Single C–C only\nNo reaction!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });

  // Right box: Alkene + Bromine water (decolourises orange -> colourless!)
  E('rect', { x: 12, y: -148, width: 320, height: 266, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, brPanel);
  T(brPanel, 172, -116, 'ALKENE (UNSATURATED)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tubeAlkene = testTube(brPanel, 56, 152, { level: 0.62, liquid: '#F97316' }); tr(tubeAlkene, 92, -12);
  const resText1 = T(brPanel, 232, -48, 'TURNS', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const resText2 = T(brPanel, 232, -20, 'COLOURLESS!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brPanel, 232, 24, 'Br₂ adds across\nreactive C=C!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });

  // Bottom Gold Rule banner (pops on 'colourless')
  const goldBar = G(brPanel);
  E('rect', { x: -332, y: 136, width: 664, height: 68, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 3 }, goldBar);
  T(goldBar, 0, 178, '✗ NEVER write "clear"!   ✓ ALWAYS write **ORANGE → COLOURLESS**!', {
    size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C',
  });

  /* 7. Worked Mystery Bottles: Hexane vs Hexene ('bottles') */
  const botPanel = ep6Panel(d.fg, 710, 414, SCI9.emerald, 'WORKED: IDENTIFYING HEXANE vs HEXENE');
  E('rect', { x: -326, y: -140, width: 312, height: 244, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, botPanel);
  T(botPanel, -170, -104, 'BOTTLE 1: HEXENE', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(botPanel, -170, -76, 'C₆H₁₂ (Alkene · C=C)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const fl1 = flask(botPanel, 0.54, { level: 0.55, liquid: '#E2E8F0', opacity: 0.4 }); tr(fl1, -170, 2);
  T(botPanel, -170, 82, 'Orange Br₂ → **COLOURLESS ✓**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 14, y: -140, width: 312, height: 244, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#FB923C', 'stroke-width': 3 }, botPanel);
  T(botPanel, 170, -104, 'BOTTLE 2: HEXANE', { size: 19, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(botPanel, 170, -76, 'C₆H₁₄ (Alkane · C–C)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const fl2 = flask(botPanel, 0.54, { level: 0.55, liquid: '#F97316', opacity: 0.85 }); tr(fl2, 170, 2);
  T(botPanel, 170, 82, 'Orange Br₂ → **STAYS ORANGE**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FB923C', boldFill: '#FDBA74', font: FB });

  T(botPanel, 0, 156, 'Add orange bromine water & shake gently — instant identification!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { neel: { x: 195, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('methods') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('decane') - 0.05, { set: 'stage', cast: { beaker: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('alkenes') - 0.05, { set: 'stage', cast: { helix: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'stage', cast: { spark: { x: 205, y: 465, s: 0.94, mood: 'happy' } } })
    .shot(at('bromine') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('colourless') - 0.05, { conf: 'beaker', cast: { beaker: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('bottles') - 0.05, { conf: 'neel', cast: { neel: { x: 245, y: 445, s: 1.04, mood: 'happy' } } });

  d.pop(demPanel,  at('demand') + 0.06,  end('demand') + 0.2,     775, 365);
  d.pop(methPanel, at('methods') + 0.06, end('methods') + 0.2,    775, 365);
  d.pop(crkPanel,  at('decane') + 0.06,  end('decane') + 0.2,     780, 365);
  d.pop(alkPanel,  at('alkenes') + 0.06, end('alkenes') + 0.2,    775, 365);
  d.pop(crkSteps,  at('worked1') + 0.06, end('worked1') + 0.2,    780, 365);
  d.pop(brPanel,   at('bromine') + 0.06, end('colourless') + 0.2, 775, 365);
  d.pop(botPanel,  at('bottles') + 0.06, end('bottles') + 0.2,    775, 365);

  return t => {
    d.upd(t);

    // Live molecule cracking snap animation on 'decane'
    const splitP = P(t, mid('decane', 0.26), 0.75, easeOut);
    tr(fragOct, lerp(-32, -88, splitP), -66);
    tr(fragEth, lerp(146, 224, splitP), -66);
    op(joinBond, clamp(1 - splitP * 3));
    snapFlash.upd(t);
    op(snapFlash, win(t, mid('decane', 0.22), mid('decane', 0.42), 0.12));
    op(plusSign, P(t, mid('decane', 0.34), 0.3, pop));
    op(lblDec, 1 - P(t, mid('decane', 0.28), 0.25, linear));
    op(lblSplit, P(t, mid('decane', 0.32), 0.3, easeOut));
    op(multiBox, P(t, mid('decane', 0.68), 0.35, easeOut));

    crkSteps.step(1 + P(t, mid('worked1', 0.18), 0.3) + P(t, mid('worked1', 0.40), 0.3) + P(t, mid('worked1', 0.68), 0.3));

    // Bromine water test live shaking & decolourisation!
    const shakeP = win(t, mid('bromine', 0.18), mid('bromine', 0.56), 0.15);
    const ang = Math.sin(t * 28) * 9 * shakeP;
    tr(tubeAlkane, -252, -12, 1, ang);
    tr(tubeAlkene, 92, -12, 1, ang);
    const decP = P(t, mid('bromine', 0.36), 0.85, ease);
    // Interpolate orange (#F97316) -> faint clear liquid (#E2E8F0) by fading liquid opacity
    tubeAlkene.set(0.62, decP > 0.55 ? '#CBD5E1' : '#F97316');
    tubeAlkene.liquid.setAttribute('opacity', lerp(0.88, 0.28, decP).toFixed(2));
    op(resText1, P(t, mid('bromine', 0.42), 0.3, pop));
    op(resText2, P(t, mid('bromine', 0.48), 0.3, pop));
    op(goldBar, P(t, at('colourless') + 0.05, 0.35, pop));
  };
});
