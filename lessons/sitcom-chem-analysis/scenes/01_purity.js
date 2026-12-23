/* Scene 1: Purity & separation techniques.
   Compare pure vs everyday -> SHOWPIECE 1: Aspirin Melting-Point & Lattice Comparator (135 °C sharp vs
   128-134 °C depressed/broadened + water presence vs purity bar) -> SHOWPIECE 2: 4-Stage Separation Lab
   Bench (Filtration residue/filtrate, Slow-Cooling Crystallisation, Simple Distillation side-arm
   thermometer, Fractional Distillation 78 °C ethanol / 100 °C water column). */
scene('purity', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Everyday vs Chemical Pure ('puredef')
  const pureComp = sci11Compare(d.fg,
    { title: 'EVERYDAY "PURE"', col: '#EF4444', body: '"Pure orange juice" is still a **mixture** of water, sugars, citric acid & vitamins.\n\nNOT chemically pure!' },
    { title: 'CHEMICAL PURE SUBSTANCE', col: '#56D69B', body: 'Contains **only ONE element or ONE compound** (nothing else mixed in).\n\nVital in **medicines, food & catalysts**!' },
    { w: 716 });

  // 2. SHOWPIECE 1: Aspirin Melting-Point & Water Purity Comparator ('mpbp', 'waterchk')
  const mpBench = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, mpBench);
  T(mpBench, 0, -198, 'TESTING PURITY: SHARP CONSTANTS vs IMPURITIES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Pure Sample A (sharp 135 °C + regular lattice)
  const boxA = G(mpBench);
  E('rect', { x: -334, y: -168, width: 320, height: 278, rx: 16, fill: 'rgba(20,83,45,0.32)', stroke: '#56D69B', 'stroke-width': 3 }, boxA);
  T(boxA, -174, -134, 'SAMPLE A · PURE ASPIRIN', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const thA = thermometer(boxA, 102, '#22C55E'); tr(thA, -276, 8);
  // Regular 3x3 crystal lattice
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      E('circle', { cx: -214 + c * 30, cy: -88 + r * 30, r: 10, fill: ball('#38BDF8', '#0284C7') }, boxA);
    }
  }
  T(boxA, -100, -56, '135 °C', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(boxA, -100, -30, 'SHARP MP!', { size: 16, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  T(boxA, -174, 62, 'Regular lattice melts cleanly', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(boxA, -174, 88, 'Single fixed MP & fixed BP!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Impure Sample B (128-134 °C depressed/broadened + disrupted lattice)
  const boxB = G(mpBench);
  E('rect', { x: 14, y: -168, width: 320, height: 278, rx: 16, fill: 'rgba(127,29,29,0.32)', stroke: '#FF6B6B', 'stroke-width': 3 }, boxB);
  T(boxB, 174, -134, 'SAMPLE B · IMPURE', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const thB = thermometer(boxB, 102, '#EF4444'); tr(thB, 70, 8);
  // Disrupted crystal lattice with foreign impurity atoms
  const impPts = [
    [126, -88, false], [156, -84, false], [186, -90, false],
    [124, -56, false], [154, -52, true],  [188, -58, false],
    [130, -24, true],  [160, -22, false], [184, -26, false],
  ];
  impPts.forEach(([x, y, isImp]) => {
    E('circle', { cx: x, cy: y, r: isImp ? 12 : 10, fill: isImp ? ball('#F97316', '#9A3412') : ball('#38BDF8', '#0284C7') }, boxB);
  });
  T(boxB, 258, -56, '128–134 °C', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(boxB, 258, -30, 'DEPRESSED ▼', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(boxB, 174, 62, 'Impurities disrupt lattice → broad MP', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(boxB, 174, 88, 'Dissolved solutes RAISE BP ▲!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom Water Presence vs Purity Strip (highlights on waterchk)
  const watBar = G(mpBench);
  E('rect', { x: -334, y: 122, width: 668, height: 100, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 3 }, watBar);
  T(watBar, 0, 152, 'WATER CHECK: PRESENCE ≠ PURITY!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(watBar, -162, 184, 'CuSO₄: white → blue', { size: 16, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(watBar, -162, 206, 'CoCl₂: blue → pink (= present)', { size: 15, weight: 700, anchor: 'middle', fill: '#F9A8D4', font: FB });
  E('line', { x1: 6, y1: 162, x2: 6, y2: 212, stroke: '#475569', 'stroke-width': 2.5 }, watBar);
  T(watBar, 168, 184, 'PURE WATER ONLY:', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(watBar, 168, 206, 'Sharp 0 °C MP & 100 °C BP!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. SHOWPIECE 2: 4-Stage Separation Lab Bench ('filtr', 'cryst', 'simpdist', 'fracdist')
  const sepBench = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, sepBench);
  T(sepBench, 0, -204, 'FOUR SEPARATION & PURIFICATION TECHNIQUES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Q1: Filtration (top-left)
  const q1 = G(sepBench);
  E('rect', { x: -336, y: -178, width: 326, height: 196, rx: 14, fill: 'rgba(14,116,144,0.22)', stroke: '#38BDF8', 'stroke-width': 2.5 }, q1);
  T(q1, -173, -150, '1. FILTRATION', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Funnel + filter paper + sand residue + beaker filtrate
  E('polygon', { points: '-310,-124 -232,-124 -264,-68 -278,-68', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 3 }, q1);
  E('polygon', { points: '-302,-120 -240,-120 -266,-72 -276,-72', fill: 'rgba(251,191,36,0.24)', stroke: '#FBBF24', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, q1);
  E('ellipse', { cx: -271, cy: -94, rx: 18, ry: 7, fill: '#D97706' }, q1);
  E('rect', { x: -275, y: -68, width: 8, height: 18, fill: '#CFE7F5' }, q1);
  const fDrop = E('circle', { cx: -271, cy: -42, r: 4, fill: '#38BDF8' }, q1);
  E('path', { d: 'M-296,-40 L-296,-4 Q-271,4 -246,-4 L-246,-40', fill: 'none', stroke: '#CFE7F5', 'stroke-width': 2.5 }, q1);
  E('path', { d: 'M-294,-20 Q-271,-14 -248,-20 L-248,-4 Q-271,4 -294,-4 Z', fill: '#38BDF8', opacity: 0.45 }, q1);
  T(q1, -132, -108, 'Insoluble solid + liquid', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(q1, -132, -80, 'On paper = RESIDUE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(q1, -132, -52, 'Passes = FILTRATE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(q1, -132, -16, 'e.g. Sand from rock salt', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Q2: Crystallisation (top-right)
  const q2 = G(sepBench);
  E('rect', { x: 10, y: -178, width: 326, height: 196, rx: 14, fill: 'rgba(109,40,217,0.22)', stroke: '#A78BFA', 'stroke-width': 2.5 }, q2);
  T(q2, 173, -150, '2. CRYSTALLISATION', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Evaporating dish + growing blue crystals
  E('path', { d: 'M32,-76 Q84,-42 136,-76 L128,-54 Q84,-30 40,-54 Z', fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, q2);
  E('path', { d: 'M42,-74 Q84,-56 126,-74 Z', fill: '#38BDF8', opacity: 0.45 }, q2);
  const crysG = G(q2); tr(crysG, 84, -76);
  [[-18, -6], [0, -14], [18, -6]].forEach(([cx, cy]) => {
    E('polygon', { points: `${cx},${cy - 10} ${cx + 8},${cy} ${cx},${cy + 8} ${cx - 8},${cy}`, fill: '#60A5FA', stroke: '#DBEAFE', 'stroke-width': 1.5 }, crysG);
  });
  const crHeat = heatWaves(q2, { n: 2, h: 28, spacing: 18, color: '#FB923C', width: 3 }); tr(crHeat, 84, -8);
  T(q2, 232, -108, 'Soluble solid from soln', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(q2, 232, -80, 'Evaporate partly, then', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(q2, 232, -54, 'COOL SLOWLY → pure!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(q2, 232, -16, '✗ Never to dryness!', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Q3: Simple Distillation (bottom-left)
  const q3 = G(sepBench);
  E('rect', { x: -336, y: 34, width: 326, height: 196, rx: 14, fill: 'rgba(180,83,9,0.22)', stroke: '#F5B731', 'stroke-width': 2.5 }, q3);
  T(q3, -173, 62, '3. SIMPLE DISTILLATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Flask + thermometer bulb at side-arm + condenser + receiver
  E('circle', { cx: -292, cy: 174, r: 24, fill: 'rgba(56,189,248,0.25)', stroke: '#CFE7F5', 'stroke-width': 2.5 }, q3);
  E('rect', { x: -298, y: 120, width: 12, height: 32, fill: 'none', stroke: '#CFE7F5', 'stroke-width': 2.5 }, q3);
  // Thermometer bulb right at side-arm (y=132)
  E('line', { x1: -292, y1: 92, x2: -292, y2: 132, stroke: '#FBBF24', 'stroke-width': 2.5 }, q3);
  E('circle', { cx: -292, cy: 133, r: 4.5, fill: '#EF4444' }, q3);
  // Angled condenser
  E('line', { x1: -286, y1: 132, x2: -214, y2: 162, stroke: '#CFE7F5', 'stroke-width': 3 }, q3);
  E('path', { d: 'M-272,130 L-224,150 L-230,164 L-278,144 Z', fill: 'rgba(167,139,250,0.3)', stroke: '#A78BFA', 'stroke-width': 2 }, q3);
  E('polygon', { points: '-224,174 -204,174 -198,200 -230,200', fill: 'rgba(86,214,155,0.35)', stroke: '#CFE7F5', 'stroke-width': 2 }, q3);
  T(q3, -110, 102, 'Solvent + solid, OR', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(q3, -110, 126, 'BPs > 25 °C apart', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(q3, -110, 156, 'Bulb AT side-arm!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(q3, -110, 184, 'Condenser → distillate', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Q4: Fractional Distillation (bottom-right)
  const q4 = G(sepBench);
  E('rect', { x: 10, y: 34, width: 326, height: 196, rx: 14, fill: 'rgba(6,78,59,0.35)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, q4);
  T(q4, 173, 62, '4. FRACTIONAL DISTILLATION', { size: 16.5, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  // Flask + tall glass-bead column with red->blue gradient
  E('circle', { cx: 64, cy: 192, r: 22, fill: 'rgba(249,115,22,0.3)', stroke: '#CFE7F5', 'stroke-width': 2.5 }, q4);
  E('rect', { x: 52, y: 86, width: 24, height: 86, rx: 6, fill: linGrad('#38BDF8', '#EF4444', true), opacity: 0.45, stroke: '#CFE7F5', 'stroke-width': 2.5 }, q4);
  for (let k = 0; k < 5; k++) {
    E('circle', { cx: 60 + (k % 2) * 8, cy: 100 + k * 15, r: 4, fill: '#E2E8F0', opacity: 0.75 }, q4);
  }
  const ethDot = E('circle', { cx: 64, cy: 160, r: 5, fill: '#56D69B' }, q4);
  E('path', { d: 'M76,94 L110,112', stroke: '#56D69B', 'stroke-width': 3 }, q4);
  T(q4, 224, 100, 'Miscible, CLOSE BPs:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(q4, 224, 126, 'Ethanol 78 °C / H₂O 100 °C', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(q4, 224, 156, 'Glass-bead column:', { size: 15, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(q4, 224, 182, 'Repeated cond. & evap.', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(q4, 224, 206, 'Lower BP distils FIRST!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('mpbp') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('waterchk') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('filtr') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cryst') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('simpdist') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('fracdist') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(pureComp, at('puredef') + 0.06, end('puredef') + 0.2, 780, 380);
  d.pop(mpBench, at('mpbp') + 0.05, end('waterchk') + 0.25, 780, 382);
  d.pop(sepBench, at('filtr') + 0.05, end('fracdist') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    // Showpiece 1: Melting-point comparator + water check
    if (t >= at('mpbp') - 0.05 && t <= end('waterchk') + 0.35) {
      const pMp = P(t, at('mpbp') + 0.15, 1.0, easeOut);
      thA.set(0.76 * pMp);
      thB.set(lerp(0.45, 0.70, wave(t, 1.8)) * pMp);
      const inWat = t >= at('waterchk') - 0.05;
      op(boxA, inWat ? 0.52 : 1);
      op(boxB, inWat ? 0.52 : 1);
      op(watBar, inWat ? 1 : 0.35);
    }

    // Showpiece 2: 4-Stage Separation Lab Bench
    if (t >= at('filtr') - 0.05 && t <= end('fracdist') + 0.35) {
      const s1 = t < at('cryst');
      const s2 = t >= at('cryst') && t < at('simpdist');
      const s3 = t >= at('simpdist') && t < at('fracdist');
      const s4 = t >= at('fracdist');
      op(q1, s1 ? 1 : 0.42);
      op(q2, s2 ? 1 : (t >= at('cryst') ? 0.42 : 0.22));
      op(q3, s3 ? 1 : (t >= at('simpdist') ? 0.42 : 0.22));
      op(q4, s4 ? 1 : 0.22);

      // Animated filtrate drip
      attr(fDrop, 'cy', -48 + ((t * 1.1) % 1) * 32);
      // Crystallisation growth + heat
      crHeat.upd(t);
      const crGrow = s2 ? P(t, mid('cryst', 0.25), 1.4, pop) : 1;
      tr(crysG, 84, -76, 0.55 + 0.45 * clamp(crGrow));
      // Fractional ethanol dot rising up column
      const ethP = (t * 0.55) % 1;
      attr(ethDot, 'cy', 166 - ethP * 76);
    }
  };
});
