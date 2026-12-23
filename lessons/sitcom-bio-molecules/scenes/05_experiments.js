/* Scene 5: Sucrose (non-reducing sugar hydrolysis + NaHCO3 neutralisation), Vitamin C DCPIP test
   with animated Drop-Counter comparison (Fresh 8 drops vs Stored 20 drops -> fewer drops = higher
   concentration), and Fair-Test Experimental Design (IV / DV / CVs, positive & negative controls,
   false negatives & dark-juice blanks). */
scene('experiments', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // === PANEL A: NON-REDUCING SUGAR (SUCROSE) TRAP & 3-STEP RESCUE ('suc1', 'suc2') ===
  const sucPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, sucPanel);
  T(sucPanel, 0, -180, 'NON-REDUCING SUGAR: SUCROSE (BEYOND 4BI1)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // View 1: Normal Benedict's stays blue ('suc1')
  const sucTrapView = G(sucPanel);
  const tBlue = testTube(sucTrapView, 48, 160, { level: 0.65, liquid: '#2563EB' }); tr(tBlue, -185, -10);
  T(sucTrapView, -185, 102, "Normal Benedict's\nstays BLUE!", { size: 19, weight: 800, anchor: 'middle', fill: '#93C5FD', lh: 24 });
  E('rect', { x: -95, y: -115, width: 415, height: 220, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, sucTrapView);
  T(sucTrapView, 112, -74, '✗  DO NOT SAY "ZERO SUGAR"!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sucTrapView, 112, -30, 'Blue only proves NO reducing sugar.', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sucTrapView, 112, 10, '**Sucrose** is a **non-reducing sugar**:', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(sucTrapView, 112, 46, 'its reactive groups are locked inside\nthe glycosidic bond!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 25 });

  // View 2: 3-Step Acid Hydrolysis + Neutralisation + Re-test ('suc2')
  const sucStepsView = G(sucPanel);
  const sBoxes = [
    ['1. HYDROLYSE', 'Boil with **dilute HCl**\nSucrose splits →\nGlucose + Fructose', '#F5B731', -222],
    ['2. NEUTRALISE', 'Cool + add **NaHCO₃**\nBenedict’s needs\n**alkaline** pH!', '#38BDF8', 0],
    ['3. RE-TEST', "**Benedict's + 80°C**\nRe-test forms\n**brick-red** ppt!", '#56D69B', 222],
  ].map(([title, body, col, cx]) => {
    const g = G(sucStepsView);
    E('rect', { x: cx - 102, y: -112, width: 204, height: 215, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, cx, -74, title, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, -26, body, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 27 });
    return g;
  });
  arrow(sucStepsView, -118, -8, -104, -8, { color: '#FFE45C', width: 4, head: 9 });
  arrow(sucStepsView, 104, -8, 118, -8, { color: '#FFE45C', width: 4, head: 9 });
  T(sucStepsView, 0, 152, 'Skip **NaHCO₃** neutralisation → acid blocks Benedict’s (**false negative**)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // === PANEL B: VITAMIN C DCPIP TEST & LIVE DROP-COUNTER ('dcpip', 'drops') ===
  const dcpPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, dcpPanel);
  const dcpTitle = T(dcpPanel, 0, -184, 'TEST 5: VITAMIN C — DCPIP, NO HEAT (BEYOND 4BI1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left tube: Fresh juice (8 drops)
  T(dcpPanel, -165, -134, 'FRESH ORANGE JUICE', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const tFresh = testTube(dcpPanel, 48, 155, { level: 0.65, liquid: '#2563EB' }); tr(tFresh, -165, -10);
  const dFresh = E('circle', { cx: -165, cy: -102, r: 6.5, fill: '#FB923C' }, dcpPanel);
  const freshBadge = chip(dcpPanel, '8 drops → Colourless', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(freshBadge, -165, 108);
  T(dcpPanel, -165, 148, 'HIGH vitamin C concentration', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right tube: Stored juice (20 drops)
  const storedG = G(dcpPanel);
  T(storedG, 165, -134, 'STORED ORANGE JUICE', { size: 20, weight: 800, anchor: 'middle', fill: '#F5B731' });
  const tStored = testTube(storedG, 48, 155, { level: 0.65, liquid: '#2563EB' }); tr(tStored, 165, -10);
  const dStored = E('circle', { cx: 165, cy: -102, r: 6.5, fill: '#FDBA74' }, storedG);
  const storedBadge = chip(storedG, '20 drops → Colourless', { size: 20, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' }); tr(storedBadge, 165, 108);
  T(storedG, 165, 148, 'LOWER vitamin C (NOT zero!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  const dcpFoot = T(dcpPanel, 0, 196, '', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // === PANEL C: FAIR-TEST DESIGN & CONTROLS ('plan') ===
  const planSteps = sci11Steps(d.fg, 'FAIR-TEST EXPERIMENTAL DESIGN (IV · DV · CV)', [
    ['IV & DV', '**IV:** food sample · **DV:** colour / drops'],
    ['CONTROLS', '**CVs:** volumes, temp, time & drop size'],
    ['POS CTRL', 'Known sample → proves **reagent works**'],
    ['NEG CTRL', '**Distilled water** → **no false positive**'],
  ], { w: 720, stroke: SCI11.accent });

  // === PANEL D: THREE LAB ERRORS TO DODGE ('errors') ===
  const errCard = sci11Card(d.fg,
    '**THREE CLASSIC EXPERIMENTAL ERRORS:**\n• Forgetting to heat Benedict’s → **false negative** (present, reads absent)\n• Skipping **NaHCO₃ neutralisation** after HCl → blocks Benedict’s\n• **Dark-coloured juice** masks colour → **dilute, filter, or add a blank**!',
    { w: 710, size: 25, tab: 'AVOID FALSE RESULTS', tabCol: '#C62828', stroke: '#FF6B6B', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('suc2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('dcpip') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('drops') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('plan') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('errors') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(sucPanel, at('suc1') + 0.05, end('suc2') + 0.2, 780, 385);
  d.pop(dcpPanel, at('dcpip') + 0.05, end('drops') + 0.2, 780, 385);
  d.pop(planSteps, at('plan') + 0.06, end('plan') + 0.2, 780, 380);
  d.pop(errCard, at('errors') + 0.06, end('errors') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    // Sucrose trap vs 3-step rescue
    if (t >= at('suc1') && t <= end('suc2') + 0.3) {
      const onSteps = t >= at('suc2') - 0.05;
      op(sucTrapView, onSteps ? 0 : 1);
      op(sucStepsView, onSteps ? 1 : 0);
      if (onSteps) {
        sBoxes.forEach((g, i) => op(g, P(t, at('suc2') + i * 0.9, 0.45, pop)));
      }
    }
    // DCPIP animation across dcpip -> drops
    if (t >= at('dcpip') && t <= end('drops') + 0.3) {
      const onDrops = t >= at('drops') - 0.05;
      op(storedG, onDrops ? 1 : 0.2);
      // Fresh juice decolourises faster
      const pF = P(t, at('dcpip') + 1.0, 1.8, ease);
      attr(tFresh.liquid, 'opacity', lerp(0.88, 0.14, pF));
      const fDropCycle = (t * 2.4) % 1;
      attr(dFresh, 'cy', lerp(-102, -32, fDropCycle));
      op(dFresh, pF < 0.95 ? 1 : 0);
      // Stored juice decolourises during 'drops'
      const pS = onDrops ? P(t, at('drops') + 0.8, 2.4, ease) : 0;
      attr(tStored.liquid, 'opacity', lerp(0.88, 0.14, pS));
      const sDropCycle = (t * 3.1) % 1;
      attr(dStored, 'cy', lerp(-102, -32, sDropCycle));
      op(dStored, onDrops && pS < 0.95 ? 1 : 0);
      setText(dcpFoot, onDrops
        ? 'FEWER drops = MORE vitamin C (stored juice oxidised in storage!)'
        : '2 cm³ blue DCPIP → decolourised (colourless) by vitamin C');
    }
    if (t >= at('plan') && t <= end('plan') + 0.3) {
      const p = (t - at('plan')) / Math.max(1, end('plan') - at('plan'));
      planSteps.step(1 + p * 4.2);
    }
  };
});
