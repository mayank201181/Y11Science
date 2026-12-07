/* Scene 0: Cold open (no card). Lab S1: Rohan's error-packed flashcard -> Dr Patel red-pen alert ->
   Cell's selectively permeable velvet rope -> Mole's 3-polymer walls -> Joule's unit warning ->
   LAB NOTES LIVE Episode 1 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 1: No Nucleus, No Entry'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "All cells have a nucleus"\n2. "Mitochondria make energy"\n3. "Bacteria have cellulose walls"',
    { w: 690, size: 28, tab: "ROHAN'S FLASHCARD", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 3  RED-PEN ALERT', '#EF4444');

  // Bespoke animated selectively permeable velvet-rope barrier panel for Cell
  const ropeG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, ropeG);
  T(ropeG, 0, -124, 'SELECTIVELY PERMEABLE VELVET ROPE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Two gold stanchions + curved velvet rope
  [-170, 170].forEach(x => {
    E('rect', { x: x - 14, y: 12, width: 28, height: 10, rx: 4, fill: SCI11.gold }, ropeG);
    E('rect', { x: x - 5, y: -56, width: 10, height: 70, rx: 4, fill: SCI11.gold }, ropeG);
    E('circle', { cx: x, cy: -60, r: 10, fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 2.5 }, ropeG);
  });
  const ropePath = E('path', { d: 'M-162,-52 Q0,8 162,-52', fill: 'none', stroke: '#E11D48', 'stroke-width': 11, 'stroke-linecap': 'round' }, ropeG);
  const okChip = chip(ropeG, 'RELEASE ATP (aerobic respiration)', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  const badChip = chip(ropeG, '✗  "MAKE ENERGY"', { size: 21, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FCA5A5' });
  const atpSpark = spark(ropeG, 18, { color: '#FFE45C', seed: 2 });
  T(ropeG, 0, 118, 'Mitochondria **RELEASE** energy as **ATP** — NEVER "make" it!', { size: 24, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  const cCell2 = sci11Card(d.fg,
    '**NOT ALL CELLS HAVE A NUCLEUS!**\n• **Bacteria (prokaryotes):** ZERO membrane-bound nucleus\n• **Mammal red blood cells:** dump nucleus for extra **haemoglobin**',
    { w: 690, size: 27, tab: 'NO NUCLEUS', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  const cMole = sci11Card(d.fg,
    '**THREE DIFFERENT CELL WALL POLYMERS:**\n• Plants → **Cellulose**\n• Bacteria → **Murein** (peptidoglycan)\n• Fungi (Mucor) → **Chitin**',
    { w: 690, size: 28, tab: 'POLYMER CHECK', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**SI UNIT WARNING — MAGNIFICATION:**\n1 mm = **1,000 µm**\nDivide mm by µm without converting → **×1,000 error!**',
    { w: 690, size: 28, tab: 'UNITS FIRST', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.02, mood: 'annoyed' } } })
    .shot(at('cell2') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.02, mood: 'smug' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.0, mood: 'annoyed' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.8);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 770, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(ropeG, at('cell1') + 0.06, end('cell1') + 0.2, 785, 345);
  d.pop(cCell2, at('cell2') + 0.08, end('cell2') + 0.2, 785, 345);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 345);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.25, 785, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('cell2')) {
      const wv = Math.sin(t * 4.5) * 6;
      attr(ropePath, 'd', `M-162,-52 Q0,${(8 + wv).toFixed(1)} 162,-52`);
      tr(okChip, 0, -76 + Math.sin(t * 3) * 3);
      tr(atpSpark, 255, -76);
      atpSpark.upd(t);
      const bounce = Math.abs(Math.sin(t * 3.8)) * 18;
      tr(badChip, 0, 48 + bounce);
    }
  };
});
