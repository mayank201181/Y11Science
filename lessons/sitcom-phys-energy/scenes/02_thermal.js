/* Scene 2: Conduction, convection & radiation.
   Conduction Metal Lattice + Free Electrons -> Convection Current Loop in Fluid ->
   DUAL RED-PEN STAMPS ("PARTICLES NEVER EXPAND!" & "WARM FLUID RISES, NOT 'HEAT'!") ->
   Infrared Radiation Across a Vacuum -> Matte Black vs Shiny Silver Comparison ->
   Fair IR Absorption Can Practical -> SHOWPIECE: Vacuum-Flask & Loft Insulation 3-Defences Blueprint. */
scene('thermal', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. Conduction: Metal Rod Lattice + Free Electrons ('cond')
  const condPanel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FF8A3D', 'stroke-width': 4 }, condPanel);
  T(condPanel, 0, -170, 'CONDUCTION — VIBRATING LATTICE + FREE ELECTRONS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Heated rod container
  E('rect', { x: -310, y: -118, width: 620, height: 146, rx: 16, fill: 'rgba(51,65,85,0.65)', stroke: '#94A3B8', 'stroke-width': 3 }, condPanel);
  // Hot left glow
  E('circle', { cx: -295, cy: -45, r: 85, fill: glow('#FF6B5C'), opacity: 0.75 }, condPanel);
  T(condPanel, -255, -130, 'HOT END', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B5C' });
  T(condPanel, 255, -130, 'COOL END', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const ions = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 9; col++) {
      const x0 = -268 + col * 67, y0 = -76 + row * 62;
      const hotFrac = 1 - col / 8;
      const fillCol = col < 3 ? '#FF6B5C' : col < 6 ? '#F5B731' : '#38BDF8';
      const c = E('circle', { cx: x0, cy: y0, r: 17, fill: ball(fillCol, '#1E293B'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, condPanel);
      ions.push({ c, x0, y0, hotFrac, ph: col * 1.1 + row * 2.3 });
    }
  }
  // Free electrons zipping left -> right
  const elecs = [];
  for (let i = 0; i < 6; i++) {
    const e = E('circle', { r: 6.5, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 1.5 }, condPanel);
    elecs.push({ e, y0: -92 + (i % 3) * 46, ph: i / 6 });
  }
  E('rect', { x: -322, y: 52, width: 306, height: 128, rx: 14, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 2.5 }, condPanel);
  T(condPanel, -169, 86, 'METALS = BEST CONDUCTORS', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(condPanel, -169, 116, 'Lattice vibrations +', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(condPanel, -169, 142, 'fast free electrons!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 16, y: 52, width: 306, height: 128, rx: 14, fill: 'rgba(12,74,110,0.45)', stroke: '#38BDF8', 'stroke-width': 2.5 }, condPanel);
  T(condPanel, 169, 86, 'INSULATORS (POOR)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(condPanel, 169, 116, 'Non-metals, glass, plastic', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(condPanel, 169, 142, '& TRAPPED AIR (no free e⁻)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Convection Current Loop in Fluid ('conv')
  const convPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, convPanel);
  T(convPanel, 0, -178, 'CONVECTION CURRENT — FLUIDS ONLY (LIQUIDS & GASES)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Heated tank on left
  E('rect', { x: -326, y: -136, width: 320, height: 268, rx: 16, fill: 'rgba(14,116,144,0.32)', stroke: '#CFE7F5', 'stroke-width': 3.5 }, convPanel);
  // Flame under left bottom
  E('ellipse', { cx: -278, cy: 146, rx: 46, ry: 15, fill: '#FF6B5C', opacity: 0.85 }, convPanel);
  T(convPanel, -278, 174, 'HEAT SOURCE', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  // Circulation arrows cleanly along tank outer walls
  arrow(convPanel, -296, 92, -296, -96, { color: '#FF6B5C', width: 5.5 });
  arrow(convPanel, -274, -108, -60, -108, { color: '#F5B731', width: 4.5 });
  arrow(convPanel, -38, -92, -38, 92, { color: '#38BDF8', width: 5.5 });
  arrow(convPanel, -60, 106, -274, 106, { color: '#38BDF8', width: 4.5 });
  // Text cleanly inside tank away from arrows!
  T(convPanel, -222, -16, 'WARM', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(convPanel, -222, 6, 'LESS DENSE', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(convPanel, -222, 26, 'RISES ▲', { size: 14, weight: 800, anchor: 'middle', fill: '#FF6B5C' });
  T(convPanel, -112, -16, 'COOL', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(convPanel, -112, 6, 'DENSER', { size: 13.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(convPanel, -112, 26, 'SINKS ▼', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Animated fluid tracer dots moving around outer loop
  const loopPts = [[-296, 100], [-296, -106], [-38, -106], [-38, 100]];
  const loopDots = [];
  for (let i = 0; i < 8; i++) loopDots.push(E('circle', { r: 7, fill: '#FFE45C', stroke: '#0C1826', 'stroke-width': 2 }, convPanel));
  // 4-step chain on right
  const cSteps = [
    ['1. Particles move', 'faster & further apart', '#FF8A3D'],
    ['2. Bulk fluid expands', '(same molecule size!)', '#F5B731'],
    ['3. Becomes LESS DENSE', 'warm fluid rises ▲', '#FF6B5C'],
    ['4. Cool denser fluid', 'sinks → current loop', '#38BDF8'],
  ];
  cSteps.forEach(([h, b, col], i) => {
    const y = -104 + i * 74;
    E('rect', { x: 12, y: y - 28, width: 318, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, convPanel);
    T(convPanel, 28, y - 4, h, { size: 17, weight: 800, fill: col });
    T(convPanel, 28, y + 20, b, { size: 15.5, weight: 600, fill: '#F8FAFC', font: FB });
  });

  // 3. Dual Red-Pen Warning Stamps ('convstamp')
  const banPanel = G(d.fg);
  E('rect', { x: -358, y: -215, width: 716, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, banPanel);
  T(banPanel, 0, -168, 'EDEXCEL 4PH1 CONVECTION RED-PEN BANS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -132, width: 652, height: 118, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, banPanel);
  T(banPanel, -300, -90, '✗ "Water particles expand and float up"', { size: 21, weight: 800, fill: '#FCA5A5' });
  T(banPanel, -300, -52, '✓ Molecules move faster & further apart → BULK FLUID expands!', { size: 18, weight: 700, fill: '#56D69B', font: FB });
  E('rect', { x: -326, y: 8, width: 652, height: 118, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, banPanel);
  T(banPanel, -300, 50, '✗ "Heat rises to the top of the room"', { size: 21, weight: 800, fill: '#FCA5A5' });
  T(banPanel, -300, 88, '✓ WARM, LESS-DENSE FLUID RISES; cool denser fluid sinks!', { size: 18, weight: 700, fill: '#56D69B', font: FB });
  const banStamp1 = chip(banPanel, 'PARTICLES NEVER EXPAND!', { size: 17.5, fill: '#B91C1C', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(banStamp1, -168, 168);
  const banStamp2 = chip(banPanel, 'WARM FLUID RISES, NOT "HEAT"!', { size: 17.5, fill: '#B91C1C', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(banStamp2, 164, 168);

  // 4. Infrared Radiation across Vacuum ('ir')
  const irPanel = G(d.fg);
  E('rect', { x: -358, y: -200, width: 716, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, irPanel);
  T(irPanel, 0, -154, 'INFRARED (IR) RADIATION — ELECTROMAGNETIC WAVES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Deep space vacuum band
  E('rect', { x: -326, y: -118, width: 652, height: 198, rx: 16, fill: '#020617', stroke: '#334155', 'stroke-width': 2.5 }, irPanel);
  const irSun = sun(irPanel, 36); tr(irSun, -246, -24);
  const irWave1 = sineWave(irPanel, { w: 332, amp: 13, wl: 68, color: '#FF6B5C', width: 4 }); tr(irWave1, -172, -52);
  const irWave2 = sineWave(irPanel, { w: 332, amp: 13, wl: 68, color: '#FF8A3D', width: 4 }); tr(irWave2, -172, -22);
  const irWave3 = sineWave(irPanel, { w: 332, amp: 13, wl: 68, color: '#F5B731', width: 4 }); tr(irWave3, -172, 8);
  // Earth
  E('circle', { cx: 238, cy: -24, r: 40, fill: ball('#38BDF8', '#1D4ED8'), stroke: '#93C5FD', 'stroke-width': 2.5 }, irPanel);
  E('path', { d: 'M218,-42 Q234,-28 222,-12 Q242,-6 252,-24 Q246,-40 218,-42 Z', fill: '#22C55E', opacity: 0.85 }, irPanel);
  T(irPanel, 0, -88, 'EMPTY SPACE  =  VACUUM  (ZERO PARTICLES)', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(irPanel, 238, 60, 'Earth', { size: 16, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(irPanel, -246, 60, 'Sun', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const irChip = chip(irPanel, 'ONLY THERMAL TRANSFER THAT WORKS IN A VACUUM!', { size: 19, fill: '#7C2D12', stroke: '#FF8A3D', sw: 2.5, color: '#FFFFFF' });
  tr(irChip, 0, 134);

  // 5. Matte Black vs Shiny Silver ('surface')
  const surfComp = sci11Compare(d.fg,
    { title: 'MATTE BLACK', col: '#FF6B6B', body: '**BEST EMITTER** of IR\n**BEST ABSORBER** of IR\nWorst reflector\n\nRohan\'s matte-black boba mug cools fastest!' },
    { title: 'SHINY SILVER', col: '#56D69B', body: '**WORST EMITTER** of IR\n**WORST ABSORBER** of IR\n**BEST REFLECTOR** of IR\n\nKeeps hot drinks hot & reflects heat back!' },
    { w: 720 });

  // 6. Fair IR Absorption Test ('fairtest')
  const fairPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, fairPanel);
  T(fairPanel, 0, -178, 'FAIR IR ABSORPTION TEST — MATTE BLACK vs SHINY CAN', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Matte Black Can
  E('rect', { x: -292, y: -76, width: 108, height: 146, rx: 10, fill: '#18181B', stroke: '#71717A', 'stroke-width': 3 }, fairPanel);
  E('rect', { x: -298, y: -88, width: 120, height: 14, rx: 5, fill: '#F5B731', stroke: '#0C1826', 'stroke-width': 2 }, fairPanel);
  const thBlack = thermometer(fairPanel, 108, '#EF4444'); tr(thBlack, -238, 12);
  T(fairPanel, -238, 96, 'MATTE BLACK', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(fairPanel, -238, 118, 'Larger ΔT ▲', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Centre: Radiant Heater
  E('rect', { x: -46, y: -96, width: 92, height: 166, rx: 14, fill: '#7F1D1D', stroke: '#FF8A3D', 'stroke-width': 3.5 }, fairPanel);
  E('circle', { cx: 0, cy: -14, r: 62, fill: glow('#FF6B5C'), opacity: 0.7 }, fairPanel);
  for (let i = 0; i < 4; i++) E('line', { x1: -26, y1: -64 + i * 32, x2: 26, y2: -64 + i * 32, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, fairPanel);
  T(fairPanel, 0, 96, 'RADIANT HEATER', { size: 15, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  // Equal distance markers
  arrow(fairPanel, -52, -16, -176, -16, { color: '#FFE45C', width: 3.5 });
  arrow(fairPanel, 52, -16, 176, -16, { color: '#FFE45C', width: 3.5 });
  T(fairPanel, -114, -28, 'same d', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fairPanel, 114, -28, 'same d', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right: Shiny Silver Can
  E('rect', { x: 184, y: -76, width: 108, height: 146, rx: 10, fill: linGrad('#E2E8F0', '#94A3B8', false), stroke: '#FFFFFF', 'stroke-width': 3 }, fairPanel);
  E('rect', { x: 178, y: -88, width: 120, height: 14, rx: 5, fill: '#F5B731', stroke: '#0C1826', 'stroke-width': 2 }, fairPanel);
  const thSilver = thermometer(fairPanel, 108, '#38BDF8'); tr(thSilver, 238, 12);
  T(fairPanel, 238, 96, 'SHINY SILVER', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(fairPanel, 238, 118, 'Smaller ΔT', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Controls footer
  const ctrlChip = chip(fairPanel, 'CONTROLS: Equal water mass · Same start T · Same d · Insulated lids!', { size: 15.5, fill: '#0F2433', stroke: SCI11.accent, sw: 2.5, color: '#FFFFFF' });
  tr(ctrlChip, 0, 174);

  // 7. SHOWPIECE: Vacuum-Flask & Loft Insulation 3-Defences Blueprint ('flask')
  const flaskPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, flaskPanel);
  T(flaskPanel, 0, -196, '3-DEFENCES BLUEPRINT: VACUUM FLASK & LOFT INSULATION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Cutaway Vacuum Flask on left (centred around x = -195, y = -18)
  const fl = G(flaskPanel); tr(fl, -195, -18);
  // Outer casing
  E('rect', { x: -86, y: -112, width: 172, height: 214, rx: 22, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3.5 }, fl);
  // Vacuum gap (dark space)
  E('rect', { x: -72, y: -96, width: 144, height: 184, rx: 16, fill: '#020617', stroke: '#E2E8F0', 'stroke-width': 3 }, fl);
  // Silvered inner bottle
  E('rect', { x: -50, y: -80, width: 100, height: 148, rx: 12, fill: linGrad('#E2E8F0', '#94A3B8', false), stroke: '#FFFFFF', 'stroke-width': 3 }, fl);
  // Hot liquid inside
  E('rect', { x: -42, y: -32, width: 84, height: 92, rx: 8, fill: '#F97316', opacity: 0.9 }, fl);
  T(fl, 0, 18, 'HOT TEA', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Plastic stopper/lid
  E('rect', { x: -56, y: -130, width: 112, height: 28, rx: 8, fill: '#2DD4BF', stroke: '#0F172A', 'stroke-width': 3 }, fl);
  T(fl, 0, -111, 'PLASTIC LID', { size: 13, weight: 800, anchor: 'middle', fill: '#0C1826' });
  // Bouncing IR arrow on silver wall
  E('path', { d: 'M-22,-54 L-48,-40 L-22,-26', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-linecap': 'round' }, fl);

  // 3 labelled callout cards on right
  const fDef = [
    ['1. PLASTIC LID / STOPPER', 'Insulator + blocks convection & evaporation', '#2DD4BF'],
    ['2. VACUUM GAP (NO PARTICLES)', 'Stops CONDUCTION & CONVECTION (NOT IR!)', '#38BDF8'],
    ['3. SILVERED INNER WALLS', 'Low emissivity · reflects INFRARED back!', '#F5B731'],
  ];
  const fCards = fDef.map(([h, b, col], i) => {
    const cg = G(flaskPanel); tr(cg, 140, -118 + i * 86);
    E('rect', { x: -188, y: -34, width: 376, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, -172, -6, h, { size: 16.5, weight: 800, fill: col });
    T(cg, -172, 20, b, { size: 15, weight: 700, fill: '#F8FAFC', font: FB });
    return cg;
  });

  // Loft Insulation Banner at bottom
  const loftBox = G(flaskPanel);
  E('rect', { x: -332, y: 120, width: 664, height: 92, rx: 14, fill: 'rgba(20,83,45,0.52)', stroke: '#56D69B', 'stroke-width': 3 }, loftBox);
  T(loftBox, 0, 150, 'LOFT INSULATION HOOK (EDEXCEL 4.6–4.10):', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(loftBox, 0, 180, 'Fibreglass traps air (stops conduction & convection) · Shiny foil reflects IR!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('conv') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('convstamp') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ir') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('surface') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('fairtest') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('flask') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.98, mood: 'smug' } } });

  d.shake(at('convstamp') + 0.12, 8);

  d.pop(condPanel, at('cond') + 0.05, end('cond') + 0.2, 780, 375);
  d.pop(convPanel, at('conv') + 0.05, end('conv') + 0.2, 780, 378);
  d.pop(banPanel, at('convstamp') + 0.05, end('convstamp') + 0.2, 785, 375);
  d.pop(irPanel, at('ir') + 0.05, end('ir') + 0.2, 780, 375);
  d.pop(surfComp, at('surface') + 0.06, end('surface') + 0.2, 785, 375);
  d.pop(fairPanel, at('fairtest') + 0.05, end('fairtest') + 0.2, 780, 378);
  d.pop(flaskPanel, at('flask') + 0.05, end('flask') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('cond') - 0.05 && t <= end('cond') + 0.3) {
      ions.forEach(ion => {
        const amp = 1.5 + 8.5 * ion.hotFrac;
        attr(ion.c, 'cx', ion.x0 + Math.sin(t * 22 + ion.ph) * amp);
        attr(ion.c, 'cy', ion.y0 + Math.cos(t * 26 + ion.ph) * amp);
      });
      elecs.forEach(el => {
        const p = (t * 0.45 + el.ph) % 1;
        attr(el.e, 'cx', lerp(-285, 285, p));
        attr(el.e, 'cy', el.y0 + Math.sin(p * TAU * 3) * 14);
      });
    }
    if (t >= at('conv') - 0.05 && t <= end('conv') + 0.3) {
      loopDots.forEach((dot, i) => {
        const p = ((t * 0.32 + i / loopDots.length) % 1) * 4;
        const seg = Math.floor(p) % 4, frac = p - Math.floor(p);
        const a = loopPts[seg], b = loopPts[(seg + 1) % 4];
        attr(dot, 'cx', lerp(a[0], b[0], frac));
        attr(dot, 'cy', lerp(a[1], b[1], frac));
        dot.setAttribute('fill', seg === 0 ? '#FF6B5C' : seg === 2 ? '#38BDF8' : '#FFE45C');
      });
    }
    if (t >= at('convstamp') && t <= end('convstamp') + 0.3) {
      op(banStamp1, P(t, mid('convstamp', 0.25), 0.35, pop));
      op(banStamp2, P(t, mid('convstamp', 0.62), 0.35, pop));
    }
    if (t >= at('ir') - 0.05 && t <= end('ir') + 0.3) {
      irSun.upd(t);
      irWave1.set({ phase: t * 1.4 });
      irWave2.set({ phase: t * 1.4 + 0.3 });
      irWave3.set({ phase: t * 1.4 + 0.6 });
    }
    if (t >= at('fairtest') - 0.05 && t <= end('fairtest') + 0.3) {
      const p = P(t, at('fairtest') + 0.4, 3.2, easeOut);
      thBlack.set(0.24 + 0.68 * p);
      thSilver.set(0.24 + 0.24 * p);
    }
    if (t >= at('flask') && t <= end('flask') + 0.35) {
      fCards.forEach((c, i) => op(c, P(t, at('flask') + 0.25 + i * 1.4, 0.45, pop)));
      op(loftBox, P(t, mid('flask', 0.56), 0.45, pop));
    }
  };
});
