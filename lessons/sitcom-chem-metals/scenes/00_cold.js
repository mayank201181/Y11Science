/* Scene 0: Cold open (no card). Lab S1: Rohan's 4-error Metals Sheet -> Dr Patel 0/4 red-pen stamp ->
   Mole's Reactivity Ladder Two-Line Preview -> Joule's Lattice & Recycling Energy Console ->
   Cell's 4-Tile Industrial Metals Roadmap -> LAB NOTES LIVE Ep 24 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 24: Rust, Slag & Cryolite'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 Chemistry', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Copper fizzes in dilute hydrochloric acid"\n2. "Iron needs electrolysis; Al uses a blast furnace"\n3. "Zinc rusts instead of iron underneath"\n4. "Overhead cables use Al because it is light"',
    { w: 706, size: 23, tab: "ROHAN'S METALS SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  RED-PEN ALERT', '#EF4444');

  // Bespoke Two-Line Reactivity Ladder Preview for Mole ('mole1')
  const mCon = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, mCon);
  T(mCon, 0, -150, 'THE REACTIVITY SERIES — TWO ANCHOR BOUNDARIES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mBands = [
    [-92, 'K · Na · Li · Ca · Mg · Al', 'Above Carbon → ELECTROLYSIS', '#FB7185'],
    [-28, '( CARBON · C )', 'EXTRACTION BOUNDARY', '#C084FC'],
    [34, 'Zn · Fe', 'Below C, Above H → C/CO + Acid fizz', '#56D69B'],
    [94, '( HYDROGEN · H )', 'DILUTE ACID BOUNDARY', '#38BDF8'],
    [152, 'Cu · Ag · Au', 'Below H → NO dilute acid reaction!', '#94A3B8'],
  ];
  mBands.forEach(([y, left, right, col]) => {
    const dashed = left.startsWith('(');
    E('rect', { x: -322, y: y - 24, width: 644, height: 48, rx: 12, fill: dashed ? 'rgba(167,139,250,0.16)' : 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': dashed ? 3 : 2.2, 'stroke-dasharray': dashed ? '8 5' : 'none' }, mCon);
    T(mCon, -298, y + 7, left, { size: 19, weight: 800, fill: col });
    T(mCon, 298, y + 7, right, { size: 17, weight: 700, anchor: 'end', fill: '#F8FAFC', font: FB });
  });

  // Bespoke Metallic Physics & Energy Console for Joule ('joule1')
  const jCon = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, jCon);
  T(jCon, 0, -152, 'METALLIC LATTICE, ALLOYS & RECYCLING ENERGY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const jRows = [
    [-92, 'CONDUCTIVITY', 'Delocalised e⁻ flow — positive ions stay FIXED!', '#38BDF8'],
    [-18, 'ALLOYS HARDER', 'Different-sized atoms JAM sliding ion layers!', '#F5B731'],
    [56, 'RECYCLING Al', 'Uses only ~5% of extraction energy (~95% SAVED!)', '#56D69B'],
  ];
  jRows.forEach(([y, tag, desc, col]) => {
    E('rect', { x: -322, y: y - 29, width: 644, height: 58, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.6 }, jCon);
    T(jCon, -298, y + 7, tag, { size: 17.5, weight: 800, fill: col });
    T(jCon, -110, y + 7, desc, { size: 17.5, weight: 700, fill: '#F8FAFC', font: FB });
  });
  const jStamp = sci11Stamp(jCon, 'ELECTRONS FLOW, NOT IONS!', '#38BDF8');
  tr(jStamp, 0, 144, 0.40);

  // Bespoke 4-Tile Metals Roadmap for Cell ('cell1')
  const cCell = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, cCell);
  T(cCell, 0, -144, 'LAB S1 METALLURGY ROADMAP · EDEXCEL 4CH1', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cTiles = [
    [-168, -42, 'DISPLACEMENT REDOX', 'Zn + Cu²⁺ → Zn²⁺ + Cu (OIL RIG)', '#38BDF8'],
    [168, -42, 'BLAST FURNACE SLAG', 'Fe₂O₃ + 3CO · CaO + SiO₂ → CaSiO₃', '#F59E0B'],
    [-168, 70, 'CRYOLITE ALUMINIUM', 'Al₂O₃ drops ~2072 → ~970 °C', '#A78BFA'],
    [168, 70, '3-TUBE RUST PROOF', 'Iron + H₂O + O₂ · Zinc shield', '#56D69B'],
  ];
  cTiles.forEach(([cx, cy, head, sub, col]) => {
    E('rect', { x: cx - 154, y: cy - 42, width: 308, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.6 }, cCell);
    T(cCell, cx, cy - 8, head, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(cCell, cx, cy + 24, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('joule1') + 0.35, 7);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 780, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(mCon, at('mole1') + 0.06, end('mole1') + 0.2, 785, 365);
  d.pop(jCon, at('joule1') + 0.06, end('joule1') + 0.2, 785, 365);
  d.pop(cCell, at('cell1') + 0.06, end('cell1') + 0.25, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('joule1') && t < at('cell1')) jStamp.set(P(t, at('joule1') + 0.45, 0.35, linear));
  };
});
