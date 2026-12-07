/* Scene 4: Moments, stability & pressure. Bespoke animated Perpendicular Distance Lever Diagram,
   Balanced Seesaw Principle of Moments Lever (20 N at 0.8 m left = 16 N m vs 16 N at 1 m right),
   3-Weight Multi-Moment Exam Trap steps, Stability Wide-vs-Tall Tipping Visual, Solid Pressure p = F / A,
   and Animated Liquid Pressure Tank (p = ρgh = 50,000 Pa + equal pressure in all directions). */
scene('moments', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Moment definition + perpendicular distance lever
  const gDef = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gDef);
  T(gDef, 0, -168, 'MOMENT = TURNING EFFECT OF A FORCE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Pivot bolt on left + lever bar to right
  E('rect', { x: -230, y: -26, width: 390, height: 22, rx: 8, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3 }, gDef);
  E('circle', { cx: -222, cy: -15, r: 22, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 3.5 }, gDef);
  T(gDef, -222, 34, 'PIVOT', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Perpendicular distance dashed bracket
  E('line', { x1: -222, y1: -62, x2: 140, y2: -62, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, gDef);
  T(gDef, -42, -74, 'perpendicular distance  d  (m)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 90-degree square marker
  E('path', { d: 'M122,-4 L122,14 L140,14', fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, gDef);
  // Downward force arrow at right end
  const fMom = arrow(gDef, 140, -4, 140, 108, { color: '#FB7185', width: 7, head: 16 });
  T(gDef, 162, 62, 'Force F (N)\n(90° to bar!)', { size: 19, weight: 800, fill: '#FB7185', font: FB, lh: 22 });
  const eqMom = chip(gDef, 'M = F × d   ·   UNIT: N m  (NEVER N/m!)', { size: 23, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(eqMom, 0, 158);

  // 2. SHOWPIECE 1: Balanced Seesaw Principle of Moments Lever
  const gSee = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gSee);
  T(gSee, 0, -184, 'PRINCIPLE OF MOMENTS:  TOTAL CW = TOTAL ACW', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Pivot triangle
  E('polygon', { points: '0,22 -28,76 28,76', fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 3 }, gSee);
  E('line', { x1: -64, y1: 76, x2: 64, y2: 76, stroke: '#A78BFA', 'stroke-width': 4 }, gSee);
  T(gSee, 0, 102, 'PIVOT', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Pivoting beam group centred at (0, 14)
  const beamG = G(gSee);
  E('rect', { x: -275, y: -10, width: 550, height: 18, rx: 5, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, beamG);
  // Left weight: 20 N at 0.8 m (-144 px)
  E('line', { x1: -144, y1: 8, x2: -144, y2: 52, stroke: '#FB7185', 'stroke-width': 3 }, beamG);
  E('rect', { x: -182, y: 52, width: 76, height: 42, rx: 8, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 2.5 }, beamG);
  T(beamG, -144, 80, '20 N', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('line', { x1: -144, y1: -26, x2: 0, y2: -26, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, beamG);
  T(beamG, -72, -36, '0.8 m', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right weight: 16 N at 1.0 m (+180 px)
  E('line', { x1: 180, y1: 8, x2: 180, y2: 52, stroke: '#56D69B', 'stroke-width': 3 }, beamG);
  E('rect', { x: 142, y: 52, width: 76, height: 42, rx: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, beamG);
  T(beamG, 180, 80, '16 N', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('line', { x1: 0, y1: -26, x2: 180, y2: -26, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, beamG);
  T(beamG, 90, -36, 'd = 1 m', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top moment readouts
  const acwChip = chip(gSee, 'ACW: 20 × 0.8 = 16 N m', { size: 20, fill: '#7F1D1D', stroke: '#FB7185', sw: 2.5, color: '#FFFFFF' });
  tr(acwChip, -172, -118);
  const cwChip = chip(gSee, 'CW: 16 × 1 = 16 N m', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(cwChip, 172, -118);
  const balChip = chip(gSee, '✓ BALANCED EQUILIBRIUM (16 N m = 16 N m)', { size: 21, fill: '#0F2433', stroke: '#56D69B', sw: 3, color: '#56D69B' });
  tr(balChip, 0, 174);

  // 3. Three-weight exam trap steps
  const sMulti = sci11Steps(d.fg, 'THREE-WEIGHT BEAM TRAP — INCLUDE EXISTING WEIGHTS!', [
    ['ACW LEFT', '30 N × 0.6 m = **18 N m** anticlockwise'],
    ['EXISTING', '20 N × 0.5 m = **10 N m** CW already on right!'],
    ['DEFICIT', '18 − 10 = **8 N m** more CW moment needed'],
    ['PLACE 10 N', '10 × d = 8  →  **d = 0.8 m** right (NOT 1.8 m!)'],
  ], { w: 725, stroke: SCI11.gold });

  // 4. Centre of mass & stability visual
  const gStab = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gStab);
  T(gStab, 0, -174, 'CENTRE OF MASS & STABILITY', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Wide base, low CoM (stable)
  E('rect', { x: -332, y: -136, width: 318, height: 294, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, gStab);
  T(gStab, -173, -100, '✓ VERY STABLE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -300, y1: 68, x2: -46, y2: 68, stroke: '#94A3B8', 'stroke-width': 4 }, gStab);
  const wBlk = G(gStab);
  E('rect', { x: -86, y: -64, width: 172, height: 64, rx: 8, fill: '#0F766E', stroke: '#56D69B', 'stroke-width': 3 }, wBlk);
  E('circle', { cx: 0, cy: -22, r: 9, fill: '#FFE45C' }, wBlk);
  T(wBlk, 0, -40, 'Low CoM', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Vertical line through CoM inside base
  E('line', { x1: -173, y1: 42, x2: -173, y2: 96, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, gStab);
  T(gStab, -173, 132, 'Wide base + low CoM\nWeight line INSIDE base', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });

  // Right: Narrow base, high CoM (topples)
  E('rect', { x: 14, y: -136, width: 318, height: 294, rx: 16, fill: 'rgba(127,29,29,0.28)', stroke: '#FF6B6B', 'stroke-width': 3 }, gStab);
  T(gStab, 173, -100, '✗ TOPPLES EASILY', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('line', { x1: 46, y1: 68, x2: 300, y2: 68, stroke: '#94A3B8', 'stroke-width': 4 }, gStab);
  const tBlk = G(gStab);
  E('rect', { x: -28, y: -124, width: 56, height: 124, rx: 8, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 3 }, tBlk);
  E('circle', { cx: 0, cy: -94, r: 9, fill: '#FFE45C' }, tBlk);
  T(tBlk, 0, -68, 'High\nCoM', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 16 });
  T(gStab, 173, 132, 'Narrow base + high CoM\nWeight line OUTSIDE base!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 21 });
  T(gStab, 0, 194, '**Centre of mass** = single point where whole weight effectively acts.', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. Solid pressure p = F / A
  const gSolP = G(d.fg);
  const eqSol = chip(gSolP, 'PRESSURE  p = F ÷ A   ·   1 Pa = 1 N/m²  (use m²!)', { size: 21, fill: '#0F2433', stroke: SCI11.gold, sw: 3, color: '#FFE45C' });
  tr(eqSol, 0, -172);
  const cmpP = sci11Compare(gSolP,
    { title: 'HIGH PRESSURE (TINY AREA)', col: SCI11.bad, body: '• **Sharp knife** blade\n• Tiny contact area → cuts easily\n• Check: **60 N ÷ 0.02 m² = 3,000 Pa**' },
    { title: 'LOW PRESSURE (WIDE AREA)', col: SCI11.good, body: '• **Snowshoes** spread weight\n• Large contact area → low pressure\n• Prevents sinking into snow!' },
    { w: 720 });
  tr(cmpP, 0, 22);

  // 6. SHOWPIECE 2: Liquid Pressure Tank (p = ρgh + Pascal's principle)
  const gFluP = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gFluP);
  T(gFluP, 0, -184, 'LIQUID PRESSURE:  p = ρ g h   (PASCAL\'S PRINCIPLE)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Water tank on left
  E('rect', { x: -326, y: -130, width: 280, height: 292, rx: 12, fill: 'rgba(14,116,144,0.34)', stroke: '#38BDF8', 'stroke-width': 3.5 }, gFluP);
  E('line', { x1: -324, y1: -98, x2: -48, y2: -98, stroke: '#7DD3FC', 'stroke-width': 4 }, gFluP);
  T(gFluP, -186, -108, 'Water surface (ρ = 1,000 kg/m³)', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // Depth arrow h = 5 m
  E('line', { x1: -292, y1: -96, x2: -292, y2: 64, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, gFluP);
  T(gFluP, -276, -12, 'h =\n5 m', { size: 18, weight: 800, fill: '#FFE45C', lh: 22 });
  // Submerged sensor orb + 4 equal-in-all-directions arrows
  const orbX = -172, orbY = 64;
  E('circle', { cx: orbX, cy: orbY, r: 16, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gFluP);
  const pArrows = [
    arrow(gFluP, orbX, orbY - 58, orbX, orbY - 20, { color: '#56D69B', width: 5, head: 12 }),
    arrow(gFluP, orbX, orbY + 58, orbX, orbY + 20, { color: '#56D69B', width: 5, head: 12 }),
    arrow(gFluP, orbX - 58, orbY, orbX - 20, orbY, { color: '#56D69B', width: 5, head: 12 }),
    arrow(gFluP, orbX + 58, orbY, orbX + 20, orbY, { color: '#56D69B', width: 5, head: 12 }),
  ];
  const bub = bubbles(gFluP, -310, -86, 248, 232, { n: 10, r: 5, speed: 0.28, color: '#BAE6FD', seed: 19 });
  T(gFluP, -186, 146, 'Acts EQUALLY in all directions!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Worked calculation card on right
  const fluidCard = sci11Card(gFluP,
    '**WORKED EXAMPLE:**\n• ρ = **1,000 kg/m³** (water)\n• g = **10 N/kg**,  h = **5 m**\n• p = 1,000 × 10 × 5\n  = **50,000 Pa (50 kPa)**\n• Transmits unchanged → **hydraulics**!',
    { w: 356, size: 21, stroke: SCI11.gold, boldFill: '#FFE45C' });
  tr(fluidCard, 152, 16);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('seesaw') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('multi') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stab') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('solidp') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fluidp') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(gDef, at('def') + 0.05, end('def') + 0.2, 780, 385);
  d.pop(gSee, at('seesaw') + 0.05, end('seesaw') + 0.2, 780, 385);
  d.pop(sMulti, at('multi') + 0.05, end('multi') + 0.2, 780, 385);
  d.pop(gStab, at('stab') + 0.05, end('stab') + 0.2, 780, 385);
  d.pop(gSolP, at('solidp') + 0.05, end('solidp') + 0.2, 780, 385);
  d.pop(gFluP, at('fluidp') + 0.05, end('fluidp') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('def') && t <= end('def') + 0.3) fMom.set(P(t, at('def') + 0.25, 0.7, easeOut));
    if (t >= at('seesaw') && t <= end('seesaw') + 0.3) {
      const f = P(t, at('seesaw') + 0.3, 1.8, easeOut);
      const tilt = lerp(-11, 0, f) + Math.sin(t * 2.5) * 0.6 * (1 - f);
      tr(beamG, 0, 14, 1, tilt);
      op(balChip, P(t, mid('seesaw', 0.65), 0.35, pop));
    }
    if (t >= at('multi') && t <= end('multi') + 0.3) {
      const f = clamp((t - at('multi')) / Math.max(0.1, end('multi') - at('multi')));
      sMulti.step(1 + f * 3.6);
    }
    if (t >= at('stab') && t <= end('stab') + 0.3) {
      const f = P(t, at('stab') + 0.3, 2.0, easeOut);
      tr(wBlk, -173, 68, 1, Math.sin(t * 2.2) * 3.5);
      tr(tBlk, 173, 68, 1, lerp(4, 34, f));
    }
    if (t >= at('fluidp') && t <= end('fluidp') + 0.3) {
      bub.upd(t);
      const pa = P(t, mid('fluidp', 0.45), 0.65, easeOut);
      pArrows.forEach(a => a.set(pa));
    }
  };
});
