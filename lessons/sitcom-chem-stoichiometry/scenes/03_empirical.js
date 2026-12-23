/* Scene 3: Empirical, molecular & hydrated salts.
   Empirical vs Molecular compare -> SHOWPIECE: 4-Row Empirical Formula Table (40% C, 6.7% H, 53.3% O -> CH2O,
   warning USE Ar(O)=16 NOT Mr(O2)=32!) -> Glucose Molecular Formula (CH2O x 6 = C6H12O6) ->
   MgO Crucible Practical (live Bunsen flame + lifting lid + rising white smoke puffs) ->
   Hydrated Salt Water of Crystallisation (6.25 g CuSO4.xH2O -> 4.00 g -> CuSO4.5H2O). */
scene('empirical', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('cell');

  // 1. Empirical vs Molecular Compare ('defs')
  const cDefs = sci11Compare(d.fg,
    { title: 'EMPIRICAL FORMULA', col: '#38BDF8', body: '**Simplest whole-number ratio** of atoms in a compound.\n\nExample: **CH₂O** (ratio 1 : 2 : 1)' },
    { title: 'MOLECULAR FORMULA', col: '#56D69B', body: '**Actual number of atoms of each element** in one molecule — a whole-number multiple of the empirical formula.\n\nExample: **C₆H₁₂O₆** = 6 × CH₂O' },
    { w: 720 });

  // 2. SHOWPIECE: 4-Row Empirical Formula Animated Table ('table1' + 'table2')
  const empPanel = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, empPanel);
  T(empPanel, 0, -200, 'EMPIRICAL FORMULA 4-ROW TABLE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column headers (generous spacing for 4 columns)
  const colX = [-256, -90, 74, 240];
  ['STEP', 'C (Ar=12)', 'H (Ar=1)', 'O (Ar=16)'].forEach((h, i) => {
    T(empPanel, colX[i], -158, h, { size: 19, weight: 800, anchor: 'middle', fill: i === 0 ? '#94A3B8' : '#38BDF8' });
  });
  E('line', { x1: -332, y1: -142, x2: 332, y2: -142, stroke: '#334155', 'stroke-width': 2.5 }, empPanel);

  const rowData = [
    ['1. % mass', '40.0%', '6.7%', '53.3%', '#FFFFFF'],
    ['2. ÷ Ar', '40 ÷ 12 = 3.33', '6.7 ÷ 1 = 6.7', '53.3 ÷ 16 = 3.33', '#FFE45C'],
    ['3. ÷ 3.33', '3.33 ÷ 3.33 = 1', '6.7 ÷ 3.33 = 2', '3.33 ÷ 3.33 = 1', '#56D69B'],
    ['4. Formula', 'C₁', 'H₂', 'O₁ → CH₂O ✓', '#56D69B'],
  ];
  const empRows = rowData.map(([lbl, cV, hV, oV, col], rIdx) => {
    const rg = G(empPanel), y = -104 + rIdx * 64;
    E('rect', { x: -334, y: y - 26, width: 668, height: 52, rx: 12, fill: rIdx === 3 ? 'rgba(20,83,45,0.55)' : 'rgba(255,255,255,0.05)', stroke: rIdx === 3 ? '#56D69B' : '#334155', 'stroke-width': 2 }, rg);
    T(rg, colX[0], y + 6, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    T(rg, colX[1], y + 6, cV, { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(rg, colX[2], y + 6, hV, { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(rg, colX[3], y + 6, oV, { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB });
    return rg;
  });

  const o2Warn = chip(empPanel, '⚠ USE Ar(O) = 16  —  NEVER Mr(O₂) = 32!', { size: 17.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(o2Warn, 0, 148);
  const roundRule = chip(empPanel, 'FRACTION RULE:  ends in .5 → ×2 ALL   ·   ends in .33 → ×3 ALL', { size: 16.5, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(roundRule, 0, 198);

  // 3. Molecular Formula Glucose Panel ('molec')
  const molPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, molPanel);
  T(molPanel, 0, -168, 'EMPIRICAL → MOLECULAR FORMULA (GLUCOSE)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gHex = molGlucose(molPanel, 64, { label: 'C₆H₁₂O₆', labelSize: 24 });
  tr(gHex, -210, -14);
  [
    ['1. EFM(CH₂O)', '12 + 2(1) + 16  =  30', -92, '#38BDF8'],
    ['2. Multiplier n', 'n = Mr ÷ EFM = 180 ÷ 30  =  6', -10, '#FFE45C'],
    ['3. Multiply all', 'CH₂O × 6  =  C₆H₁₂O₆  (glucose!)', 72, '#56D69B'],
  ].forEach(([tag, txt, y, col]) => {
    E('rect', { x: -92, y: y - 30, width: 416, height: 64, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, molPanel);
    T(molPanel, -72, y - 4, tag, { size: 17, weight: 800, fill: col });
    T(molPanel, -72, y + 22, txt, { size: 19, weight: 800, fill: '#FFFFFF', font: FB });
  });
  const molChip = chip(molPanel, 'ALWAYS:  n  =  Mr  ÷  Empirical Formula Mass', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(molChip, 0, 162);

  // 4. MgO Crucible Practical Panel ('cruc1' + 'cruc2')
  const crucPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, crucPanel);
  T(crucPanel, 0, -194, 'MgO CRUCIBLE PRACTICAL — EDEXCEL 1.36', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left apparatus: tripod + crucible + lifting lid + white MgO smoke + live Bunsen flame!
  const appG = G(crucPanel); tr(appG, -190, 26);
  // Tripod legs & gauze
  E('line', { x1: -76, y1: -56, x2: 76, y2: -56, stroke: '#94A3B8', 'stroke-width': 6, 'stroke-linecap': 'round' }, appG);
  E('line', { x1: -62, y1: -56, x2: -82, y2: 112, stroke: '#64748B', 'stroke-width': 6, 'stroke-linecap': 'round' }, appG);
  E('line', { x1: 62, y1: -56, x2: 82, y2: 112, stroke: '#64748B', 'stroke-width': 6, 'stroke-linecap': 'round' }, appG);
  // Bunsen burner from kit.js!
  const bBurn = bunsen(appG, 0.72); tr(bBurn, 0, 102); bBurn.set('blue');
  // Crucible bowl
  E('path', { d: 'M-44,-118 L-32,-60 Q0,-50 32,-60 L44,-118 Z', fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 3.5 }, appG);
  T(appG, 0, -82, 'Mg', { size: 19, weight: 800, anchor: 'middle', fill: '#1E293B' });
  // Animated lifting lid
  const lidG = G(appG);
  E('path', { d: 'M-48,-122 L48,-122 L38,-134 L-38,-134 Z', fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 3 }, lidG);
  E('circle', { cx: 0, cy: -139, r: 6, fill: '#94A3B8', stroke: '#475569', 'stroke-width': 2 }, lidG);
  // Rising white MgO smoke puffs
  const smokeG = G(appG);
  const puffs = [0, 1, 2, 3].map(i => E('circle', { cx: -14 + i * 10, cy: -145, r: 10 + i * 2, fill: '#FFFFFF', opacity: 0.5 }, smokeG));
  T(appG, 0, 146, '2Mg + O₂ → 2MgO', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right-side motto, cruc1 question card, & two error cards
  const motto = chip(crucPanel, 'PEEK FOR O₂ · SHUT FOR SMOKE · CONSTANT MASS', { size: 13.8, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(motto, 140, -124);
  const crucQ = G(crucPanel);
  E('rect', { x: -46, y: -64, width: 378, height: 196, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 3 }, crucQ);
  T(crucQ, 143, -18, 'CRUCIBLE LID MYSTERY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crucQ, 143, 24, 'Why lift the lid slightly,', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(crucQ, 143, 56, 'then quickly shut it again,', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(crucQ, 143, 88, 'while heating Mg in air?', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const errA = G(crucPanel);
  E('rect', { x: -46, y: -82, width: 378, height: 118, rx: 14, fill: 'rgba(127,29,29,0.5)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, errA);
  T(errA, -26, -48, '(a) White MgO smoke escapes:', { size: 18, weight: 800, fill: '#FCA5A5' });
  T(errA, -26, -16, 'Final crucible mass is TOO LOW', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(errA, -26, 14, '→ Apparent O₂ mass gained drops!', { size: 17.5, weight: 800, fill: '#FFE45C', font: FB });
  const errB = G(crucPanel);
  E('rect', { x: -46, y: 54, width: 378, height: 126, rx: 14, fill: 'rgba(30,58,138,0.55)', stroke: '#38BDF8', 'stroke-width': 2.5 }, errB);
  T(errB, -26, 88, '(b) Lid left shut (no O₂ enters):', { size: 18, weight: 800, fill: '#7DD3FC' });
  T(errB, -26, 120, 'Unreacted Mg remains inside', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(errB, -26, 152, '→ Reheat to CONSTANT MASS!', { size: 17, weight: 800, fill: '#56D69B', font: FB });

  // 5. Hydrated Salt Definition ('hyddef')
  const cHydDef = sci11Card(d.fg,
    '**WATER OF CRYSTALLISATION (salt·xH₂O):**\n• **Hydrated salt:** water molecules locked inside the crystal lattice (e.g. blue **CuSO₄·xH₂O**).\n• Heat strongly → drives off **H₂O(g)** → leaves white **anhydrous salt**.\n• Find **x = n(H₂O lost) ÷ n(anhydrous salt)**!',
    { w: 710, size: 23, tab: 'HYDRATED SALTS', tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  // 6. CuSO4.5H2O Worked Example ('hydex')
  const hydSteps = sci11Steps(d.fg, 'HYDRATED SALT — FIND x IN CuSO₄·xH₂O', [
    ['WATER LOST', '6.25 g − 4.00 g  =  **2.25 g H₂O** driven off'],
    ['n(CuSO₄)', '4.00 ÷ 159.5  =  **0.0251 mol** anhydrous salt'],
    ['n(H₂O)', '2.25 ÷ 18  =  **0.125 mol** water'],
    ['RATIO', '0.0251 : 0.125 ≈ **1 : 5**  →  **CuSO₄·5H₂O** ✓'],
  ], { w: 720, stroke: SCI11.sky });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('table1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('table2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('molec') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('cruc1') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cruc2') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('hyddef') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hydex') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(cDefs, at('defs') + 0.06, end('defs') + 0.2, 780, 365);
  d.pop(empPanel, at('table1') + 0.05, end('table2') + 0.2, 780, 385);
  d.pop(molPanel, at('molec') + 0.05, end('molec') + 0.2, 785, 375);
  d.pop(crucPanel, at('cruc1') + 0.05, end('cruc2') + 0.2, 780, 385);
  d.pop(cHydDef, at('hyddef') + 0.06, end('hyddef') + 0.2, 780, 365);
  d.pop(hydSteps, at('hydex') + 0.05, end('hydex') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    // Empirical 4-row table progressive reveal
    if (t >= at('table1') && t <= end('table2') + 0.3) {
      op(empRows[0], P(t, at('table1') + 0.1, 0.35));
      op(empRows[1], P(t, mid('table1', 0.4), 0.35));
      op(o2Warn, P(t, mid('table1', 0.35), 0.3));
      op(empRows[2], P(t, at('table2') + 0.08, 0.35));
      op(empRows[3], P(t, mid('table2', 0.32), 0.35));
      op(roundRule, P(t, mid('table2', 0.52), 0.35));
    }
    // Live Bunsen flame + lifting crucible lid + rising white smoke puffs
    if (t >= at('cruc1') && t <= end('cruc2') + 0.3) {
      bBurn.upd(t);
      const lift = wave(t, 2.2) * 20;
      const tilt = wave(t, 2.2) * -14;
      tr(lidG, 0, -lift, 1, tilt);
      puffs.forEach((pf, i) => {
        const ph = (t * 0.55 + i * 0.25) % 1;
        attr(pf, 'cy', -132 - ph * 58);
        attr(pf, 'cx', -12 + i * 8 + Math.sin(t * 3 + i) * 6);
        pf.style.opacity = (Math.sin(ph * Math.PI) * 0.65).toFixed(3);
      });
      const onC2 = t >= at('cruc2') - 0.05;
      op(crucQ, onC2 ? 0 : P(t, at('cruc1') + 0.1, 0.3));
      op(motto, onC2 ? P(t, at('cruc2') + 0.08, 0.3) : 0.35);
      op(errA, onC2 ? P(t, mid('cruc2', 0.24), 0.35) : 0);
      op(errB, onC2 ? P(t, mid('cruc2', 0.58), 0.35) : 0);
    }
    // Hydrated salt steps
    if (t >= at('hydex')) {
      const f = clamp((t - at('hydex')) / Math.max(1, end('hydex') - at('hydex')));
      hydSteps.step(1 + f * 4.5);
    }
  };
});
