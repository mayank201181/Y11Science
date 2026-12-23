/* Scene 3: Water & DNA — Polar H2O & hydrogen bonds, universal biological solvent, thermal roles
   (high specific heat capacity vs high latent heat of vaporisation, cohesion, 4 °C floating ice,
   hydrolysis reactant), DNA nucleotide (C, H, O, N, P), animated Rotating DNA Double Helix &
   Complementary Base Pairing (A-T 2 H-bonds, C-G 3 H-bonds), 30% A -> 20% G bar gauge, and
   DNA Thymine (T) vs RNA Uracil (U) red-pen trap. */
scene('waterdna', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // === PANEL A: POLAR WATER MOLECULES ('polar' & 'solv') ===
  const waterPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, waterPanel);
  const wTitle = T(waterPanel, 0, -180, 'WATER (H₂O): 60–80% OF MOST LIVING CELLS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawPolarWater = (parent, x, y, rot) => {
    const g = G(parent); tr(g, x, y, 1, rot || 0);
    E('line', { x1: 0, y1: 0, x2: -36, y2: 34, stroke: '#94A3B8', 'stroke-width': 6 }, g);
    E('line', { x1: 0, y1: 0, x2: 36, y2: 34, stroke: '#94A3B8', 'stroke-width': 6 }, g);
    E('circle', { cx: 0, cy: 0, r: 28, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 2.5 }, g);
    T(g, 0, 8, 'O⁻', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    [-36, 36].forEach(hx => {
      E('circle', { cx: hx, cy: 34, r: 19, fill: ball('#F8FAFC', '#94A3B8'), stroke: '#CBD5E1', 'stroke-width': 2 }, g);
      T(g, hx, 41, 'H⁺', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    });
    return g;
  };
  const polarView = G(waterPanel);
  const pw1 = drawPolarWater(polarView, -155, -52, -10);
  const pw2 = drawPolarWater(polarView, 45, -18, 12);
  const pw3 = drawPolarWater(polarView, 200, -76, -18);
  // Dashed hydrogen bonds between H+ and O-
  const hb1 = E('line', { x1: -115, y1: -20, x2: 14, y2: -22, stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-dasharray': '7 6' }, polarView);
  const hb2 = E('line', { x1: 86, y1: 4, x2: 174, y2: -64, stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-dasharray': '7 6' }, polarView);
  const hbTag = chip(polarView, 'Hydrogen bonds between polar H₂O molecules', { size: 20, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#BAE6FD' }); tr(hbTag, 0, 88);
  T(polarView, 0, 152, 'Oxygen = slightly negative (δ⁻) · Hydrogen = slightly positive (δ⁺)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Solvent overlay ('solv')
  const solvView = G(waterPanel);
  E('circle', { cx: -155, cy: -16, r: 58, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 4 }, solvView);
  T(solvView, -155, -8, 'Glucose\n& Ions', { size: 20, weight: 800, anchor: 'middle', fill: '#BBF7D0', lh: 24 });
  // Orbiting mini water rings dissolving solute
  const solvOrbits = [];
  for (let i = 0; i < 6; i++) {
    const u = molH2O(solvView, 11, {});
    solvOrbits.push(u);
  }
  const okSolv = chip(solvView, '✓ Dissolves polar & ionic solutes', { size: 19, w: 325, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(okSolv, 148, -74);
  const okTr = chip(solvView, '✓ Blood plasma & cytoplasm reactions', { size: 19, w: 325, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' }); tr(okTr, 148, -6);
  const noFat = chip(solvView, '✗ Does NOT dissolve non-polar fats', { size: 19, w: 325, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' }); tr(noFat, 148, 62);
  T(solvView, 0, 154, 'Universal **solvent** — transport & aqueous metabolic reactions!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // === PANEL B: WATER'S THERMAL & BIOLOGICAL SUPERPOWERS ('heat') ===
  const heatSteps = sci11Steps(d.fg, "WATER'S BIOLOGICAL SUPERPOWERS", [
    ['HEAT CAP.', '**High specific heat capacity** → buffers temp'],
    ['COOLING', '**High latent heat** → sweating & transpiration'],
    ['COHESION', 'H-bonds hold **xylem** water columns together'],
    ['HABITAT', 'Ice floats (**less dense**) · **Reactant** in hydrolysis'],
  ], { w: 720, stroke: SCI11.sky });

  // === PANEL C: DNA NUCLEOTIDE & DOUBLE HELIX ('dnabuild', 'helix', 'code') ===
  const dnaPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, dnaPanel);
  const dnaHead = T(dnaPanel, 0, -184, 'DNA — POLYMER OF NUCLEOTIDES (C, H, O, N, P)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // View 1: Single Nucleotide anatomy ('dnabuild')
  const nucView = G(dnaPanel);
  E('circle', { cx: -190, cy: -38, r: 44, fill: ball('#F5B731', '#B45309'), stroke: '#FDE68A', 'stroke-width': 3.5 }, nucView);
  T(nucView, -190, -30, 'Phosphate\n(P)', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A', lh: 20 });
  E('line', { x1: -146, y1: -38, x2: -80, y2: -38, stroke: '#E2E8F0', 'stroke-width': 6 }, nucView);
  // Deoxyribose pentagon
  E('polygon', { points: '-30,-90 30,-52 10,16 -70,16 -90,-52', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 4 }, nucView);
  T(nucView, -30, -36, 'Deoxyribose\nsugar', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', lh: 22 });
  E('line', { x1: 24, y1: -44, x2: 96, y2: -44, stroke: '#E2E8F0', 'stroke-width': 6 }, nucView);
  // Base rectangle
  E('rect', { x: 96, y: -82, width: 175, height: 76, rx: 14, fill: 'rgba(86,214,155,0.25)', stroke: '#56D69B', 'stroke-width': 4 }, nucView);
  T(nucView, 184, -48, 'Organic Base', { size: 20, weight: 800, anchor: 'middle', fill: '#BBF7D0' });
  T(nucView, 184, -20, 'A · T · C · or G', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const elChip = chip(nucView, 'Elements in DNA:  C · H · O · N · P (phosphorus)', { size: 21, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#FFFFFF' }); tr(elChip, 0, 88);
  T(nucView, 0, 152, 'One **nucleotide** = deoxyribose sugar + phosphate group + 1 of 4 bases', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // View 2: Animated Double Helix + Base Pairing ('helix')
  const helixView = G(dnaPanel);
  const backL = E('path', { d: '', fill: 'none', stroke: '#F5B731', 'stroke-width': 8, 'stroke-linecap': 'round' }, helixView);
  const backR = E('path', { d: '', fill: 'none', stroke: '#F5B731', 'stroke-width': 8, 'stroke-linecap': 'round' }, helixView);
  const PAIRS = [
    ['A', '#38BDF8', 'T', '#FB7185', 2],
    ['C', '#56D69B', 'G', '#A78BFA', 3],
    ['G', '#A78BFA', 'C', '#56D69B', 3],
    ['T', '#FB7185', 'A', '#38BDF8', 2],
    ['A', '#38BDF8', 'T', '#FB7185', 2],
    ['C', '#56D69B', 'G', '#A78BFA', 3],
  ];
  const rungs = PAIRS.map(([b1, c1, b2, c2, hb]) => {
    const rg = G(helixView);
    const l1 = E('line', { stroke: c1, 'stroke-width': 11, 'stroke-linecap': 'round' }, rg);
    const l2 = E('line', { stroke: c2, 'stroke-width': 11, 'stroke-linecap': 'round' }, rg);
    const t1 = T(rg, 0, 0, b1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const t2 = T(rg, 0, 0, b2, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { rg, l1, l2, t1, t2, hb };
  });
  // Right-side pairing rules card
  E('rect', { x: 25, y: -130, width: 300, height: 260, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#334155', 'stroke-width': 2.5 }, helixView);
  T(helixView, 175, -92, 'BASE-PAIRING RULES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const atChip = chip(helixView, 'A — T  (2 H-bonds)', { size: 20, w: 255, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' }); tr(atChip, 175, -36);
  const cgChip = chip(helixView, 'C — G  (3 H-bonds)', { size: 20, w: 255, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(cgChip, 175, 24);
  T(helixView, 175, 84, 'Sugar-phosphate sides\nComplementary rungs', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 26 });

  // View 3: Strand Pairing & 30% A -> 20% G Calculation ('code')
  const codeView = G(dnaPanel);
  T(codeView, 0, -132, 'COMPLEMENTARY STRAND:   A–C–G–T  ↔  T–G–C–A', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // 4 percentage bars
  const pctRows = [
    ['A (Adenine)', 0.30, '30%', '#38BDF8', -78],
    ['T (Thymine)', 0.30, '30%  (= A!)', '#FB7185', -22],
    ['C (Cytosine)', 0.20, '20%  (40% ÷ 2)', '#56D69B', 34],
    ['G (Guanine)', 0.20, '20%  (40% ÷ 2)', '#A78BFA', 90],
  ];
  const pctMeters = pctRows.map(([lbl, frac, txt, col, y]) => {
    T(codeView, -310, y + 18, lbl, { size: 20, weight: 800, fill: col });
    const m = meter(codeView, { w: 245, h: 24, color: col }); tr(m, -140, y);
    T(codeView, 122, y + 19, txt, { size: 20, weight: 800, fill: '#FFFFFF' });
    return { m, frac };
  });
  T(codeView, 0, 162, 'Each strand templates copying · 1 **gene** codes for 1 **protein**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  // === PANEL D: DNA T vs RNA U TRAP ('rnatrap') ===
  const rnaCard = sci11Card(d.fg,
    '**RED-PEN EXAM TRAP — T vs U:**\n• **DNA** uses **Thymine (T)** → pairs with A\n• **RNA** uses **Uracil (U)** instead of T\nNEVER write a **U** when pairing a DNA strand!',
    { w: 700, size: 27, tab: 'DNA = T · RNA = U', tabCol: '#C62828', stroke: '#FF6B6B', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('solv') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('heat') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('dnabuild') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('helix') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('code') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rnatrap') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(waterPanel, at('polar') + 0.05, end('solv') + 0.2, 780, 385);
  d.pop(heatSteps, at('heat') + 0.06, end('heat') + 0.2, 780, 380);
  d.pop(dnaPanel, at('dnabuild') + 0.05, end('code') + 0.2, 780, 385);
  d.pop(rnaCard, at('rnatrap') + 0.06, end('rnatrap') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('polar') && t <= end('solv') + 0.3) {
      const onSolv = t >= at('solv') - 0.05;
      op(polarView, onSolv ? 0 : 1);
      op(solvView, onSolv ? 1 : 0);
      if (!onSolv) {
        tr(pw1, -155, -52 + Math.sin(t * 2.1) * 5, 1, -10);
        tr(pw2, 45, -18 + Math.cos(t * 2.3) * 5, 1, 12);
        tr(pw3, 200, -76 + Math.sin(t * 1.9 + 1) * 5, 1, -18);
      } else {
        solvOrbits.forEach((u, i) => {
          const ang = t * 0.9 + i * TAU / 6;
          tr(u, -155 + Math.cos(ang) * 86, -16 + Math.sin(ang) * 86);
        });
      }
    }
    if (t >= at('heat') && t <= end('heat') + 0.3) {
      const p = (t - at('heat')) / Math.max(1, end('heat') - at('heat'));
      heatSteps.step(1 + p * 4.2);
    }
    if (t >= at('dnabuild') && t <= end('code') + 0.3) {
      const onHelix = t >= at('helix') - 0.05 && t < at('code') - 0.05;
      const onCode = t >= at('code') - 0.05;
      op(nucView, (!onHelix && !onCode) ? 1 : 0);
      op(helixView, onHelix ? 1 : 0);
      op(codeView, onCode ? 1 : 0);
      if (onHelix) {
        const cx = -155, amp = 78, yTop = -126, yBot = 148;
        let dL = '', dR = '';
        for (let k = 0; k <= 24; k++) {
          const f = k / 24, y = lerp(yTop, yBot, f), ph = f * TAU * 1.15 - t * 1.4;
          const xL = cx + Math.sin(ph) * amp, xR = cx - Math.sin(ph) * amp;
          dL += (k ? 'L' : 'M') + xL.toFixed(1) + ',' + y.toFixed(1) + ' ';
          dR += (k ? 'L' : 'M') + xR.toFixed(1) + ',' + y.toFixed(1) + ' ';
        }
        attr(backL, 'd', dL); attr(backR, 'd', dR);
        rungs.forEach((r, idx) => {
          const f = (idx + 0.5) / rungs.length, y = lerp(yTop, yBot, f), ph = f * TAU * 1.15 - t * 1.4;
          const xL = cx + Math.sin(ph) * amp, xR = cx - Math.sin(ph) * amp, xm = (xL + xR) / 2;
          attr(r.l1, 'x1', xL); attr(r.l1, 'y1', y); attr(r.l1, 'x2', xm); attr(r.l1, 'y2', y);
          attr(r.l2, 'x1', xm); attr(r.l2, 'y1', y); attr(r.l2, 'x2', xR); attr(r.l2, 'y2', y);
          attr(r.t1, 'x', (xL + xm) / 2); attr(r.t1, 'y', y - 10);
          attr(r.t2, 'x', (xR + xm) / 2); attr(r.t2, 'y', y - 10);
        });
      }
      if (onCode) {
        const p = P(t, at('code') + 0.5, 1.3, easeOut);
        pctMeters.forEach(({ m, frac }) => m.set(frac * 2.5 * p));
      }
    }
  };
});
