/* Scene 4: Menstrual cycle, placenta & birth.
   TWO SHOWPIECE BESPOKE DIAGRAMS:
   1. 28-Day Menstrual Cycle 4-Hormone Curve + Uterus Lining Thickness Graph peaking at Day 14 LH Ovulation
   2. Placenta Diffusion Barrier showing Mother & Fetus Blood NEVER Mixing + diffusing O2/glucose vs CO2/urea. */
scene('menstrual', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // Helper: map day (1..28) -> x in [-285, 285]
  const dx = day => -285 + ((day - 1) / 27) * 570;

  // 1. 28-Day Uterine Lining Overview ('days')
  const daysG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, daysG);
  T(daysG, 0, -184, 'THE 28-DAY MENSTRUAL CYCLE — UTERINE LINING', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -285, y1: 88, x2: 295, y2: 88, stroke: '#94A3B8', 'stroke-width': 3 }, daysG);
  E('line', { x1: -285, y1: 88, x2: -285, y2: -118, stroke: '#94A3B8', 'stroke-width': 3 }, daysG);
  // Shaded lining thickness polygon
  const liningPts = [
    [dx(1), 88], [dx(1), 18], [dx(5), 76], [dx(6), 74], [dx(10), 22], [dx(14), -22],
    [dx(21), -48], [dx(26), -36], [dx(28), 26], [dx(28), 88],
  ];
  E('polygon', { points: liningPts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '), fill: 'rgba(240,106,138,0.34)', stroke: '#FB7185', 'stroke-width': 3.5 }, daysG);
  // Day 14 ovulation line
  E('line', { x1: dx(14), y1: -115, x2: dx(14), y2: 88, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, daysG);
  const ovChip1 = chip(daysG, 'DAY 14 · OVULATION', { size: 17, fill: '#713F12', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(ovChip1, dx(14), -134);
  // Phase bars along bottom
  [[1, 5, '#EF4444', 'Days 1–5\nSheds'], [6, 13, '#38BDF8', 'Days 6–13\nThickens'], [15, 28, '#A78BFA', 'Days 15–28\nMaintained']].forEach(([d0, d1, col, lbl]) => {
    const x0 = dx(d0), x1 = dx(d1);
    E('rect', { x: x0, y: 102, width: x1 - x0, height: 12, rx: 4, fill: col }, daysG);
    T(daysG, (x0 + x1) / 2, 140, lbl, { size: 16.5, weight: 800, anchor: 'middle', fill: col, lh: 21 });
  });
  [1, 7, 14, 21, 28].forEach(day => T(daysG, dx(day), 80, String(day), { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0' }));
  // Sweeping vertical cursor
  const dayCurs1 = E('line', { x1: dx(1), y1: -115, x2: dx(1), y2: 92, stroke: '#56D69B', 'stroke-width': 4 }, daysG);

  // 2. Gland-Source Memory Hook ('squad')
  const squadG = sci11Compare(d.fg,
    { title: 'ACRONYMS = PITUITARY', col: SCI11.sky, body: '• **FSH** (follicle-stimulating hormone)\n• **LH** (luteinising hormone)\n• Both secreted by the **pituitary gland** in the brain!' },
    { title: 'FULL NAMES = OVARY', col: SCI11.rose, body: '• **Oestrogen** (follicle in ovary)\n• **Progesterone** (**corpus luteum** in ovary / placenta)\n• Control uterus lining & feedback!' },
    { w: 720 });

  // 3. SHOWPIECE 1: 4-Hormone Curve + Uterus Lining Thickness Graph ('fsho' + 'lhp')
  const hormG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, hormG);
  T(hormG, 0, -196, '28-DAY 4-HORMONE CURVES  +  UTERUS LINING', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Upper hormone axes: y from -160 (top) to +28 (baseline)
  E('line', { x1: -285, y1: 28, x2: 295, y2: 28, stroke: '#94A3B8', 'stroke-width': 2.5 }, hormG);
  E('line', { x1: -285, y1: 28, x2: -285, y2: -162, stroke: '#94A3B8', 'stroke-width': 2.5 }, hormG);
  T(hormG, -276, -150, 'Hormone level', { size: 15, weight: 700, anchor: 'start', fill: '#94A3B8', font: FB });
  // Day 14 dashed ovulation line across BOTH hormone & lining plots
  E('line', { x1: dx(14), y1: -162, x2: dx(14), y2: 146, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, hormG);
  // Curve 1: FSH (sky blue)
  const fshPath = E('path', {
    d: openPath([[dx(1), -12], [dx(5), -44], [dx(9), -18], [dx(12), -24], [dx(14), -72], [dx(16), -14], [dx(22), -6], [dx(28), -12]]),
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round',
  }, hormG);
  // Curve 2: Oestrogen (rose pink)
  const oestPath = E('path', {
    d: openPath([[dx(1), 16], [dx(5), 10], [dx(9), -28], [dx(12.5), -112], [dx(15), -26], [dx(21), -54], [dx(26), -22], [dx(28), 14]]),
    fill: 'none', stroke: '#FB7185', 'stroke-width': 4.5, 'stroke-linecap': 'round',
  }, hormG);
  // Curve 3: LH (bright gold sharp spike at Day 13-14!)
  const lhPath = E('path', {
    d: openPath([[dx(1), 18], [dx(10), 16], [dx(12), 4], [dx(13.5), -154], [dx(15.2), 4], [dx(18), 18], [dx(28), 18]]),
    fill: 'none', stroke: '#FACC15', 'stroke-width': 5, 'stroke-linecap': 'round',
  }, hormG);
  // Curve 4: Progesterone (violet plateau Days 15-26)
  const progPath = E('path', {
    d: openPath([[dx(1), 22], [dx(13), 22], [dx(15), 4], [dx(18), -74], [dx(21), -114], [dx(25), -78], [dx(28), 20]]),
    fill: 'none', stroke: '#C084FC', 'stroke-width': 4.5, 'stroke-linecap': 'round',
  }, hormG);
  // Curve labels placed cleanly without collision
  T(hormG, dx(5), -56, 'FSH', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(hormG, dx(10.5), -116, 'Oestrogen', { size: 17, weight: 800, anchor: 'end', fill: '#FB7185' });
  T(hormG, dx(14.5), -148, 'LH SURGE!', { size: 17, weight: 800, anchor: 'start', fill: '#FACC15' });
  T(hormG, dx(21.5), -126, 'Progesterone', { size: 17, weight: 800, anchor: 'middle', fill: '#C084FC' });
  // Animated Ovulation burst orb at Day 14
  const ovBurst = spark(hormG, 24, { color: '#FFE45C', seed: 9 }); tr(ovBurst, dx(14), -150); op(ovBurst, 0);
  // Lower synced Uterus Lining strip (y = +66..+142)
  E('line', { x1: -285, y1: 142, x2: 295, y2: 142, stroke: '#94A3B8', 'stroke-width': 2.5 }, hormG);
  const miniLining = [
    [dx(1), 142], [dx(1), 104], [dx(5), 134], [dx(10), 102], [dx(14), 84],
    [dx(21), 74], [dx(26), 82], [dx(28), 118], [dx(28), 142],
  ];
  E('polygon', { points: miniLining.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '), fill: 'rgba(240,106,138,0.42)', stroke: '#FB7185', 'stroke-width': 2.5 }, hormG);
  T(hormG, -276, 82, 'Uterus lining', { size: 15, weight: 800, fill: '#FDA4AF' });
  [1, 7, 14, 21, 28].forEach(day => T(hormG, dx(day), 166, 'Day ' + day, { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0' }));
  // Sweeping scanner line across curves + lining
  const hormScan = E('line', { x1: dx(1), y1: -162, x2: dx(1), y2: 144, stroke: '#56D69B', 'stroke-width': 3.5 }, hormG);
  const hormFoot = T(hormG, 0, 206, '', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Day-16 Calendar Twist + Pregnancy Pause ('daymath')
  const cMath = sci11Card(d.fg,
    '**TWO MENSTRUAL EXAM TWISTS:**\n1. Ovulation is **~14 days BEFORE the next period**:\n   30-day cycle → **30 − 14 = Day 16** ovulation!\n2. **Pregnancy:** **Progesterone stays high** → inhibits FSH & LH + keeps lining thick → **cycles pause!**',
    { w: 710, size: 24, tab: 'EXAM TWISTS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 5. SHOWPIECE 2: Placenta Diffusion Barrier ('placenta' + 'exch')
  const placG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, placG);
  T(placG, 0, -192, 'THE PLACENTA — DIFFUSION BARRIER (NO MIXING!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top channel: Maternal Blood
  E('rect', { x: -322, y: -158, width: 644, height: 96, rx: 14, fill: 'rgba(220,38,38,0.34)', stroke: '#EF4444', 'stroke-width': 3 }, placG);
  T(placG, -304, -130, 'MATERNAL BLOOD (Mother)', { size: 18, weight: 800, fill: '#FCA5A5' });
  // Bottom channel: Fetal Blood (via Umbilical Cord)
  E('rect', { x: -322, y: 42, width: 644, height: 96, rx: 14, fill: 'rgba(185,28,28,0.42)', stroke: '#FB7185', 'stroke-width': 3 }, placG);
  T(placG, -304, 122, 'FETAL BLOOD (via Umbilical Cord)', { size: 18, weight: 800, fill: '#FDA4AF' });
  // Animated flowing maternal & fetal red blood cells (stay strictly in their own channels!)
  const mRBCs = [], fRBCs = [];
  for (let i = 0; i < 6; i++) {
    mRBCs.push({ el: E('ellipse', { rx: 16, ry: 8, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 1.5 }, placG), x0: -290 + i * 108, y: -96 + (i % 2) * 16 });
    fRBCs.push({ el: E('ellipse', { rx: 16, ry: 8, fill: '#F43F5E', stroke: '#FECDD3', 'stroke-width': 1.5 }, placG), x0: -290 + i * 108, y: 78 + (i % 2) * 16 });
  }
  // Thin folded Placental Villi Membrane wall separating top & bottom
  let vPath = 'M-322,-44 ';
  for (let x = -322; x < 322; x += 46) {
    vPath += `Q${x + 11.5},-60 ${x + 23},-44 Q${x + 34.5},-28 ${x + 46},-44 `;
  }
  E('path', { d: vPath, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, placG);
  let vPath2 = 'M-322,26 ';
  for (let x = -322; x < 322; x += 46) {
    vPath2 += `Q${x + 11.5},10 ${x + 23},26 Q${x + 34.5},42 ${x + 46},26 `;
  }
  E('path', { d: vPath2, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, placG);
  // Central red warning stamp: BLOOD NEVER MIXES! (compact so left & right exchange labels have plenty of space)
  const mixStamp = chip(placG, 'BLOOD NEVER MIXES!', { size: 18.5, fill: '#7F1D1D', stroke: '#EF4444', sw: 3.5, color: '#FFFFFF' });
  tr(mixStamp, 0, -9);
  // Exchange particles & labels (shown clearly during 'exch')
  const exchG = G(placG);
  // Left side: Mother -> Fetus (O2, glucose, amino acids, antibodies) with dark pill backing
  arrow(exchG, -286, -62, -286, 42, { color: '#56D69B', width: 5, head: 13 });
  E('rect', { x: -260, y: -40, width: 124, height: 64, rx: 10, fill: 'rgba(12,24,38,0.92)', stroke: '#56D69B', 'stroke-width': 2 }, exchG);
  T(exchG, -198, -21, 'O₂ · Glucose\nAmino acids\nAntibodies', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 18 });
  // Right side: Fetus -> Mother (CO2, urea) with dark pill backing
  arrow(exchG, 286, 42, 286, -62, { color: '#CBD5E1', width: 5, head: 13 });
  E('rect', { x: 144, y: -34, width: 112, height: 52, rx: 10, fill: 'rgba(12,24,38,0.92)', stroke: '#CBD5E1', 'stroke-width': 2 }, exchG);
  T(exchG, 200, -12, 'CO₂ · Urea\n(waste)', { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 19 });
  const diffDown = [], diffUp = [];
  for (let i = 0; i < 4; i++) {
    diffDown.push(E('circle', { r: 6, fill: i % 2 ? '#56D69B' : '#FFE45C' }, exchG));
    diffUp.push(E('circle', { r: 6, fill: i % 2 ? '#CBD5E1' : '#C084FC' }, exchG));
  }
  // 3 adaptation badges along bottom
  [['Folded Villi = Huge SA', -222, 182], ['Thin Walls = Short Distance', 0, 182], ['Rich Flow = Steep Gradient', 222, 182]].forEach(([txt, x, y]) => {
    const ch = chip(placG, txt, { size: 14.5, w: 210, fill: 'rgba(20,83,45,0.7)', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
    tr(ch, x, y);
  });

  // 6. Amniotic Fluid & 40-Week Antenatal Care ('amnio')
  const amnG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, amnG);
  T(amnG, 0, -174, 'AMNIOTIC FLUID  ·  BEYOND 4BI1: ANTENATAL CARE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left fluid cushion graphic
  E('circle', { cx: -185, cy: -8, r: 96, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 5 }, amnG);
  E('circle', { cx: -185, cy: -8, r: 58, fill: 'rgba(240,106,138,0.3)', stroke: '#FDA4AF', 'stroke-width': 3 }, amnG);
  T(amnG, -185, -16, 'Amniotic\nFluid', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD', lh: 24 });
  T(amnG, -185, 118, 'Cushions knocks · Stable\ntemp · Allows movement', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
  // Right antenatal checklist
  const antItems = [
    ['✓ Iron → Haemoglobin', '#56D69B', 130, -92],
    ['✓ Calcium → Bones & teeth', '#56D69B', 130, -28],
    ['✓ Folic acid → Neural tube', '#56D69B', 130, 36],
    ['✗ NO Alcohol / Smoking', '#FF6B6B', 130, 108],
  ];
  antItems.forEach(([txt, col, x, y]) => {
    const ch = chip(amnG, txt, { size: 20, w: 345, fill: 'rgba(255,255,255,0.07)', stroke: col, sw: 2.5, color: col });
    tr(ch, x, y);
  });

  // 7. Birth / Labour Sequence ('birth')
  const birthG = sci11Steps(d.fg, 'BIRTH (BEYOND 4BI1) — 4-STEP SEQUENCE', [
    ['HORMONES', '**Progesterone falls** + **oxytocin** rises'],
    ['CONTRACT', 'Muscular uterus wall contracts rhythmically'],
    ['DILATE', '**Cervix dilates** (widens) & amniotic sac breaks'],
    ['DELIVER', 'Baby is born → then the placenta (**afterbirth**)'],
  ], { w: 710, stroke: SCI11.rose });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('squad') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('fsho') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('lhp') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('daymath') - 0.05, { set: 'room', cast: { joule: { x: 205, y: 475, s: 0.95, mood: 'annoyed' } } })
    .shot(at('placenta') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('exch') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('amnio') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('birth') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(daysG, at('days') + 0.05, end('days') + 0.2, 780, 385);
  d.pop(squadG, at('squad') + 0.06, end('squad') + 0.2, 780, 380);
  d.pop(hormG, at('fsho') + 0.05, end('lhp') + 0.2, 780, 385);
  d.pop(cMath, at('daymath') + 0.06, end('daymath') + 0.2, 780, 375);
  d.pop(placG, at('placenta') + 0.05, end('exch') + 0.2, 780, 385);
  d.pop(amnG, at('amnio') + 0.05, end('amnio') + 0.2, 780, 385);
  d.pop(birthG, at('birth') + 0.05, end('birth') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('days') && t <= end('days') + 0.3) {
      const p = P(t, at('days') + 0.2, Math.max(2, end('days') - at('days') - 0.5), linear);
      const cx = dx(1 + p * 27);
      attr(dayCurs1, 'x1', cx); attr(dayCurs1, 'x2', cx);
    }
    if (t >= at('fsho') && t <= end('lhp') + 0.3) {
      const onLhp = t >= at('lhp') - 0.05;
      const pDay = onLhp
        ? lerp(13, 28, P(t, at('lhp') + 0.15, Math.max(2, end('lhp') - at('lhp') - 0.5), linear))
        : lerp(1, 13.5, P(t, at('fsho') + 0.15, Math.max(2, end('fsho') - at('fsho') - 0.5), linear));
      const sx = dx(pDay);
      attr(hormScan, 'x1', sx); attr(hormScan, 'x2', sx);
      op(fshPath, onLhp ? 0.38 : 1);
      op(oestPath, onLhp ? 0.45 : 1);
      op(lhPath, onLhp ? 1 : 0.35);
      op(progPath, onLhp ? 1 : 0.25);
      const ovOn = onLhp && pDay >= 13.4;
      op(ovBurst, ovOn ? 1 : 0);
      if (ovOn) ovBurst.upd(t);
      setText(hormFoot, onLhp
        ? 'Day 14 LH surge → OVULATION · Corpus luteum Progesterone MAINTAINS lining!'
        : 'FSH matures follicle → Oestrogen thickens lining & sparks LH surge!');
    }
    if (t >= at('placenta') && t <= end('exch') + 0.3) {
      const onExch = t >= at('exch') - 0.05;
      mRBCs.forEach(r => {
        const x = -304 + (((r.x0 + 304) + t * 55) % 608);
        tr(r.el, x, r.y);
      });
      fRBCs.forEach(r => {
        const x = 304 - (((304 - r.x0) + t * 52) % 608);
        tr(r.el, x, r.y);
      });
      op(mixStamp, onExch ? 0.92 : 1);
      tr(mixStamp, 0, onExch ? -9 : -9, onExch ? 0.88 : 1);
      op(exchG, onExch ? 1 : 0);
      if (onExch) {
        diffDown.forEach((c, i) => {
          const ph = ((t * 0.65) + i * 0.25) % 1;
          attr(c, 'cx', -306 + (i % 2) * 12);
          attr(c, 'cy', lerp(-64, 48, ph));
          op(c, Math.sin(ph * Math.PI));
        });
        diffUp.forEach((c, i) => {
          const ph = ((t * 0.65) + i * 0.25) % 1;
          attr(c, 'cx', 298 + (i % 2) * 12);
          attr(c, 'cy', lerp(48, -64, ph));
          op(c, Math.sin(ph * Math.PI));
        });
      }
    }
    if (t >= at('birth') && t <= end('birth') + 0.3) {
      birthG.step(1 + 3.5 * P(t, at('birth') + 0.2, Math.max(1.5, end('birth') - at('birth') - 0.8), linear));
    }
  };
});
