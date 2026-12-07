/* Scene 0: Cold open (no card). Lab S1: Rohan unveils his "Zero-Volts Bench" (12 V DC battery on a step-up
   transformer reading 0.0 V, stationary magnet parked in a coil reading 0.0 V, copper coin sliding off a magnet) ->
   Dr Patel red-stamp alert -> Joule activates the Physics Energy Shield (AC ONLY — DC FAILS! + FLHR F-B-I) ->
   Mole's magnetic materials & hard vs soft teaser -> Cell's induction, slip rings & Grid I²R teaser ->
   LAB NOTES LIVE Episode 35 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.94)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 35: The DC Transformer'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 Physics', { stroke: SCI11.accent });

  // Bespoke animated "Rohan's Zero-Volts Bench" panel (3 failed demos side by side)
  const benchG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, benchG);
  const tbR = chip(benchG, "ROHAN'S BENCH OF GENIUS", { size: 21, fill: '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(tbR, -350 + 26 + tbR.w / 2, -185, 1, -2);

  // Sub-box 1: 12 V DC -> Transformer -> 0.0 V
  E('rect', { x: -326, y: -140, width: 206, height: 220, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, benchG);
  T(benchG, -223, -112, '1. DC TRANSFORMER', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -310, y: -88, width: 52, height: 42, rx: 6, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 2 }, benchG);
  T(benchG, -284, -62, '12V DC', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -242, y: -92, width: 64, height: 50, rx: 6, fill: 'none', stroke: '#94A3B8', 'stroke-width': 6 }, benchG);
  for (let i = 0; i < 4; i++) {
    E('line', { x1: -248, y1: -84 + i * 10, x2: -234, y2: -84 + i * 10, stroke: '#38BDF8', 'stroke-width': 3 }, benchG);
    E('line', { x1: -186, y1: -86 + i * 9, x2: -172, y2: -86 + i * 9, stroke: '#56D69B', 'stroke-width': 3 }, benchG);
  }
  E('rect', { x: -286, y: -24, width: 126, height: 40, rx: 8, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 2.5 }, benchG);
  const dcMeter = T(benchG, -223, 3, 'OUT: 0.0 V', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(benchG, -223, 52, '"240 V DC?!"\nSteady flux = 0 V', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });

  // Sub-box 2: Stationary Magnet in Coil -> 0.0 V
  E('rect', { x: -103, y: -140, width: 206, height: 220, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#F5B731', 'stroke-width': 2.5 }, benchG);
  T(benchG, 0, -112, '2. PARKED MAGNET', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -64, y: -88, width: 128, height: 42, rx: 8, fill: 'none', stroke: '#F59E0B', 'stroke-width': 3 }, benchG);
  for (let i = 0; i < 6; i++) E('line', { x1: -50 + i * 20, y1: -88, x2: -50 + i * 20, y2: -46, stroke: '#F59E0B', 'stroke-width': 3 }, benchG);
  const miniMag = magnet(benchG, 84, 24);
  tr(miniMag, 0, -67);
  E('rect', { x: -63, y: -24, width: 126, height: 40, rx: 8, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 2.5 }, benchG);
  T(benchG, 0, 3, 'OUT: 0.0 V', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(benchG, 0, 52, 'Not moving!\nZero lines cut', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });

  // Sub-box 3: Copper Coin Sliding Off Magnet
  E('rect', { x: 120, y: -140, width: 206, height: 220, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#A78BFA', 'stroke-width': 2.5 }, benchG);
  T(benchG, 223, -112, '3. COPPER COIN', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const topMag = magnet(benchG, 110, 28);
  tr(topMag, 223, -72);
  const cuCoin = G(benchG);
  E('circle', { cx: 0, cy: 0, r: 19, fill: ball('#D97706', '#92400E'), stroke: '#FDE68A', 'stroke-width': 2.5 }, cuCoin);
  T(cuCoin, 0, 6, 'Cu', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(benchG, 223, 52, 'Drops straight off!\nCopper = non-mag', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });

  T(benchG, 0, 126, 'Three classic Edexcel 4PH1 traps on one bench!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(benchG, 0, 160, 'All three meters read **0.0 V** — Physics rescue required!', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FF6B6B', font: FB });

  const stmp = sci11Stamp(d.fg, '0 / 3  ZERO VOLTS ALERT', '#EF4444');

  // Bespoke animated Physics Energy Shield panel for Joule (AC ONLY — DC FAILS!)
  const shieldG = G(d.fg);
  E('rect', { x: -350, y: -180, width: 700, height: 360, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, shieldG);
  T(shieldG, 0, -132, 'PHYSICS ENERGY SHIELD: TRANSFORMER LAW', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const shHex = E('path', { d: 'M0,-80 L74,-42 L64,42 L0,80 L-64,42 L-74,-42 Z', fill: 'rgba(245,158,11,0.22)', stroke: '#F5B731', 'stroke-width': 5 }, shieldG);
  tr(shHex, -215, 6);
  T(shieldG, -215, 14, 'AC ONLY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const badChip = chip(shieldG, '✗  STEADY DC = CONSTANT FLUX = 0 V', { size: 19, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FCA5A5' });
  const okChip = chip(shieldG, '✓  AC = CHANGING FLUX IN SOFT IRON!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  const spk = spark(shieldG, 18, { color: '#FFE45C', seed: 9 });
  T(shieldG, 0, 134, 'Transformers work **ONLY with AC** — steady **DC fails**!', { size: 23, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  const cJoule2 = sci11Card(d.fg,
    '**MOTOR EFFECT & LEFT-HAND RULE:**\n• **FLHR (F-B-I):** Thumb = Force · 1st = Field (N→S) · 2nd = Current (+→−)\n• **Split-ring commutator** flips coil current every **180°**!',
    { w: 700, size: 24, tab: 'FLHR & MOTORS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cMole1 = sci11Card(d.fg,
    '**MAGNETIC MATERIALS & CORES:**\n• Only **Iron, Steel, Nickel & Cobalt** are magnetic (NOT Cu or Al!)\n• **Soft iron** = temporary core · **Hard steel** = permanent magnet',
    { w: 700, size: 24, tab: 'HARD VS SOFT', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell1 = sci11Card(d.fg,
    '**INDUCTION, GENERATORS & NATIONAL GRID:**\n• Stationary magnet cuts **zero lines** · **AC generators** use **slip rings**\n• Step **V up** → **I drops** → **P_loss = I²R** heat plummets!',
    { w: 700, size: 24, tab: 'INDUCTION & GRID', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 210, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.02, mood: 'annoyed' } } })
    .shot(at('joule2') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.02, mood: 'smug' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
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
  d.lower('mole', at('mole1') + 0.1, 2.5);
  d.lower('cell', at('cell1') + 0.1, 2.5);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(benchG, at('rohan1') + 0.06, end('rohan1') + 0.2, 780, 335);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 645, 250, 0.88);
  d.pop(shieldG, at('joule1') + 0.06, end('joule1') + 0.2, 785, 335);
  d.pop(cJoule2, at('joule2') + 0.06, end('joule2') + 0.2, 785, 335);
  d.pop(cMole1, at('mole1') + 0.06, end('mole1') + 0.2, 785, 335);
  d.pop(cCell1, at('cell1') + 0.06, end('cell1') + 0.25, 785, 335);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rohan1') && t < at('patel1')) {
      const cyc = ((t - at('rohan1')) * 0.55) % 1;
      const dropY = lerp(-36, 18, cyc * cyc);
      tr(cuCoin, 223, dropY, 1, cyc * 140);
      op(dcMeter, 0.65 + 0.35 * Math.sin(t * 7));
    }
    if (t >= at('patel1') && t < at('joule1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('joule1') && t < at('joule2')) {
      const bounce = Math.abs(Math.sin(t * 4.2)) * 18;
      tr(badChip, 102, -46 - bounce * 0.35);
      tr(okChip, 102, 42 + Math.sin(t * 3) * 3);
      tr(spk, 305, 42);
      spk.upd(t);
      tr(shHex, -215, 6, 1 + 0.05 * Math.sin(t * 5));
    }
  };
});
