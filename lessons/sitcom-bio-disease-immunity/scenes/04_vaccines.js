/* Scene 4: Active vs passive immunity, vaccination, bespoke Animated Primary vs Secondary
   Antibody Concentration Graph (1st vs 2nd exposure + memory-cell turbo boost), and
   Herd Immunity Transmission Chain-Break Network. */
scene('vaccines', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Bespoke Active vs Passive 4-Row Comparison Matrix (actpass + active + passive)
  const matG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, matG);
  T(matG, 0, -194, 'ACTIVE vs PASSIVE IMMUNITY — MASTER TABLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column headers
  E('rect', { x: -336, y: -162, width: 196, height: 42, rx: 8, fill: '#1E293B' }, matG);
  T(matG, -238, -134, 'FEATURE', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const hAct = E('rect', { x: -132, y: -162, width: 228, height: 42, rx: 8, fill: 'rgba(20,83,45,0.85)', stroke: '#56D69B', 'stroke-width': 2.5 }, matG);
  T(matG, -18, -134, 'ACTIVE IMMUNITY', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const hPas = E('rect', { x: 104, y: -162, width: 232, height: 42, rx: 8, fill: 'rgba(120,53,15,0.85)', stroke: '#F5B731', 'stroke-width': 2.5 }, matG);
  T(matG, 220, -134, 'PASSIVE IMMUNITY', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rows = [
    ['Antibody source', 'Own lymphocytes', 'External donor'],
    ['Speed',           'Slow (days–weeks)', 'Immediate!'],
    ['Memory cells?',   'YES ✓',             'NO ✗'],
    ['Duration',        'Long (years)',       'Short (weeks–months)'],
  ];
  const actCells = [], pasCells = [];
  rows.forEach(([feat, av, pv], i) => {
    const ry = -110 + i * 50;
    E('rect', { x: -336, y: ry, width: 196, height: 42, rx: 6, fill: 'rgba(255,255,255,0.04)' }, matG);
    T(matG, -238, ry + 28, feat, { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    const ac = G(matG);
    E('rect', { x: -132, y: ry, width: 228, height: 42, rx: 6, fill: 'rgba(20,83,45,0.3)', stroke: 'rgba(86,214,155,0.45)', 'stroke-width': 1.5 }, ac);
    T(ac, -18, ry + 28, av, { size: 18, weight: 800, anchor: 'middle', fill: '#BBF7D0', font: FB });
    actCells.push(ac);
    const pc = G(matG);
    E('rect', { x: 104, y: ry, width: 232, height: 42, rx: 6, fill: 'rgba(120,53,15,0.3)', stroke: 'rgba(245,183,49,0.45)', 'stroke-width': 1.5 }, pc);
    T(pc, 220, ry + 28, pv, { size: 18, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB });
    pasCells.push(pc);
  });

  // Dynamic example banner at bottom of matrix
  const matBox = E('rect', { x: -336, y: 102, width: 672, height: 112, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#38BDF8', 'stroke-width': 3 }, matG);
  const matLine1 = T(matG, 0, 138, '', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const matLine2 = T(matG, 0, 170, '', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  const matLine3 = T(matG, 0, 198, '', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. How Vaccination Works ('vaxhow')
  const vaxSteps = sci11Steps(d.fg, 'HOW VACCINATION BUILDS ACTIVE IMMUNITY', [
    ['1. ANTIGEN', 'Weakened, killed, or fragmented pathogen'],
    ['2. PRIMARY', 'B-lymphocytes divide → specific antibodies'],
    ['3. MEMORY',  'Long-lived **memory cells** remain in blood'],
    ['4. REAL BUG','Fast, huge **secondary response** clears it!'],
  ], { w: 720, stroke: SCI11.emerald });

  // 3. Bespoke Animated Primary vs Secondary Antibody Concentration Graph (graph1 + graph2)
  const grG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, grG);
  T(grG, 0, -196, 'ANTIBODY CONCENTRATION — PRIMARY vs SECONDARY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -270, y1: 128, x2: 318, y2: 128, stroke: '#CBD5E1', 'stroke-width': 3.5 }, grG);
  E('line', { x1: -270, y1: 128, x2: -270, y2: -150, stroke: '#CBD5E1', 'stroke-width': 3.5 }, grG);
  const yLbl = T(grG, -315, -10, 'Antibody level', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  yLbl.setAttribute('transform', 'rotate(-90 -315 -10)');
  T(grG, 24, 162, 'Time (weeks)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Protective threshold dashed red line
  E('line', { x1: -270, y1: 48, x2: 318, y2: 48, stroke: '#FB7185', 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, grG);
  T(grG, 314, 40, 'Protective threshold', { size: 15.5, weight: 800, anchor: 'end', fill: '#FDA4AF', font: FB });

  // 1st & 2nd exposure vertical markers
  E('line', { x1: -210, y1: -145, x2: -210, y2: 128, stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, grG);
  T(grG, -210, -154, '1st exposure', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const exp2Line = E('line', { x1: 12, y1: -145, x2: 12, y2: 128, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, grG);
  const exp2Lbl = T(grG, 12, -154, '2nd exposure', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Lag bracket for primary
  E('path', { d: 'M-210,118 L-210,104 L-162,104 L-162,118', fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5 }, grG);
  T(grG, -186, 96, 'Lag', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Primary curve (cyan)
  const pCurve = E('path', {
    d: 'M-266,124 L-210,124 L-164,122 Q-140,105 -118,62 Q-96,34 -74,60 Q-44,98 -10,114 L12,118',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, grG);
  const pTag = T(grG, -96, 18, 'PRIMARY\n(slow, low)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 20 });
  const memChip = chip(grG, 'MEMORY CELLS REMAIN!', { size: 16, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FEF3C7' });
  tr(memChip, -96, -54);

  // Secondary curve (emerald green — shorter lag, steeper rise, much higher peak, longer persistence!)
  const sCurve = E('path', {
    d: 'M12,118 L22,115 Q38,48 56,-68 Q72,-128 96,-116 Q142,-92 196,-44 Q252,4 310,24',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, grG);
  const sBadge = chip(grG, 'SECONDARY: FASTER · HIGHER · LONGER!', { size: 13.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#BBF7D0' });
  tr(sBadge, 204, -150);
  const sSpark = spark(grG, 15, { color: '#FFE45C', seed: 9 }); tr(sSpark, 76, -120);
  const grFoot = T(grG, 0, 204, '', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Bespoke Herd Immunity Network ('herd')
  const herdG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, herdG);
  T(herdG, 0, -194, 'HERD IMMUNITY — BREAKING TRANSMISSION CHAINS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Grid of community nodes: 1 infected (red), mostly immune (green), 2 vulnerable protected (blue)
  const nodes = [
    [-250, -68, 'inf'], [-150, -96, 'imm'], [-150, -34, 'imm'], [-46, -110, 'imm'], [-46, -48, 'imm'],
    [56, -96, 'imm'],   [56, -34, 'imm'],   [160, -100, 'imm'], [160, -38, 'imm'],  [252, -68, 'vul'],
    [-198, 36, 'imm'],  [-96, 36, 'imm'],   [6, 36, 'imm'],     [110, 36, 'imm'],   [212, 36, 'vul'],
  ];
  // Blocked arrows from infected node to immune neighbours
  [[-226, -74, -172, -90], [-226, -60, -172, -40], [-236, -48, -206, 14]].forEach(([x1, y1, x2, y2]) => {
    arrow(herdG, x1, y1, x2, y2, { color: '#FB7185', width: 3.5, head: 10 });
    tr(cross(herdG, 8, '#FFE45C'), (x1 + x2) / 2, (y1 + y2) / 2);
  });
  const herdNodes = nodes.map(([x, y, kind]) => {
    const col = kind === 'inf' ? '#FB7185' : (kind === 'imm' ? '#56D69B' : '#38BDF8');
    const c = E('circle', { cx: x, cy: y, r: kind === 'inf' ? 22 : 18, fill: col, stroke: '#0F172A', 'stroke-width': 3 }, herdG);
    return { c, kind };
  });
  // Legend row
  E('circle', { cx: -292, cy: 96, r: 9, fill: '#FB7185' }, herdG);
  T(herdG, -276, 102, 'Infected', { size: 16.5, weight: 700, fill: '#FDA4AF', font: FB });
  E('circle', { cx: -150, cy: 96, r: 9, fill: '#56D69B' }, herdG);
  T(herdG, -134, 102, 'Immune (blocks spread)', { size: 16.5, weight: 700, fill: '#BBF7D0', font: FB });
  E('circle', { cx: 112, cy: 96, r: 9, fill: '#38BDF8' }, herdG);
  T(herdG, 128, 102, 'Protected vulnerable', { size: 16.5, weight: 700, fill: '#BAE6FD', font: FB });

  // Threshold stats bar
  E('rect', { x: -332, y: 126, width: 664, height: 86, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, herdG);
  T(herdG, 0, 158, 'Thresholds: **Measles ~95%**  ·  **Polio ~80–85%**', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(herdG, 0, 192, 'Drop from **90% → 70%** (below **85%** threshold) → outbreaks return!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('active') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('passive') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('vaxhow') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('graph1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('graph2') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('herd') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(matG, at('actpass') + 0.05, end('passive') + 0.2, 785, 385);
  d.pop(vaxSteps, at('vaxhow') + 0.06, end('vaxhow') + 0.2, 785, 380);
  d.pop(grG, at('graph1') + 0.05, end('graph2') + 0.2, 785, 385);
  d.pop(herdG, at('herd') + 0.06, end('herd') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('actpass') && t <= end('passive') + 0.3) {
      const onAct = t >= at('active') - 0.05 && t < at('passive') - 0.05;
      const onPas = t >= at('passive') - 0.05;
      op(hAct, onPas ? 0.35 : 1);
      actCells.forEach(c => op(c, onPas ? 0.35 : 1));
      op(hPas, onAct ? 0.35 : 1);
      pasCells.forEach(c => op(c, onAct ? 0.35 : 1));
      if (onAct) {
        attr(matBox, 'stroke', '#56D69B');
        setText(matLine1, 'ACTIVE IMMUNITY EXAMPLES');
        setText(matLine2, 'Natural active: catching infection · Artificial active: VACCINATION');
        setText(matLine3, 'Dead/weakened vaccines are STILL ACTIVE (own lymphocytes make memory cells!)');
      } else if (onPas) {
        attr(matBox, 'stroke', '#F5B731');
        setText(matLine1, 'PASSIVE IMMUNITY EXAMPLES');
        setText(matLine2, 'Natural passive: Placenta (IgG) & Breast milk / colostrum (IgA)');
        setText(matLine3, 'Artificial passive: Antiserum (antivenom / tetanus) — immediate for fast toxins!');
      } else {
        attr(matBox, 'stroke', '#38BDF8');
        setText(matLine1, 'TWO EXAM TESTS FOR IMMUNITY TYPE');
        setText(matLine2, '1. Who produced the antibodies? (Own lymphocytes vs External donor)');
        setText(matLine3, '2. Were MEMORY CELLS formed? (Yes = Active · No = Passive)');
      }
    }
    if (t >= at('vaxhow') && t <= end('vaxhow') + 0.3) {
      const f = clamp((t - at('vaxhow')) / Math.max(0.5, end('vaxhow') - at('vaxhow')));
      vaxSteps.step(1 + f * 3.4);
    }
    if (t >= at('graph1') && t <= end('graph2') + 0.3) {
      const on2 = t >= at('graph2') - 0.05;
      const p1 = P(t, at('graph1') + 0.3, Math.max(1.2, (end('graph1') - at('graph1')) * 0.72), ease);
      attr(pCurve, 'stroke-dashoffset', (1 - (on2 ? 1 : p1)).toFixed(4));
      op(pTag, on2 ? 0.8 : P(p1, 0.35, 0.25, linear));
      op(memChip, on2 ? 1 : P(p1, 0.78, 0.2, pop));
      op(exp2Line, on2 ? 1 : 0.2);
      op(exp2Lbl, on2 ? 1 : 0.2);
      const p2 = on2 ? P(t, at('graph2') + 0.2, Math.max(1.2, (end('graph2') - at('graph2')) * 0.68), ease) : 0;
      attr(sCurve, 'stroke-dashoffset', (1 - p2).toFixed(4));
      op(sBadge, on2 ? P(p2, 0.45, 0.25, pop) : 0);
      op(sSpark, on2 ? P(p2, 0.35, 0.2, pop) : 0);
      sSpark.upd(t);
      setText(grFoot, on2
        ? 'Memory cells fire fast: 1–2 day lag, steeper rise, higher peak — even 2 years later!'
        : '1st exposure: lag (days) while naive B-cells expand → low peak → falls, memory cells stay!');
    }
    if (t >= at('herd') && t <= end('herd') + 0.35) {
      herdNodes.forEach(({ c, kind }) => {
        if (kind === 'inf') attr(c, 'r', 20 + 3 * wave(t, 1.0));
      });
    }
  };
});
