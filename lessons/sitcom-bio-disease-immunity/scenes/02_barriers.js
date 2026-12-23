/* Scene 2: Body's non-specific defences. Skin & sebum -> Nose hairs & lysozyme ->
   Bespoke Animated Mucociliary Escalator & Stomach Acid (pH 1-2) Drop ->
   Exam-Slip Airway Barriers Comparison -> Bespoke Animated 3-Step Blood Clotting Cascade
   (Platelets -> Soluble Fibrinogen -> Insoluble Fibrin Mesh -> Scab). */
scene('barriers', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Skin & non-specific intro
  const cFirst = sci11Card(d.fg,
    '**Non-specific defences** act at once, in the same way, **whichever pathogen** arrives.\n• **Skin:** tough, keratinised intact epidermis blocks entry (physical barrier)\n• **Sebum:** slightly acidic oil from sebaceous glands inhibits microbe growth',
    { w: 720, size: 24, tab: 'FIRST LINE OF DEFENCE', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Nose hairs & lysozyme
  const cNose = sci11Card(d.fg,
    '• **Nose hairs:** physically filter larger inhaled particles\n• **Lysozyme:** antibacterial enzyme in **tears, saliva & nasal secretions**\n• **Action:** chemically breaks down **bacterial cell walls** on contact!',
    { w: 720, size: 25, tab: 'FILTER & CHEMICAL ENZYME', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 3. Bespoke Animated Mucociliary Escalator & Stomach Acid Drop (mucus + acid)
  const mucPanel = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, mucPanel);
  T(mucPanel, 0, -194, 'MUCOCILIARY ESCALATOR → STOMACH ACID (pH 1–2)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Trachea epithelial lining + goblet cells + beating cilia + rising mucus
  E('rect', { x: -332, y: -158, width: 344, height: 334, rx: 16, fill: 'rgba(14,116,144,0.18)', stroke: '#38BDF8', 'stroke-width': 2.5 }, mucPanel);
  T(mucPanel, -160, -126, 'AIRWAY (TRACHEA) WALL', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Epithelial base cells along left wall
  for (let i = 0; i < 6; i++) {
    const cy = -102 + i * 38;
    const isGoblet = (i === 1 || i === 4);
    E('rect', { x: -316, y: cy, width: 52, height: 34, rx: 8, fill: isGoblet ? '#7E22CE' : '#1E3A5F', stroke: isGoblet ? '#D8B4FE' : '#60A5FA', 'stroke-width': 2 }, mucPanel);
  }
  T(mucPanel, -290, 146, 'Goblet cells\nmake mucus', { size: 13.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB, lh: 16 });

  // Animated beating cilia hairs
  const ciliaHairs = [];
  for (let i = 0; i < 10; i++) {
    const cy = -94 + i * 22;
    const ln = E('path', { d: '', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, mucPanel);
    ciliaHairs.push({ ln, cy, i });
  }

  // Sticky green mucus band moving upward
  E('rect', { x: -214, y: -102, width: 66, height: 230, rx: 22, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, mucPanel);
  // Animated upward trapped pathogens inside mucus
  const trapped = [];
  for (let i = 0; i < 4; i++) {
    const pg = G(mucPanel);
    E('circle', { r: 10, fill: '#FB7185', stroke: '#FFE45C', 'stroke-width': 2 }, pg);
    trapped.push({ pg, ph: i / 4 });
  }
  arrow(mucPanel, -110, 128, -110, -78, { color: '#56D69B', width: 5, head: 15 });
  T(mucPanel, -62, 16, 'Cilia sweep\nmucus UP\nto throat', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 22 });

  // Curved swallow arrow from trachea top to stomach
  const swArr = arrow(mucPanel, -148, -96, 175, -82, { color: '#FFE45C', width: 5, head: 15, bend: -55 });
  T(mucPanel, 28, -138, 'Swallowed', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right half: Stomach HCl chamber (pH 1-2)
  const acidBox = G(mucPanel);
  E('rect', { x: 42, y: -158, width: 290, height: 334, rx: 16, fill: 'rgba(153,27,27,0.22)', stroke: '#FB7185', 'stroke-width': 3 }, acidBox);
  T(acidBox, 187, -126, 'STOMACH HCl (pH 1–2)', { size: 19, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const acidBeak = beaker(acidBox, 170, 176, { liquid: '#EA580C', level: 0.72, opacity: 0.78 });
  tr(acidBeak, 187, 36);
  const acidBub = bubbles(acidBox, 118, -18, 138, 130, { n: 9, r: 5.5, color: '#FDE68A', seed: 23 });
  const deadPath = G(acidBox); tr(deadPath, 187, 20);
  E('circle', { r: 16, fill: '#FB7185', stroke: '#FDA4AF', 'stroke-width': 2.5 }, deadPath);
  cross(deadPath, 18, '#FFE45C');
  const acidChip = chip(acidBox, 'DENATURES PROTEINS → KILLED!', { size: 14.5, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(acidChip, 187, 152);
  const mucFoot = T(mucPanel, 0, 210, '', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Exam trap compare ('trapbar')
  const trapCmp = sci11Compare(d.fg,
    { title: 'COMMON EXAM SLIPS ✗', body: '• Saying "cilia trap pathogens" or "mucus beats"\n• Crediting **white blood cells** when asked for **non-specific barriers**', col: SCI11.bad },
    { title: 'MARK-SCHEME ROUTE ✓', body: '• Goblet **mucus TRAPS** pathogens\n• **Cilia SWEEP** upward to throat\n• Swallowed → **stomach HCl (pH 1–2)** denatures & kills!', col: SCI11.good },
    { w: 720 });

  // 5. Bespoke Animated 3-Step Blood Clotting Cascade (clot1 + clot2)
  const clotPanel = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FB7185', 'stroke-width': 4 }, clotPanel);
  T(clotPanel, 0, -194, 'BLOOD CLOTTING — LOCALISED WOUND CASCADE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cStep = (cx, col, step, txt) => {
    const sg = G(clotPanel); tr(sg, cx, -82);
    E('rect', { x: -104, y: -74, width: 208, height: 148, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -40, step, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, -8, txt, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
    return sg;
  };
  const cs1 = cStep(-226, '#38BDF8', 'STEP 1', 'Cut exposes wall\nPlatelets release\nclotting factors');
  const cs2 = cStep(   0, '#F5B731', 'STEP 2', 'Soluble fibrinogen\n→ insoluble fibrin\nprotein threads');
  const cs3 = cStep( 226, '#56D69B', 'STEP 3', 'Fibrin mesh traps\nRBCs → CLOT\nDries into SCAB');
  arrow(clotPanel, -120, -82, -106, -82, { color: '#CBD5E1', width: 4, head: 11 });
  arrow(clotPanel,  106, -82,  120, -82, { color: '#CBD5E1', width: 4, head: 11 });

  // Animated wound vessel cutaway below the 3 steps
  E('rect', { x: -320, y: 18, width: 640, height: 144, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, clotPanel);
  // Cut notch in top wall
  E('rect', { x: -86, y: 8, width: 172, height: 22, fill: '#0C1826' }, clotPanel);
  T(clotPanel, 0, 148, 'Wound site sealed — stops blood loss & pathogen entry', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  // Trapped red blood cells
  const rbcs = [[-48, 56], [-12, 68], [26, 52], [54, 72], [-28, 86], [14, 88]].map(([x, y]) =>
    E('ellipse', { cx: x, cy: y, rx: 16, ry: 11, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 1.5 }, clotPanel));
  // Animated insoluble fibrin mesh threads
  const meshLines = [
    [-76, 30, 72, 92], [-70, 88, 76, 32], [-44, 24, 34, 98], [46, 24, -36, 98], [-82, 58, 82, 62], [-72, 42, 74, 78],
  ].map(([x1, y1, x2, y2]) => E('line', { x1, y1, x2, y2, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, clotPanel));
  const scabBar = E('rect', { x: -88, y: 12, width: 176, height: 20, rx: 8, fill: '#92400E', stroke: '#F5B731', 'stroke-width': 2.5 }, clotPanel);
  const scabLbl = T(clotPanel, 0, 27, 'SCAB SEALED ✓', { size: 15, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  const clotFoot = T(clotPanel, 0, 206, '', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('nose') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mucus') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('acid') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'smug' } } })
    .shot(at('trapbar') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('clot1') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('clot2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } });

  d.pop(cFirst, at('first') + 0.06, end('first') + 0.2, 775, 365);
  d.pop(cNose, at('nose') + 0.06, end('nose') + 0.2, 775, 365);
  d.pop(mucPanel, at('mucus') + 0.05, end('acid') + 0.2, 785, 385);
  d.pop(trapCmp, at('trapbar') + 0.06, end('trapbar') + 0.2, 785, 380);
  d.pop(clotPanel, at('clot1') + 0.05, end('clot2') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('mucus') && t <= end('acid') + 0.3) {
      const onAcid = t >= at('acid') - 0.05;
      // Rhythmic cilia sweep upward
      ciliaHairs.forEach(({ ln, cy, i }) => {
        const bend = Math.sin(t * 7.5 - i * 0.65) * 14;
        attr(ln, 'd', `M-262,${cy} Q-242,${(cy - 8 + bend * 0.4).toFixed(1)} -220,${(cy - 10 + bend).toFixed(1)}`);
      });
      // Trapped pathogens ride upward along mucus
      trapped.forEach(({ pg, ph }) => {
        const p = (t * 0.28 + ph) % 1;
        tr(pg, -181 + Math.sin(t * 3 + ph * 8) * 10, 128 - p * 205);
      });
      op(acidBox, onAcid ? 1 : 0.35);
      swArr.set(onAcid ? 1 : P(t, at('mucus') + 1.5, 1.2, ease));
      acidBub.upd(t, onAcid ? 1 : 0.3);
      op(deadPath, onAcid ? (0.45 + 0.55 * wave(t, 1.1)) : 0.15);
      op(acidChip, onAcid ? P(t, at('acid') + 0.35, 0.35, pop) : 0);
      setText(mucFoot, onAcid
        ? 'Hydrochloric acid (pH 1–2) denatures pathogen proteins — killing most before the intestines!'
        : 'Goblet cells secrete mucus trapping pathogens · Beating cilia sweep upward to throat');
    }
    if (t >= at('clot1') && t <= end('clot2') + 0.35) {
      const on2 = t >= at('clot2') - 0.05;
      op(cs1, on2 ? 0.55 : 1);
      op(cs2, on2 ? 0.85 : 1);
      op(cs3, on2 ? 1 : 0.38);
      const mp = P(t, at('clot1') + 2.2, 2.2, ease);
      meshLines.forEach((ln, i) => {
        const lp = clamp((mp - i * 0.1) / 0.4);
        attr(ln, 'stroke-dashoffset', (1 - lp).toFixed(4));
      });
      const rbcP = on2 ? 1 : P(t, at('clot1') + 3.2, 1.0, pop);
      rbcs.forEach(c => op(c, rbcP));
      const scP = on2 ? P(t, at('clot2') + 0.4, 0.45, pop) : 0;
      op(scabBar, scP); op(scabLbl, scP);
      setText(clotFoot, on2
        ? 'Fibrin mesh + RBCs = clot → scab · Missing a clotting factor causes haemophilia'
        : 'Localised cascade: fibrinogen activates into fibrin ONLY at wound sites!');
    }
  };
});
