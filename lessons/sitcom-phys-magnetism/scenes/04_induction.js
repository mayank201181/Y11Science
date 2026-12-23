/* Scene 4: Induction, Lenz's law & AC generator. Cutting magnetic field lines -> e.m.f., Rohan's stationary magnet,
   Bespoke animated Moving Magnet Inducing Coil + Centre-Zero Galvanometer stamping 'STATIONARY MAGNET = ZERO VOLTAGE!',
   3 factors boosting induced e.m.f., Lenz's Law (Energy Conservation) + FLHR vs FRHR table,
   Bespoke animated AC Generator with Slip Rings & Live Sinusoidal Wave Trace, and Loudspeaker vs Microphone duel. */
scene('induction', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Conductor Cutting Magnetic Field Lines -> Induced e.m.f.
  const gWhat = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gWhat);
  T(gWhat, 0, -182, 'ELECTROMAGNETIC INDUCTION — CUTTING FIELD LINES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -316, y: -116, width: 62, height: 184, rx: 10, fill: '#E8424F' }, gWhat);
  T(gWhat, -285, -14, 'N', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 254, y: -116, width: 62, height: 184, rx: 10, fill: '#3B82F6' }, gWhat);
  T(gWhat, 285, -14, 'S', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [-82, -46, -10, 26, 62].forEach(yy => arrow(gWhat, -248, yy, 248, yy, { color: '#34D399', width: 3.5, head: 10 }));
  const cutWire = G(gWhat);
  E('rect', { x: -118, y: -10, width: 236, height: 20, rx: 10, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 3 }, cutWire);
  T(cutWire, 0, 5, 'CONDUCTOR', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const emfPill = chip(gWhat, '⚡ INDUCED VOLTAGE (e.m.f.)!', { size: 22, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFE45C' });
  tr(emfPill, 0, 128);
  T(gWhat, 0, 186, 'Cut field lines OR change flux → **induces e.m.f.** (current in closed circuit)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 2. Rohan's 10,000-Turn Stationary Magnet Coil Question
  const gZeroQ = sci11Card(d.fg,
    '**ROHAN\'S QUESTION:**\nA massive neodymium magnet sits **completely stationary** inside a **10,000-turn** coil.\nWhat voltage does the meter read?',
    { w: 690, size: 26, tab: 'EXAM TRAP', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 3. Bespoke Animated Moving Magnet Inducing Coil + Galvanometer + Red Stamp!
  const gGalv = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gGalv);
  T(gGalv, 0, -186, 'MOVING MAGNET IN COIL — LIVE GALVANOMETER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Coil on left-centre
  E('rect', { x: -158, y: -88, width: 176, height: 84, rx: 12, fill: 'rgba(245,158,11,0.12)', stroke: '#F59E0B', 'stroke-width': 4 }, gGalv);
  for (let i = 0; i < 8; i++) E('line', { x1: -140 + i * 20, y1: -88, x2: -140 + i * 20, y2: -4, stroke: '#F59E0B', 'stroke-width': 4.5 }, gGalv);
  T(gGalv, -70, 22, 'COIL', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Moving bar magnet
  const indMag = magnet(gGalv, 140, 42);
  // Wires to galvanometer on right
  E('path', { d: 'M-140,-4 L-140,86 L186,86 L186,44 M0,-4 L0,62 L152,62 L152,44', fill: 'none', stroke: '#94A3B8', 'stroke-width': 4 }, gGalv);
  // Centre-zero galvanometer dial at (170, -34)
  const dialG = G(gGalv); tr(dialG, 170, -34);
  E('circle', { r: 84, fill: '#0F172A', stroke: '#CBD5E1', 'stroke-width': 5 }, dialG);
  E('path', { d: 'M-62,-12 A64,64 0 0 1 62,-12', fill: 'none', stroke: '#475569', 'stroke-width': 5 }, dialG);
  T(dialG, 0, -56, '0', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dialG, -52, -32, '−', { size: 24, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(dialG, 52, -32, '+', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dialG, 0, 56, 'GALVANOMETER', { size: 13, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const gNeedle = G(dialG);
  E('line', { x1: 0, y1: 12, x2: 0, y2: -62, stroke: '#EF4444', 'stroke-width': 5, 'stroke-linecap': 'round' }, gNeedle);
  E('circle', { r: 8, fill: '#E2E8F0' }, dialG);

  const phaseLbl = chip(gGalv, 'PUSH IN → DEFLECTS +', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(phaseLbl, -96, 144);
  const zeroStamp = sci11Stamp(gGalv, 'STATIONARY MAGNET = ZERO VOLTAGE!', '#EF4444');
  tr(zeroStamp, 0, 128, 0.58);

  // 4. 3 Ways to Increase Induced e.m.f.
  const gFac = G(d.fg);
  const stepsFac = sci11Steps(gFac, '3 WAYS TO INCREASE INDUCED e.m.f.', [
    ['1. SPEED', '**Move magnet or spin coil faster** (faster flux cut!)'],
    ['2. MAGNET', 'Use a **stronger magnet** (greater flux density)'],
    ['3. TURNS', 'Wind **more turns N** on the coil'],
  ], { w: 720, stroke: SCI11.emerald });
  tr(stepsFac, 0, -34);
  const facNote = chip(gFac, 'All three increase the RATE of magnetic flux cutting!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(facNote, 0, 152);

  // 5. Lenz's Law + Left Hand (Motor) vs Right Hand (Generator)
  const gLenz = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gLenz);
  T(gLenz, 0, -186, "LENZ'S LAW & RIGHT-HAND RULE (beyond 4PH1)", { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top Lenz visual: N approaches -> coil left face becomes N to repel!
  E('rect', { x: -332, y: -150, width: 664, height: 126, rx: 14, fill: 'rgba(167,139,250,0.1)', stroke: '#A78BFA', 'stroke-width': 2.5 }, gLenz);
  const lenzM = magnet(gLenz, 130, 38, { flip: true }); // S left, N right
  tr(lenzM, -220, -96);
  arrow(gLenz, -142, -96, -86, -96, { color: '#FFE45C', width: 5, head: 12 });
  T(gLenz, -114, -112, 'PUSH IN', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -64, y: -124, width: 130, height: 56, rx: 8, fill: '#334155', stroke: '#F59E0B', 'stroke-width': 3.5 }, gLenz);
  T(gLenz, -44, -88, 'N', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gLenz, 16, -90, 'COIL', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gLenz, 200, -104, '**OPPOSES THE CHANGE!**\nN pushed in → coil makes **N**\nto repel (Conservation of Energy!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  const cmpHand = sci11Compare(gLenz,
    { title: 'LEFT HAND (MOTOR)', col: SCI11.sky, body: '• Cause: **Supplied current**\n• Effect: **Force / Motion**\n• Electrical → Kinetic' },
    { title: 'RIGHT HAND (GENERATOR)', col: SCI11.good, body: '• Cause: **Motion** cutting field\n• Effect: **Induced current**\n• Kinetic → Electrical' },
    { w: 664 });
  tr(cmpHand, 0, 102);

  // 6. Bespoke Animated AC Generator with Two Slip Rings & Live Sinusoidal Wave Trace
  const gGen = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gGen);
  T(gGen, 0, -186, 'AC GENERATOR (ALTERNATOR) — SLIP RINGS OUTPUT AC!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left half: Rotating coil + two continuous slip rings
  E('rect', { x: -332, y: -148, width: 312, height: 280, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2.5 }, gGen);
  E('rect', { x: -314, y: -118, width: 42, height: 112, rx: 6, fill: '#E8424F' }, gGen);
  T(gGen, -293, -54, 'N', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -80, y: -118, width: 42, height: 112, rx: 6, fill: '#3B82F6' }, gGen);
  T(gGen, -59, -54, 'S', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const genCoil = G(gGen); tr(genCoil, -176, -62);
  E('line', { x1: -66, y1: 0, x2: 66, y2: 0, stroke: '#F59E0B', 'stroke-width': 8, 'stroke-linecap': 'round' }, genCoil);
  E('circle', { cx: -66, cy: 0, r: 10, fill: '#56D69B' }, genCoil);
  E('circle', { cx: 66, cy: 0, r: 10, fill: '#38BDF8' }, genCoil);
  // Two continuous unbroken slip rings below
  E('ellipse', { cx: -196, cy: 48, rx: 22, ry: 22, fill: 'none', stroke: '#56D69B', 'stroke-width': 7 }, gGen);
  E('ellipse', { cx: -154, cy: 48, rx: 22, ry: 22, fill: 'none', stroke: '#38BDF8', 'stroke-width': 7 }, gGen);
  T(gGen, -176, 98, 'TWO CONTINUOUS **SLIP RINGS**\n(NEVER swap terminals → AC!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 20 });

  // Right half: Live AC sine wave oscilloscope
  E('rect', { x: 4, y: -148, width: 328, height: 280, rx: 16, fill: '#07131E', stroke: '#38BDF8', 'stroke-width': 2.5 }, gGen);
  T(gGen, 168, -116, 'INDUCED AC OUTPUT (e.m.f.)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: 24, y1: -8, x2: 312, y2: -8, stroke: '#475569', 'stroke-width': 2.5 }, gGen);
  const acWave = sineWave(gGen, { w: 280, amp: 66, wl: 140, color: '#56D69B', width: 5 });
  tr(acWave, 28, -8);
  const waveDot = E('circle', { r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gGen);
  T(gGen, 168, 96, 'Plane **parallel** → **MAX e.m.f.**\nPlane **perpendicular** → **0 V**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 22 });
  T(gGen, 0, 184, 'Motor = **Split-Ring Commutator** (DC)  ·  AC Generator = **Slip Rings** (AC)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Loudspeaker vs Microphone (4-Mark Exam Duel)
  const gMic = G(d.fg);
  const topMic = chip(gMic, '4-MARK EXAM DUEL: LOUDSPEAKER vs MICROPHONE', { size: 20, fill: '#0F2433', stroke: SCI11.gold, sw: 3, color: '#FFE45C' });
  tr(topMic, 0, -172);
  const cmpMic = sci11Compare(gMic,
    { title: 'LOUDSPEAKER = MOTOR', col: SCI11.sky, body: '• **Motor effect** (FLHR)\n• **AC** in coil inside magnet\n• Experiences reversing force\n• Vibrates cone → **SOUND**' },
    { title: 'MICROPHONE = INDUCTION', col: SCI11.good, body: '• **Electromagnetic induction**\n• **Sound** vibrates diaphragm\n  & coil inside magnet\n• Cuts field → **AC VOLTAGE**' },
    { w: 720 });
  tr(cmpMic, 0, 26);

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('zero') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 440, s: 1.0, mood: 'shock' } } })
    .shot(at('zeroans') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('factors') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('lenz') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('generator') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('mic') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.shake(mid('zeroans', 0.65), 8);

  d.pop(gWhat, at('what') + 0.05, end('what') + 0.2, 780, 385);
  d.pop(gZeroQ, at('zero') + 0.05, end('zero') + 0.2, 785, 380);
  d.pop(gGalv, at('zeroans') + 0.05, end('zeroans') + 0.2, 780, 385);
  d.pop(gFac, at('factors') + 0.05, end('factors') + 0.2, 780, 385);
  d.pop(gLenz, at('lenz') + 0.05, end('lenz') + 0.2, 780, 385);
  d.pop(gGen, at('generator') + 0.05, end('generator') + 0.2, 780, 385);
  d.pop(gMic, at('mic') + 0.05, end('mic') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('what') && t <= end('what') + 0.3) {
      const y = Math.sin((t - at('what')) * 3.2) * 62;
      tr(cutWire, 0, -10 + y);
      op(emfPill, 0.72 + 0.28 * Math.abs(Math.cos((t - at('what')) * 3.2)));
    }
    if (t >= at('zeroans') && t <= end('zeroans') + 0.3) {
      const dur = Math.max(4.0, end('zeroans') - at('zeroans'));
      const f = clamp((t - at('zeroans')) / dur);
      let mx = -255, needleDeg = 0, showStamp = 0;
      if (f < 0.33) {
        // Push magnet IN -> deflects +46 deg
        const u = f / 0.33;
        mx = lerp(-255, -108, ease(u));
        needleDeg = Math.sin(u * Math.PI) * 48;
        setText(phaseLbl.label, 'PUSH IN → NEEDLE DEFLECTS +');
        attr(phaseLbl.box, 'fill', '#14532D'); attr(phaseLbl.box, 'stroke', '#56D69B');
      } else if (f < 0.62) {
        // Pull magnet OUT -> deflects -46 deg
        const u = (f - 0.33) / 0.29;
        mx = lerp(-108, -255, ease(u));
        needleDeg = -Math.sin(u * Math.PI) * 48;
        setText(phaseLbl.label, 'PULL OUT → DEFLECTION REVERSES −');
        attr(phaseLbl.box, 'fill', '#1E3A5F'); attr(phaseLbl.box, 'stroke', '#38BDF8');
      } else {
        // HOLD STILL inside coil -> needle snaps to 0 + RED STAMP!
        mx = -112;
        needleDeg = 0;
        showStamp = P(t, mid('zeroans', 0.65), 0.35, linear);
      }
      tr(indMag, mx, -46);
      tr(gNeedle, 0, 0, 1, needleDeg);
      op(phaseLbl, showStamp > 0.05 ? 0 : 1);
      zeroStamp.set(showStamp);
    }
    if (t >= at('factors') && t <= end('factors') + 0.3) {
      const f = P(t, at('factors') + 0.2, Math.max(1.8, end('factors') - at('factors') - 0.8), linear);
      stepsFac.step(1 + f * 3);
    }
    if (t >= at('generator') && t <= end('generator') + 0.3) {
      const ph = (t - at('generator')) * 0.52;
      tr(genCoil, -176, -62, 1, (ph * 360) % 360);
      acWave.set({ phase: ph });
      const xDot = 28 + ((ph * 140) % 280);
      const yDot = -8 - 66 * Math.sin(TAU * (((xDot - 28) / 140) - ph));
      attr(waveDot, 'cx', xDot); attr(waveDot, 'cy', yDot);
    }
  };
});
