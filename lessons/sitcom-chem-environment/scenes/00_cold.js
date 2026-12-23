/* Scene 0: Cold open (no card). Lab S1: Rohan's 4 environmental blunders -> Dr Patel slams 0/4 stamp
   & confiscates his glowing "Ozone Hole" poster -> Mole's atmosphere/water preview -> Joule's IR &
   engine-spark preview -> Cell's bio-environment links -> LAB NOTES LIVE Ep 25 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.gold, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 25: Cold Syringes & Hot Air'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 · CHEMISTRY OF THE ENVIRONMENT', { stroke: SCI11.gold, size: 22 });

  const cRohan = sci11Card(d.fg,
    '1. "Hot copper syringe read 17% O₂ — close enough!"\n2. "Blue CuSO₄ proved my salty water is pure!"\n3. "NOₓ comes from nitrogen impurities in petrol!"\n4. "CO₂ melts a hole in the ozone layer!"',
    { w: 695, size: 24, tab: "ROHAN'S MOCK SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  CHECK THE AIR!', '#EF4444');

  // Confiscated "OZONE HOLE" poster prop (pops beside Dr Patel on patel1)
  const poster = G(d.fg);
  E('rect', { x: -148, y: -116, width: 296, height: 232, rx: 18, fill: 'rgba(12,24,38,0.95)', stroke: '#EF4444', 'stroke-width': 3.5 }, poster);
  E('rect', { x: -124, y: -90, width: 248, height: 146, rx: 10, fill: '#1E293B', stroke: '#F59E0B', 'stroke-width': 2.5 }, poster);
  E('circle', { cx: 0, cy: -16, r: 42, fill: '#38BDF8', opacity: 0.25, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, poster);
  T(poster, 0, -24, 'CO₂ = OZONE', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(poster, 0, 2, 'HOLE?!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const postX = cross(poster, 34, '#EF4444'); tr(postX, 0, -16);
  T(poster, 0, 92, 'CONFISCATED POSTER!', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Bespoke Mole Atmosphere Inspector Preview (mole1)
  const molePanel = G(d.fg);
  E('rect', { x: -348, y: -198, width: 696, height: 396, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, molePanel);
  T(molePanel, 0, -152, "MOLE'S ATMOSPHERE & WATER INSPECTION", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const airHalo = E('circle', { cx: 0, cy: 14, r: 96, fill: glow('#38BDF8'), opacity: 0.45 }, molePanel);
  E('circle', { cx: 0, cy: 14, r: 72, fill: ball('#0284C7', '#0C4A6E'), stroke: '#38BDF8', 'stroke-width': 4 }, molePanel);
  T(molePanel, 0, 2, '78% N₂', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(molePanel, 0, 32, '21% O₂', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [
    [-225, -52, 'WATER PURITY', '0 °C MP · 100 °C BP', '#38BDF8'],
    [225, -52, 'COPPER RIG', 'Excess Cu + Cool = 21%', '#F5B731'],
    [-225, 96, 'ACID RAIN', 'SO₂ & NOₓ · pH < 5.6', '#FF6B6B'],
    [225, 96, 'RUST SHIELD', 'Galvanised Zn > Fe', '#56D69B'],
  ].forEach(([cx, cy, t1, t2, col]) => {
    E('rect', { x: cx - 104, y: cy - 38, width: 208, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, molePanel);
    T(molePanel, cx, cy - 8, t1, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(molePanel, cx, cy + 20, t2, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  const cJoule1 = sci11Card(d.fg,
    '**PHYSICS BACKUP FOR ENVIRONMENTAL CHEM:**\n• **Short-wave solar** in → **long-wave IR** trapped by CO₂ & CH₄\n• Scorching **2000 °C** car engines fuse air **N₂ + O₂ → 2NO**!',
    { w: 695, size: 24, tab: 'ENERGY & RADIATION', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cCell1 = sci11Card(d.fg,
    '**BIOLOGY IN THE ENVIRONMENT:**\n• **CO** binds haemoglobin → blood carries less **O₂**\n• **Photosynthesis** removes CO₂; **eutrophication** crashes lake O₂!',
    { w: 695, size: 24, tab: 'BIO-CHEM BRIDGE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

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
      mole: { x: 800, y: 635, s: 0.48, mood: 'smug' },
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
  d.pop(poster, at('patel1') + 1.25, end('patel1') + 0.25, 615, 435);
  d.pop(molePanel, at('mole1') + 0.06, end('mole1') + 0.2, 785, 355);
  d.pop(cJoule1, at('joule1') + 0.08, end('joule1') + 0.2, 785, 355);
  d.pop(cCell1, at('cell1') + 0.08, end('cell1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('joule1')) {
      tr(airHalo, 0, 14, 0.92 + 0.1 * wave(t, 1.3));
    }
  };
});
