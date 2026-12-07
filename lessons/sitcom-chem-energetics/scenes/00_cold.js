/* Scene 0: Cold open (no card). Lab S1: Rohan's 4 energetics blunders -> Dr Patel's red stamp + boba cup confiscation ->
   Joule's animated Energy Shield preview -> Mole's BENDO/MEXO preview -> Cell's bio energetics link ->
   LAB NOTES LIVE Ep 21 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.gold, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 21: Boba Cups & Bond Breakups'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 · ENERGETICS SPECIAL', { stroke: SCI11.gold, size: 23 });

  const cRohan = sci11Card(d.fg,
    '1. "Breaking C–H bonds releases heat!"\n2. "Cold pack temp fell → ΔH is NEGATIVE!"\n3. "Measured Ea straight from zero!"\n4. "Put m = 1.0 g ethanol into q = mcΔT!"',
    { w: 695, size: 24, tab: "ROHAN'S MOCK SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  CHECK THE SIGN!', '#EF4444');

  // Insulated polystyrene boba cup prop (pops beside Dr Patel on patel1)
  const bobaCup = G(d.fg);
  E('rect', { x: -125, y: -115, width: 250, height: 230, rx: 18, fill: 'rgba(12,24,38,0.94)', stroke: SCI11.accent, 'stroke-width': 3.5 }, bobaCup);
  E('path', { d: 'M-46,-55 L46,-55 L34,58 L-34,58 Z', fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, bobaCup);
  E('ellipse', { cx: 0, cy: -55, rx: 50, ry: 10, fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 3 }, bobaCup);
  E('rect', { x: -6, y: -92, width: 12, height: 42, rx: 4, fill: '#2DD4BF', stroke: '#0F172A', 'stroke-width': 2 }, bobaCup);
  [[-16, 42], [0, 46], [16, 42], [-8, 30], [10, 31]].forEach(([bx, by]) => E('circle', { cx: bx, cy: by, r: 5.5, fill: '#3B2F2F' }, bobaCup));
  T(bobaCup, 0, 92, 'POLYSTYRENE CUP + LID!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bespoke animated Joule Energy Shield Preview (joule1)
  const shieldPanel = G(d.fg);
  E('rect', { x: -348, y: -198, width: 696, height: 396, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, shieldPanel);
  T(shieldPanel, 0, -152, "JOULE'S ENERGY SHIELD — CALORIMETRY RULES", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const shieldHalo = E('circle', { cx: 0, cy: 18, r: 105, fill: glow('#F59E0B'), opacity: 0.55 }, shieldPanel);
  E('path', { d: 'M0,-88 L76,-48 L66,46 L0,96 L-66,46 L-76,-48 Z', fill: ball('#F59E0B', '#B45309'), stroke: '#FFE45C', 'stroke-width': 4 }, shieldPanel);
  T(shieldPanel, 0, -6, 'q = m c ΔT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(shieldPanel, 0, 26, 'c = 4.2 J/g/°C', { size: 17, weight: 800, anchor: 'middle', fill: '#FFF7C2', font: FB });
  [
    [-225, -48, 'MASS (m)', 'WATER / SOLUTION!', '#38BDF8'],
    [225, -48, 'UNITS', 'J ÷ 1,000 → kJ', '#F5B731'],
    [-225, 96, 'EXOTHERMIC', 'T rises · ΔH (−)', '#FF6B6B'],
    [225, 96, 'ENDOTHERMIC', 'T falls · ΔH (+)', '#56D69B'],
  ].forEach(([cx, cy, t1, t2, col]) => {
    E('rect', { x: cx - 102, y: cy - 38, width: 204, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, shieldPanel);
    T(shieldPanel, cx, cy - 8, t1, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(shieldPanel, cx, cy + 20, t2, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  const cMole1 = sci11Card(d.fg,
    '**BENDO / MEXO — BOND BREAKUP LAW:**\n• **B**reaking bonds = **ENDO**thermic (energy IN)\n• **M**aking bonds = **EXO**thermic (energy OUT)\n• **ΔH = Σ(bonds broken) − Σ(bonds made)**!',
    { w: 695, size: 24, tab: 'BENDO / MEXO', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell1 = sci11Card(d.fg,
    '**ENERGETICS IN LIVING CELLS:**\n• **Respiration** (glucose + O₂): **EXOTHERMIC** (releases energy)\n• **Photosynthesis** (CO₂ + H₂O): **ENDOTHERMIC** (absorbs light)!',
    { w: 695, size: 24, tab: 'BIO-CHEM BRIDGE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 425, s: 1.02, mood: 'smug' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.02, mood: 'annoyed' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.48, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.48, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('joule', at('joule1') + 0.1, 2.8);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('joule1') + 0.15, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 225);
  d.pop(bobaCup, at('patel1') + 1.5, end('patel1') + 0.25, 615, 435);
  d.pop(shieldPanel, at('joule1') + 0.06, end('joule1') + 0.2, 785, 355);
  d.pop(cMole1, at('mole1') + 0.08, end('mole1') + 0.2, 785, 355);
  d.pop(cCell1, at('cell1') + 0.08, end('cell1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('joule1') && t < at('mole1')) {
      tr(shieldHalo, 0, 18, 0.92 + 0.1 * wave(t, 1.3));
    }
  };
});
