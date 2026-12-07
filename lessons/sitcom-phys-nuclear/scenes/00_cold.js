/* Scene 0: Cold open (no card). Lab S1: Rohan in oven mitts panicking over gamma-sterilised strawberries
   + 5 nuclear mock blunders -> Dr Patel's red stamp + animated Irradiated Strawberry Lunchbox ->
   Joule's Nuclear Physics Shield Blueprint -> Mole & Cell cameos -> LAB NOTES LIVE Ep 36 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.gold, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 36: Half-Life, Full Meltdown!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 · NUCLEAR PHYSICS', { stroke: SCI11.gold, size: 22 });

  const cRohan = sci11Card(d.fg,
    '1. "Gamma-sterilised strawberries are radioactive!"\n2. "Electrons repel alphas; beta comes from outer shells!"\n3. "Carbon-14 beta decay gives Boron-14 (¹⁴₅B)!"\n4. "1,640 halves 3× to 205; graphite control rods slow neutrons!"',
    { w: 716, size: 22, tab: "ROHAN'S NUCLEAR MOCK", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 5  NO MELTDOWN!', '#EF4444');

  // Bespoke animated Gamma-Irradiated Strawberry Lunchbox (patel1)
  const berryBox = G(d.fg);
  E('rect', { x: -195, y: -118, width: 390, height: 236, rx: 18, fill: 'rgba(12,24,38,0.95)', stroke: '#56D69B', 'stroke-width': 3.5 }, berryBox);
  T(berryBox, 0, -86, 'GAMMA-IRRADIATED LUNCHBOX', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Lunchbox base
  E('rect', { x: -115, y: -24, width: 230, height: 82, rx: 14, fill: '#1E293B', stroke: '#38BDF8', 'stroke-width': 3 }, berryBox);
  // Three cute strawberries inside
  [-62, 0, 62].forEach(bx => {
    const sb = G(berryBox); tr(sb, bx, 18);
    E('path', { d: 'M0,-24 C18,-24 22,-4 12,14 C5,24 -5,24 -12,14 C-22,-4 -18,-24 0,-24 Z', fill: '#EF4444', stroke: '#7F1D1D', 'stroke-width': 2.5 }, sb);
    E('path', { d: 'M-14,-22 L0,-14 L14,-22 L6,-30 L0,-24 L-6,-30 Z', fill: '#22C55E', stroke: '#14532D', 'stroke-width': 1.8 }, sb);
    [[-6, -6], [6, -4], [0, 6], [-5, 11], [6, 10]].forEach(([sx, sy]) => E('circle', { cx: sx, cy: sy, r: 1.8, fill: '#FDE68A' }, sb));
  });
  // Animated external gamma rays passing over and fading OFF
  const gRays = G(berryBox);
  [-44, 0, 44].forEach(rx => {
    E('path', { d: `M${rx},-66 Q${rx + 8},-54 ${rx},-42 Q${rx - 8},-30 ${rx},-18`, fill: 'none', stroke: '#A78BFA', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, gRays);
  });
  T(berryBox, 0, 88, 'IRRADIATION ≠ RADIOACTIVE!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bespoke animated Joule Nuclear Physics Blueprint Shield (joule1)
  const shieldPanel = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, shieldPanel);
  T(shieldPanel, 0, -162, 'NUCLEAR PHYSICS SHIELD  ·  EDEXCEL 4PH1 (7.1–7.26)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.6 });
  const shieldHalo = E('circle', { cx: 0, cy: 14, r: 102, fill: glow('#F59E0B'), opacity: 0.6 }, shieldPanel);
  E('path', { d: 'M0,-82 L72,-44 L62,44 L0,90 L-62,44 L-72,-44 Z', fill: ball('#F59E0B', '#B45309'), stroke: '#FFE45C', 'stroke-width': 4 }, shieldPanel);
  // Mini nuclear trefoil / atom motif inside shield
  E('ellipse', { cx: 0, cy: 4, rx: 40, ry: 16, fill: 'none', stroke: '#FFF7E8', 'stroke-width': 2.5, transform: 'rotate(30 0 4)' }, shieldPanel);
  E('ellipse', { cx: 0, cy: 4, rx: 40, ry: 16, fill: 'none', stroke: '#FFF7E8', 'stroke-width': 2.5, transform: 'rotate(-30 0 4)' }, shieldPanel);
  E('circle', { cx: 0, cy: 4, r: 10, fill: '#EF4444', stroke: '#FFF7E8', 'stroke-width': 2 }, shieldPanel);
  T(shieldPanel, 0, 52, 'A & Z · Bq', { size: 17, weight: 800, anchor: 'middle', fill: '#FFF7C2' });
  [
    [-228, -52, 'GOLD-FOIL ATOM', 'Nucleus · Isotopes', '#38BDF8'],
    [228, -52, 'α · β · γ  P-A-L', 'Decay Equations', '#A78BFA'],
    [-228, 96, 'HALF-LIFE − BG', 'Curves & Carbon-14', '#56D69B'],
    [228, 96, 'FISSION & FUSION', 'Reactor & Star Core', '#F5B731'],
  ].forEach(([cx, cy, t1, t2, col]) => {
    E('rect', { x: cx - 108, y: cy - 38, width: 216, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, shieldPanel);
    T(shieldPanel, cx, cy - 8, t1, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(shieldPanel, cx, cy + 20, t2, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  const cMole1 = sci11Card(d.fg,
    '**CHEMISTRY BRIDGE — NUCLIDES & ISOTOPES:**\n• Proton number **Z** defines the element\n• Nucleon number **A = protons + neutrons** (**N = A − Z**)\n• **Isotopes**: same **Z**, different **N** (identical chemistry!)',
    { w: 706, size: 22.5, tab: 'NUCLIDE GUARD', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell1 = sci11Card(d.fg,
    '**BIOLOGY BRIDGE — DNA & MEDICAL TRACERS:**\n• **Ionising radiation** damages **DNA** in living cells\n• Injected **medical tracers** must be short-half-life **gamma** emitters — **NEVER alpha!**',
    { w: 706, size: 22.5, tab: 'DNA SAFETY', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 210, y: 495, s: 0.95, mood: 'shock', sweat: 1 } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 210, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1030, y: 500, s: 0.84, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 430, s: 1.02, mood: 'smug' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.48, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.52, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('joule', at('joule1') + 0.1, 2.8);
  d.lower('mole', at('mole1') + 0.1, 2.5);
  d.lower('cell', at('cell1') + 0.1, 2.5);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('joule1') + 0.12, 7);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 778, 355);
  d.pop(stmp, at('patel1') + 0.1, end('patel1') + 0.25, 610, 212);
  d.pop(berryBox, at('patel1') + 1.0, end('patel1') + 0.25, 610, 445);
  d.pop(shieldPanel, at('joule1') + 0.06, end('joule1') + 0.2, 785, 360);
  d.pop(cMole1, at('mole1') + 0.08, end('mole1') + 0.2, 785, 360);
  d.pop(cCell1, at('cell1') + 0.08, end('cell1') + 0.25, 785, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) {
      stmp.set(P(t, at('patel1') + 0.1, 0.35, linear));
      // Gamma rays flash then switch off cleanly to show irradiation stops!
      const pRay = P(t, at('patel1') + 1.2, 1.8, linear);
      op(gRays, pRay < 0.7 ? 0.5 + 0.5 * wave(t, 0.35) : clamp(1 - (pRay - 0.7) / 0.3));
    }
    if (t >= at('joule1') && t < at('mole1')) {
      tr(shieldHalo, 0, 14, 0.92 + 0.1 * wave(t, 1.3));
    }
  };
});
