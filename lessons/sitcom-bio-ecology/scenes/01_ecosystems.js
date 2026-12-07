/* Scene 1: Ecosystems, populations & sampling.
   Bespoke animated visuals:
   1. Nested Ecosystem Blueprint (Habitat -> Population -> Community -> Ecosystem) + Biotic vs Abiotic + Niche
   2. Animated Sigmoid Population Growth Curve (Lag -> Log -> Stationary at Carrying Capacity)
   3. SHOWPIECE: Random Quadrat Grid Estimator (200 m² meadow, 0.25 m² frames, 6 daisies -> 4,800) + Belt Transect */
scene('ecosystems', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Nested Ecosystem Blueprint (vocab + comm)
  const ecoPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, ecoPanel);
  T(ecoPanel, 0, -184, 'ECOLOGY HIERARCHY — ONE AREA, FOUR TERMS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rEco = G(ecoPanel);
  E('rect', { x: -315, y: -150, width: 630, height: 325, rx: 20, fill: 'rgba(20,184,166,0.12)', stroke: '#2DD4BF', 'stroke-width': 3.5 }, rEco);
  T(rEco, -295, -116, 'ECOSYSTEM  =  Community + Abiotic Environment', { size: 21, weight: 800, fill: '#2DD4BF' });
  const rComm = G(ecoPanel);
  E('rect', { x: -285, y: -92, width: 570, height: 245, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, rComm);
  T(rComm, -268, -58, 'COMMUNITY  =  ALL different species (oaks, squirrels, birds, fungi)', { size: 17, weight: 800, fill: '#56D69B' });
  const rPop = G(ecoPanel);
  E('rect', { x: -255, y: -34, width: 510, height: 162, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, rPop);
  T(rPop, -235, 0, 'POPULATION  =  ALL individuals of ONE species', { size: 19.5, weight: 800, fill: '#38BDF8' });
  T(rPop, -235, 32, 'Example: all oak trees in one woodland', { size: 17.5, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: -242, y: 52, width: 484, height: 58, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2.5 }, rPop);
  T(rPop, 0, 87, 'HABITAT = The place where an organism lives (address)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const ecoFoot = T(ecoPanel, 0, 206, '', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2. Abiotic vs Biotic compare card (factors)
  const cFactors = sci11Compare(d.fg,
    { title: 'ABIOTIC (NON-LIVING)', col: SCI11.sky, body: 'Physical & chemical:\n• **Light intensity**\n• **Temperature & pH**\n• **Water & minerals**\n• **Dissolved O₂**' },
    { title: 'BIOTIC (LIVING)', col: SCI11.emerald, body: 'Living interactions:\n• **Competition**\n• **Predation**\n• **Parasitism**\n• **Mutualism**' },
    { w: 720 });

  // 3. Habitat vs Niche card (niche)
  const cNiche = sci11Card(d.fg,
    '**HABITAT = Address**  vs  **NICHE = Occupation (Role)**\n• What it eats, where & when it is active, how it interacts\n• Example: Rocky shore = limpet **habitat**; grazing algae at high tide = its **niche**\n• **No two species** can occupy the exact same niche!',
    { w: 710, size: 24, tab: 'HABITAT vs NICHE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#FFE45C' });

  // 4. Bespoke Animated Sigmoid Population Growth Curve (sigmoid + carry)
  const sigPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, sigPanel);
  T(sigPanel, 0, -184, 'SIGMOID (S-SHAPED) POPULATION GROWTH CURVE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -260, y1: 125, x2: 290, y2: 125, stroke: '#CBD5E1', 'stroke-width': 3.5 }, sigPanel);
  E('line', { x1: -260, y1: 125, x2: -260, y2: -135, stroke: '#CBD5E1', 'stroke-width': 3.5 }, sigPanel);
  T(sigPanel, 15, 160, 'Time', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  const yLbl = T(sigPanel, -295, -5, 'Population size', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  yLbl.setAttribute('transform', 'rotate(-90 -295 -5)');
  // Carrying capacity dashed line
  const capLine = G(sigPanel);
  E('line', { x1: -260, y1: -88, x2: 288, y2: -88, stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, capLine);
  const capChip = chip(capLine, 'CARRYING CAPACITY (Birth rate = Death rate)', { size: 17, fill: '#451A03', stroke: '#F5B731', sw: 2, color: '#FFE45C' });
  tr(capChip, 78, -118);
  // S-curve path drawn progressively
  const sCurve = E('path', {
    d: 'M-256,120 C-185,118 -155,108 -110,60 C-60,6 -15,-72 75,-85 C150,-89 220,-88 282,-88',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 7, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1
  }, sigPanel);
  const pLag = chip(sigPanel, '1. Lag (slow)', { size: 18, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2 }); tr(pLag, -172, 76);
  const pLog = chip(sigPanel, '2. Log (exponential)', { size: 18, fill: '#4C1D95', stroke: '#A78BFA', sw: 2 }); tr(pLog, -36, -6);
  const pStat = chip(sigPanel, '3. Stationary plateau', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2 }); tr(pStat, 168, -42);
  const limNote = T(sigPanel, 0, 200, 'Density-dependent limits: **food shortage, competition, predation, disease**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. SHOWPIECE: Random Quadrat Grid Estimator (quadrat + math1 + math2)
  const quadPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, quadPanel);
  T(quadPanel, 0, -190, 'RANDOM QUADRAT SAMPLING & POPULATION ESTIMATE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Meadow plot on left (260 x 210)
  E('rect', { x: -312, y: -146, width: 260, height: 210, rx: 10, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, quadPanel);
  // Subtle grid lines
  for (let i = 1; i < 5; i++) E('line', { x1: -312 + i * 52, y1: -146, x2: -312 + i * 52, y2: 64, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 1.5 }, quadPanel);
  for (let j = 1; j < 4; j++) E('line', { x1: -312, y1: -146 + j * 52.5, x2: -52, y2: -146 + j * 52.5, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 1.5 }, quadPanel);
  // X and Y tape axes
  E('line', { x1: -312, y1: 64, x2: -46, y2: 64, stroke: '#F5B731', 'stroke-width': 5 }, quadPanel);
  E('line', { x1: -312, y1: 64, x2: -312, y2: -152, stroke: '#F5B731', 'stroke-width': 5 }, quadPanel);
  T(quadPanel, -182, 94, 'X tape: 20 m  (Total = 200 m²)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const yTape = T(quadPanel, -330, -40, 'Y tape: 10 m', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  yTape.setAttribute('transform', 'rotate(-90 -330 -40)');
  // Deterministic daisies inside meadow
  const rDaisy = rng(42);
  for (let k = 0; k < 44; k++) {
    const dx = -302 + rDaisy() * 240, dy = -136 + rDaisy() * 190;
    E('circle', { cx: dx, cy: dy, r: 4.5, fill: '#FFFFFF' }, quadPanel);
    E('circle', { cx: dx, cy: dy, r: 2, fill: '#FFE45C' }, quadPanel);
  }
  // 4 animated random quadrats (0.5 m x 0.5 m = 0.25 m²)
  const qSpots = [[-260, -94], [-156, -146], [-104, -41], [-208, 11]];
  const qFrames = qSpots.map(([qx, qy], idx) => {
    const qg = G(quadPanel);
    E('rect', { x: qx, y: qy, width: 52, height: 52, fill: 'rgba(255,228,92,0.22)', stroke: '#FFE45C', 'stroke-width': 3.5 }, qg);
    T(qg, qx + 26, qy + 32, 'Q' + (idx + 1), { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return qg;
  });
  // Right-side formula & calculation box
  E('rect', { x: -24, y: -146, width: 348, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, quadPanel);
  T(quadPanel, 150, -112, '0.5 m × 0.5 m = 0.25 m² quadrat', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const qStep1 = T(quadPanel, 150, -72, 'Random X–Y coords → avoid bias!', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const qStep2 = G(quadPanel);
  T(qStep2, 150, -28, 'Total = mean × (area ÷ quadrat)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(qStep2, 150, 4, 'Mean = 6 daisies · Field = 200 m²', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const qStep3 = G(quadPanel);
  T(qStep3, 150, 46, 'Quadrats = 200 ÷ 0.25 = **800**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  const ansBox = chip(qStep3, '6 × 800 = 4,800 daisies', { size: 22, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(ansBox, 150, 88);
  T(quadPanel, 0, 178, 'Density check: (6 ÷ 0.25) × 200 = 24/m² × 200 = **4,800 daisies**', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 6. Animated Rocky-Shore Belt Transect (transect)
  const trPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, trPanel);
  T(trPanel, 0, -178, 'TRANSECTS — DISTRIBUTION ACROSS A GRADIENT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sea on left -> rocky shore slope -> dry land on right
  E('rect', { x: -315, y: -20, width: 220, height: 155, rx: 8, fill: '#0C4A6E' }, trPanel);
  E('path', { d: 'M-140,135 L-75,-10 L315,-45 L315,135 Z', fill: '#452C1E', stroke: '#92400E', 'stroke-width': 3 }, trPanel);
  T(trPanel, -235, 76, 'SEA\n(high salinity)', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', lh: 24 });
  T(trPanel, 225, 76, 'LAND\n(dry, low salinity)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A', lh: 24 });
  // Gold tape measure transect line
  const tapeLine = E('line', { x1: -280, y1: -55, x2: 280, y2: -55, stroke: '#F5B731', 'stroke-width': 6, pathLength: 1, 'stroke-dasharray': '1 1' }, trPanel);
  T(trPanel, 0, -108, 'Tape measure transect line (regular intervals)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tQuads = [-230, -85, 60, 205].map((qx, i) => {
    const q = G(trPanel);
    E('rect', { x: qx - 24, y: -79, width: 48, height: 48, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 3.5 }, q);
    T(q, qx, -50, (i * 5) + ' m', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return q;
  });
  T(trPanel, 0, 174, '**Line transect:** touching tape · **Belt transect:** quadrats at regular intervals', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('comm') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('factors') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('niche') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('sigmoid') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('carry') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('quadrat') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('math1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('math2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('transect') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(ecoPanel, at('vocab') + 0.05, end('comm') + 0.2, 780, 385);
  d.pop(cFactors, at('factors') + 0.06, end('factors') + 0.2, 780, 380);
  d.pop(cNiche, at('niche') + 0.06, end('niche') + 0.2, 780, 380);
  d.pop(sigPanel, at('sigmoid') + 0.05, end('carry') + 0.2, 780, 385);
  d.pop(quadPanel, at('quadrat') + 0.05, end('math2') + 0.2, 780, 385);
  d.pop(trPanel, at('transect') + 0.06, end('transect') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Hierarchy highlight across vocab & comm
    if (t >= at('vocab') && t <= end('comm') + 0.3) {
      const onComm = t >= at('comm') - 0.05;
      op(rEco, onComm ? P(t, mid('comm', 0.35), 0.45) : 0.16);
      op(rComm, onComm ? P(t, at('comm'), 0.4) : 0.18);
      op(rPop, 1);
      setText(ecoFoot, onComm ? 'Ecosystem = Community (living) + Abiotic environment (non-living)' : 'Population = ONE species  ·  Habitat = where it lives');
    }
    // Sigmoid curve draw across sigmoid & carry
    if (t >= at('sigmoid') && t <= end('carry') + 0.3) {
      const pDraw = P(t, at('sigmoid') + 0.2, end('sigmoid') - at('sigmoid') + 0.8, easeOut);
      attr(sCurve, 'stroke-dashoffset', (1 - pDraw).toFixed(4));
      op(pLag, P(t, mid('sigmoid', 0.25), 0.35));
      op(pLog, P(t, mid('sigmoid', 0.52), 0.35));
      op(pStat, P(t, mid('sigmoid', 0.78), 0.35));
      op(capLine, P(t, at('carry'), 0.45));
      op(limNote, P(t, mid('carry', 0.35), 0.4));
    }
    // Random quadrat estimator across quadrat, math1, math2
    if (t >= at('quadrat') && t <= end('math2') + 0.3) {
      qFrames.forEach((qf, i) => op(qf, P(t, at('quadrat') + 0.4 + i * 0.45, 0.35, pop)));
      op(qStep1, P(t, at('quadrat') + 0.2, 0.35));
      op(qStep2, P(t, at('math1') + 0.1, 0.4));
      op(qStep3, P(t, at('math2') + 0.1, 0.4));
    }
    // Belt transect animation
    if (t >= at('transect') && t <= end('transect') + 0.4) {
      const tp = P(t, at('transect') + 0.15, 0.8, easeOut);
      attr(tapeLine, 'stroke-dashoffset', (1 - tp).toFixed(4));
      tQuads.forEach((q, i) => op(q, P(t, at('transect') + 0.4 + i * 0.28, 0.35, pop)));
    }
  };
});
