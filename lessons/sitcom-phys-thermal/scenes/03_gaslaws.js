/* Scene 3: Gas pressure wall-collision chain, Boyle's Law graphs + SHOWPIECE Animated Piston
   Wall-Collision Counter (p₁V₁ = p₂V₂, constant T = same speed, more frequent hits), worked Boyle's
   calculation, and SHOWPIECE Pressure Law p vs T(K) Straight Line through Origin 0 K + heated
   rigid can (27 °C -> 327 °C = 300 K -> 600 K -> 2.0 × 10⁵ Pa). */
scene('gaslaws', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Gas Pressure = Wall Collisions Chamber
  const gWalls = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gWalls);
  T(gWalls, 0, -168, 'GAS PRESSURE = WALL COLLISIONS (P = F ÷ A)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -115, width: 290, height: 230, rx: 10, fill: '#07131E', stroke: '#A78BFA', 'stroke-width': 5 }, gWalls);
  const wallBox = particleBox(gWalls, 276, 216, { n: 14, r: 8, color: '#A78BFA', dark: '#5B21B6', box: false, state: 'gas', seed: 61 });
  tr(wallBox, -308, -108);
  const hitFlash = E('rect', { x: -315, y: -115, width: 290, height: 230, rx: 10, fill: 'none', stroke: '#FFE45C', 'stroke-width': 7 }, gWalls);
  T(gWalls, 165, -72, '**Particle Chain:**', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(gWalls, 14, -28, '1. Molecules move **rapidly &**\n   **randomly** in all directions\n2. **Collide with walls** →\n   change momentum, exert F\n3. Billions of hits/s over wall\n   area A → steady **P = F ÷ A**', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 27 });
  const cNoWt = chip(gWalls, '✗ NEVER say "weight of the gas"!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(cNoWt, 0, 164);

  // 2. Boyle's Law Dual Graphs (p vs V hyperbola AND p vs 1/V straight line)
  const gBG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gBG);
  T(gBG, 0, -174, "BOYLE'S LAW (FIXED MASS, CONSTANT T):  p₁V₁ = p₂V₂", { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left graph: p vs V hyperbola
  E('line', { x1: -295, y1: -110, x2: -295, y2: 88, stroke: '#CBD5E1', 'stroke-width': 3 }, gBG);
  E('line', { x1: -295, y1: 88, x2: -45, y2: 88, stroke: '#CBD5E1', 'stroke-width': 3 }, gBG);
  T(gBG, -310, -104, 'p', { size: 20, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gBG, -45, 114, 'V', { size: 20, weight: 800, anchor: 'end', fill: '#38BDF8' });
  E('path', { d: 'M-270,-96 L-268,-82.4 L-265,-65.3 L-261,-47.3 L-256,-29.9 L-250,-14.2 L-243,-0.5 L-234,12.6 L-223,24.1 L-209,34.5 L-191,43.8 L-169,51.5 L-140,58.3 L-105,63.8 L-58,68.6', fill: 'none', stroke: '#F5B731', 'stroke-width': 5, 'stroke-linecap': 'round' }, gBG);
  T(gBG, -170, -80, 'pV = constant\n(curved hyperbola)', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB, lh: 22 });
  // Right graph: p vs 1/V straight line through origin
  E('line', { x1: 60, y1: -110, x2: 60, y2: 88, stroke: '#CBD5E1', 'stroke-width': 3 }, gBG);
  E('line', { x1: 60, y1: 88, x2: 310, y2: 88, stroke: '#CBD5E1', 'stroke-width': 3 }, gBG);
  T(gBG, 46, -104, 'p', { size: 20, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gBG, 310, 114, '1 / V', { size: 20, weight: 800, anchor: 'end', fill: '#56D69B' });
  const lineInv = E('line', { x1: 60, y1: 88, x2: 288, y2: -96, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, gBG);
  E('circle', { cx: 60, cy: 88, r: 6, fill: '#56D69B' }, gBG);
  T(gBG, 185, -80, 'p ∝ 1/V\n(straight via origin)', { size: 17, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB, lh: 22 });
  T(gBG, 0, 168, 'Compress **slowly** so heat escapes and temperature stays constant!', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE: Animated Piston Boyle's Law Wall-Collision Counter
  const gPiston = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI11.accent, 'stroke-width': 4 }, gPiston);
  T(gPiston, 0, -180, "ANIMATED PISTON — BOYLE'S LAW WALL-COLLISION COUNTER", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cylinder outer shell
  E('rect', { x: -318, y: -115, width: 410, height: 180, rx: 10, fill: '#07131E', stroke: '#CFE7F5', 'stroke-width': 5 }, gPiston);
  // Animated plunger head + rod
  const plunger = G(gPiston);
  E('rect', { x: 0, y: -112, width: 22, height: 174, rx: 4, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2.5 }, plunger);
  E('rect', { x: 22, y: -36, width: 195, height: 22, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, plunger);
  // Gas particles bouncing inside shrinking chamber [-308 .. pistonX-10]
  const pMols = [];
  const rrP = rng(73);
  for (let i = 0; i < 12; i++) {
    pMols.push({
      el: E('circle', { r: 7.5, fill: ball('#38BDF8', '#0284C7') }, gPiston),
      u: rrP(), v: rrP(), vx: (rrP() > 0.5 ? 1 : -1) * (0.45 + rrP() * 0.35), vy: (rrP() > 0.5 ? 1 : -1) * (0.45 + rrP() * 0.35)
    });
  }
  const wallGlow = E('line', { x1: -318, y1: -112, x2: -318, y2: 62, stroke: '#FFE45C', 'stroke-width': 8 }, gPiston);
  // Live Wall-Collision Counter & Readout on right
  E('rect', { x: 118, y: -118, width: 215, height: 184, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, gPiston);
  T(gPiston, 225, -86, 'WALL HITS / SEC', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const hitRead = T(gPiston, 225, -36, '1.0×', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const volRead = T(gPiston, 225, 8, 'V = 0.30 m³', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  const pRead = T(gPiston, 225, 42, 'p = 2.0 × 10⁵ Pa', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const cSameSp = chip(gPiston, 'CONSTANT T → SAME AVERAGE SPEED (molecules NEVER speed up!)', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(cSameSp, 0, 114);
  T(gPiston, 0, 172, 'Smaller volume → shorter path → **MORE FREQUENT** wall collisions → higher p!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Boyle's Law Worked Example Steps
  const sBoyle = sci11Steps(d.fg, "WORKED EXAMPLE: BOYLE'S LAW (CONSTANT T)", [
    ['GIVEN', 'p₁ = **2.0 × 10⁵ Pa**, V₁ = **0.30 m³**, V₂ = **0.10 m³**'],
    ['FORMULA', '**p₁V₁ = p₂V₂**   (constant temperature)'],
    ['COMPUTE', '(2.0 × 10⁵)(0.30) = **6.0 × 10⁴** = p₂ × 0.10'],
    ['ANSWER', 'p₂ = 6.0 × 10⁴ ÷ 0.10 = **6.0 × 10⁵ Pa** (3× p!)'],
  ], { w: 730, stroke: SCI11.sky });

  // 5. SHOWPIECE: Pressure Law p vs T(K) Straight Line Through Origin 0 K
  const gPLaw = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.97)', stroke: SCI11.gold, 'stroke-width': 4 }, gPLaw);
  T(gPLaw, 0, -184, 'PRESSURE LAW (CONSTANT V):  p₁ ÷ T₁ = p₂ ÷ T₂  IN KELVIN!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes: origin 0 K at (-265, 92); 0 C = 273 K at (-45, 92); 600 K at (240, 92)
  E('line', { x1: -265, y1: -120, x2: -265, y2: 92, stroke: '#56D69B', 'stroke-width': 4 }, gPLaw);
  E('line', { x1: -265, y1: 92, x2: 295, y2: 92, stroke: '#CBD5E1', 'stroke-width': 4 }, gPLaw);
  // Dashed Celsius 0 °C vertical axis
  E('line', { x1: -45, y1: -115, x2: -45, y2: 92, stroke: '#FF6B6B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, gPLaw);
  T(gPLaw, -45, 118, '0 °C (273 K)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gPLaw, -265, 118, '0 K (−273 °C)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gPLaw, -280, -110, 'p', { size: 22, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(gPLaw, 295, 118, 'T (Kelvin)', { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Straight line from (0 K, 0 Pa) through (300 K, 1e5) to (600 K, 2e5)
  const pLine = E('line', { x1: -265, y1: 92, x2: 240, y2: -102, stroke: '#FFE45C', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, gPLaw);
  E('circle', { cx: -265, cy: 92, r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gPLaw);
  // Mark 300 K and 600 K points
  E('circle', { cx: -12, cy: -5, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, gPLaw);
  T(gPLaw, -6, 18, '(300 K, 1.0×10⁵ Pa)', { size: 16, weight: 800, fill: '#7DD3FC', font: FB });
  E('circle', { cx: 240, cy: -102, r: 7, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 2 }, gPLaw);
  T(gPLaw, 232, -116, '(600 K, 2.0×10⁵ Pa)', { size: 16, weight: 800, anchor: 'end', fill: '#FDA4AF', font: FB });
  T(gPLaw, 0, 162, '**p ∝ T(K)**: straight line through **ORIGIN 0 K** (Celsius misses zero!)', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 6. Heating at Constant Volume Particle Animation (More Frequently AND Harder!)
  const gHeatGas = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FB7185', 'stroke-width': 4 }, gHeatGas);
  T(gHeatGas, 0, -168, 'HEATING A RIGID CONTAINER — FASTER, OFTENER & HARDER!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -310, y: -110, width: 280, height: 220, rx: 10, fill: '#1A0B0E', stroke: '#FB7185', 'stroke-width': 5 }, gHeatGas);
  const hotBox = particleBox(gHeatGas, 266, 206, { n: 14, r: 8, color: '#FB7185', dark: '#BE123C', box: false, state: 'gas', seed: 84 });
  tr(hotBox, -303, -103);
  const hWaves = heatWaves(gHeatGas, { n: 4, h: 48, spacing: 36, color: '#FF8A3D' });
  tr(hWaves, -170, 148);
  T(gHeatGas, 165, -72, '**4-Mark Particle Chain:**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(gHeatGas, 10, -24, '1. Higher **Kelvin T** → higher\n   **average KE & speed**\n2. Molecules hit walls\n   **MORE FREQUENTLY**\n3. AND **HARDER** (bigger F)\n4. Constant area → **higher P**!', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 27 });

  // 7. Pressure Law Worked Example Steps
  const sPLaw = sci11Steps(d.fg, 'WORKED EXAMPLE: PRESSURE LAW (KELVIN FIRST!)', [
    ['CONVERT', '27 °C = **300 K**   ·   327 °C = **600 K**  (+273!)'],
    ['FORMULA', '**p₁ ÷ T₁ = p₂ ÷ T₂**  (constant volume)'],
    ['SUBST', 'p₂ = (1.0 × 10⁵) × 600 ÷ 300'],
    ['ANSWER', 'p₂ = **2.0 × 10⁵ Pa**  (double K → double p!)'],
  ], { w: 730, stroke: SCI11.gold });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('boyle') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('boylewhy') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('boyleex') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('plaw') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('plaw_why') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('plaw_ex') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gWalls, at('walls') + 0.05, end('walls') + 0.2, 780, 385);
  d.pop(gBG, at('boyle') + 0.05, end('boyle') + 0.2, 780, 385);
  d.pop(gPiston, at('boylewhy') + 0.05, end('boylewhy') + 0.2, 780, 385);
  d.pop(sBoyle, at('boyleex') + 0.05, end('boyleex') + 0.2, 780, 385);
  d.pop(gPLaw, at('plaw') + 0.05, end('plaw') + 0.2, 780, 385);
  d.pop(gHeatGas, at('plaw_why') + 0.05, end('plaw_why') + 0.2, 785, 385);
  d.pop(sPLaw, at('plaw_ex') + 0.05, end('plaw_ex') + 0.3, 780, 385);

  const bounce = (u, a, b) => { const L = Math.max(20, b - a), m = ((u - a) % (2 * L) + 2 * L) % (2 * L); return a + (m < L ? m : 2 * L - m); };

  return t => {
    d.upd(t);
    if (t >= at('walls') && t <= end('walls') + 0.3) {
      wallBox.set('gas', t, 0.7);
      op(hitFlash, 0.15 + 0.45 * wave(t, 0.45));
    }
    if (t >= at('boylewhy') && t <= end('boylewhy') + 0.3) {
      const sq = P(t, mid('boylewhy', 0.25), 2.2, ease);
      const px = lerp(55, -180, sq);
      tr(plunger, px, 0);
      const rightEdge = px - 10;
      pMols.forEach(m => {
        const cx = bounce(-306 + m.u * 350 + m.vx * t * 145, -306, rightEdge);
        const cy = bounce(-104 + m.v * 158 + m.vy * t * 145, -104, 54);
        attr(m.el, 'cx', cx); attr(m.el, 'cy', cy);
      });
      const mult = lerp(1.0, 3.0, sq);
      setText(hitRead, mult.toFixed(1) + '×');
      setText(volRead, 'V = ' + (0.30 / mult).toFixed(2) + ' m³');
      setText(pRead, 'p = ' + (2.0 * mult).toFixed(1) + ' × 10⁵ Pa');
      op(wallGlow, 0.25 + 0.65 * wave(t, 0.45 / mult));
    }
    if (t >= at('boyleex') && t <= end('boyleex') + 0.3) {
      const f = clamp((t - at('boyleex')) / Math.max(0.1, end('boyleex') - at('boyleex')));
      sBoyle.step(1 + f * 3.6);
    }
    if (t >= at('plaw_why') && t <= end('plaw_why') + 0.3) {
      hotBox.set('gas', t, 1.0);
      hWaves.upd(t);
    }
    if (t >= at('plaw_ex') && t <= end('plaw_ex') + 0.3) {
      const f = clamp((t - at('plaw_ex')) / Math.max(0.1, end('plaw_ex') - at('plaw_ex')));
      sPLaw.step(1 + f * 3.6);
    }
  };
});
