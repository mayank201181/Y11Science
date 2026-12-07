/* Scene 0: Cold open (no card). Lab S1 Chemistry Finale: Rohan's 4 forensic analysis blunders ->
   Dr Patel slams 0/4 CASE COMPROMISED stamp & bags his smeared blue-pen chromatogram as Exhibit A ->
   Mole's Chemistry Finale forensic toolkit -> Joule's physics bench -> Cell's bio-analysis ->
   LAB NOTES LIVE Ep 27 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.gold, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 27: Pen-Line Forensics'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 · CHEMISTRY FINALE', { stroke: SCI11.gold, size: 22 });

  const cRohan = sci11Card(d.fg,
    '1. "Baseline in blue ballpoint pen — dunked under the solvent!"\n2. "Added HCl to AgNO₃ — every jar gave a white precipitate!"\n3. "Poked dry blue litmus at chlorine gas!"\n4. "Aspirin melted over 128–134 °C — pure enough!"',
    { w: 705, size: 23, tab: "ROHAN'S FORENSIC FILE", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  CASE COMPROMISED!', '#EF4444');

  // Evidence Bag Exhibit A: smeared blue-ballpoint chromatogram strip
  const bag = G(d.fg);
  E('rect', { x: -158, y: -116, width: 316, height: 232, rx: 18, fill: 'rgba(12,24,38,0.95)', stroke: '#EF4444', 'stroke-width': 3.5 }, bag);
  E('rect', { x: -130, y: -88, width: 260, height: 146, rx: 10, fill: '#1E293B', stroke: '#F59E0B', 'stroke-width': 2.5 }, bag);
  // Paper strip inside evidence bag
  E('rect', { x: -42, y: -74, width: 84, height: 118, rx: 4, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2 }, bag);
  // Ruined blue pen line smearing upward
  E('rect', { x: -40, y: -22, width: 80, height: 48, fill: linGrad('#3B82F6', '#1D4ED8', true), opacity: 0.55 }, bag);
  E('line', { x1: -40, y1: 24, x2: 40, y2: 24, stroke: '#1D4ED8', 'stroke-width': 4 }, bag);
  E('ellipse', { cx: -12, cy: -14, rx: 12, ry: 22, fill: '#2563EB', opacity: 0.72 }, bag);
  E('ellipse', { cx: 14, cy: -28, rx: 10, ry: 26, fill: '#38BDF8', opacity: 0.65 }, bag);
  T(bag, -96, -24, 'PEN', { size: 17, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(bag, -96, 2, 'INK!', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const bagX = cross(bag, 30, '#EF4444'); tr(bagX, 92, -16);
  T(bag, 0, 92, 'EXHIBIT A · RUINED STRIP!', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Bespoke Mole Chemistry Finale Forensic Toolkit Panel (mole1)
  const molePanel = G(d.fg);
  E('rect', { x: -348, y: -198, width: 696, height: 396, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, molePanel);
  T(molePanel, 0, -152, "MOLE'S CHEMISTRY FINALE · FORENSIC TOOLKIT", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const magHalo = E('circle', { cx: 0, cy: 14, r: 94, fill: glow('#A78BFA'), opacity: 0.45 }, molePanel);
  // Magnifying glass badge in centre
  E('line', { x1: 38, y1: 52, x2: 76, y2: 90, stroke: '#F5B731', 'stroke-width': 12, 'stroke-linecap': 'round' }, molePanel);
  E('circle', { cx: 0, cy: 14, r: 62, fill: ball('#7C3AED', '#4C1D95'), stroke: '#FFE45C', 'stroke-width': 5 }, molePanel);
  T(molePanel, 0, 4, 'EP 27', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(molePanel, 0, 32, 'FINALE!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [
    [-225, -52, 'PURITY & DISTIL', 'Sharp MP · Column BP', '#38BDF8'],
    [225, -52, 'PENCIL Rf', 'Spot ÷ Front (0..1)', '#56D69B'],
    [-225, 96, 'CATIONS', '5 Flames · NaOH ppts', '#F5B731'],
    [225, 96, 'ANIONS & GASES', 'HNO₃/HCl · 5 Core Gases', '#F06A8A'],
  ].forEach(([cx, cy, t1, t2, col]) => {
    E('rect', { x: cx - 104, y: cy - 38, width: 208, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, molePanel);
    T(molePanel, cx, cy - 8, t1, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(molePanel, cx, cy + 20, t2, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  const cJoule1 = sci11Card(d.fg,
    '**PHYSICS AT THE LAB BENCH:**\n• Sharp **boiling points** & **capillary action** separate mixtures\n• **Atomic emission spectroscopy** measures light wavelengths electronically!',
    { w: 695, size: 24, tab: 'PHYSICS & SPECTROSCOPY', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cCell1 = sci11Card(d.fg,
    '**BIOLOGY & MEDICAL ANALYSIS:**\n• Pure **pharmaceuticals** prevent ineffective or toxic doses\n• **Locating agents** (ninhydrin / UV) reveal colourless **amino acids**!',
    { w: 695, size: 24, tab: 'BIO-FORENSICS', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.02, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 425, s: 1.02, mood: 'happy' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.50, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.48, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.6);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('mole1') + 0.15, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 220);
  d.pop(bag, at('patel1') + 1.1, end('patel1') + 0.25, 615, 435);
  d.pop(molePanel, at('mole1') + 0.06, end('mole1') + 0.2, 785, 355);
  d.pop(cJoule1, at('joule1') + 0.08, end('joule1') + 0.2, 785, 355);
  d.pop(cCell1, at('cell1') + 0.08, end('cell1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('joule1')) {
      tr(magHalo, 0, 14, 0.92 + 0.1 * wave(t, 1.3));
    }
  };
});
