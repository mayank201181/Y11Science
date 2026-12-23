/* Scene 5: Momentum & car safety. Bespoke animated Trolley Collision Track (2 kg @ 4 m/s + 3 kg -> 5 kg @ 1.6 m/s),
   Ice-Skater Recoil Arena (50 kg throws 5 kg @ +8 m/s -> -0.8 m/s backwards), Rebound Sign Trap F = Δp / Δt (-80 N),
   SHOWPIECE Crumple-Zone Collision Time Stretcher comparing Rohan's Steel Cart (0.05 s -> 40 N, cracked egg) vs
   Crumple-Zone Cart (0.5 s -> 4 N, intact egg) slamming SAME Δp, LONGER TIME t -> LOWER FORCE!, and 3-mark card. */
scene('momentum', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Momentum definition + conservation card
  const cDef = sci11Card(d.fg,
    '**MOMENTUM:  p = m v**   (unit: **kg m/s** or **N s** · **VECTOR**: + right / − left!)\n• **Conservation (closed system):** total p before = total p after\n  **m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂**   (from Newton\'s 3rd Law)\n• **Elastic:** KE conserved · **Inelastic:** some KE lost (beyond 4PH1)',
    { w: 720, size: 24, tab: 'MOMENTUM p = mv', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 2. Animated Trolley Collision Track (2 kg @ 4 m/s + stationary 3 kg -> 5 kg @ 1.6 m/s)
  const gTrol = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gTrol);
  T(gTrol, 0, -180, 'WORKED COLLISION: STICKING TOGETHER (INELASTIC)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -320, y1: -18, x2: 320, y2: -18, stroke: '#475569', 'stroke-width': 5 }, gTrol);
  const trA = G(gTrol);
  E('rect', { x: -46, y: -56, width: 92, height: 44, rx: 8, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2.5 }, trA);
  T(trA, 0, -28, '2 kg', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [-26, 26].forEach(wx => E('circle', { cx: wx, cy: -6, r: 9, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2.5 }, trA));
  const vALbl = T(trA, 0, -68, '4 m/s →', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const trB = G(gTrol);
  E('rect', { x: -54, y: -56, width: 108, height: 44, rx: 8, fill: '#D97706', stroke: '#FFE45C', 'stroke-width': 2.5 }, trB);
  T(trB, 0, -28, '3 kg', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [-32, 32].forEach(wx => E('circle', { cx: wx, cy: -6, r: 9, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2.5 }, trB));
  const vBLbl = T(trB, 0, -68, '0 m/s', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const combLbl = chip(gTrol, 'COMBINED 5 kg  →  v = 8 ÷ 5 = 1.6 m/s RIGHT!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(combLbl, 0, -116);
  const sTrol = sci11Steps(gTrol, 'CONSERVATION WORKING', [
    ['BEFORE', 'p = (2 × 4) + (3 × 0) = **8 kg m/s**'],
    ['AFTER', 'Total mass = **5 kg** → v = 8 ÷ 5 = **1.6 m/s**'],
  ], { w: 676, stroke: SCI11.sky });
  tr(sTrol, 0, 102);

  // 3. Animated Ice-Skater Recoil Arena (50 kg throws 5 kg @ +8 m/s -> v = -0.8 m/s)
  const gRec = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gRec);
  T(gRec, 0, -180, 'RECOIL EXPLOSION: ZERO BEFORE = ZERO AFTER!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -20, width: 640, height: 14, rx: 6, fill: 'rgba(186,230,253,0.35)', stroke: '#38BDF8', 'stroke-width': 2 }, gRec);
  const skG = G(gRec);
  E('rect', { x: -36, y: -72, width: 72, height: 52, rx: 10, fill: '#6D28D9', stroke: '#E9D5FF', 'stroke-width': 3 }, skG);
  T(skG, 0, -40, '50 kg', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const skVel = T(skG, 0, -86, '← −0.8 m/s', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const ballG = G(gRec);
  E('circle', { cx: 0, cy: -46, r: 22, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 3 }, ballG);
  T(ballG, 0, -40, '5 kg', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const ballVel = T(ballG, 0, -82, '+8 m/s →', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const sRec = sci11Steps(gRec, 'OPPOSITE-DIRECTION NEGATIVE SIGN', [
    ['BEFORE', 'Both stationary → total p = **0 kg m/s**'],
    ['EQUATION', '(5 × 8) + (50 × v) = 0  →  **40 + 50v = 0**'],
    ['RECOIL', 'v = −40 ÷ 50 = **−0.8 m/s** (backwards!)'],
  ], { w: 684, stroke: SCI11.violet });
  tr(sRec, 0, 102);

  // 4. Rate of change of momentum F = Δp / Δt + Rebound sign trap
  const sRate = sci11Steps(d.fg, 'F = Δp ÷ Δt = (mv − mu) ÷ t   ·   IMPULSE = F × Δt', [
    ['DIRECTION', 'Toward wall = **+6 m/s**, Rebound = **−4 m/s**'],
    ['CHANGE Δp', '0.4 × (−4 − 6) = 0.4 × (−10) = **−4 kg m/s**'],
    ['CONTACT t', 'Impact lasts **Δt = 0.05 s**'],
    ['FORCE F', 'F = −4 ÷ 0.05 = **−80 N** (away from wall!)'],
  ], { w: 730, stroke: SCI11.accent });

  // 5. SHOWPIECE: Crumple-Zone Collision Time Stretcher (Steel vs Crumple Zone!)
  const gSafe = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gSafe);
  T(gSafe, 0, -188, 'COLLISION TIME STRETCHER:  F = Δp ÷ Δt', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gSafe, 0, -152, '0.5 kg egg cart stopping from 4 m/s → IDENTICAL Δp = −2 kg m/s!', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // Top lane: STEEL BRICK CART (t = 0.05 s -> F = 40 N -> SMASHED)
  E('rect', { x: -332, y: -124, width: 664, height: 112, rx: 14, fill: 'rgba(127,29,29,0.28)', stroke: '#EF4444', 'stroke-width': 2.5 }, gSafe);
  T(gSafe, -314, -96, 'STEEL CART  (t = 0.05 s)', { size: 19, weight: 800, fill: '#FCA5A5' });
  // Wall + cart + force bar
  E('rect', { x: -30, y: -88, width: 16, height: 64, rx: 3, fill: '#94A3B8' }, gSafe);
  const cSteel = G(gSafe);
  E('rect', { x: -46, y: -32, width: 92, height: 36, rx: 5, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2.5 }, cSteel);
  E('ellipse', { cx: 0, cy: -42, rx: 11, ry: 15, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 2 }, cSteel);
  const crackL = E('path', { d: 'M-5,-50 L2,-42 L-3,-34', fill: 'none', stroke: '#DC2626', 'stroke-width': 3 }, cSteel);
  // Force spike bar on right of lane
  T(gSafe, 30, -96, 'IMPACT FORCE:', { size: 16, weight: 800, fill: '#FCA5A5' });
  const barBad = E('rect', { x: 30, y: -80, width: 190, height: 34, rx: 7, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, gSafe);
  T(gSafe, 232, -56, '40 N ✗', { size: 22, weight: 800, fill: '#FF6B6B' });

  // Bottom lane: CRUMPLE-ZONE CART (t = 0.5 s -> F = 4 N -> SAFE!)
  E('rect', { x: -332, y: 2, width: 664, height: 112, rx: 14, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, gSafe);
  T(gSafe, -314, 30, 'CRUMPLE CART  (t = 0.5 s)', { size: 19, weight: 800, fill: '#56D69B' });
  E('rect', { x: -30, y: 38, width: 16, height: 64, rx: 3, fill: '#94A3B8' }, gSafe);
  const cSoft = G(gSafe);
  E('rect', { x: -46, y: -32, width: 72, height: 36, rx: 6, fill: '#0F766E', stroke: '#56D69B', 'stroke-width': 2.5 }, cSoft);
  const crumpleNose = E('rect', { x: 26, y: -30, width: 42, height: 32, rx: 4, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, cSoft);
  E('ellipse', { cx: -10, cy: -42, rx: 11, ry: 15, fill: '#FEF3C7', stroke: '#15803D', 'stroke-width': 2.5 }, cSoft);
  T(gSafe, 30, 30, 'IMPACT FORCE:', { size: 16, weight: 800, fill: '#56D69B' });
  const barGood = E('rect', { x: 30, y: 46, width: 24, height: 34, rx: 7, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2 }, gSafe);
  T(gSafe, 66, 70, '4 N (10× LOWER!) ✓', { size: 20, weight: 800, fill: '#56D69B' });

  // Stamped key banner at bottom
  const safeStamp = chip(gSafe, 'SAME Δp, LONGER TIME t → LOWER FORCE!', { size: 24, fill: '#14532D', stroke: '#FFE45C', sw: 3.5, color: '#FFE45C' });
  tr(safeStamp, 0, 174);

  // 6. 3-mark Edexcel wording card
  const cExam = sci11Card(d.fg,
    '**3-MARK EDEXCEL ANSWER (CRUMPLE ZONES, AIRBAGS, SEATBELTS):**\n1. Passenger undergoes the **SAME change in momentum (Δp)**.\n2. Safety feature **INCREASES the collision time (Δt)**.\n3. By **F = Δp ÷ Δt**, this **DECREASES rate of change of momentum / force F**.\n✗ NEVER write "absorbs" or "reduces momentum"!',
    { w: 725, size: 22, tab: '3-MARK TEMPLATE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('trolley') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('recoil') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('rate') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('safety') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('exam') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cDef, at('def') + 0.05, end('def') + 0.2, 780, 385);
  d.pop(gTrol, at('trolley') + 0.05, end('trolley') + 0.2, 780, 385);
  d.pop(gRec, at('recoil') + 0.05, end('recoil') + 0.2, 780, 385);
  d.pop(sRate, at('rate') + 0.05, end('rate') + 0.2, 780, 385);
  d.pop(gSafe, at('safety') + 0.05, end('safety') + 0.2, 780, 385);
  d.pop(cExam, at('exam') + 0.05, end('exam') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('trolley') && t <= end('trolley') + 0.3) {
      const f = P(t, at('trolley') + 0.3, Math.max(2.2, end('trolley') - at('trolley') - 0.8), linear);
      if (f < 0.45) {
        const u = f / 0.45;
        tr(trA, lerp(-240, -68, u), -18);
        tr(trB, 32, -18);
        op(combLbl, 0);
        setText(vALbl, '4 m/s →'); setText(vBLbl, '0 m/s');
      } else {
        const u = (f - 0.45) / 0.55;
        const shift = lerp(0, 145, u);
        tr(trA, -68 + shift, -18);
        tr(trB, 32 + shift, -18);
        op(combLbl, P(t, mid('trolley', 0.48), 0.3, pop));
        setText(vALbl, '1.6 m/s →'); setText(vBLbl, '1.6 m/s →');
      }
      sTrol.step(1 + f * 1.8);
    }
    if (t >= at('recoil') && t <= end('recoil') + 0.3) {
      const f = P(t, at('recoil') + 0.4, Math.max(2.0, end('recoil') - at('recoil') - 0.8), easeOut);
      tr(skG, lerp(-20, -108, f), -18);
      tr(ballG, lerp(36, 265, f), -18);
      op(skVel, f > 0.15 ? 1 : 0);
      op(ballVel, f > 0.15 ? 1 : 0);
      sRec.step(1 + f * 2.5);
    }
    if (t >= at('rate') && t <= end('rate') + 0.3) {
      const f = clamp((t - at('rate')) / Math.max(0.1, end('rate') - at('rate')));
      sRate.step(1 + f * 3.6);
    }
    if (t >= at('safety') && t <= end('safety') + 0.3) {
      const fSteel = P(t, at('safety') + 0.35, 0.9, linear);
      tr(cSteel, lerp(-260, -78, fSteel), -24);
      op(crackL, fSteel >= 0.98 ? 1 : 0);
      attr(barBad, 'width', Math.max(8, 190 * P(t, mid('safety', 0.32), 0.35, easeOut)));

      const fSoft = P(t, mid('safety', 0.42), 1.4, easeOut);
      const sx = lerp(-260, -82, fSoft);
      tr(cSoft, sx, 102);
      const crush = clamp((fSoft - 0.55) / 0.45);
      attr(crumpleNose, 'width', lerp(42, 16, crush));
      attr(barGood, 'width', Math.max(6, 24 * P(t, mid('safety', 0.55), 0.45, easeOut)));
      op(safeStamp, P(t, mid('safety', 0.58), 0.35, pop));
    }
  };
});
