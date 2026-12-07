/* Scene 2: Cardiac cycle, passive pressure-driven valves & SAN pacemaker.
   Showpieces: (A) Live Beating 3-Phase Cardiac Cycle Simulator (Diastole -> Atrial Systole -> Ventricular Systole)
   with animated AV & Semilunar valve flaps, chamber pressure bars, acoustic LUB!/DUB! rings, and 60 / 75 = 0.8 s bar,
   (B) Electrical Conduction Pathway (SAN in right atrium -> Atria -> AVN delay -> Bundle of His & Purkinje fibres)
   + Artificial Pacemaker & Athlete Cycle Maths (60 / 48 = 1.25 s -> 1.3 s to 2 s.f.). */
scene('cardiac', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 2A: Live 3-Phase Cardiac Cycle & Passive Valves ('cycle'..'lubdub')
  const cycPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, cycPanel);
  T(cycPanel, 0, -206, 'THE CARDIAC CYCLE — ONE HEARTBEAT (0.8 s AT 75 bpm)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Interactive schematic pump (centred at -165, -8)
  const gPump = G(cycPanel); tr(gPump, -168, -6);
  E('rect', { x: -158, y: -156, width: 316, height: 306, rx: 18, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gPump);

  // Two atria (top) and two ventricles (bottom) that animate contraction!
  const gAtria = G(gPump);
  E('ellipse', { cx: -52, cy: -62, rx: 44, ry: 34, fill: '#1E3A8A', stroke: '#93C5FD', 'stroke-width': 3 }, gAtria);
  E('ellipse', { cx: 52, cy: -62, rx: 44, ry: 34, fill: '#991B1B', stroke: '#FDA4AF', 'stroke-width': 3 }, gAtria);
  T(gAtria, -52, -57, 'R. Atrium', { size: 13.5, weight: 800, anchor: 'middle', fill: '#DBEAFE' });
  T(gAtria, 52, -57, 'L. Atrium', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE4E6' });

  const gVents = G(gPump);
  E('ellipse', { cx: -52, cy: 56, rx: 46, ry: 52, fill: '#1E3A8A', stroke: '#93C5FD', 'stroke-width': 3 }, gVents);
  E('ellipse', { cx: 52, cy: 56, rx: 46, ry: 52, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 4.5 }, gVents);
  T(gVents, -52, 60, 'R. Ventricle', { size: 13, weight: 800, anchor: 'middle', fill: '#DBEAFE' });
  T(gVents, 52, 60, 'L. Ventricle', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE4E6' });

  // Outlet arteries top centre
  E('rect', { x: -20, y: -140, width: 16, height: 64, rx: 4, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 2 }, gPump);
  E('rect', { x: 4, y: -140, width: 16, height: 64, rx: 4, fill: '#DC2626', stroke: '#FDA4AF', 'stroke-width': 2 }, gPump);
  T(gPump, -54, -124, 'PA', { size: 13, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(gPump, 54, -124, 'Aorta', { size: 13, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // Animated AV Valve flaps (between atria & ventricles at y = -12)
  const avL = E('line', { x1: -74, y1: -14, x2: -52, y2: -14, stroke: '#C4B5FD', 'stroke-width': 5, 'stroke-linecap': 'round' }, gPump);
  const avR = E('line', { x1: -30, y1: -14, x2: -52, y2: -14, stroke: '#C4B5FD', 'stroke-width': 5, 'stroke-linecap': 'round' }, gPump);
  const avL2 = E('line', { x1: 30, y1: -14, x2: 52, y2: -14, stroke: '#C4B5FD', 'stroke-width': 5, 'stroke-linecap': 'round' }, gPump);
  const avR2 = E('line', { x1: 74, y1: -14, x2: 52, y2: -14, stroke: '#C4B5FD', 'stroke-width': 5, 'stroke-linecap': 'round' }, gPump);

  // Animated Semilunar Valve gates (at y = -94)
  const slL = E('line', { x1: -20, y1: -94, x2: -4, y2: -94, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, gPump);
  const slR = E('line', { x1: 4, y1: -94, x2: 20, y2: -94, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, gPump);

  // Acoustic LUB & DUB bursts (compact so chamber labels stay 100% unobstructed)
  const lubTag = chip(gPump, 'LUB! (AV shut)', { size: 12.5, fill: '#6D28D9', stroke: '#DDD6FE', sw: 2 }); tr(lubTag, 0, -14);
  const dubTag = chip(gPump, 'DUB! (SL shut)', { size: 12.5, fill: '#0F766E', stroke: '#56D69B', sw: 2 }); tr(dubTag, 0, -112);

  // Valve state caption at bottom of pump box
  const valveState = T(gPump, 0, 134, '', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: 3 Phase Step Boxes + Passive Valve Rule Banner
  const phaseCards = [
    ['1. DIASTOLE (Relaxation)', 'Atria & ventricles relax → passive filling.\n**AV valves OPEN** · **Semilunar SHUT**', '#38BDF8', -162],
    ['2. ATRIAL SYSTOLE', 'Both atria contract → top up ventricles\nthrough open **AV valves**!', '#56D69B', -54],
    ['3. VENTRICULAR SYSTOLE', 'Ventricles contract → **AV SHUT (LUB)**;\n**SL OPEN**, then relax → **SL SHUT (DUB)**!', '#FB7185', 54],
  ].map(([hd, bd, col, yy]) => {
    const bg = G(cycPanel);
    E('rect', { x: 10, y: yy, width: 322, height: 96, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, bg);
    T(bg, 26, yy + 26, hd, { size: 15.5, weight: 800, fill: col });
    sci11Wrap(bd, 14, 294, FB, 700).forEach((ln, k) => {
      T(bg, 26, yy + 52 + k * 21, ln, { size: 13.8, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    });
    return bg;
  });

  const passiveBar = chip(cycPanel, 'VALVES = 100% PASSIVE  ·  PRESSURE DIFFERENCES ONLY (ZERO MUSCLES!)', { size: 15.5, fill: '#7F1D1D', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(passiveBar, 0, 180);
  const cycFoot = T(cycPanel, 0, 222, '', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. SHOWPIECE 2B: SAN -> AVN -> Bundle of His & Purkinje Electrical Pathway + Athlete Maths ('san'..'artpace')
  const sanPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, sanPanel);
  T(sanPanel, 0, -206, 'ELECTRICAL COORDINATION — SAN PACEMAKER & CONDUCTION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Heart silhouette left (-165, 6)
  const gElec = G(sanPanel); tr(gElec, -168, 12);
  E('path', { d: 'M-104,-86 C-128,8 -98,118 0,142 C104,118 130,8 106,-86 C76,-126 -76,-126 -104,-86 Z', fill: '#3B0A16', stroke: '#FB7185', 'stroke-width': 3.5 }, gElec);
  // Electrical pathway lines
  // SAN node (right atrium wall = viewer left-top!)
  E('circle', { cx: -76, cy: -68, r: 16, fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 3 }, gElec);
  T(gElec, -76, -63, 'SAN', { size: 12.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Wave across atria to AVN
  E('path', { d: 'M-60,-68 Q0,-86 58,-56 M-64,-56 Q-26,-34 -6,-18', fill: 'none', stroke: '#FDE047', 'stroke-width': 3.5, 'stroke-dasharray': '6 5' }, gElec);
  // AVN node (centre junction)
  E('circle', { cx: 0, cy: -12, r: 14, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2.5 }, gElec);
  T(gElec, 0, -7, 'AVN', { size: 11.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Bundle of His down septum + Purkinje branches up both ventricle walls
  E('path', { d: 'M0,2 L0,96 L-62,64 L-84,12 M0,96 L64,64 L86,12', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gElec);
  T(gElec, -82, -114, 'Pacemaker\n(R. atrium)', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(gElec, 68, -20, 'Brief DELAY\n(atria empty!)', { size: 12.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(gElec, 0, 166, 'Bundle of His + Purkinje fibres', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FDE047', font: FB });

  // Animated electrical impulse spark
  const impSpark = spark(gElec, 16, { color: '#FFE45C', seed: 9 });
  const impPts = [[-76, -68], [-40, -48], [0, -12], [0, -12], [0, 48], [0, 96], [64, 64], [86, 12]];

  // Right side: 3 conduction boxes + Artificial Pacemaker & Athlete Cycle Maths
  const gSanList = G(sanPanel);
  [
    ['1. SAN (Pacemaker)', 'In right atrium wall → fires impulse across both atria (atrial systole).', '#FFE45C', -154],
    ['2. AVN Delay', 'Brief pause lets atria finish emptying so ventricles fill completely!', '#38BDF8', -68],
    ['3. Bundle of His & Purkinje', 'Conducts impulse to apex → ventricles contract upward!', '#56D69B', 18],
  ].forEach(([hd, bd, col, yy]) => {
    E('rect', { x: 6, y: yy, width: 326, height: 76, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, gSanList);
    T(gSanList, 22, yy + 24, hd, { size: 15.5, weight: 800, fill: col });
    sci11Wrap(bd, 14, 298, FB, 700).forEach((ln, k) => T(gSanList, 22, yy + 46 + k * 19, ln, { size: 13.5, weight: 600, fill: '#F8FAFC', font: FB }));
  });

  const gArtBox = G(sanPanel);
  E('rect', { x: 6, y: 108, width: 326, height: 92, rx: 14, fill: 'rgba(109,40,217,0.28)', stroke: '#C4B5FD', 'stroke-width': 2.8 }, gArtBox);
  T(gArtBox, 22, 134, 'ARTIFICIAL PACEMAKER & CYCLE MATHS', { size: 14.5, weight: 800, fill: '#DDD6FE' });
  T(gArtBox, 22, 160, '• Replaces faulty SAN **impulses** (NOT pumping!)', { size: 13, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gArtBox, 22, 184, '• 48 bpm: **60 ÷ 48 = 1.25 s** (**1.3 s** to 2 s.f.)!', { size: 13, weight: 800, fill: '#E0F2FE', boldFill: '#56D69B', font: FB });

  const sanFoot = T(sanPanel, 0, 224, '', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('diastole') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('atrial') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('ventric') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('lubdub') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('san') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('artpace') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'smug' } } });

  d.pop(cycPanel, at('cycle') + 0.05, end('lubdub') + 0.2, 780, 385);
  d.pop(sanPanel, at('san') + 0.05, end('artpace') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cycle') && t <= end('lubdub') + 0.3) {
      const sCyc = t < at('diastole') - 0.05;
      const sDia = t >= at('diastole') - 0.05 && t < at('atrial') - 0.05;
      const sAtr = t >= at('atrial') - 0.05 && t < at('ventric') - 0.05;
      const sVen = t >= at('ventric') - 0.05 && t < at('lubdub') - 0.05;
      const sLub = t >= at('lubdub') - 0.05;

      // Determine animated heart phase ph in [0,1)
      let ph = (t * 0.75) % 1;
      if (sDia) ph = 0.15;
      else if (sAtr) ph = 0.42;
      else if (sVen) ph = 0.68 + 0.22 * wave(t, 1.4);

      const isAtr = ph >= 0.32 && ph < 0.54;
      const isVen = ph >= 0.54 && ph < 0.84;
      const avOpen = !isVen;
      const slOpen = isVen;

      tr(gAtria, 0, isAtr ? 4 : 0, isAtr ? 0.9 : 1);
      tr(gVents, 0, isVen ? -6 : 0, isVen ? 0.88 : 1);

      // AV flaps angled downward when open, flat when shut
      const avY = avOpen ? 6 : -14;
      attr(avL, 'y2', avY); attr(avR, 'y2', avY);
      attr(avL2, 'y2', avY); attr(avR2, 'y2', avY);
      // Semilunar flaps open upward when ejecting
      attr(slL, 'y2', slOpen ? -112 : -94);
      attr(slR, 'y1', slOpen ? -112 : -94);

      op(lubTag, (sLub || (isVen && !sDia && !sAtr)) ? (sLub ? 0.4 + 0.6 * wave(t, 1.2) : 0.9) : 0);
      op(dubTag, (sLub || (!isVen && ph >= 0.84)) ? (sLub ? 0.4 + 0.6 * wave(t, 1.2, 0.5) : 0.9) : 0);

      op(phaseCards[0], (sCyc || sDia || sLub) ? 1 : 0.4);
      op(phaseCards[1], (sCyc || sAtr || sLub) ? 1 : 0.4);
      op(phaseCards[2], (sCyc || sVen || sLub) ? 1 : 0.4);
      op(passiveBar, sLub ? 1 : (sCyc ? 0.5 : 0.85));

      if (sCyc) { setText(valveState, '60 s ÷ 75 bpm = 0.8 s per beat'); setText(cycFoot, 'One cycle = Diastole → Atrial systole → Ventricular systole'); }
      else if (sDia) { setText(valveState, 'AV OPEN  ·  Semilunar SHUT'); setText(cycFoot, 'Diastole: chambers relax & fill passively from vena cava + pulmonary veins'); }
      else if (sAtr) { setText(valveState, 'Atria squeeze  ·  AV OPEN'); setText(cycFoot, 'Atrial systole: atria push remaining blood into ventricles'); }
      else if (sVen) { setText(valveState, 'AV SHUT  ·  Semilunar OPEN → SHUT'); setText(cycFoot, 'Ventricular systole: high pressure closes AV valves, ejects blood!'); }
      else { setText(valveState, 'LUB = AV shut · DUB = Semilunar shut'); setText(cycFoot, 'Zero muscles in valves — pressure differences alone flip them open & shut!'); }
    }
    if (t >= at('san') && t <= end('artpace') + 0.3) {
      const sArt = t >= at('artpace') - 0.05;
      op(gSanList, sArt ? 0.5 : 1);
      op(gArtBox, sArt ? 1 : 0.42);
      impSpark.upd(t);
      const u = (t * 0.48) % 1;
      const seg = u * (impPts.length - 1);
      const idx = Math.min(impPts.length - 2, Math.floor(seg));
      const f = seg - idx;
      tr(impSpark, lerp(impPts[idx][0], impPts[idx + 1][0], f), lerp(impPts[idx][1], impPts[idx + 1][1], f));
      setText(sanFoot, sArt
        ? 'Artificial pacemaker = electrical timing signal · Time per beat = 60 ÷ heart rate!'
        : 'SAN → Atria → AVN (brief fill delay!) → Bundle of His & Purkinje → Ventricles');
    }
  };
});
