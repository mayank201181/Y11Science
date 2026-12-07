/* Scene 2: Currents, solenoids & electromagnets. Animated Straight Wire concentric circles & Right-Hand Grip Rule,
   Solenoid + Soft-Iron Core bar-magnet field, End-Rule N/S Dials (Anticlockwise = N, Clockwise = S),
   3-Factor Electromagnet Booster (2x I * 2x N = 4x), Animated Relay Circuit (electrical isolation!),
   and Electric Bell Make-and-Break + Scrapyard Crane. */
scene('electromag', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Straight Current-Carrying Wire + Concentric Circles + Right-Hand Grip Rule
  const gWire = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gWire);
  T(gWire, 0, -186, 'STRAIGHT WIRE: CONCENTRIC CIRCLES & RIGHT-HAND GRIP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wireCenter = G(gWire); tr(wireCenter, -138, 12);
  const ringRadii = [44, 78, 118];
  const ringDots = [];
  ringRadii.forEach((r, idx) => {
    E('circle', { r, fill: 'none', stroke: '#34D399', 'stroke-width': idx === 0 ? 4 : 3, opacity: 1 - idx * 0.18 }, wireCenter);
    const dg = G(wireCenter);
    E('polygon', { points: '0,-10 7,6 -7,6', fill: '#FFE45C' }, dg);
    ringDots.push({ dg, r, sp: 1.4 - idx * 0.22 });
  });
  E('circle', { r: 17, fill: '#0F172A', stroke: '#F59E0B', 'stroke-width': 4 }, wireCenter);
  E('circle', { r: 6, fill: '#F59E0B' }, wireCenter);
  T(wireCenter, 0, 148, 'Current ⊙ out of page → **Anticlockwise** B', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  // Right-hand grip rule box on right
  E('rect', { x: 26, y: -124, width: 306, height: 268, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#F5B731', 'stroke-width': 3 }, gWire);
  T(gWire, 179, -86, 'RIGHT-HAND GRIP RULE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gWire, 179, -40, '• **Thumb** → Conventional\n  current (**+ to −**)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB, lh: 26 });
  T(gWire, 179, 34, '• **Curled fingers** →\n  Circular magnetic field', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 26 });
  T(gWire, 179, 108, 'Denser near wire = **stronger!**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Solenoid + Soft-Iron Core Bar-Magnet Field
  const gSol = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gSol);
  T(gSol, 0, -186, 'SOLENOID + SOFT-IRON CORE = BAR-MAGNET FIELD', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // External N -> S field loops (N on right, S on left)
  ['M145,-18 C240,-152 -240,-152 -145,-18', 'M145,18 C240,152 -240,152 -145,18'].forEach(dStr =>
    E('path', { d: dStr, fill: 'none', stroke: '#34D399', 'stroke-width': 3.5 }, gSol));
  E('line', { x1: -290, y1: 0, x2: 290, y2: 0, stroke: '#34D399', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, gSol);
  // Soft-iron core cylinder
  E('rect', { x: -145, y: -38, width: 290, height: 76, rx: 10, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 3 }, gSol);
  // Uniform internal arrows
  [-92, -30, 32, 94].forEach(ax => {
    E('line', { x1: ax - 18, y1: -20, x2: ax + 16, y2: -20, stroke: '#56D69B', 'stroke-width': 3 }, gSol);
    E('line', { x1: ax - 18, y1: 22, x2: ax + 16, y2: 22, stroke: '#56D69B', 'stroke-width': 3 }, gSol);
  });
  // Coil windings over core
  for (let i = 0; i < 8; i++) {
    const cx = -126 + i * 36;
    E('path', { d: `M${cx},-46 Q${cx + 8},0 ${cx},46`, fill: 'none', stroke: '#F59E0B', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, gSol);
  }
  const coreTag = chip(gSol, 'SOFT-IRON CORE', { size: 17, fill: 'rgba(15,23,42,0.94)', stroke: '#94A3B8', sw: 2, color: '#F8FAFC' });
  tr(coreTag, 0, 74);
  const solS = chip(gSol, 'S', { size: 26, w: 54, h: 48, fill: '#2563EB', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  const solN = chip(gSol, 'N', { size: 26, w: 54, h: 48, fill: '#DC2626', stroke: '#FFFFFF', sw: 2.5, color: '#FFFFFF' });
  tr(solS, -184, 0); tr(solN, 184, 0);
  const solBead = E('circle', { r: 7, fill: '#FFE45C' }, gSol);
  T(gSol, 0, 152, '• **Uniform field inside** · **Bar-magnet N → S loops outside**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gSol, 0, 190, '• Reverse DC current → **N and S poles swap over!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Solenoid End-Rule Dials (Anticlockwise = N, Clockwise = S)
  const gEnd = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gEnd);
  T(gEnd, 0, -180, 'SOLENOID END RULE (LOOK END-ON AT THE COIL)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left dial: Anticlockwise = N
  E('rect', { x: -332, y: -144, width: 320, height: 298, rx: 16, fill: 'rgba(220,38,38,0.12)', stroke: '#EF4444', 'stroke-width': 3 }, gEnd);
  const dialN = G(gEnd); tr(dialN, -172, -18);
  E('circle', { r: 76, fill: '#0F172A', stroke: '#EF4444', 'stroke-width': 5 }, dialN);
  T(dialN, 0, 22, 'N', { size: 70, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const rotN = G(dialN);
  [0, 180].forEach(deg => {
    const a = G(rotN); tr(a, 0, 0, 1, deg);
    E('polygon', { points: '-84,0 -74,-14 -94,-14', fill: '#FFE45C' }, a);
  });
  T(gEnd, -172, 92, '**ANTICLOCKWISE** current\n→ **NORTH POLE (N)**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB, lh: 25 });

  // Right dial: Clockwise = S
  E('rect', { x: 12, y: -144, width: 320, height: 298, rx: 16, fill: 'rgba(37,99,235,0.12)', stroke: '#3B82F6', 'stroke-width': 3 }, gEnd);
  const dialS = G(gEnd); tr(dialS, 172, -18);
  E('circle', { r: 76, fill: '#0F172A', stroke: '#3B82F6', 'stroke-width': 5 }, dialS);
  T(dialS, 0, 22, 'S', { size: 70, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  const rotS = G(dialS);
  [0, 180].forEach(deg => {
    const a = G(rotS); tr(a, 0, 0, 1, deg);
    E('polygon', { points: '84,0 74,-14 94,-14', fill: '#FFE45C' }, a);
  });
  T(gEnd, 172, 92, '**CLOCKWISE** current\n→ **SOUTH POLE (S)**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#93C5FD', font: FB, lh: 25 });
  T(gEnd, 0, 190, 'Or Right-Hand Grip on solenoid: fingers = current, thumb → **N pole!**', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. 3 Ways to Strengthen an Electromagnet + 2x2 = 4x Calculation
  const gStr = G(d.fg);
  const stepsStr = sci11Steps(gStr, '3 WAYS TO STRENGTHEN AN ELECTROMAGNET', [
    ['1. CURRENT', 'Increase **current I** in the coil (stronger field)'],
    ['2. TURNS', 'Wind **more turns N** of wire over the coil'],
    ['3. CORE', 'Insert a **soft-iron core** (concentrates magnetic flux!)'],
  ], { w: 720, stroke: SCI11.gold });
  tr(stepsStr, 0, -56);
  const calcChip = sci11Card(gStr,
    '**EXAM RATIO:** Double current (**3 A → 6 A**) AND double turns (**200 → 400**)\n⇒ Strength multiplies by **2 × 2 = 4×** (ampere-turns)!',
    { w: 720, size: 22, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  tr(calcChip, 0, 148);

  // 5. Bespoke Animated Electromagnetic Relay (Electrical Isolation!)
  const gRel = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gRel);
  T(gRel, 0, -186, 'ELECTROMAGNETIC RELAY — TWO ISOLATED CIRCUITS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Low-current control circuit
  E('rect', { x: -336, y: -150, width: 274, height: 274, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gRel);
  T(gRel, -199, -120, 'CONTROL CIRCUIT (SMALL I)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const ctlWire = wire(gRel, [[-308, -76], [-308, 62], [-134, 62], [-134, -76], [-308, -76]], { color: '#38BDF8', dotColor: '#FFE45C', spacing: 54 });
  const ctlCell = cellSym(gRel, { signs: false }); tr(ctlCell, -308, -8, 0.52, 90);
  // Electromagnet coil on right edge of control circuit
  E('rect', { x: -154, y: -56, width: 40, height: 96, rx: 6, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2.5 }, gRel);
  for (let i = 0; i < 5; i++) E('line', { x1: -158, y1: -42 + i * 17, x2: -110, y2: -42 + i * 17, stroke: '#F59E0B', 'stroke-width': 4 }, gRel);
  T(gRel, -214, 96, 'Safe low-V switch', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Pivoted soft-iron armature cleanly inside the 126px central isolation gap (-62..+64)
  const armG = G(gRel); tr(armG, 0, 56);
  E('rect', { x: -16, y: -116, width: 16, height: 116, rx: 5, fill: '#94A3B8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, armG);
  E('rect', { x: -16, y: -10, width: 58, height: 14, rx: 4, fill: '#94A3B8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, armG);
  E('circle', { cx: -8, cy: -3, r: 6, fill: '#FFE45C' }, armG);
  T(gRel, 2, -130, 'IRON\nARMATURE', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 17 });

  // Right box: High-current load circuit
  E('rect', { x: 66, y: -150, width: 270, height: 274, rx: 16, fill: 'rgba(34,197,94,0.08)', stroke: '#56D69B', 'stroke-width': 2.5 }, gRel);
  T(gRel, 201, -120, 'LOAD CIRCUIT (LARGE I)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const loadWire = wire(gRel, [[104, -62], [302, -62], [302, 62], [104, 62], [104, -62]], { color: '#56D69B', dotColor: '#FFE45C', spacing: 54 });
  const loadBulb = bulbSym(gRel); tr(loadBulb, 302, 0, 0.88, 90);
  const contactTop = E('circle', { cx: 104, cy: -22, r: 7, fill: '#FFE45C' }, gRel);
  const contactBot = E('circle', { cx: 104, cy: 20, r: 7, fill: '#FFE45C' }, gRel);
  const contactBar = E('line', { x1: 104, y1: -22, x2: 88, y2: 18, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, gRel);
  T(gRel, 206, 96, 'High-current motor/lamp', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const relStatus = chip(gRel, 'SMALL CONTROL CURRENT CLOSES SEPARATE HIGH-CURRENT CIRCUIT!', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(relStatus, 0, 174);

  // 6. Electric Bell + Scrapyard Crane
  const gBC = G(d.fg);
  const topBC = chip(gBC, 'SWITCHABLE SOFT-IRON ELECTROMAGNETS IN ACTION', { size: 20, fill: '#0F2433', stroke: SCI11.gold, sw: 3, color: '#FFE45C' });
  tr(topBC, 0, -172);
  const cmpBC = sci11Compare(gBC,
    { title: 'ELECTRIC BELL', col: SCI11.gold, body: 'Make-and-break cycle:\n1. Current on → attracts striker\n2. Hits gong → **breaks contact**\n3. Soft iron **demagnetises**\n4. Spring resets → **repeats!**' },
    { title: 'SCRAPYARD CRANE', col: SCI11.sky, body: 'On-demand lifting:\n• Current **ON** → magnetises\n  & lifts iron / steel scrap\n• Current **OFF** → soft iron\n  demagnetises & **drops load!**' },
    { w: 720 });
  tr(cmpBC, 0, 26);

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('solenoid') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('endrule') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('strength') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('relay') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bellcrane') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(gWire, at('wire') + 0.05, end('wire') + 0.2, 780, 385);
  d.pop(gSol, at('solenoid') + 0.05, end('solenoid') + 0.2, 780, 385);
  d.pop(gEnd, at('endrule') + 0.05, end('endrule') + 0.2, 780, 385);
  d.pop(gStr, at('strength') + 0.05, end('strength') + 0.2, 780, 385);
  d.pop(gRel, at('relay') + 0.05, end('relay') + 0.2, 780, 385);
  d.pop(gBC, at('bellcrane') + 0.05, end('bellcrane') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('wire') && t <= end('wire') + 0.3) {
      ringDots.forEach(({ dg, r, sp }) => {
        const ang = -t * sp; // anticlockwise!
        tr(dg, Math.cos(ang) * r, Math.sin(ang) * r, 1, ang * 180 / Math.PI);
      });
    }
    if (t >= at('solenoid') && t <= end('solenoid') + 0.3) {
      const cyc = ((t - at('solenoid')) * 0.45) % 1;
      const bx = lerp(145, -145, cyc);
      const by = -18 - Math.sin(cyc * Math.PI) * 96;
      attr(solBead, 'cx', bx); attr(solBead, 'cy', by);
    }
    if (t >= at('endrule') && t <= end('endrule') + 0.3) {
      tr(rotN, 0, 0, 1, -(t * 55) % 360);
      tr(rotS, 0, 0, 1, (t * 55) % 360);
    }
    if (t >= at('strength') && t <= end('strength') + 0.3) {
      const f = P(t, at('strength') + 0.2, Math.max(2.0, end('strength') - at('strength') - 1.2), linear);
      stepsStr.step(1 + f * 3);
    }
    if (t >= at('relay') && t <= end('relay') + 0.3) {
      const on = P(t, mid('relay', 0.16), 0.6, easeOut) * (1 - P(t, mid('relay', 0.78), 0.5, easeOut));
      ctlWire.set(on > 0.2 ? 1 : 0); ctlWire.upd(t, 65);
      tr(armG, 0, 56, 1, -13 * on);
      attr(contactBar, 'x2', lerp(84, 104, on));
      loadWire.set(on > 0.65 ? 1 : 0); loadWire.upd(t, 95);
      loadBulb.set(on > 0.65 ? 1 : 0);
      op(contactTop, 1); op(contactBot, 1);
    }
  };
});
