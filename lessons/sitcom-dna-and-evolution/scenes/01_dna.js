/* Scene 1: Chromosomes, genes & the DNA double helix.
   Doubling trap (46 -> 92 -> 184 -> 368) -> Fertilisation (23 + 23 = 46, XX/XY) ->
   Species counts & chimpanzee worked example (48 -> 24, 48, 24 pairs) ->
   6-level scale hierarchy (Cell -> Nucleus -> Chromosomes -> DNA -> Genes -> Bases) ->
   SHOWPIECE live twisting DNA Double Helix (A-T, C-G, Apples in the Tree, Cars in the Garage) & unzipping template ->
   Worked complementary strand (A T G C C A T G -> T A C G G T A C) & Chargaff's Rule (22% A -> 28% C) ->
   1952 Photo 51 X-ray cross (Rosalind Franklin, Maurice Wilkins, Watson & Crick 1953) ->
   Red vs White blood cells (forensic DNA). */
scene('dna', S => {
  const { at, end, mid } = S;
  const d = sci9Director(S);

  d.add('room', sci9Room(d.bg));
  d.add('stage', sci9StageBg(d.bg));
  d.who('neel'); d.who('ms_wong'); d.who('helix'); d.who('beaker'); d.who('spark');

  /* 1. Doubling Problem & Fertilisation Panel ('disc1' + 'gametes') */
  const fertPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, fertPanel);
  const fertHead = T(fertPanel, 0, -180, 'WHY GAMETES MUST CARRY HALF (23)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Subview A: Doubling disaster ('disc1')
  const dblG = G(fertPanel);
  T(dblG, 0, -132, 'If sperm (46) + egg (46) did NOT halve:', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const dblVals = ['46', '92', '184', '368'];
  const dblBoxes = dblVals.map((val, i) => {
    const g = G(dblG);
    const cx = -234 + i * 156;
    E('rect', { x: cx - 56, y: -88, width: 112, height: 84, rx: 14, fill: i === 0 ? '#0C4A6E' : '#7F1D1D', stroke: i === 0 ? '#38BDF8' : '#FF6B6B', 'stroke-width': 3 }, g);
    T(g, cx, -36, val, { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, cx, -12, 'Gen ' + (i + 1), { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    if (i < 3) arrow(g, cx + 60, -46, cx + 96, -46, { color: '#FF6B6B', width: 4, head: 11 });
    return g;
  });
  E('rect', { x: -300, y: 42, width: 600, height: 112, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, dblG);
  T(dblG, 0, 88, '✗  Chromosomes double every generation!', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(dblG, 0, 128, 'Cells would rapidly become impossible to function.', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Subview B: Fertilisation solution ('gametes')
  const gamG = G(fertPanel);
  // Sperm (23) + Egg (23) -> Zygote (46)
  const spB = G(gamG); tr(spB, -220, -48);
  E('circle', { r: 58, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 3.5 }, spB);
  T(spB, 0, -8, 'SPERM', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(spB, 0, 22, '23', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(spB, 0, 82, 'Haploid (n)', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  T(gamG, -120, -40, '+', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const egB = G(gamG); tr(egB, -20, -48);
  E('circle', { r: 58, fill: 'rgba(240,106,138,0.22)', stroke: '#F06A8A', 'stroke-width': 3.5 }, egB);
  T(egB, 0, -8, 'EGG', { size: 19, weight: 800, anchor: 'middle', fill: '#FBCFE8' });
  T(egB, 0, 22, '23', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(egB, 0, 82, 'Haploid (n)', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  arrow(gamG, 54, -48, 114, -48, { color: '#56D69B', width: 5, head: 14 });

  const zyB = G(gamG); tr(zyB, 210, -48);
  E('circle', { r: 72, fill: 'rgba(34,197,94,0.22)', stroke: '#56D69B', 'stroke-width': 4 }, zyB);
  T(zyB, 0, -18, 'ZYGOTE', { size: 19, weight: 800, anchor: 'middle', fill: '#BBF7D0' });
  T(zyB, 0, 18, '46', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zyB, 0, 44, '(23 pairs)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(zyB, 0, 96, 'Diploid body set (2n)', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -310, y: 84, width: 620, height: 92, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: SCI9.gold, 'stroke-width': 2.5 }, gamG);
  T(gamG, 0, 120, '23 + 23 = 46 chromosomes restored at fertilisation!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gamG, 0, 154, 'Pair 23 determines biological sex:  **XX** = female  ·  **XY** = male', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  /* 2. Species Counts & Chimp Worked Example ('species') */
  const spPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.violet, 'stroke-width': 4 }, spPanel);
  T(spPanel, 0, -180, 'SPECIES CHROMOSOME COUNTS & WORKED EXAMPLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [['Fruit fly', '8', '#38BDF8'], ['Garden pea', '14', '#56D69B'], ['Human', '46', '#F5B731'], ['Dog', '78', '#F06A8A']].forEach(([nm, cnt, col], i) => {
    const cx = -246 + i * 164;
    E('rect', { x: cx - 72, y: -144, width: 144, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, spPanel);
    T(spPanel, cx, -110, nm, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(spPanel, cx, -66, cnt, { size: 34, weight: 800, anchor: 'middle', fill: col });
  });
  T(spPanel, 0, -18, 'Bigger number does NOT mean a more complex organism!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Chimp box
  E('rect', { x: -320, y: 8, width: 640, height: 188, rx: 16, fill: 'rgba(139,92,246,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, spPanel);
  T(spPanel, 0, 44, 'WORKED: Chimpanzee body cell = 48 chromosomes', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chimpRows = [
    ['(a) Sperm cell (gamete):', '48 ÷ 2 = **24 chromosomes**'],
    ['(b) Fertilised egg (zygote):', '24 + 24 = **48 chromosomes**'],
    ['(c) Liver cell (body cell):', '48 ÷ 2 = **24 matching pairs**'],
  ].map(([k, v], i) => {
    const rg = G(spPanel);
    T(rg, -296, 86 + i * 38, k, { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
    T(rg, 28, 86 + i * 38, v, { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });

  /* 3. Size Hierarchy Ladder ('scale') */
  const scalePanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.emerald, 'stroke-width': 4 }, scalePanel);
  T(scalePanel, 0, -180, 'SIZE HIERARCHY: LARGEST → SMALLEST', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const levels = [
    ['1. Cell', 'Body cell (e.g. skin or liver cell)', '#38BDF8', 194],
    ['2. Nucleus', 'Control centre storing genetic code', '#2DD4BF', 180],
    ['3. Chromosomes', 'Long, tightly coiled strands of DNA', '#A78BFA', 168],
    ['4. DNA molecule', 'Giant twisted double-helix polymer', '#56D69B', 156],
    ['5. Gene', 'Short DNA section coding for 1 protein', '#F5B731', 142],
    ['6. Bases', 'Chemical rungs: A, T, C, G', '#F06A8A', 128],
  ];
  const lvlEls = levels.map(([lbl, desc, col, bw], i) => {
    const g = G(scalePanel);
    const y = -138 + i * 50;
    E('rect', { x: -312, y, width: 624, height: 40, rx: 10, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.2 }, g);
    E('rect', { x: -306, y: y + 5, width: bw, height: 30, rx: 7, fill: col, opacity: 0.22 }, g);
    T(g, -296, y + 27, lbl, { size: 17.5, weight: 800, fill: col });
    T(g, -96, y + 27, desc, { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });
  E('rect', { x: -312, y: 166, width: 624, height: 40, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: SCI9.gold, 'stroke-width': 2 }, scalePanel);
  T(scalePanel, 0, 192, '**Genome** = the entire set of genetic material in an organism', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. SHOWPIECE: Animated DNA Double Helix & Base Pairing ('helix' + 'copy') */
  const dnaPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.sky, 'stroke-width': 4 }, dnaPanel);
  const dnaHead = T(dnaPanel, 0, -182, 'DNA DOUBLE HELIX — COMPLEMENTARY BASE PAIRING', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const helixG = G(dnaPanel);
  const rungs = [];
  const pairs = [['A', 'T', '#38BDF8', '#F5B731'], ['C', 'G', '#56D69B', '#F06A8A'], ['T', 'A', '#F5B731', '#38BDF8'],
                 ['G', 'C', '#F06A8A', '#56D69B'], ['A', 'T', '#38BDF8', '#F5B731'], ['C', 'G', '#56D69B', '#F06A8A'], ['T', 'A', '#F5B731', '#38BDF8']];
  for (let i = 0; i < pairs.length; i++) {
    const y = -120 + i * 38;
    const l1 = E('line', { x1: -220, y1: y, x2: -140, y2: y, stroke: pairs[i][2], 'stroke-width': 6, 'stroke-linecap': 'round' }, helixG);
    const l2 = E('line', { x1: -140, y1: y, x2: -60, y2: y, stroke: pairs[i][3], 'stroke-width': 6, 'stroke-linecap': 'round' }, helixG);
    const b1 = G(helixG);
    E('circle', { r: 12, fill: pairs[i][2], stroke: '#0C1826', 'stroke-width': 2 }, b1);
    T(b1, 0, 5.5, pairs[i][0], { size: 15, weight: 800, anchor: 'middle', fill: '#0C1826' });
    const b2 = G(helixG);
    E('circle', { r: 12, fill: pairs[i][3], stroke: '#0C1826', 'stroke-width': 2 }, b2);
    T(b2, 0, 5.5, pairs[i][1], { size: 15, weight: 800, anchor: 'middle', fill: '#0C1826' });
    rungs.push({ y, l1, l2, b1, b2 });
  }
  const strand1 = E('path', { d: '', fill: 'none', stroke: '#93C5FD', 'stroke-width': 7, 'stroke-linecap': 'round' }, helixG);
  const strand2 = E('path', { d: '', fill: 'none', stroke: '#6EE7B7', 'stroke-width': 7, 'stroke-linecap': 'round' }, helixG);
  T(helixG, -140, 148, 'Twisted rope ladder', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right side A: Base pairing rules ('helix')
  const pairInfo = G(dnaPanel);
  const pAT = chip(pairInfo, 'A (Adenine)  ↔  T (Thymine)', { size: 20, w: 340, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' }); tr(pAT, 150, -90);
  const pCG = chip(pairInfo, 'C (Cytosine)  ↔  G (Guanine)', { size: 20, w: 340, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' }); tr(pCG, 150, -20);
  E('rect', { x: -20, y: 32, width: 340, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: SCI9.gold, 'stroke-width': 2.5 }, pairInfo);
  T(pairInfo, 150, 68, 'MEMORY HOOK:', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pairInfo, 150, 98, 'Apples in the Tree (A–T)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(pairInfo, 150, 128, 'Cars in the Garage (C–G)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right side B: Template copying ('copy')
  const copyInfo = G(dnaPanel);
  E('rect', { x: -20, y: -120, width: 340, height: 264, rx: 16, fill: 'rgba(15,118,110,0.22)', stroke: '#2DD4BF', 'stroke-width': 3 }, copyInfo);
  T(copyInfo, 150, -82, 'WHY PAIRING MATTERS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(copyInfo, 150, -34, '1. Helix unzips down\n    the middle', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });
  T(copyInfo, 150, 34, '2. Each single strand\n    acts as a template', { size: 19, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB, lh: 25 });
  T(copyInfo, 150, 102, '3. Builds 2 identical\n    DNA double helices!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 25 });

  const dnaFoot = T(dnaPanel, 0, 194, 'DNA = Deoxyribonucleic acid · Sugar-phosphate backbone + base rungs', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* 5. Worked Base-Pair Strand ('strand') */
  const strandPanel = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.accent, 'stroke-width': 4 }, strandPanel);
  T(strandPanel, 0, -158, 'WORKED EXAMPLE: COMPLEMENTARY DNA STRAND', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(strandPanel, 0, -118, 'Original strand:', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const srcB = ['A', 'T', 'G', 'C', 'C', 'A', 'T', 'G'];
  const dstB = ['T', 'A', 'C', 'G', 'G', 'T', 'A', 'C'];
  const bCol = { A: '#38BDF8', T: '#F5B731', C: '#56D69B', G: '#F06A8A' };
  const pairEls = [];
  srcB.forEach((b, i) => {
    const cx = -266 + i * 76;
    E('rect', { x: cx - 28, y: -96, width: 56, height: 52, rx: 10, fill: '#1E293B', stroke: bCol[b], 'stroke-width': 3 }, strandPanel);
    T(strandPanel, cx, -61, b, { size: 28, weight: 800, anchor: 'middle', fill: bCol[b] });
    const pg = G(strandPanel);
    arrow(pg, cx, -40, cx, 8, { color: '#FFE45C', width: 3.5, head: 9 });
    E('rect', { x: cx - 28, y: 14, width: 56, height: 52, rx: 10, fill: '#0F172A', stroke: bCol[dstB[i]], 'stroke-width': 3 }, pg);
    T(pg, cx, 49, dstB[i], { size: 28, weight: 800, anchor: 'middle', fill: bCol[dstB[i]] });
    pairEls.push(pg);
  });
  const strandAns = ep2Pill(strandPanel, 'Complementary strand:   T A C G G T A C', { size: 24, stroke: '#56D69B', color: '#56D69B' });
  tr(strandAns, 0, 126);

  /* 6. Worked Chargaff's Rule ('chargaff') */
  const chSteps = sci9Steps(d.fg, "CHARGAFF'S RULE: DNA HAS 22% ADENINE (A)", [
    ['1. PAIR A=T', 'A pairs with T → **%T = %A = 22%**'],
    ['2. ADD A+T', 'Together: **22% + 22% = 44%**'],
    ['3. SUBTRACT', 'Left for C + G: **100% − 44% = 56%**'],
    ['4. HALVE', '%C = %G → **56% ÷ 2 = 28% Cytosine**'],
  ], { w: 720, stroke: SCI9.gold });

  /* 7. Rosalind Franklin Photo 51 + Watson & Crick ('photo51') */
  const p51Panel = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI9.gold, 'stroke-width': 4 }, p51Panel);
  T(p51Panel, 0, -174, 'DISCOVERING THE DOUBLE HELIX (1952–1953)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stylized Photo 51 X-ray diffraction cross
  const xray = G(p51Panel); tr(xray, -190, 6);
  E('circle', { r: 118, fill: '#090F1A', stroke: '#94A3B8', 'stroke-width': 4 }, xray);
  E('circle', { r: 96, fill: 'none', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, xray);
  const xCross = G(xray);
  for (let k = -3; k <= 3; k++) {
    if (k === 0) continue;
    E('line', { x1: k * 20 - 12, y1: k * 20 + 6, x2: k * 20 + 12, y2: k * 20 - 6, stroke: '#E2E8F0', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.9 }, xCross);
    E('line', { x1: k * 20 - 12, y1: -k * 20 - 6, x2: k * 20 + 12, y2: -k * 20 + 6, stroke: '#E2E8F0', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.9 }, xCross);
  }
  E('path', { d: 'M-26,-92 Q0,-104 26,-92 M-26,92 Q0,104 26,92', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, xCross);
  T(xray, 0, 146, 'Photo 51 (1952)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Scientist credit cards on right
  E('rect', { x: -34, y: -124, width: 356, height: 116, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, p51Panel);
  T(p51Panel, 144, -88, 'Rosalind Franklin & Maurice Wilkins', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(p51Panel, 144, -56, "King's College London (1952)", { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(p51Panel, 144, -26, 'X-ray diffraction cross proved helix!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -34, y: 14, width: 356, height: 116, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, p51Panel);
  T(p51Panel, 144, 50, 'James Watson & Francis Crick', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(p51Panel, 144, 82, 'Cambridge (1953)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(p51Panel, 144, 112, 'Built 3D double-helix model!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 8. Forensic Blood Cells ('blood') */
  const bloodCmp = sci9Compare(d.fg,
    { title: '✗  Mature Red Blood Cell', col: SCI9.bad, body: 'Loses its **nucleus** to pack in more haemoglobin for oxygen.\n\n**No nuclear DNA** inside!' },
    { title: '✓  White Blood Cell', col: SCI9.good, body: 'Keeps its **nucleus** (46 chromosomes)!\n\nForensic DNA profiling extracts nuclear DNA here (unique except identical twins).' },
    { w: 720 }
  );

  /* Shots */
  d.shot(0, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'neutral' } } })
    .shot(at('gametes') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('species') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('helix') - 0.05, { set: 'stage', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('copy') - 0.05, { set: 'stage', cast: { helix: { x: 195, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('strand') - 0.05, { set: 'room', cast: { neel: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('chargaff') - 0.05, { set: 'stage', cast: { beaker: { x: 195, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('photo51') - 0.05, { set: 'stage', cast: { spark: { x: 195, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('blood') - 0.05, { set: 'room', cast: { ms_wong: { x: 195, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(fertPanel, at('disc1') + 0.05, end('gametes') + 0.2, 780, 385);
  d.pop(spPanel, at('species') + 0.05, end('species') + 0.2, 780, 385);
  d.pop(scalePanel, at('scale') + 0.05, end('scale') + 0.2, 780, 385);
  d.pop(dnaPanel, at('helix') + 0.05, end('copy') + 0.2, 780, 385);
  d.pop(strandPanel, at('strand') + 0.05, end('strand') + 0.2, 780, 385);
  d.pop(chSteps, at('chargaff') + 0.05, end('chargaff') + 0.2, 780, 385);
  d.pop(p51Panel, at('photo51') + 0.05, end('photo51') + 0.2, 780, 385);
  d.pop(bloodCmp, at('blood') + 0.05, end('blood') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    // 1. Doubling -> Gametes switch
    if (t >= at('disc1') && t <= end('gametes') + 0.3) {
      const onGam = t >= at('gametes') - 0.05;
      op(dblG, onGam ? 0 : 1);
      op(gamG, onGam ? 1 : 0);
      setText(fertHead, onGam ? 'BODY CELLS (46) vs GAMETES (23) → ZYGOTE (46)' : 'WHY GAMETES MUST CARRY HALF (23)');
      dblBoxes.forEach((b, i) => op(b, P(t, mid('disc1', 0.28 + i * 0.14), 0.3, pop)));
    }
    // 2. Chimp worked steps
    if (t >= at('species') && t <= end('species') + 0.3) {
      chimpRows.forEach((r, i) => op(r, P(t, mid('species', 0.45 + i * 0.15), 0.3, linear)));
    }
    // 3. Hierarchy ladder cascade
    if (t >= at('scale') && t <= end('scale') + 0.3) {
      lvlEls.forEach((el, i) => op(el, P(t, mid('scale', 0.08 + i * 0.11), 0.28, pop)));
    }
    // 4. Live twisting DNA Double Helix
    if (t >= at('helix') && t <= end('copy') + 0.3) {
      const onCopy = t >= at('copy') - 0.05;
      const unzip = onCopy ? P(t, mid('copy', 0.3), 0.8, ease) * 32 : 0;
      let p1 = '', p2 = '';
      for (let i = 0; i <= 24; i++) {
        const y = -132 + i * 10.6;
        const spread = i > 10 ? unzip * ((i - 10) / 14) : 0;
        const dx = Math.sin(i * 0.45 + t * 2.1) * (72 - spread * 0.5);
        const x1 = -140 - dx - spread, x2 = -140 + dx + spread;
        p1 += (i ? 'L' : 'M') + x1.toFixed(1) + ',' + y.toFixed(1);
        p2 += (i ? 'L' : 'M') + x2.toFixed(1) + ',' + y.toFixed(1);
      }
      attr(strand1, 'd', p1); attr(strand2, 'd', p2);
      rungs.forEach((r, idx) => {
        const spread = idx >= 3 ? unzip * ((idx - 2) / 5) : 0;
        const dx = Math.sin((idx * 3.6 + 1) * 0.45 + t * 2.1) * (72 - spread * 0.5);
        const lx = -140 - dx - spread, rx = -140 + dx + spread;
        attr(r.l1, 'x1', lx); attr(r.l1, 'x2', -140 - spread * 0.45);
        attr(r.l2, 'x1', -140 + spread * 0.45); attr(r.l2, 'x2', rx);
        tr(r.b1, (lx - 140 - spread * 0.45) / 2, r.y);
        tr(r.b2, (rx - 140 + spread * 0.45) / 2, r.y);
        const vis = Math.abs(dx) > 28 ? 1 : 0;
        op(r.b1, vis); op(r.b2, vis);
      });
      op(pairInfo, onCopy ? 0 : 1);
      op(copyInfo, onCopy ? 1 : 0);
      setText(dnaHead, onCopy ? 'DNA COPYING — EACH STRAND IS A TEMPLATE' : 'DNA DOUBLE HELIX — COMPLEMENTARY BASE PAIRING');
      setText(dnaFoot, onCopy ? 'Unzips down the middle → builds 2 identical double helices before division' : 'DNA = Deoxyribonucleic acid · Sugar-phosphate backbone + base rungs');
    }
    // 5. Complementary strand animation
    if (t >= at('strand') && t <= end('strand') + 0.3) {
      pairEls.forEach((pg, i) => op(pg, P(t, mid('strand', 0.12 + i * 0.06), 0.24, pop)));
      op(strandAns, P(t, mid('strand', 0.62), 0.3, pop));
    }
    // 6. Chargaff steps
    chSteps.step(
      P(t, mid('chargaff', 0.06), 0.25, linear) +
      P(t, mid('chargaff', 0.26), 0.25, linear) +
      P(t, mid('chargaff', 0.46), 0.25, linear) +
      P(t, mid('chargaff', 0.64), 0.25, linear)
    );
    // 7. Photo 51 glow pulse
    if (t >= at('photo51') && t <= end('photo51') + 0.3) {
      tr(xCross, 0, 0, 0.96 + 0.04 * wave(t, 2.0));
    }
  };
});
