/* Scene 0: Cold open (no card). Lab S1: Rohan unveils his solid-steel egg crash cart with 3 flawed claims ->
   Dr Patel red-pen alert -> Joule activates the Physics Energy Shield (SAME Δp, LONGER TIME t -> LOWER FORCE F) ->
   Newton's 1st Law & g = 10 N/kg -> Cell's stopping-distance v vs v² teaser -> Mole's Hooke & moments teaser ->
   LAB NOTES LIVE Episode 29 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.94)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 29: Crash Test Crisis'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 Physics', { stroke: SCI11.accent });

  // Bespoke animated Steel Egg Crash Cart + Rohan's 3 flawed claims
  const cartG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, cartG);
  const tbR = chip(cartG, "ROHAN'S STEEL CRASH CART", { size: 22, fill: '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(tbR, -350 + 26 + tbR.w / 2, -185, 1, -2);
  // Track + rolling steel brick cart holding an egg
  E('line', { x1: -280, y1: -22, x2: 280, y2: -22, stroke: '#475569', 'stroke-width': 4 }, cartG);
  E('rect', { x: 248, y: -120, width: 28, height: 98, rx: 4, fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 2.5 }, cartG);
  T(cartG, 262, -130, 'WALL', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const steelCart = G(cartG);
  E('rect', { x: -64, y: -74, width: 128, height: 52, rx: 6, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 3.5 }, steelCart);
  // Rivets on steel brick
  [-50, -25, 25, 50].forEach(rx => E('circle', { cx: rx, cy: -62, r: 3.5, fill: '#E2E8F0' }, steelCart));
  // Egg inside
  E('ellipse', { cx: 0, cy: -94, rx: 17, ry: 23, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, steelCart);
  // Wheels
  [-38, 38].forEach(wx => E('circle', { cx: wx, cy: -16, r: 12, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3.5 }, steelCart));
  T(steelCart, 0, -40, 'SOLID STEEL', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  // Rohan's 3 claims below
  T(cartG, -315, 36, '1. "Moving cars need a constant pushing force"', { size: 22, weight: 700, fill: '#F8FAFC', font: FB });
  T(cartG, -315, 76, '2. "Seatbelts & steel absorb momentum"', { size: 22, weight: 700, fill: '#F8FAFC', font: FB });
  T(cartG, -315, 116, '3. "A 50 kg astronaut weighs 50 kg on the Moon"', { size: 22, weight: 700, fill: '#F8FAFC', font: FB });
  T(cartG, 0, 158, 'Zero crumple zone · Zero physics marks!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 3  MECHANICS ALERT', '#EF4444');

  // Bespoke animated Physics Energy Shield panel for Joule
  const shieldG = G(d.fg);
  E('rect', { x: -350, y: -180, width: 700, height: 360, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, shieldG);
  T(shieldG, 0, -130, 'PHYSICS ENERGY SHIELD: F = Δp ÷ Δt', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const shHex = E('path', { d: 'M0,-82 L76,-44 L66,44 L0,82 L-66,44 L-76,-44 Z', fill: 'rgba(245,158,11,0.22)', stroke: '#F5B731', 'stroke-width': 5 }, shieldG);
  tr(shHex, -210, 6);
  T(shieldG, -210, 14, 'F = Δp/t', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const badChip = chip(shieldG, '✗  "ABSORBS MOMENTUM"', { size: 21, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FCA5A5' });
  const okChip = chip(shieldG, '✓  SAME Δp · LONGER TIME t', { size: 22, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  const spk = spark(shieldG, 18, { color: '#FFE45C', seed: 4 });
  T(shieldG, 0, 134, 'Longer collision time **Δt** → Smaller **impact force F**!', { size: 24, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  const cJoule2 = sci11Card(d.fg,
    '**NEWTON 1ST LAW & EARTH GRAVITY:**\n• Steady velocity needs **ZERO resultant force**\n• **Weight W = m × g** (in **newtons**, **g = 10 N/kg** on Earth!)',
    { w: 700, size: 26, tab: 'UNITS & LAWS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cCell1 = sci11Card(d.fg,
    '**STOPPING DISTANCE = THINKING + BRAKING**\n• Double speed → Thinking distance **× 2** (∝ v)\n• Double speed → Braking distance **× 4** (∝ v²!)',
    { w: 700, size: 26, tab: 'SPEED SQUARED', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  const cMole1 = sci11Card(d.fg,
    '**SPRINGS & SEESAWS CHECK:**\n• Hooke\'s Law **F = kx** uses **extension** (new − original)\n• Balanced beam: **Total CW moment = Total ACW moment**',
    { w: 700, size: 26, tab: 'EXTEND & BALANCE', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 210, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.02, mood: 'annoyed' } } })
    .shot(at('joule2') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.02, mood: 'smug' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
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
  d.lower('joule', at('joule1') + 0.1, 2.8);
  d.lower('cell', at('cell1') + 0.1, 2.5);
  d.lower('mole', at('mole1') + 0.1, 2.5);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cartG, at('rohan1') + 0.06, end('rohan1') + 0.2, 780, 335);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(shieldG, at('joule1') + 0.06, end('joule1') + 0.2, 785, 335);
  d.pop(cJoule2, at('joule2') + 0.06, end('joule2') + 0.2, 785, 335);
  d.pop(cCell1, at('cell1') + 0.06, end('cell1') + 0.2, 785, 335);
  d.pop(cMole1, at('mole1') + 0.06, end('mole1') + 0.25, 785, 335);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rohan1') && t < at('patel1')) {
      const f = P(t, at('rohan1') + 0.2, 3.0, easeOut);
      tr(steelCart, lerp(-165, 165, f), -22);
    }
    if (t >= at('patel1') && t < at('joule1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('joule1') && t < at('joule2')) {
      const bounce = Math.abs(Math.sin(t * 4.2)) * 22;
      tr(badChip, 105, -46 - bounce * 0.4);
      tr(okChip, 105, 42 + Math.sin(t * 3) * 3);
      tr(spk, 295, 42);
      spk.upd(t);
      tr(shHex, -210, 6, 1 + 0.05 * Math.sin(t * 5));
    }
  };
});
