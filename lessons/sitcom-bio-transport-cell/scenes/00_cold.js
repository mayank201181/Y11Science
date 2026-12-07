/* Scene 0: Cold open (no card). Lab S1: Rohan's salty-fries revision blunders -> Dr Patel red-pen alert ->
   Cell's animated Passive Water Slide vs Paid ATP Escalator -> Mole's 0 kPa water potential & diffusion ->
   Joule's ATP-from-respiration + SA:V warning -> LAB NOTES LIVE Episode 2 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 2: Shrivelled Fries & The ATP Escalator'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 · 2.15–2.17', { stroke: SCI11.accent });

  // Rohan's error-packed fries card
  const cRohan = sci11Card(d.fg,
    '1. "Salt attracts water out of fries"\n2. "Glucose enters cells by osmosis"\n3. "Active transport makes energy to push downhill"',
    { w: 700, size: 26, tab: "ROHAN'S FRY NOTES", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 3  RED-PEN ALERT', '#EF4444');

  // Bespoke animated Passive Water Slide vs Paid ATP Escalator panel for Cell
  const slideG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, slideG);
  T(slideG, 0, -148, 'WATER SLIDE (OSMOSIS) vs ATP ESCALATOR', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Left box: Passive Water Slide (downhill)
  E('rect', { x: -322, y: -116, width: 306, height: 220, rx: 16, fill: 'rgba(14,116,144,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, slideG);
  T(slideG, -169, -82, 'PASSIVE WATER SLIDE', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('path', { d: 'M-285,-42 Q-180,-36 -60,54', fill: 'none', stroke: '#38BDF8', 'stroke-width': 10, 'stroke-linecap': 'round' }, slideG);
  const waterDrop = G(slideG);
  E('circle', { r: 12, fill: ball('#38BDF8', '#0284C7'), stroke: '#FFFFFF', 'stroke-width': 2 }, waterDrop);
  T(waterDrop, 0, 4, 'H₂O', { size: 10, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(slideG, -169, 86, 'WATER ONLY · 0 ATP', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Right box: Paid ATP Escalator (uphill)
  E('rect', { x: 16, y: -116, width: 306, height: 220, rx: 16, fill: 'rgba(180,83,9,0.22)', stroke: '#F5B731', 'stroke-width': 3 }, slideG);
  T(slideG, 169, -82, 'PAID ATP ESCALATOR', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 58, y1: 54, x2: 274, y2: -42, stroke: '#F5B731', 'stroke-width': 10, 'stroke-linecap': 'round' }, slideG);
  const escIon = G(slideG);
  E('rect', { x: -16, y: -12, width: 32, height: 24, rx: 6, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, escIon);
  T(escIon, 0, 5, 'ION', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const atpSp = spark(slideG, 17, { color: '#FFE45C', seed: 3 });
  T(slideG, 169, 86, 'UPHILL · CARRIER + ATP', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  const badChip = chip(slideG, '✗  "GLUCOSE DOES OSMOSIS"', { size: 20, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FCA5A5' });

  const cMole = sci11Card(d.fg,
    '**WATER POTENTIAL & DIFFUSION:**\n• Pure water = **0 kPa** (highest water potential)\n• Adding solutes **lowers** WP (never "salt attracts water"!)\n• **Diffusion** = passive random spread, **high → low** conc.',
    { w: 700, size: 26, tab: 'GRADIENT LAW', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**ENERGY & GEOMETRY CHECK:**\n• Active transport uses **ATP released by respiration** (NEVER "makes energy"!)\n• **SA:V = 6 ÷ l** controls how fast diffusion reaches the centre!',
    { w: 700, size: 26, tab: 'ATP + SA:V', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.02, mood: 'annoyed' } } })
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
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(slideG, at('cell1') + 0.06, end('cell1') + 0.2, 785, 355);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 355);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('mole1')) {
      const f = (t * 0.55) % 1;
      // Water droplet glides down curve
      const wx = lerp(-280, -68, f);
      const wy = -46 + 92 * f * f - 14;
      tr(waterDrop, wx, wy);
      // Ion rides escalator uphill
      const ix = lerp(66, 266, f);
      const iy = lerp(42, -52, f);
      tr(escIon, ix, iy);
      tr(atpSp, 260, 32);
      atpSp.upd(t);
      const bounce = Math.abs(Math.sin(t * 4.2)) * 10;
      tr(badChip, 0, 145 - bounce);
    }
  };
});
