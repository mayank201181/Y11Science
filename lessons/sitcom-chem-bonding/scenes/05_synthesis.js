/* Scene 5: Structure-to-property exam decoder.
   Master 4-Structure Comparison Matrix + 4-Step Exam Answer Blueprint (sci11Steps) +
   Data-Fingerprint Detective Board (Substances A, B, C, D exact IGCSE table from chem-bonding.ts) +
   Graphite Twist card + Final Charge-Carrier Lock-In comparison. */
scene('synthesis', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Master 4-Structure Matrix ('matrix')
  const matG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, matG);
  T(matG, 0, -188, 'MASTER 4-STRUCTURE COMPARISON MATRIX', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column headers
  const hdrs = [[-285, 'TYPE'], [-136, 'FORCES BROKEN'], [26, 'MP / BP'], [152, 'SOLID?'], [274, 'MOLTEN / AQ?']];
  hdrs.forEach(([x, txt]) => T(matG, x, -142, txt, { size: 15.5, weight: 800, anchor: 'middle', fill: '#94A3B8' }));
  E('line', { x1: -340, y1: -126, x2: 340, y2: -126, stroke: '#334155', 'stroke-width': 2 }, matG);

  const mRows = [
    ['Ionic', 'Strong electrostatic', 'High', 'NO', 'YES (ions)', '#38BDF8', -78],
    ['Simple Mol.', 'Weak IMFs', 'Low', 'NO', 'MOSTLY NO', '#F5B731', 4],
    ['Giant Cov.', 'Strong covalent', 'Very high', 'NO (Graphite ✓)', 'NO', '#56D69B', 86],
    ['Metallic', 'Strong metallic', 'High', 'YES (e⁻)', 'YES (e⁻)', '#A78BFA', 168],
  ].map(([type, force, mp, sol, liq, col, y]) => {
    const r = G(matG);
    E('rect', { x: -340, y: y - 34, width: 680, height: 66, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -285, y + 7, type, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(r, -136, y + 7, force, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(r, 26, y + 7, mp, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, 152, y + 7, sol, { size: 15.5, weight: 800, anchor: 'middle', fill: sol.startsWith('YES') ? '#56D69B' : '#FCA5A5' });
    T(r, 274, y + 7, liq, { size: 16.5, weight: 800, anchor: 'middle', fill: liq.startsWith('YES') ? '#56D69B' : '#FCA5A5' });
    return r;
  });

  // 2. 4-Step Exam Answer Blueprint ('steps')
  const stCard = sci11Steps(d.fg, '4-STEP EXAM ANSWER BLUEPRINT', [
    ['STEP 1', 'Name **structure & bonding** type'],
    ['STEP 2', 'State **particles** (ions, molecules, atoms)'],
    ['STEP 3', 'Name **forces** or **mobile carriers**'],
    ['STEP 4', '**Link directly** to the property!'],
  ], { w: 720, stroke: SCI11.gold });

  // 3. Data-Fingerprint Detective Board ('det1' + 'det2')
  const detG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, detG);
  T(detG, 0, -188, 'DATA-FINGERPRINT DETECTIVE — IDENTIFY A, B, C & D!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const detCards = [
    [-176, -68, 'SUBSTANCE A', 'MP: 801 °C\nConducts ONLY molten/aq', '→ GIANT IONIC (NaCl)', '#38BDF8'],
    [176, -68, 'SUBSTANCE B', 'MP: −182 °C\nNever conducts', '→ SIMPLE MOLECULAR', '#F5B731'],
    [-176, 108, 'SUBSTANCE C', 'MP: 1083 °C · Malleable\nConducts as SOLID', '→ GIANT METALLIC (Cu)', '#A78BFA'],
    [176, 108, 'SUBSTANCE D', 'MP: 3550 °C · Very hard\nNever conducts', '→ GIANT COVALENT', '#56D69B'],
  ].map(([cx, cy, head, clue, ans, col]) => {
    const g = G(detG);
    E('rect', { x: cx - 160, y: cy - 72, width: 320, height: 152, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, cx, cy - 38, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, cy - 8, clue, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    const badge = chip(g, ans, { size: 16.5, h: 36, fill: 'rgba(15,23,42,0.9)', stroke: col, sw: 2, color: '#FFE45C' });
    tr(badge, cx, cy + 54);
    g.badge = badge;
    return g;
  });

  // 4. Graphite Twist card ('twist')
  const cTwist = sci11Card(d.fg,
    '**THE GRAPHITE TWIST (SOLID CONDUCTORS)**\n• ONLY **metals** and **graphite** conduct in the solid state — both via **delocalised electrons**!\n• Conducts solid + **malleable** → **METAL**\n• Conducts solid + **soft, slippery & layered** → **GRAPHITE**!',
    { w: 710, size: 23.5, tab: 'SOLID CONDUCTOR RULE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 5. Final Charge-Carrier Lock-In ('carrier')
  const carCmp = sci11Compare(d.fg,
    { title: 'METALS & GRAPHITE', col: SCI11.sky, body: 'Charge carrier:\n**DELOCALISED ELECTRONS**\n• Conduct in solid state\n• Copper (metallic) & Graphite (giant covalent)' },
    { title: 'MOLTEN / AQUEOUS IONIC', col: SCI11.good, body: 'Charge carrier:\n**FREE-MOVING IONS**\n• Lattice broken on melting/dissolving\n• Na⁺ and Cl⁻ carry current — NEVER electrons!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('steps') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('det1') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('det2') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('twist') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('carrier') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(matG, at('matrix') + 0.05, end('matrix') + 0.2, 780, 385);
  d.pop(stCard, at('steps') + 0.06, end('steps') + 0.2, 780, 375);
  d.pop(detG, at('det1') + 0.05, end('det2') + 0.2, 780, 385);
  d.pop(cTwist, at('twist') + 0.06, end('twist') + 0.2, 785, 370);
  d.pop(carCmp, at('carrier') + 0.06, end('carrier') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('matrix') && t <= end('matrix') + 0.3) {
      mRows.forEach((r, idx) => op(r, P(t, mid('matrix', 0.1 + idx * 0.2), 0.3)));
    }
    if (t >= at('steps') && t <= end('steps') + 0.3) {
      stCard.step(lerp(0.6, 4.2, P(t, at('steps') + 0.1, end('steps') - at('steps') - 0.6, linear)));
    }
    if (t >= at('det1') && t <= end('det2') + 0.3) {
      op(detCards[0], P(t, at('det1') + 0.08, 0.3));
      op(detCards[1], P(t, mid('det1', 0.5), 0.3));
      op(detCards[2], P(t, at('det2') + 0.08, 0.3));
      op(detCards[3], P(t, mid('det2', 0.5), 0.3));
    }
  };
});
