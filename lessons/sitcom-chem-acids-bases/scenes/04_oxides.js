/* Scene 4: Oxides & gas tests.
   Periodic-table oxide preview -> Acidic vs Basic Oxides -> SHOWPIECE: Amphoteric Staircase Rebels (ZnO & Al2O3) ->
   4-Class Oxide Matrix & Neutral CO Trap -> SHOWPIECE: 5-Gas Identification Rack (Splint/Limewater + Damp Litmus) ->
   Cl2 vs CO2 Bleaching Distinguisher Card. */
scene('oxides', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Periodic Table Border Oxide Overview ('oxintro')
  const oxMap = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, oxMap);
  T(oxMap, 0, -154, '4 CLASSES OF OXIDES — PERIODIC TABLE MAP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    [-215, -24, 'BASIC', 'Metals (left)', 'CuO · MgO · Na₂O', '#38BDF8'],
    [0, -24, 'AMPHOTERIC', 'Staircase border', 'ZnO · Al₂O₃', '#A78BFA'],
    [215, -24, 'ACIDIC', 'Non-metals (right)', 'CO₂ · SO₂ · SO₃', '#FF6B6B'],
  ].forEach(([cx, cy, title, sub, ex, col]) => {
    E('rect', { x: cx - 98, y: cy - 78, width: 196, height: 156, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, oxMap);
    T(oxMap, cx, cy - 38, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(oxMap, cx, cy, sub, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(oxMap, cx, cy + 44, ex, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  const neutBar = chip(oxMap, '+ NEUTRAL OXIDES (react with NEITHER): CO · H₂O · NO', { size: 18.5, fill: '#1E293B', stroke: '#94A3B8', sw: 2.5, color: '#E2E8F0' });
  tr(neutBar, 0, 128);

  // 2. Acidic vs Basic Oxides Compare ('acidbas')
  const abComp = sci11Compare(d.fg,
    { title: 'ACIDIC OXIDES (Non-Metals)', col: '#FF6B6B', body: '**CO₂ · SO₂ · SO₃ · NO₂ · P₄O₁₀**\n\nReact with **alkalis** → salt + water:\n**CO₂ + 2NaOH → Na₂CO₃ + H₂O**\n\n(Dissolve in water to form acids)' },
    { title: 'BASIC OXIDES (Metals)', col: '#38BDF8', body: '**CuO · MgO · Fe₂O₃ · Na₂O**\n\nReact with **acids** → salt + water:\n**CuO + 2HCl → CuCl₂ + H₂O**\n\n(Metal oxides neutralise acids)' },
    { w: 726 });

  // 3. SHOWPIECE: Amphoteric Staircase Rebels Panel ('amph')
  const amphPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, amphPanel);
  T(amphPanel, 0, -178, 'AMPHOTERIC OXIDES — REACT WITH BOTH ACID & ALKALI!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // ZnO block
  E('rect', { x: -332, y: -144, width: 664, height: 146, rx: 16, fill: 'rgba(139,92,246,0.18)', stroke: '#A78BFA', 'stroke-width': 3 }, amphPanel);
  T(amphPanel, -252, -64, 'ZnO', { size: 34, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(amphPanel, -162, -96, '+ ACID:    ZnO(s) + 2HCl(aq) → ZnCl₂(aq) + H₂O(l)', { size: 18, weight: 800, fill: '#FFFFFF' });
  T(amphPanel, -162, -52, '+ ALKALI:  ZnO(s) + 2NaOH(aq) → Na₂ZnO₂(aq) + H₂O(l)', { size: 17.5, weight: 800, fill: '#56D69B' });
  T(amphPanel, -162, -18, '→ sodium zincate (salt + water)', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
  // Al2O3 block
  E('rect', { x: -332, y: 20, width: 664, height: 150, rx: 16, fill: 'rgba(139,92,246,0.18)', stroke: '#A78BFA', 'stroke-width': 3 }, amphPanel);
  T(amphPanel, -252, 102, 'Al₂O₃', { size: 32, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(amphPanel, -162, 68, '+ ACID:    Al₂O₃(s) + 6HCl(aq) → 2AlCl₃(aq) + 3H₂O(l)', { size: 17.5, weight: 800, fill: '#FFFFFF' });
  T(amphPanel, -162, 112, '+ ALKALI:  Al₂O₃(s) + 2NaOH(aq) → 2NaAlO₂(aq) + H₂O(l)', { size: 17.5, weight: 800, fill: '#56D69B' });
  T(amphPanel, -162, 148, '→ sodium aluminate (Al³⁺ gives AlCl₃!)', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });

  // 4. Neutral Oxides & Non-Metal Trap ('neutral')
  const cNeut = sci11Card(d.fg,
    '**NEUTRAL OXIDES — REACT WITH NEITHER ACID NOR ALKALI:**\n• Memorise the trio: **CO** (carbon monoxide) · **H₂O** (water) · **NO** (nitrogen monoxide)\n• **TRAP:** **CO** is a non-metal oxide, yet it is **NEUTRAL** — NEVER call it acidic!',
    { w: 710, size: 23.5, tab: 'NEUTRAL OXIDE TRAP', tabCol: '#B91C1C', stroke: '#94A3B8', boldFill: '#FFE45C' });

  // 5. SHOWPIECE: 5-Gas Rack Part 1 (H2, O2, CO2) ('gas1')
  const gas1Panel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gas1Panel);
  T(gas1Panel, 0, -178, 'GAS TESTS PART 1 — SPLINTS & LIMEWATER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bay 1: H2
  E('rect', { x: -332, y: -144, width: 208, height: 326, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 3 }, gas1Panel);
  T(gas1Panel, -228, -108, 'H₂ (Hydrogen)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const tG1 = testTube(gas1Panel, 44, 134, { level: 0.2, liquid: '#38BDF8', opacity: 0.25 }); tr(tG1, -228, -6);
  // Lit splint flame at tube mouth
  E('line', { x1: -178, y1: -98, x2: -222, y2: -76, stroke: '#D97706', 'stroke-width': 5, 'stroke-linecap': 'round' }, gas1Panel);
  const popStar = spark(gas1Panel, 18, { color: '#FFE45C', seed: 1 }); tr(popStar, -228, -76);
  T(gas1Panel, -228, 96, 'LIT splint', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gas1Panel, -228, 128, 'SQUEAKY POP!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gas1Panel, -228, 158, 'Burning flame', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bay 2: O2
  E('rect', { x: -104, y: -144, width: 208, height: 326, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#FF6B6B', 'stroke-width': 3 }, gas1Panel);
  T(gas1Panel, 0, -108, 'O₂ (Oxygen)', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const tG2 = testTube(gas1Panel, 44, 134, { level: 0.2, liquid: '#FF6B6B', opacity: 0.2 }); tr(tG2, 0, -6);
  E('line', { x1: 42, y1: -96, x2: 4, y2: -40, stroke: '#D97706', 'stroke-width': 5, 'stroke-linecap': 'round' }, gas1Panel);
  const relightFlame = E('path', { d: 'M0,-40 C-10,-52 -8,-68 0,-80 C8,-68 10,-52 0,-40 Z', fill: '#FF8A3D' }, gas1Panel);
  T(gas1Panel, 0, 96, 'GLOWING splint', { size: 18, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  T(gas1Panel, 0, 128, 'RELIGHTS!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gas1Panel, 0, 158, 'Never mix lit/glowing!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bay 3: CO2
  E('rect', { x: 124, y: -144, width: 208, height: 326, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 3 }, gas1Panel);
  T(gas1Panel, 228, -108, 'CO₂ (Carbon Diox.)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tG3 = testTube(gas1Panel, 44, 134, { level: 0.65, liquid: '#F8FAFC', opacity: 0.85 }); tr(tG3, 228, -6);
  const bubG3 = bubbles(gas1Panel, 212, -46, 32, 92, { n: 8, r: 4, speed: 0.6, seed: 73 });
  T(gas1Panel, 228, 96, 'Limewater Ca(OH)₂', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gas1Panel, 228, 128, 'TURNS MILKY!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gas1Panel, 228, 158, 'Forms CaCO₃(s)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. SHOWPIECE: 5-Gas Rack Part 2 (NH3 & Cl2 Damp Litmus) ('gas2')
  const gas2Panel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gas2Panel);
  T(gas2Panel, 0, -170, 'GAS TESTS PART 2 — DAMP LITMUS PAPER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: NH3
  E('rect', { x: -330, y: -134, width: 312, height: 312, rx: 16, fill: 'rgba(14,165,233,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, gas2Panel);
  T(gas2Panel, -174, -96, 'NH₃ (Ammonia)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gas2Panel, -174, -64, 'Alkaline · Pungent smell', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Litmus strip changing red -> blue
  E('rect', { x: -242, y: -32, width: 52, height: 96, rx: 6, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gas2Panel);
  arrow(gas2Panel, -178, 16, -138, 16, { color: '#FFE45C', width: 4 });
  const nh3Strip = E('rect', { x: -124, y: -32, width: 52, height: 96, rx: 6, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gas2Panel);
  T(gas2Panel, -174, 108, 'Damp RED litmus', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gas2Panel, -174, 142, '→ TURNS BLUE!', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: Cl2
  E('rect', { x: 18, y: -134, width: 312, height: 312, rx: 16, fill: 'rgba(132,204,22,0.15)', stroke: '#A3E635', 'stroke-width': 3 }, gas2Panel);
  T(gas2Panel, 174, -96, 'Cl₂ (Chlorine)', { size: 22, weight: 800, anchor: 'middle', fill: '#BEF264' });
  T(gas2Panel, 174, -64, 'Pale yellow-green · Pungent', { size: 16, weight: 700, anchor: 'middle', fill: '#D9F99D', font: FB });
  // 3 strips: Blue -> Red -> White (Bleached!)
  E('rect', { x: 52, y: -32, width: 44, height: 96, rx: 6, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 2 }, gas2Panel);
  arrow(gas2Panel, 102, 16, 138, 16, { color: '#FFE45C', width: 3.5 });
  E('rect', { x: 146, y: -32, width: 44, height: 96, rx: 6, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, gas2Panel);
  arrow(gas2Panel, 196, 16, 232, 16, { color: '#FFE45C', width: 3.5 });
  const clBleach = E('rect', { x: 240, y: -32, width: 44, height: 96, rx: 6, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2.5 }, gas2Panel);
  T(gas2Panel, 174, 108, 'Damp BLUE → RED', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gas2Panel, 174, 142, '→ BLEACHES WHITE!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 7. Cl2 vs CO2 Bleaching Trap ('cltrap')
  const clComp = sci11Compare(d.fg,
    { title: 'CO₂ (Acidic Gas)', col: '#F5B731', body: '• Turns damp blue litmus **red**\n• **DOES NOT bleach** litmus\n• Turns **limewater milky**' },
    { title: 'Cl₂ (Acidic + Bleach)', col: '#A3E635', body: '• Turns damp blue litmus **red**\n• **THEN BLEACHES IT WHITE!**\n• Bleaching proves **chlorine**!' },
    { w: 726 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('acidbas') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('amph') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('neutral') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('gas1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('gas2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('cltrap') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(oxMap, at('oxintro') + 0.05, end('oxintro') + 0.2, 780, 375);
  d.pop(abComp, at('acidbas') + 0.06, end('acidbas') + 0.2, 780, 375);
  d.pop(amphPanel, at('amph') + 0.05, end('amph') + 0.2, 780, 380);
  d.pop(cNeut, at('neutral') + 0.06, end('neutral') + 0.2, 785, 375);
  d.pop(gas1Panel, at('gas1') + 0.05, end('gas1') + 0.2, 780, 380);
  d.pop(gas2Panel, at('gas2') + 0.05, end('gas2') + 0.2, 780, 378);
  d.pop(clComp, at('cltrap') + 0.06, end('cltrap') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('gas1') && t <= end('gas1') + 0.3) {
      popStar.upd(t);
      bubG3.upd(t, 1);
      op(relightFlame, 0.55 + 0.45 * wave(t, 0.7));
    }
    if (t >= at('gas2') && t <= end('gas2') + 0.3) {
      op(nh3Strip, P(t, mid('gas2', 0.25), 0.4, easeOut));
      op(clBleach, P(t, mid('gas2', 0.6), 0.4, easeOut));
    }
  };
});
