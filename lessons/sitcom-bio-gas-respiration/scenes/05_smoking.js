/* Scene 5: Showpiece 1: Oxygen-Debt Lactic-Acid Liver Breakdown & Fit vs Unfit Recovery Card,
   Showpiece 2: Bespoke 4-Component Cigarette Smoke Damage Board (Tar, Nicotine, CO + Particulates),
   and Showpiece 3: Healthy Alveoli vs Emphysema Surface-Area Meter (Fick's Law & COPD). */
scene('smoking', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 1: Oxygen-Debt Lactic-Acid Liver Breakdown & Fit vs Unfit Recovery ('liver')
  const livG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, livG);
  T(livG, 0, -194, 'LACTIC ACID → LIVER BREAKDOWN & FITNESS RECOVERY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top flow: Muscle -> Blood -> Liver + O2 -> Glucose/Oxidised
  const lSteps = [
    [-242, -92, '#FB7185', 'MUSCLE', 'Anaerobic sprint\nbuilds lactic acid'],
    [-82,  -92, '#38BDF8', 'BLOOD', 'Carries lactic acid\naway to the liver'],
    [82,   -92, '#F5B731', 'LIVER + O₂', 'Oxygen debt repays\n& oxidises it'],
    [242,  -92, '#56D69B', 'CLEARED!', 'Rebuilt to glucose\nor fully oxidised!'],
  ];
  lSteps.forEach(([cx, cy, col, hdr, txt], i) => {
    E('rect', { x: cx - 70, y: cy - 58, width: 140, height: 118, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, livG);
    T(livG, cx, cy - 26, hdr, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(livG, cx, cy + 8, txt, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 19 });
    if (i < 3) arrow(livG, cx + 72, cy, cx + 88, cy, { color: '#FFE45C', width: 3.5, head: 9 });
  });

  // Fit vs Unfit comparison box
  E('rect', { x: -326, y: 0, width: 652, height: 206, rx: 16, fill: 'rgba(30,41,59,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, livG);
  T(livG, 0, 34, 'FIT ATHLETE vs UNFIT RUNNER RECOVERY', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Fit bar
  T(livG, -304, 76, 'FIT ATHLETE:', { size: 16, weight: 800, fill: '#56D69B' });
  T(livG, -172, 76, 'Faster O₂ → more aerobic → SMALLER oxygen debt!', { size: 14.5, weight: 700, fill: '#BBF7D0', font: FB });
  const fitBar = E('rect', { x: -304, y: 90, width: 220, height: 16, rx: 8, fill: '#56D69B' }, livG);
  T(livG, -70, 103, 'Fast pulse recovery ✓', { size: 14.5, weight: 800, fill: '#56D69B', font: FB });
  // Unfit bar
  T(livG, -304, 144, 'UNFIT RUNNER:', { size: 16, weight: 800, fill: '#FB7185' });
  T(livG, -158, 144, 'Less O₂ → more lactic acid → BIGGER oxygen debt!', { size: 14.5, weight: 700, fill: '#FECDD3', font: FB });
  const unfBar = E('rect', { x: -304, y: 158, width: 520, height: 16, rx: 8, fill: '#FB7185' }, livG);
  T(livG, 226, 171, 'Slow', { size: 14.5, weight: 800, fill: '#FDA4AF', font: FB });

  // 2. SHOWPIECE 2: 3+1 Cigarette Smoke Damage Board ('tar' + 'nicotine' + 'co' + 'swaptrap')
  const smkG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.bad, 'stroke-width': 4 }, smkG);
  const smkTitle = T(smkG, 0, -196, 'CIGARETTE SMOKE: EXACT CHEMICAL → EXACT DAMAGE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const smkCols = [
    {
      cx: -228, col: '#F59E0B', bg: 'rgba(120,53,15,0.38)', title: 'TAR',
      tag: 'Sticky mix with carcinogens',
      lines: '• Paralyses & destroys\n  airway **cilia**\n• Mucus & bacteria\n  → **bronchitis**\n• Carcinogens mutate\n  DNA → **lung cancer**',
    },
    {
      cx: 0, col: '#C4B5FD', bg: 'rgba(76,29,149,0.38)', title: 'NICOTINE',
      tag: 'Addictive Stimulant',
      lines: '• Causes tobacco\n  **addiction**\n• Raises **heart rate**\n  & **blood pressure**\n• **Vasoconstriction**\n  → **CHD** & strokes',
    },
    {
      cx: 228, col: '#FB7185', bg: 'rgba(136,19,55,0.38)', title: 'CARBON MONOXIDE',
      tag: 'Toxic Gas (CO)',
      lines: '• Binds **~200×** stronger\n  to haemoglobin\n• Forms **carboxy-**\n  **haemoglobin**\n• Blood carries **less O₂**\n  → **low birth weight**',
    },
  ];
  const smkEls = smkCols.map(c => {
    const cg = G(smkG);
    E('rect', { x: c.cx - 104, y: -156, width: 208, height: 312, rx: 16, fill: c.bg, stroke: c.col, 'stroke-width': 3 }, cg);
    T(cg, c.cx, -122, c.title, { size: 17.5, weight: 800, anchor: 'middle', fill: c.col });
    E('rect', { x: c.cx - 88, y: -104, width: 176, height: 28, rx: 8, fill: 'rgba(15,23,42,0.8)' }, cg);
    T(cg, c.cx, -84, c.tag, { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(cg, c.cx - 90, -44, c.lines, { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });
    return cg;
  });
  E('rect', { x: -332, y: 168, width: 664, height: 50, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, smkG);
  const smkFoot = T(smkG, 0, 199, 'Never write "smoking is bad" — name the chemical AND its exact biological mechanism!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 3: Healthy Alveoli vs Emphysema Surface-Area Meter ('emphysema')
  const empG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, empG);
  T(empG, 0, -196, 'EMPHYSEMA & COPD — SLASHING SURFACE AREA', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Healthy (many small alveoli)
  E('rect', { x: -326, y: -156, width: 304, height: 248, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, empG);
  T(empG, -174, -124, 'HEALTHY ALVEOLI', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [[-248, -68], [-198, -74], [-148, -66], [-98, -72], [-234, -20], [-182, -24], [-132, -18], [-212, 26], [-156, 26]].forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 22, fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 2.5 }, empG);
  });
  T(empG, -174, 72, 'Many small sacs = HUGE surface area', { size: 15, weight: 800, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Right: Emphysema (few giant merged spaces)
  E('rect', { x: 22, y: -156, width: 304, height: 248, rx: 16, fill: 'rgba(136,19,55,0.34)', stroke: '#FB7185', 'stroke-width': 3 }, empG);
  T(empG, 174, -124, 'EMPHYSEMA (DAMAGED)', { size: 19, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const big1 = E('ellipse', { cx: 118, cy: -42, rx: 56, ry: 42, fill: 'rgba(251,113,133,0.2)', stroke: '#FB7185', 'stroke-width': 3 }, empG);
  const big2 = E('ellipse', { cx: 224, cy: -22, rx: 52, ry: 40, fill: 'rgba(251,113,133,0.2)', stroke: '#FB7185', 'stroke-width': 3 }, empG);
  const big3 = E('ellipse', { cx: 164, cy: 18, rx: 58, ry: 34, fill: 'rgba(251,113,133,0.2)', stroke: '#FB7185', 'stroke-width': 3 }, empG);
  T(empG, 174, 72, 'Walls destroyed → SMALL surface area!', { size: 15, weight: 800, anchor: 'middle', fill: '#FECDD3', font: FB });

  // Live Fick's Law Surface Area Meter + COPD note
  const saMeter = meter(empG, { w: 616, h: 24, color: '#FB7185', label: "Fick's Law Diffusion Surface Area (plummets in emphysema!)", labelSize: 17, labelFill: '#FFE45C' });
  tr(saMeter, -308, 134);
  T(empG, 0, 198, 'Less O₂ diffuses → **breathless even at rest** · Bronchitis + Emphysema = **COPD**', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('tar') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('nicotine') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'annoyed' } } })
    .shot(at('co') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'shock' } } })
    .shot(at('emphysema') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('swaptrap') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(livG, at('liver') + 0.05, end('liver') + 0.2, 785, 385);
  d.pop(smkG, at('tar') + 0.05, end('co') + 0.2, 785, 385);
  d.pop(empG, at('emphysema') + 0.05, end('emphysema') + 0.2, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('liver') && t <= end('liver') + 0.25) {
      const p = P(t, at('liver') + 0.4, 1.4, ease);
      attr(fitBar, 'width', (220 * p).toFixed(1));
      attr(unfBar, 'width', (520 * p).toFixed(1));
    }
    const inTar = t >= at('tar') - 0.02 && t < at('nicotine') - 0.05;
    const inNic = t >= at('nicotine') - 0.05 && t < at('co') - 0.05;
    const inCo  = t >= at('co') - 0.05 && t < at('emphysema') - 0.05;
    const inSwp = t >= at('swaptrap') - 0.05;
    if (inSwp) sci11Pop(smkG, t, at('swaptrap') + 0.05, 785, 385);
    else if (!inTar && !inNic && !inCo) op(smkG, 0);

    if (inTar || inNic || inCo || inSwp) {
      if (inTar) {
        op(smkEls[0], 1); op(smkEls[1], 0.3); op(smkEls[2], 0.3);
        setText(smkTitle, '1. TAR — DEAD CILIA, BRONCHITIS & LUNG CANCER');
        setText(smkFoot, 'Tar disables mucociliary escalator (infections) & contains DNA-mutating carcinogens!');
      } else if (inNic) {
        op(smkEls[0], 0.3); op(smkEls[1], 1); op(smkEls[2], 0.3);
        setText(smkTitle, '2. NICOTINE — ADDICTIVE STIMULANT & HEART DISEASE');
        setText(smkFoot, 'Raises heart rate & blood pressure + narrows vessels (atherosclerosis, clots, CHD)!');
      } else if (inCo) {
        op(smkEls[0], 0.3); op(smkEls[1], 0.3); op(smkEls[2], 1);
        setText(smkTitle, '3. CARBON MONOXIDE — CARBOXYHAEMOGLOBIN!');
        setText(smkFoot, 'Binds ~200× stronger than O₂ to haemoglobin → less O₂ carried & low birth weight!');
      } else {
        op(smkEls[0], 1); op(smkEls[1], 1); op(smkEls[2], 1);
        setText(smkTitle, 'ZERO-SWAP CHECK: TAR vs NICOTINE vs CO!');
        setText(smkFoot, 'Tar = cancer & cilia · CO = carboxyhaemoglobin · Nicotine = addiction · Emphysema = area!');
      }
    }
    if (t >= at('emphysema') && t <= end('emphysema') + 0.25) {
      const p = P(t, at('emphysema') + 0.25, 2.0, ease);
      saMeter.set(lerp(0.95, 0.24, p));
      const pulse = 1 + 0.04 * Math.sin(t * 4);
      attr(big1, 'rx', (56 * pulse).toFixed(1));
      attr(big2, 'rx', (52 * pulse).toFixed(1));
      attr(big3, 'rx', (58 * pulse).toFixed(1));
    }
  };
});
