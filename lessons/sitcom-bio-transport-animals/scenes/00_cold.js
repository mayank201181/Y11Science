/* Scene 0: Cold open (no card). Lab S1: Rohan's 4-blunder Transport in Animals claims -> Dr Patel pulse alert ->
   Cell's bespoke animated Pulmonary Exception Mini-Loop (deoxygenated pulmonary artery UP, oxygenated pulmonary
   vein DOWN + 1-cell-thick capillary badge) -> Mole's Phagocytes/Lymphocytes/RBC Donuts card ->
   Joule's Passive Pressure Valves & CO = HR x SV card -> Episode 8 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 8: Double Pumps & Biconcave Donuts'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Every artery carries oxygenated blood"\n2. "Tiny muscles shut heart valves"\n3. "Capillaries have thick elastic walls"\n4. "Phagocytes fire antibodies!"',
    { w: 690, size: 25, tab: "ROHAN'S LAB NOTES", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, 'PULSE CHECK!  0 / 4', '#EF4444');

  // Bespoke Cell preview: Pulmonary Exception Mini-Loop + 1-Cell Capillary Badge
  const cellPanel = G(d.fg);
  E('rect', { x: -345, y: -200, width: 690, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, cellPanel);
  T(cellPanel, 0, -156, 'PULMONARY EXCEPTION ALERT — DIRECTION, NOT O₂!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.5 });

  // Lungs box top
  E('rect', { x: -115, y: -124, width: 230, height: 46, rx: 12, fill: '#0369A1', stroke: '#7DD3FC', 'stroke-width': 3 }, cellPanel);
  T(cellPanel, 0, -94, 'LUNGS  (O₂ IN · CO₂ OUT)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Heart box bottom
  E('rect', { x: -125, y: 42, width: 250, height: 58, rx: 14, fill: '#7F1D1D', stroke: '#FB7185', 'stroke-width': 3.5 }, cellPanel);
  E('line', { x1: 0, y1: 42, x2: 0, y2: 100, stroke: '#FBBF24', 'stroke-width': 3 }, cellPanel);
  T(cellPanel, -62, 68, 'HEART RIGHT', { size: 14.5, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(cellPanel, -62, 88, 'Deoxygenated', { size: 13.5, weight: 700, anchor: 'middle', fill: '#DBEAFE', font: FB });
  T(cellPanel, 62, 68, 'HEART LEFT', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(cellPanel, 62, 88, 'Oxygenated', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE4E6', font: FB });

  // Left pipe: Pulmonary Artery (BLUE = DEOXYGENATED, AWAY from heart!)
  E('path', { d: 'M-64,42 L-64,-78', stroke: '#3B82F6', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0.35 }, cellPanel);
  arrow(cellPanel, -64, 34, -64, -70, { color: '#60A5FA', width: 5, head: 12 });
  T(cellPanel, -214, -36, '**PULMONARY ARTERY**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#93C5FD', boldFill: '#93C5FD' });
  T(cellPanel, -214, -12, 'AWAY from heart', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cellPanel, -214, 10, '**DEOXYGENATED!**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // Right pipe: Pulmonary Vein (RED = OXYGENATED, TO heart!)
  E('path', { d: 'M64,-78 L64,42', stroke: '#FB7185', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0.35 }, cellPanel);
  arrow(cellPanel, 64, -70, 64, 34, { color: '#FB7185', width: 5, head: 12 });
  T(cellPanel, 214, -36, '**PULMONARY VEIN**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDA4AF', boldFill: '#FDA4AF' });
  T(cellPanel, 214, -12, 'TOWARDS heart', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cellPanel, 214, 10, '**OXYGENATED!**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // Animated blood pulses on both vessels
  const paBeads = [], pvBeads = [];
  for (let i = 0; i < 3; i++) {
    paBeads.push({ el: E('circle', { cx: -64, cy: 0, r: 6.5, fill: '#93C5FD', stroke: '#FFFFFF', 'stroke-width': 1.5 }, cellPanel), ph: i / 3 });
    pvBeads.push({ el: E('circle', { cx: 64, cy: 0, r: 6.5, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 1.5 }, cellPanel), ph: i / 3 });
  }

  const capBadge = chip(cellPanel, 'CAPILLARY WALLS = 1 CELL THICK (SHORT DIFFUSION DISTANCE!)', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(capBadge, 0, 152);

  const cMole = sci11Card(d.fg,
    '**BLOOD DEFENCE & BICONCAVE DONUTS:**\n• **Phagocytes** engulf & digest pathogens · **Lymphocytes** make **antibodies**\n• **Red blood cells**: **no nucleus**, **biconcave** disc, packed with **haemoglobin**!',
    { w: 690, size: 23.5, tab: 'BLOOD PRECISION', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**PRESSURE, DOUBLE PUMP & CARDIAC MATHS:**\n• Valves are **100% passive** — pressure differences ONLY (zero muscles!)\n• **Double circulation** + thick **left ventricle** · **Cardiac output = HR × SV** (extra)!',
    { w: 690, size: 23.5, tab: 'PRESSURE & MATHS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 425, s: 1.02, mood: 'annoyed' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 425, s: 1.0, mood: 'happy' } } })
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
  d.shake(at('patel1') + 0.1, 10);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(cellPanel, at('cell1') + 0.06, end('cell1') + 0.2, 785, 365);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 355);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('mole1')) {
      paBeads.forEach(b => {
        const p = (t * 0.65 + b.ph) % 1;
        attr(b.el, 'cy', lerp(36, -72, p));
        op(b.el, Math.sin(p * Math.PI));
      });
      pvBeads.forEach(b => {
        const p = (t * 0.65 + b.ph) % 1;
        attr(b.el, 'cy', lerp(-72, 36, p));
        op(b.el, Math.sin(p * Math.PI));
      });
    }
  };
});
