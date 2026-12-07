/* Scene 0: Cold open (no card). Lab S1: Rohan's 4-error Bonding Cheat Sheet -> Dr Patel 0/4 red-pen alert ->
   Mole's 4-Structure Intervention Console (FREE IONS, NOT ELECTRONS!) -> Mole's Weak IMFs vs Strong Covalent
   Bonds warning -> Joule's Charge Carriers & Energy rule -> Cell's Pure Carbon showcase -> LAB NOTES LIVE Ep 18 title. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 18: Strong Bonds, Weak Forces'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 Chemistry', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Solid salt conducts via free electrons"\n2. "Boiling methane snaps C–H covalent bonds"\n3. "C₆₀ fullerene is giant covalent"\n4. "Alloys are harder from stronger bonds"',
    { w: 700, size: 24, tab: "ROHAN'S BONDING SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  RED-PEN ALERT', '#EF4444');

  // Bespoke 4-Structure Intervention Console for Mole (mole1)
  const consoleG = G(d.fg);
  E('rect', { x: -350, y: -182, width: 700, height: 364, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, consoleG);
  T(consoleG, 0, -138, 'FOUR BONDING STRUCTURES — LAB S1 INTERVENTION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.8 });
  const tiles = [
    [-168, -54, 'IONIC LATTICE', 'Molten / aq: mobile ions', '#38BDF8'],
    [168, -54, 'SIMPLE MOLECULAR', 'Weak IMFs · low MP', '#F5B731'],
    [-168, 42, 'GIANT COVALENT', 'Diamond · Graphite · SiO₂', '#56D69B'],
    [168, 42, 'METALLIC LATTICE', 'Positive ions + e⁻ sea', '#A78BFA'],
  ];
  tiles.forEach(([cx, cy, head, sub, col]) => {
    E('rect', { x: cx - 154, y: cy - 38, width: 308, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, consoleG);
    T(consoleG, cx, cy - 6, head, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(consoleG, cx, cy + 22, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  const mStamp = sci11Stamp(consoleG, 'FREE IONS, NOT ELECTRONS!', '#EF4444');
  tr(mStamp, 0, 128, 0.54);

  const cMole2 = sci11Card(d.fg,
    '**#1 IGCSE CHEMISTRY EXAM TRAP**\n• Boiling methane overcomes **weak intermolecular forces**\n• **STRONG C–H covalent bonds INSIDE molecules NEVER break!**',
    { w: 700, size: 24, tab: 'STRONG BONDS · WEAK FORCES', tabCol: '#B91C1C', stroke: SCI11.rose, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**TWO QUESTIONS DECODE EVERY PROPERTY**\n• **Conduction:** Are **free ions** or **delocalised electrons** mobile?\n• **Melting/Boiling:** How much **energy** overcomes the forces?',
    { w: 700, size: 24, tab: 'ENERGY & CHARGE RULE', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cCell = sci11Card(d.fg,
    '**ONE ELEMENT — PURE CARBON (C)**\n• **Diamond** (4 bonds, drill-hard) · **Graphite** (3 bonds, conducts)\n• **C₆₀** (simple molecular football) · **CO₂ & CH₄** (simple gases)',
    { w: 700, size: 24, tab: 'CARBON VERSATILITY', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mole2') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('mole', at('mole1') + 0.1, 2.8);
  d.lower('joule', at('joule1') + 0.1, 2.6);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('mole1') + 0.35, 7);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 780, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(consoleG, at('mole1') + 0.06, end('mole1') + 0.2, 785, 355);
  d.pop(cMole2, at('mole2') + 0.08, end('mole2') + 0.2, 785, 350);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.2, 785, 350);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.25, 785, 350);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('mole2')) mStamp.set(P(t, at('mole1') + 0.35, 0.35, linear));
  };
});
