/* Scene 0: Cold open (no card). Lab S1: Rohan's 4-error Electrolysis Cheat Sheet -> Dr Patel 0/4 red-pen alert ->
   Joule's Charge-Carrier Console (NO ELECTRONS IN SOLUTION!) -> Mole's PANIC & OIL RIG double panel ->
   Cell's 4-Tile Real-World Electrochemistry Showcase -> LAB NOTES LIVE Ep 20 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 20: PANIC at the Electrodes'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 Chemistry', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Electrons swim through molten salt"\n2. "Aqueous KBr plates shiny potassium metal"\n3. "Solid sodium chloride has no ions"\n4. "Melt Al₂O₃ over a Bunsen burner"',
    { w: 700, size: 24, tab: "ROHAN'S ELECTROLYSIS SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  RED-PEN ALERT', '#EF4444');

  // Bespoke Charge-Carrier Alert Console for Joule ('joule1')
  const jCon = G(d.fg);
  E('rect', { x: -350, y: -186, width: 700, height: 372, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, jCon);
  T(jCon, 0, -142, 'CHARGE CARRIERS IN ELECTROLYSIS — PHYSICS × CHEMISTRY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.6 });
  const jTiles = [
    [-168, -32, 'EXTERNAL WIRES & ELECTRODES', 'Electrons (e⁻) flow here ONLY', '#38BDF8'],
    [168, -32, 'MOLTEN / AQ ELECTROLYTE', 'Mobile IONS carry the charge!', '#56D69B'],
  ];
  jTiles.forEach(([cx, cy, head, sub, col]) => {
    E('rect', { x: cx - 154, y: cy - 58, width: 308, height: 116, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, jCon);
    T(jCon, cx, cy - 12, head, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(jCon, cx, cy + 26, sub, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });
  const jStamp = sci11Stamp(jCon, 'NO ELECTRONS IN SOLUTION!', '#EF4444');
  tr(jStamp, 0, 114, 0.52);

  // Bespoke PANIC + OIL RIG Console for Mole ('mole1')
  const mCon = G(d.fg);
  E('rect', { x: -350, y: -186, width: 700, height: 372, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, mCon);
  T(mCon, 0, -142, 'TWO GOLDEN MNEMONICS FOR ELECTROLYSIS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -102, width: 312, height: 246, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, mCon);
  T(mCon, -168, -60, 'P · A · N · I · C', { size: 28, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(mCon, -168, -8, '**Positive** is **Anode** (+)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mCon, -168, 36, '**Negative** is **Cathode** (−)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mCon, -168, 96, 'Opposite charges attract:\ncations → (−), anions → (+)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 12, y: -102, width: 312, height: 246, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 3 }, mCon);
  T(mCon, 168, -60, 'O I L   R I G', { size: 28, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  T(mCon, 168, -8, '**Oxidation Is Loss** of e⁻', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB7185', font: FB });
  T(mCon, 168, 36, '**Reduction Is Gain** of e⁻', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mCon, 168, 96, 'Anode (+) always oxidises\nCathode (−) always reduces', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bespoke 4-Tile Real-World Electrochemistry Panel for Cell ('cell1')
  const cCell = G(d.fg);
  E('rect', { x: -350, y: -186, width: 700, height: 372, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, cCell);
  T(cCell, 0, -142, 'ELECTROCHEMISTRY IN INDUSTRY & CLEAN ENERGY', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cTiles = [
    [-168, -44, 'Al₂O₃ IN CRYOLITE', 'Drops MP ~2050 → ~950 °C', '#F5B731'],
    [168, -44, 'CHLOR-ALKALI BRINE', 'H₂ + Cl₂ + NaOH trio', '#38BDF8'],
    [-168, 66, 'PLATING & REFINING', 'Silver spoons & pure Cu', '#A78BFA'],
    [168, 66, 'H₂–O₂ FUEL CELLS', 'Electricity + clean H₂O', '#56D69B'],
  ];
  cTiles.forEach(([cx, cy, head, sub, col]) => {
    E('rect', { x: cx - 154, y: cy - 42, width: 308, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cCell);
    T(cCell, cx, cy - 8, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(cCell, cx, cy + 24, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('joule', at('joule1') + 0.1, 2.8);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('joule1') + 0.4, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 780, 350);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(jCon, at('joule1') + 0.06, end('joule1') + 0.2, 785, 360);
  d.pop(mCon, at('mole1') + 0.06, end('mole1') + 0.2, 785, 360);
  d.pop(cCell, at('cell1') + 0.06, end('cell1') + 0.25, 785, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('joule1') && t < at('mole1')) jStamp.set(P(t, at('joule1') + 0.4, 0.35, linear));
  };
});
