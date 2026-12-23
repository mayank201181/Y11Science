/* Scene 3: Limiting factors, rate graphs & pondweed practical.
   Showpieces: (A) Animated Dual-Curve Light & CO2 Limiting-Factor Plateau Graph (0.04% vs 0.4% CO2),
   (B) Animated Temperature Optimum & Denaturation Cliff Graph (~35-40 C),
   (C) Animated Inverse-Square Lamp (10 cm -> 20 cm, 1/4 intensity) + Elodea Pondweed Bench & Gas Syringe. */
scene('limiting', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Limiting factor definition card ('def')
  const cDef = sci11Card(d.fg,
    '**LIMITING FACTOR = FACTORY BOTTLENECK**\n• Whichever factor is in **shortest supply** caps the overall rate\n• The 3 factors: **Light intensity · CO₂ concentration · Temperature**\n• Only **ONE** factor limits at a time — raise the bottleneck to boost rate!',
    { w: 710, size: 24, tab: '3 LIMITING FACTORS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 3A: Dual-Curve Light & CO2 Plateau Graph ('light' + 'co2')
  const gPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gPanel);
  T(gPanel, 0, -190, 'RATE OF PHOTOSYNTHESIS vs LIGHT INTENSITY', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes inside (-265..285, -145..135)
  E('line', { x1: -260, y1: 130, x2: 290, y2: 130, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gPanel);
  E('line', { x1: -260, y1: 130, x2: -260, y2: -145, stroke: '#CBD5E1', 'stroke-width': 3.5 }, gPanel);
  T(gPanel, 15, 168, 'Light intensity  →', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  const yLbl = T(gPanel, -295, -10, 'Rate of photosynthesis', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  yLbl.setAttribute('transform', 'rotate(-90 -295 -10)');
  // Curve A: 0.04% CO2 (rises then plateaus at y=10)
  const curveA = E('path', { d: 'M-260,126 Q-170,70 -95,10 L275,10', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gPanel);
  const lblA = T(gPanel, 165, -4, '0.04% CO₂ (lower plateau)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const lblSlope = T(gPanel, -172, 96, 'Light\nlimiting', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 21 });
  const lblPlatA = chip(gPanel, 'PLATEAU: CO₂ NOW LIMITING!', { size: 17, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(lblPlatA, 95, 50);
  // Curve B: 0.4% CO2 (rises higher then plateaus at y=-88)
  const curveB = E('path', { d: 'M-260,126 Q-155,40 -40,-88 L275,-88', fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gPanel);
  const lblB = T(gPanel, 150, -104, '0.4% CO₂ (HIGHER PLATEAU!)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const liftArr = arrow(gPanel, 30, 4, 30, -80, { color: '#FFE45C', width: 5, head: 12 });
  const gFoot = T(gPanel, 0, 206, '', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 3B: Temperature Optimum & Denaturation Cliff ('temp')
  const tPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, tPanel);
  T(tPanel, 0, -190, 'TEMPERATURE GRAPH — NO PLATEAU! PEAK & FALL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -260, y1: 128, x2: 290, y2: 128, stroke: '#CBD5E1', 'stroke-width': 3.5 }, tPanel);
  E('line', { x1: -260, y1: 128, x2: -260, y2: -140, stroke: '#CBD5E1', 'stroke-width': 3.5 }, tPanel);
  T(tPanel, 15, 166, 'Temperature / °C  →', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  const tyLbl = T(tPanel, -295, -10, 'Rate of photosynthesis', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  tyLbl.setAttribute('transform', 'rotate(-90 -295 -10)');
  const tCurve = E('path', { d: 'M-250,120 Q-120,85 20,-90 Q58,-122 88,-102 Q132,-68 192,120', fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, tPanel);
  const optLine = E('line', { x1: 60, y1: -115, x2: 60, y2: 128, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, tPanel);
  T(tPanel, 60, -126, 'Optimum ~35–40 °C', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tPanel, -176, 4, 'More kinetic\nenergy &\ncollisions', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 22 });
  const denatChip = G(tPanel);
  E('rect', { x: -104, y: -30, width: 208, height: 60, rx: 14, fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 2.5 }, denatChip);
  T(denatChip, 0, -4, 'ENZYMES DENATURED!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(denatChip, 0, 19, '(NEVER "KILLED")', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  tr(denatChip, 232, -24);
  T(tPanel, 0, 204, 'Active site changes shape above optimum → substrate cannot bind!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. SHOWPIECE 3C: Inverse-Square Law Lamp ('invsq')
  const invPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, invPanel);
  T(invPanel, 0, -184, 'INVERSE-SQUARE (beyond 4BI1): INTENSITY ∝ 1 ÷ d²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Lamp icon on left + expanding light cone
  const lampS = sun(invPanel, 28); tr(lampS, -265, -24);
  E('polygon', { points: '-235,-36 225,-128 225,84 -235,-12', fill: 'rgba(255,228,92,0.12)', stroke: 'rgba(255,228,92,0.35)', 'stroke-width': 2 }, invPanel);
  // 10 cm box (1x1)
  E('rect', { x: -85, y: -64, width: 76, height: 76, rx: 8, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, invPanel);
  T(invPanel, -47, -20, '10 cm', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(invPanel, -47, 40, '40 bubbles/min', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // 20 cm box (2x2 = 4x area -> 1/4 intensity)
  const sq2 = G(invPanel);
  E('rect', { x: 96, y: -102, width: 152, height: 152, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3 }, sq2);
  E('line', { x1: 172, y1: -102, x2: 172, y2: 50, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, sq2);
  E('line', { x1: 96, y1: -26, x2: 248, y2: -26, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, sq2);
  T(sq2, 172, -114, '20 cm (2× distance → 4× area!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sq2, 172, 78, 'If light limits: 40 ÷ 4 = 10/min!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Distance arrow
  arrow(invPanel, -265, 114, 172, 114, { color: '#CBD5E1', width: 3.5, head: 10 });
  T(invPanel, 0, 168, 'Doubling distance cuts intensity to **ONE QUARTER (1 ÷ 2²)** — NOT half!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Elodea Pondweed Plateau Table + NaHCO3 + Syringe ('elodea' + 'nahco3' + 'syringe')
  const eloPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, eloPanel);
  const eloTitle = T(eloPanel, 0, -190, 'ELODEA PONDWEED — PRACTICAL DATA & UPGRADES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Animated Beaker with Elodea sprig + rising O2 bubbles + Heat Shield
  const bk = beaker(eloPanel, 150, 196, { level: 0.78, liquid: 'rgba(56,189,248,0.28)' }); tr(bk, -210, 12);
  // Pondweed stem inside beaker
  E('path', { d: 'M-210,82 Q-218,32 -204,-14 Q-198,-34 -208,-46', fill: 'none', stroke: '#22C55E', 'stroke-width': 7, 'stroke-linecap': 'round' }, eloPanel);
  [[-214, 52, -234, 42], [-208, 28, -186, 18], [-212, 4, -232, -8], [-204, -20, -184, -30]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#4ADE80', 'stroke-width': 5, 'stroke-linecap': 'round' }, eloPanel);
  });
  const o2Bub = bubbles(eloPanel, -232, -72, 44, 108, { n: 9, r: 5.5, speed: 0.45, color: '#BAE6FD', seed: 5 });
  // Heat shield glass bar (appears on 'syringe')
  const shieldG = G(eloPanel);
  E('rect', { x: -314, y: -74, width: 16, height: 184, rx: 5, fill: 'rgba(186,230,253,0.35)', stroke: '#38BDF8', 'stroke-width': 2.5 }, shieldG);
  T(shieldG, -306, -112, 'Heat\nshield', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 18 });
  // Right-side dynamic sub-panels for elodea / nahco3 / syringe
  const subElo = G(eloPanel);
  E('rect', { x: -95, y: -146, width: 420, height: 265, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, subElo);
  T(subElo, 115, -110, 'ELODEA BUBBLE RATE TABLE', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  [
    ['80 cm', '10 bubbles / min', '#CBD5E1'],
    ['40 cm', '22 bubbles / min', '#CBD5E1'],
    ['20 cm', '40 bubbles / min', '#FFE45C'],
    ['10 cm', '40 / min  ← PLATEAU!', '#FF6B6B'],
  ].forEach(([dist, rate, col], idx) => {
    T(subElo, -70, -64 + idx * 44, dist, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(subElo, 14, -64 + idx * 44, rate, { size: 19, weight: 800, fill: col, font: FB });
  });

  const subNah = G(eloPanel);
  E('rect', { x: -95, y: -146, width: 420, height: 265, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, subNah);
  T(subNah, 115, -108, 'ADD NaHCO₃ (SUPPLIES CO₂)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(subNah, 115, -52, 'Before:  0.5 cm³ ÷ 5 min\n= **0.1 cm³ / min**', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#38BDF8', lh: 28 });
  T(subNah, 115, 34, 'After NaHCO₃:  1.5 cm³ ÷ 5 min\n= **0.3 cm³ / min**  (**3× FASTER!**)', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', lh: 28 });

  const subSyr = G(eloPanel);
  E('rect', { x: -95, y: -146, width: 420, height: 265, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 3 }, subSyr);
  T(subSyr, 115, -108, 'TWO EXAM PRECISION UPGRADES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(subSyr, -72, -52, '1. **Gas syringe** (cm³/min):\n    Bubbles vary in size & are\n    hard to count fast!', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 26 });
  T(subSyr, -72, 48, '2. **Heat shield / water bath**:\n    Blocks lamp heat so\n    temperature stays constant!', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#38BDF8', font: FB, lh: 26 });

  const eloFoot = T(eloPanel, 0, 186, '', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('light') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('co2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('temp') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('invsq') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('elodea') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('nahco3') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('syringe') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 780, 375);
  d.pop(gPanel, at('light') + 0.06, end('co2') + 0.2, 780, 385);
  d.pop(tPanel, at('temp') + 0.06, end('temp') + 0.2, 780, 385);
  d.pop(invPanel, at('invsq') + 0.06, end('invsq') + 0.2, 780, 385);
  d.pop(eloPanel, at('elodea') + 0.06, end('syringe') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('light') && t <= end('co2') + 0.3) {
      const pA = P(t, at('light') + 0.15, 1.4, easeOut);
      attr(curveA, 'stroke-dashoffset', (1 - pA).toFixed(4));
      op(lblA, P(t, mid('light', 0.45), 0.3, linear));
      op(lblSlope, P(t, at('light') + 0.2, 0.3, linear));
      op(lblPlatA, P(t, mid('light', 0.55), 0.35, pop));
      const onCo2 = t >= at('co2') - 0.05;
      const pB = onCo2 ? P(t, at('co2') + 0.15, 1.3, easeOut) : 0;
      attr(curveB, 'stroke-dashoffset', (1 - pB).toFixed(4));
      op(curveB, onCo2 ? 1 : 0);
      op(lblB, onCo2 ? P(t, mid('co2', 0.4), 0.35, linear) : 0);
      op(liftArr, onCo2 ? 1 : 0);
      if (onCo2) liftArr.set(P(t, mid('co2', 0.25), 0.45, easeOut));
      setText(gFoot, onCo2 ? 'Higher CO₂ lifts the plateau → proves CO₂ limited the lower curve!' : 'Flat plateau = ANOTHER factor is limiting (NEVER "plant got tired"!)');
    }
    if (t >= at('temp') && t <= end('temp') + 0.3) {
      const pT = P(t, at('temp') + 0.15, 1.6, easeOut);
      attr(tCurve, 'stroke-dashoffset', (1 - pT).toFixed(4));
      op(optLine, P(t, mid('temp', 0.35), 0.3, linear));
      op(denatChip, P(t, mid('temp', 0.6), 0.35, pop));
    }
    if (t >= at('invsq') && t <= end('invsq') + 0.3) {
      lampS.upd(t);
      op(sq2, P(t, mid('invsq', 0.25), 0.4, pop));
    }
    if (t >= at('elodea') && t <= end('syringe') + 0.3) {
      const onNah = t >= at('nahco3') - 0.05 && t < at('syringe') - 0.05;
      const onSyr = t >= at('syringe') - 0.05;
      const onElo = !onNah && !onSyr;
      o2Bub.upd(t, onNah ? 1.4 : 0.9);
      op(subElo, onElo ? 1 : 0);
      op(subNah, onNah ? 1 : 0);
      op(subSyr, onSyr ? 1 : 0);
      op(shieldG, onSyr ? 1 : 0);
      if (onElo) setText(eloFoot, '20 cm → 10 cm quadruples light, yet rate stays 40/min → plateau!');
      else if (onNah) setText(eloFoot, 'NaHCO₃ releases CO₂ → tripled O₂ rate proves CO₂ was limiting!');
      else setText(eloFoot, 'Measure gas volume (cm³/min) in a syringe + control heat!');
    }
  };
});
