/* Scene 0: Cold open (no card). Lab S1: Rohan's 3 ecology fieldwork blunders ->
   Dr Patel confiscates the flying steel quadrat -> Cell fixes arrows & random grid ->
   Joule introduces the 10% Energy Tax -> Mole teases aerobic decomposers & Nitrogen Squad ->
   LAB NOTES LIVE Episode 14 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 14: The 10% Energy Tax'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Ecology', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Throw quadrat over shoulder blindfolded!"\n2. "Fox → Rabbit → Grass (predator eats prey)"\n3. "Fertiliser poisons fish + algae eat all the O₂!"',
    { w: 700, size: 26, tab: "ROHAN'S FIELDWORK PLAN", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 3  DROP THAT QUADRAT!', '#EF4444');

  // Bespoke animated Cell fix panel: Energy-transfer arrow + X-Y random coordinate grid
  const cellPanel = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, cellPanel);
  T(cellPanel, 0, -148, 'TWO INSTANT FIELDWORK FIXES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Top row: food chain with glowing arrow direction
  E('rect', { x: -315, y: -116, width: 630, height: 112, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2.5 }, cellPanel);
  const gChip = chip(cellPanel, 'Grass (TL1)', { size: 22, w: 162, fill: '#14532D', stroke: '#56D69B', sw: 2.5 }); tr(gChip, -215, -66);
  const rChip = chip(cellPanel, 'Rabbit (TL2)', { size: 22, w: 166, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5 }); tr(rChip, 0, -66);
  const fChip = chip(cellPanel, 'Fox (TL3)', { size: 22, w: 152, fill: '#4C1D95', stroke: '#A78BFA', sw: 2.5 }); tr(fChip, 215, -66);
  arrow(cellPanel, -126, -66, -90, -66, { color: '#FFE45C', width: 5, head: 14 });
  arrow(cellPanel, 90, -66, 132, -66, { color: '#FFE45C', width: 5, head: 14 });
  const eDot1 = E('circle', { r: 7, fill: '#FFE45C' }, cellPanel);
  const eDot2 = E('circle', { r: 7, fill: '#FFE45C' }, cellPanel);
  T(cellPanel, 0, -20, 'Arrows = direction of **ENERGY TRANSFER** (food → feeder)', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  // Bottom row: X-Y tape grid replacing shoulder throw
  E('rect', { x: -315, y: 14, width: 630, height: 146, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cellPanel);
  // Mini grid on left
  for (let i = 0; i <= 4; i++) {
    E('line', { x1: -280 + i * 36, y1: 36, x2: -280 + i * 36, y2: 144, stroke: '#334155', 'stroke-width': 2 }, cellPanel);
    if (i <= 3) E('line', { x1: -280, y1: 36 + i * 36, x2: -136, y2: 36 + i * 36, stroke: '#334155', 'stroke-width': 2 }, cellPanel);
  }
  E('line', { x1: -280, y1: 144, x2: -124, y2: 144, stroke: '#F5B731', 'stroke-width': 4 }, cellPanel);
  E('line', { x1: -280, y1: 144, x2: -280, y2: 28, stroke: '#F5B731', 'stroke-width': 4 }, cellPanel);
  const qBox = E('rect', { x: -244, y: 72, width: 36, height: 36, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 3.5 }, cellPanel);
  T(cellPanel, 80, 74, '✗ Never throw frames over shoulder!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(cellPanel, 80, 114, '✓ Lay **X–Y tapes** + **random coordinates**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Joule 10% Energy Tax card
  const cJoule = sci11Card(d.fg,
    '**THE 10% ENERGY TAX**\n• Roughly **90%** of energy is lost at **EVERY** trophic level\n• Only **~10%** passes upward — apply **× 0.1 at EACH arrow**, NEVER just once!',
    { w: 700, size: 27, tab: 'ENERGY LOSS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // Mole Eutrophication & Nitrogen Squad card
  const cMole = sci11Card(d.fg,
    '**TWO MICROBE POWERHOUSES:**\n• Eutrophication: **aerobic decomposing bacteria** deplete dissolved **O₂** (NOT algae!)\n• Nitrogen cycle: meet the **4-Bacteria Squad** keeping soil fertile!',
    { w: 700, size: 26, tab: 'BACTERIA SQUAD', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.02, mood: 'annoyed' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.0, mood: 'smug' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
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
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 10);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.2, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.2, 615, 290);
  d.pop(cellPanel, at('cell1') + 0.06, end('cell1') + 0.2, 785, 360);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.2, 785, 355);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('joule1')) {
      const f = (t * 1.1) % 1;
      attr(eDot1, 'cx', lerp(-126, -92, f)); attr(eDot1, 'cy', -66);
      attr(eDot2, 'cx', lerp(90, 128, f)); attr(eDot2, 'cy', -66);
      const step = Math.floor(t * 1.6) % 4;
      const coords = [[-244, 72], [-208, 36], [-172, 108], [-280, 36]];
      attr(qBox, 'x', coords[step][0]); attr(qBox, 'y', coords[step][1]);
    }
  };
});
