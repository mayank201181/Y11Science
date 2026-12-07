/* Scene 3: pH curves & substrate saturation. Symmetric pH bell intro, H+/OH- charge disruption diagram,
   SHOWPIECE Triple pH Bell Curves (Pepsin pH 2, Amylase pH 7, Trypsin pH 8), Pepsin-in-intestine trap,
   SHOWPIECE Substrate Concentration Rise-then-Plateau + Supermarket-Till Active-Site Saturation visual,
   Enzyme Concentration contrast, and 3-Graph Side-by-Side Comparison board. */
scene('phsat', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Optimum pH intro card
  const cPhIntro = sci11Card(d.fg,
    '**EFFECT OF pH ON ENZYME ACTIVITY**\n• Every enzyme has a specific **optimum pH** where rate is maximum.\n• Moving **more acidic** OR **more alkaline** reduces activity → symmetric **bell-shaped curve**.',
    { w: 720, size: 26, tab: 'OPTIMUM pH', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Bespoke H+ / OH- Charge Disruption Diagram
  const gPhMech = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gPhMech);
  T(gPhMech, 0, -172, 'HOW EXTREME pH DENATURES THE ACTIVE SITE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Charged active site box
  E('path', { d: 'M-210,-55 Q-210,-110 -140,-110 L40,-110 Q105,-110 105,-50 L105,-24 L38,0 L105,24 L105,50 Q105,110 40,110 L-140,110 Q-210,110 -210,55 Z', fill: '#1E1B4B', stroke: '#A78BFA', 'stroke-width': 4 }, gPhMech);
  // Charged amino acid side chains (+ and -) + ionic bonds
  const chgPts = [[-10, -45, '+', '#38BDF8'], [-10, 45, '−', '#F06A8A'], [42, -32, '−', '#F06A8A'], [42, 32, '+', '#38BDF8']];
  chgPts.forEach(([x, y, sgn, col]) => {
    E('circle', { cx: x, cy: y, r: 16, fill: col, stroke: '#0C1826', 'stroke-width': 2.5 }, gPhMech);
    T(gPhMech, x, y + 7, sgn, { size: 24, weight: 800, anchor: 'middle', fill: '#0C1826' });
  });
  const bond1 = E('line', { x1: -10, y1: -28, x2: -10, y2: 28, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '5 4' }, gPhMech);
  const bond2 = E('line', { x1: 42, y1: -15, x2: 42, y2: 15, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '5 4' }, gPhMech);
  // Floating H+ and OH- ions attacking from right
  const hIon = chip(gPhMech, 'H⁺ (acid)', { size: 20, fill: '#991B1B', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  const ohIon = chip(gPhMech, 'OH⁻ (alkali)', { size: 20, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  T(gPhMech, -125, 6, 'Charged\nside chains', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', lh: 24 });
  T(gPhMech, 0, 144, 'Extreme pH (**1** or **12**) breaks bonds → **PERMANENT DENATURATION!**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gPhMech, 0, 184, '✗ NEVER write that "the enzyme does not like the pH"!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. SHOWPIECE: Triple pH Bell Curves (Pepsin pH 2, Amylase pH 7, Trypsin pH 8)
  const gPhTrio = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gPhTrio);
  const phTitle = T(gPhTrio, 0, -184, 'DIFFERENT ENZYMES HAVE DIFFERENT OPTIMUM pH', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const px = ph => -280 + (ph - 1) * 46; // pH 1 -> -280, pH 13 -> +272
  const py = r => 112 - r * 195;
  // Axes
  E('line', { x1: -295, y1: 112, x2: 295, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, gPhTrio);
  E('line', { x1: -295, y1: 112, x2: -295, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, gPhTrio);
  [1, 2, 4, 6, 7, 8, 10, 12].forEach(v => {
    const x = px(v);
    E('line', { x1: x, y1: 112, x2: x, y2: 120, stroke: '#94A3B8', 'stroke-width': 2 }, gPhTrio);
    T(gPhTrio, x, 140, String(v), { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(gPhTrio, 0, 168, 'pH  (acidic ← 7 neutral → alkaline)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gPhTrio, -322, -8, 'Rate', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const bellPath = (opt, spread) => {
    const arr = [];
    for (let ph = Math.max(0.7, opt - spread * 2.2); ph <= Math.min(13.2, opt + spread * 2.2); ph += 0.25) {
      const z = (ph - opt) / spread;
      arr.push([px(ph), py(Math.exp(-0.5 * z * z) * 0.92)]);
    }
    return openPath(arr);
  };
  const cPep = E('path', { d: bellPath(2, 0.9), fill: 'none', stroke: '#F06A8A', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, gPhTrio);
  const cAmy = E('path', { d: bellPath(7, 1.25), fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, gPhTrio);
  const cTry = E('path', { d: bellPath(8, 1.2), fill: 'none', stroke: '#A78BFA', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, gPhTrio);

  const lPep = T(gPhTrio, px(2.3), -122, 'Pepsin\n(pH 2 · stomach)', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF', lh: 20 });
  const lAmy = T(gPhTrio, px(6.1), -128, 'Amylase &\nCatalase (pH 7)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', lh: 19 });
  const lTry = T(gPhTrio, px(10.3), -92, 'Trypsin\n(pH 8 · small\nintestine)', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD', lh: 19 });

  // Pepsin-in-intestine callout marker (lights up during peptrap!)
  const pepTrapMarker = G(gPhTrio);
  E('rect', { x: px(7) - 10, y: -82, width: px(8.3) - px(7) + 20, height: 194, rx: 10, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, pepTrapMarker);
  const trapPill = chip(pepTrapMarker, 'Pepsin at pH 7–8 → ACTIVITY PLUNGES!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(trapPill, 20, 210);

  // 4. SHOWPIECE: Substrate Concentration Curve + Supermarket-Till Saturation Panel (active across subintro & tills)
  const gSub = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gSub);
  T(gSub, 0, -184, 'SUBSTRATE CONCENTRATION: RISE THEN PLATEAU', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left half: Rise-then-plateau graph (x: -310..20, y: -120..120)
  E('line', { x1: -310, y1: 115, x2: 18, y2: 115, stroke: '#94A3B8', 'stroke-width': 3 }, gSub);
  E('line', { x1: -310, y1: 115, x2: -310, y2: -130, stroke: '#94A3B8', 'stroke-width': 3 }, gSub);
  T(gSub, -145, 148, 'Substrate concentration →', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gSub, -334, -8, 'Rate', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const subCurve = E('path', { d: 'M-310,113 C-270,50 -235,-58 -165,-86 C-110,-104 -55,-106 12,-106', fill: 'none', stroke: '#56D69B', 'stroke-width': 5.5, pathLength: 1, 'stroke-dasharray': '1 1' }, gSub);
  E('line', { x1: -155, y1: -106, x2: 12, y2: -106, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, gSub);
  T(gSub, -186, 48, 'Phase 1:\nRising\n(spare sites)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 20 });
  T(gSub, -72, -62, 'Phase 2: PLATEAU\n(saturated!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 21 });

  // Right half: 4 Active-Site "Supermarket Tills" filling up
  const tillsG = G(gSub); tr(tillsG, 185, -15);
  E('rect', { x: -145, y: -125, width: 290, height: 260, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#334155', 'stroke-width': 2.5 }, tillsG);
  T(tillsG, 0, -94, 'ACTIVE-SITE "TILLS"', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tillSubs = [];
  for (let i = 0; i < 4; i++) {
    const ty = -54 + i * 44;
    E('rect', { x: -120, y: ty - 15, width: 92, height: 30, rx: 8, fill: '#0F766E', stroke: '#2DD4BF', 'stroke-width': 2 }, tillsG);
    T(tillsG, -74, ty + 6, `Site ${i + 1}`, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const sChip = E('rect', { x: -20, y: ty - 13, width: 76, height: 26, rx: 8, fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 2 }, tillsG);
    const sTxt = T(tillsG, 18, ty + 5, 'BUSY', { size: 14, weight: 800, anchor: 'middle', fill: '#0C1826' });
    tillSubs.push([sChip, sTxt]);
  }
  const queueDots = G(tillsG);
  for (let q = 0; q < 3; q++) E('circle', { cx: 88, cy: -34 + q * 36, r: 11, fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 2 }, queueDots);
  T(queueDots, 88, 72, 'Queue!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const satBadge = chip(gSub, 'NEVER FALLS — Substrate NEVER denatures enzymes!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(satBadge, 0, 192);

  // 5. Enzyme concentration card
  const cEnz = sci11Card(d.fg,
    '**INCREASE ENZYME CONCENTRATION (excess substrate):**\n• More enzyme = **more active sites** (more open supermarket tills!).\n• Rate **keeps rising** because more enzyme–substrate complexes form per second!',
    { w: 720, size: 26, tab: 'ENZYME LIMITING', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 6. 3-Graph Side-by-Side Comparison Board
  const gThree = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gThree);
  T(gThree, 0, -168, 'COMPARE ALL THREE ENZYME RATE GRAPHS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const minis = [
    [-225, 'TEMPERATURE', '#38BDF8', 'M-78,48 C-40,34 -12,-58 14,-66 C34,-66 56,14 78,48', 'Bell curve\n(denatures ↑)'],
    [0, 'pH', '#A78BFA', 'M-78,48 C-48,42 -26,-64 0,-64 C26,-64 48,42 78,48', 'Bell curve\n(denatures ↔)'],
    [225, 'SUBSTRATE', '#56D69B', 'M-78,48 C-56,-14 -32,-56 12,-60 L78,-60', 'Rises → Plateau\n(NEVER falls!)'],
  ];
  minis.forEach(([cx, ttl, col, pathD, note]) => {
    const mg = G(gThree); tr(mg, cx, 10);
    E('rect', { x: -100, y: -135, width: 200, height: 270, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, mg);
    T(mg, 0, -100, ttl, { size: 19, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -80, y1: 52, x2: 84, y2: 52, stroke: '#94A3B8', 'stroke-width': 2.5 }, mg);
    E('line', { x1: -80, y1: 52, x2: -80, y2: -76, stroke: '#94A3B8', 'stroke-width': 2.5 }, mg);
    E('path', { d: pathD, fill: 'none', stroke: col, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, mg);
    T(mg, 0, 88, note, { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
  });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('phmech') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('phtrio') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('peptrap') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 445, s: 1.0, mood: 'shock' } } })
    .shot(at('subintro') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tills') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('enzconc') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('three') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } });

  d.pop(cPhIntro, at('phintro') + 0.06, end('phintro') + 0.2, 780, 365);
  d.pop(gPhMech, at('phmech') + 0.05, end('phmech') + 0.2, 780, 385);
  d.pop(gPhTrio, at('phtrio') + 0.05, end('peptrap') + 0.2, 785, 385);
  d.pop(gSub, at('subintro') + 0.05, end('tills') + 0.2, 780, 385);
  d.pop(cEnz, at('enzconc') + 0.06, end('enzconc') + 0.2, 780, 365);
  d.pop(gThree, at('three') + 0.05, end('three') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('phmech') && t <= end('phmech') + 0.3) {
      const f = clamp((t - at('phmech')) / Math.max(0.1, end('phmech') - at('phmech')));
      const push = ease(clamp(f / 0.55));
      tr(hIon, lerp(255, 165, push), -56);
      tr(ohIon, lerp(255, 165, push), 56);
      const broken = f > 0.52 ? 0.25 : 1;
      op(bond1, broken); op(bond2, broken);
    }
    if (t >= at('phtrio') && t <= end('peptrap') + 0.3) {
      const p1 = P(t, mid('phtrio', 0.12), 0.9, easeOut);
      const p2 = P(t, mid('phtrio', 0.42), 0.9, easeOut);
      const p3 = P(t, mid('phtrio', 0.68), 0.9, easeOut);
      cPep.setAttribute('stroke-dashoffset', (1 - p1).toFixed(4)); op(lPep, p1);
      cAmy.setAttribute('stroke-dashoffset', (1 - p2).toFixed(4)); op(lAmy, p2);
      cTry.setAttribute('stroke-dashoffset', (1 - p3).toFixed(4)); op(lTry, p3);
      const onTrap = t >= at('peptrap') - 0.05;
      op(pepTrapMarker, onTrap ? 1 : 0);
      setText(phTitle, onTrap ? 'PEPSIN IN THE SMALL INTESTINE (pH 7–8)!' : 'DIFFERENT ENZYMES HAVE DIFFERENT OPTIMUM pH');
    }
    if (t >= at('subintro') && t <= end('tills') + 0.3) {
      const pCurve = P(t, at('subintro') + 0.15, 1.5, easeOut);
      subCurve.setAttribute('stroke-dashoffset', (1 - pCurve).toFixed(4));
      const inTills = t >= at('tills') - 0.05;
      const f = inTills ? clamp((t - at('tills')) / Math.max(0.1, end('tills') - at('tills'))) : 0;
      const busyCount = inTills ? (f < 0.45 ? 2 : 4) : 2;
      tillSubs.forEach(([sChip, sTxt], idx) => {
        const busy = idx < busyCount;
        op(sChip, busy ? 1 : 0.18);
        setText(sTxt, busy ? 'BUSY' : 'FREE');
        sTxt.setAttribute('fill', busy ? '#0C1826' : '#94A3B8');
      });
      op(queueDots, inTills && f >= 0.48 ? 1 : 0);
    }
  };
});
