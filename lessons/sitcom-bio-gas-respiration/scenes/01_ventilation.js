/* Scene 1: Human breathing system (airway sequence + mucociliary escalator),
   bespoke Animated Thorax Bell-Jar Ventilation Piston (inspiration vs expiration + bell-jar model),
   and Exercise Minute-Ventilation & Chemoreceptor CO2/pH Trigger Panel. */
scene('ventilation', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. Airway Pathway & Mucociliary Escalator Panel ('pathway' + 'escalator')
  const airG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, airG);
  const airTitle = T(airG, 0, -194, 'HUMAN BREATHING SYSTEM — STRICT AIRWAY ORDER', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Lungs schematic + airway flow chain
  const airwayLeft = G(airG);
  const lg1 = lungs(airwayLeft, 0.78); tr(lg1, -172, 18);
  // Diaphragm dome under lungs
  E('path', { d: 'M-288,144 Q-172,102 -56,144', fill: 'none', stroke: '#FB7185', 'stroke-width': 7, 'stroke-linecap': 'round' }, airwayLeft);
  T(airwayLeft, -172, 174, 'Diaphragm + Ribcage + Pleura', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Right: 5-step airway boxes (shown during 'pathway')
  const seqG = G(airG);
  const steps = [
    ['1. NOSE / MOUTH', 'Air enters, warmed & moistened', '#38BDF8'],
    ['2. TRACHEA', 'C-shaped cartilage rings hold open', '#2DD4BF'],
    ['3. BRONCHI (×2)', 'One bronchus enters each lung', '#56D69B'],
    ['4. BRONCHIOLES', 'Smaller branching air tubes', '#F5B731'],
    ['5. ALVEOLI', 'Tiny air sacs for gas exchange!', '#C4B5FD'],
  ];
  const stepEls = steps.map(([hdr, desc, col], i) => {
    const sg = G(seqG), y = -132 + i * 64;
    E('rect', { x: 0, y: y - 24, width: 332, height: 54, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, sg);
    T(sg, 14, y - 2, hdr, { size: 17.5, weight: 800, fill: col });
    T(sg, 14, y + 20, desc, { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
    return sg;
  });
  T(seqG, 166, 204, 'Never swap bronchi (big) & bronchioles (small)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Mucociliary Escalator panel (swaps in during 'escalator')
  const escG = G(airG);
  E('rect', { x: -4, y: -150, width: 338, height: 356, rx: 16, fill: 'rgba(20,83,45,0.24)', stroke: '#56D69B', 'stroke-width': 3 }, escG);
  T(escG, 165, -116, 'MUCOCILIARY ESCALATOR', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Epithelial cells along bottom
  for (let i = 0; i < 6; i++) {
    const cx = 22 + i * 52;
    const isGob = i === 1 || i === 4;
    E('rect', { x: cx, y: 18, width: 46, height: 58, rx: 8, fill: isGob ? '#0E7490' : '#1E3A5F', stroke: isGob ? '#38BDF8' : '#94A3B8', 'stroke-width': 2.5 }, escG);
    if (isGob) {
      E('ellipse', { cx: cx + 23, cy: 36, rx: 13, ry: 15, fill: '#86EFAC', opacity: 0.9 }, escG);
    }
  }
  // Animated waving cilia hairs
  const ciliaLines = [];
  [0, 2, 3, 5].forEach(i => {
    for (let k = 0; k < 4; k++) {
      const bx = 28 + i * 52 + k * 11;
      const cl = E('path', { d: `M${bx},18 Q${bx},-6 ${bx},-22`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-linecap': 'round' }, escG);
      ciliaLines.push({ cl, bx, ph: i * 0.4 + k * 0.25 });
    }
  });
  // Sticky mucus layer + trapped particles sweeping right->up
  E('path', { d: 'M16,-34 Q90,-52 165,-34 T316,-34 L316,-14 L16,-14 Z', fill: 'rgba(134,239,172,0.48)', stroke: '#56D69B', 'stroke-width': 2 }, escG);
  const germs = [];
  for (let i = 0; i < 4; i++) {
    germs.push(E('circle', { cx: 40 + i * 70, cy: -28, r: 7, fill: '#FB7185', stroke: '#FFE4E6', 'stroke-width': 1.5 }, escG));
  }
  arrow(escG, 40, -68, 290, -68, { color: '#FFE45C', width: 4.5, head: 13 });
  T(escG, 165, -80, 'Cilia sweep mucus UP to throat →', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(escG, 165, 114, '**Goblet cells:** secrete mucus (traps dust/germs)', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#38BDF8', font: FB });
  T(escG, 165, 146, '**Ciliated cells:** beat cilia upward to swallow!', { size: 15, weight: 700, anchor: 'middle', fill: '#FEF3C7', boldFill: '#FFE45C', font: FB });
  T(escG, 165, 182, 'Protects delicate alveoli from infection', { size: 15, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // 2. SHOWPIECE: Animated Thorax Bell-Jar Ventilation Piston ('inhale' + 'exhale' + 'belljar')
  const ventG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ventG);
  const ventTitle = T(ventG, 0, -194, 'VENTILATION — INSPIRATION vs EXPIRATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Animated Thorax / Bell-Jar Piston chamber
  const chamber = G(ventG); tr(chamber, -172, 10);
  // Bell-jar outline (dims unless 'belljar' active)
  const jarShell = E('path', {
    d: 'M-22,-154 L-22,-118 Q-132,-104 -138,14 L-138,116 L138,116 L138,14 Q132,-104 22,-118 L22,-154',
    fill: 'rgba(186,230,253,0.08)', stroke: '#93C5FD', 'stroke-width': 4.5, 'stroke-linejoin': 'round',
  }, chamber);
  // Ribcage arcs (move out/up on inhale, in/down on exhale)
  const ribL = G(chamber), ribR = G(chamber);
  [-56, -12, 32].forEach(ry => {
    E('path', { d: `M-112,${ry} Q-136,${ry + 10} -112,${ry + 24}`, fill: 'none', stroke: '#FDE68A', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, ribL);
    E('path', { d: `M112,${ry} Q136,${ry + 10} 112,${ry + 24}`, fill: 'none', stroke: '#FDE68A', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, ribR);
  });
  // Animated lungs inside thorax
  const vLungs = lungs(chamber, 0.72); tr(vLungs, 0, -18);
  // Animated diaphragm curve (flattens downward on inhale, domes upward on exhale)
  const diaph = E('path', { d: 'M-130,114 Q0,62 130,114', fill: 'none', stroke: '#FB7185', 'stroke-width': 9, 'stroke-linecap': 'round' }, chamber);
  const pullKnob = E('circle', { cx: 0, cy: 118, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, chamber);
  const diaphLbl = T(chamber, 0, 152, 'Diaphragm: CONTRACTS & FLATTENS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });
  // Airflow arrow at top of trachea
  const airInArr = arrow(chamber, 0, -162, 0, -110, { color: '#56D69B', width: 6, head: 14 });
  const airOutArr = arrow(chamber, 0, -110, 0, -162, { color: '#F5B731', width: 6, head: 14 });
  const airDirTxt = T(chamber, 68, -138, 'AIR IN', { size: 18, weight: 800, anchor: 'start', fill: '#56D69B' });

  // Right half: Live Volume & Pressure Meters + Step Box (during inhale/exhale)
  const vpBox = G(ventG); tr(vpBox, 168, 0);
  const vPhaseChip = chip(vpBox, 'INSPIRATION (BREATHING IN)', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#BBF7D0' });
  tr(vPhaseChip, 0, -138);
  const vmVol = meter(vpBox, { w: 280, h: 24, color: '#38BDF8', label: 'Thoracic Volume', labelSize: 18, labelFill: '#BAE6FD' }); tr(vmVol, -140, -76);
  const vmPres = meter(vpBox, { w: 280, h: 24, color: '#FB7185', label: 'Internal Pressure vs Atm', labelSize: 18, labelFill: '#FDA4AF' }); tr(vmPres, -140, -4);
  E('rect', { x: -158, y: 42, width: 316, height: 162, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, vpBox);
  const vpL1 = T(vpBox, 0, 74, '', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const vpL2 = T(vpBox, 0, 106, '', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  const vpL3 = T(vpBox, 0, 138, '', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const vpL4 = T(vpBox, 0, 174, '', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right half: Bell-jar mapping overlay (swaps in during 'belljar')
  const bjBox = G(ventG); tr(bjBox, 168, 0);
  E('rect', { x: -162, y: -150, width: 324, height: 356, rx: 16, fill: 'rgba(30,41,59,0.94)', stroke: '#38BDF8', 'stroke-width': 3 }, bjBox);
  T(bjBox, 0, -114, 'BELL-JAR MODEL KEY', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  [
    ['Bell jar', 'Thorax / ribcage'],
    ['Y-tube', 'Trachea & bronchi'],
    ['Balloons', 'Lungs (no muscle)'],
    ['Rubber sheet', 'Diaphragm (down=IN)'],
  ].forEach(([part, rep], i) => {
    const y = -74 + i * 54;
    E('rect', { x: -146, y: y - 16, width: 292, height: 42, rx: 8, fill: 'rgba(15,23,42,0.85)', stroke: 'rgba(56,189,248,0.45)', 'stroke-width': 1.5 }, bjBox);
    T(bjBox, -134, y + 10, `${part} →`, { size: 14, weight: 800, fill: '#FFE45C', font: FB });
    T(bjBox, 134, y + 10, rep, { size: 13.5, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
  });
  E('rect', { x: -144, y: 136, width: 288, height: 56, rx: 10, fill: 'rgba(153,27,27,0.45)', stroke: '#FB7185', 'stroke-width': 2 }, bjBox);
  T(bjBox, 0, 160, 'LIMITATION: Rigid glass jar has', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });
  T(bjBox, 0, 180, 'NO moving ribs or intercostals!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Exercise Minute-Ventilation & Chemoreceptor CO2/pH Panel ('exercise' + 'chemo')
  const exG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, exG);
  const exTitle = T(exG, 0, -194, 'EXERCISE: MINUTE VENTILATION & BLOOD CO₂ TRIGGER', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sub-panel A: Minute Ventilation bars ('exercise')
  const mvSub = G(exG);
  T(mvSub, 0, -142, 'Minute Ventilation = Breathing Rate × Tidal Volume', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  // Rest bar
  E('rect', { x: -326, y: -112, width: 652, height: 102, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, mvSub);
  T(mvSub, -304, -76, 'AT REST', { size: 20, weight: 800, fill: '#38BDF8' });
  T(mvSub, -304, -44, '14 breaths/min × 500 cm³ = **7,000 cm³/min**', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  const barRest = E('rect', { x: -304, y: -30, width: 70, height: 12, rx: 6, fill: '#38BDF8' }, mvSub);
  // Intense exercise bar
  E('rect', { x: -326, y: 10, width: 652, height: 112, rx: 14, fill: 'rgba(20,83,45,0.35)', stroke: '#56D69B', 'stroke-width': 3 }, mvSub);
  T(mvSub, -304, 46, 'INTENSE EXERCISE', { size: 20, weight: 800, fill: '#56D69B' });
  T(mvSub, -304, 78, '38 breaths/min × 1,600 cm³ = **60,800 cm³/min**', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  const barRun = E('rect', { x: -304, y: 94, width: 604, height: 14, rx: 7, fill: '#56D69B' }, mvSub);
  const multChip = chip(mvSub, '8.7× MORE AIR TO ALVEOLI + FASTER HEART RATE!', { size: 18, fill: '#78350F', stroke: '#F5B731', sw: 2.5, color: '#FEF3C7' });
  tr(multChip, 0, 174);

  // Sub-panel B: Chemoreceptor CO2/pH Control Loop ('chemo')
  const chSub = G(exG);
  const chSteps = [
    [-250, -56, '#FB7185', '1. WORKING MUSCLES', 'Respire faster →\nextra CO₂ in blood'],
    [0,    -56, '#F5B731', '2. BLOOD pH FALLS', 'CO₂ dissolves → weak\nacid lowers blood pH'],
    [250,  -56, '#38BDF8', '3. CHEMORECEPTORS', 'Brain detects high CO₂\n& falling pH!'],
  ];
  chSteps.forEach(([cx, cy, col, hdr, txt]) => {
    E('rect', { x: cx - 104, y: cy - 72, width: 208, height: 148, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, chSub);
    T(chSub, cx, cy - 36, hdr, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(chSub, cx, cy + 8, txt, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
  });
  arrow(chSub, -142, -56, -108, -56, { color: '#FFE45C', width: 4, head: 11 });
  arrow(chSub, 108, -56, 142, -56, { color: '#FFE45C', width: 4, head: 11 });
  E('rect', { x: -326, y: 42, width: 652, height: 76, rx: 14, fill: 'rgba(20,83,45,0.4)', stroke: '#56D69B', 'stroke-width': 3 }, chSub);
  T(chSub, 0, 74, '4. NERVE SIGNALS → DIAPHRAGM, INTERCOSTALS & HEART', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(chSub, 0, 102, 'Faster + deeper breathing clears CO₂ & delivers O₂ faster!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const trapCh = chip(chSub, 'EXAM TRAP: Primary trigger is RISING CO₂ / pH ↓ — NOT low O₂!', { size: 16.5, fill: '#991B1B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(trapCh, 0, 168);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('escalator') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('inhale') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('exhale') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('belljar') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('exercise') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('chemo') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } });

  d.pop(airG, at('pathway') + 0.05, end('escalator') + 0.2, 785, 385);
  d.pop(ventG, at('inhale') + 0.05, end('belljar') + 0.2, 785, 385);
  d.pop(exG, at('exercise') + 0.05, end('chemo') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('pathway') && t <= end('escalator') + 0.3) {
      const onEsc = t >= at('escalator') - 0.05;
      lg1.set(0.35 + 0.55 * wave(t, 2.8));
      op(seqG, onEsc ? 0 : 1);
      op(escG, onEsc ? 1 : 0);
      setText(airTitle, onEsc ? 'AIRWAY PROTECTION — MUCOCILIARY ESCALATOR' : 'HUMAN BREATHING SYSTEM — STRICT AIRWAY ORDER');
      if (!onEsc) {
        const f = clamp((t - at('pathway')) / Math.max(0.5, end('pathway') - at('pathway')));
        stepEls.forEach((el, i) => op(el, P(f, i * 0.16, 0.14, pop)));
      } else {
        ciliaLines.forEach(({ cl, bx, ph }) => {
          const bend = Math.sin(t * 7 + ph) * 10 + 6;
          attr(cl, 'd', `M${bx},18 Q${(bx + bend * 0.5).toFixed(1)},-4 ${(bx + bend).toFixed(1)},-22`);
        });
        germs.forEach((g, i) => {
          const x = 32 + ((i * 74 + t * 52) % 276);
          attr(g, 'cx', x);
          attr(g, 'cy', -26 + Math.sin(t * 4 + i) * 3);
        });
      }
    }
    if (t >= at('inhale') && t <= end('belljar') + 0.3) {
      const onEx = t >= at('exhale') - 0.05 && t < at('belljar') - 0.05;
      const onBj = t >= at('belljar') - 0.05;
      let breath = 0.5;
      if (onBj) {
        breath = 0.2 + 0.8 * wave(t, 2.8);
      } else if (onEx) {
        breath = 1 - P(t, at('exhale') + 0.25, 1.4, ease);
      } else {
        breath = P(t, at('inhale') + 0.25, 1.4, ease);
      }
      // Diaphragm flattens downward (y=114, qy=118) when breath=1; domes upward (qy=58) when breath=0
      const qy = lerp(56, 126, breath);
      attr(diaph, 'd', `M-130,114 Q0,${qy.toFixed(1)} 130,114`);
      attr(pullKnob, 'cy', (qy * 0.5 + 62).toFixed(1));
      op(pullKnob, onBj ? 1 : 0);
      op(jarShell, onBj ? 1 : 0.22);
      const ribDx = lerp(-6, 12, breath), ribDy = lerp(6, -10, breath);
      tr(ribL, -ribDx, ribDy);
      tr(ribR, ribDx, ribDy);
      op(ribL, onBj ? 0.15 : 1);
      op(ribR, onBj ? 0.15 : 1);
      vLungs.set(breath);
      op(vpBox, onBj ? 0 : 1);
      op(bjBox, onBj ? 1 : 0);
      if (onBj) {
        setText(ventTitle, 'THE BELL-JAR MODEL OF VENTILATION');
        setText(diaphLbl, 'Pull rubber sheet DOWN → balloons inflate!');
        op(airInArr, breath > 0.45 ? 1 : 0.25); op(airOutArr, 0);
        setText(airDirTxt, 'AIR IN'); attr(airDirTxt, 'fill', '#56D69B');
      } else if (onEx) {
        setText(ventTitle, 'EXPIRATION (BREATHING OUT) — PASSIVE AT REST');
        setText(diaphLbl, 'Diaphragm RELAXES → domes UP');
        op(airInArr, 0); op(airOutArr, 1);
        setText(airDirTxt, 'AIR OUT'); attr(airDirTxt, 'fill', '#F5B731');
        setText(vPhaseChip.label, 'EXPIRATION (BREATHING OUT)');
        attr(vPhaseChip.box, 'fill', '#78350F'); attr(vPhaseChip.box, 'stroke', '#F5B731');
        vmVol.set(0.22 + 0.68 * breath);
        vmPres.set(0.92 - 0.68 * breath);
        setText(vpL1, 'Rest expiration = PASSIVE');
        setText(vpL2, 'Diaphragm & ext. intercostals RELAX');
        setText(vpL3, 'Vol ↓ → Pressure ↑ (> atm) → Air OUT');
        setText(vpL4, 'Forced exhale: INTERNAL intercostals contract');
      } else {
        setText(ventTitle, 'INSPIRATION (BREATHING IN) — BOYLE\'S LAW');
        setText(diaphLbl, 'Diaphragm CONTRACTS & FLATTENS');
        op(airInArr, 1); op(airOutArr, 0);
        setText(airDirTxt, 'AIR IN'); attr(airDirTxt, 'fill', '#56D69B');
        setText(vPhaseChip.label, 'INSPIRATION (BREATHING IN)');
        attr(vPhaseChip.box, 'fill', '#14532D'); attr(vPhaseChip.box, 'stroke', '#56D69B');
        vmVol.set(0.22 + 0.68 * breath);
        vmPres.set(0.92 - 0.68 * breath);
        setText(vpL1, 'Diaphragm contracts & FLATTENS');
        setText(vpL2, 'External intercostals → ribs UP & OUT');
        setText(vpL3, 'Vol ↑ → Pressure ↓ (< atm) → Air IN');
        setText(vpL4, 'Boyle\'s Law: P ∝ 1/V · Lungs have NO muscle!');
      }
    }
    if (t >= at('exercise') && t <= end('chemo') + 0.35) {
      const onCh = t >= at('chemo') - 0.05;
      op(mvSub, onCh ? 0 : 1);
      op(chSub, onCh ? 1 : 0);
      setText(exTitle, onCh ? 'CHEMORECEPTOR TRIGGER: BLOOD CO₂ & FALLING pH' : 'EXERCISE: MINUTE VENTILATION = RATE × TIDAL VOLUME');
      if (!onCh) {
        const p = P(t, at('exercise') + 0.3, 1.3, ease);
        attr(barRest, 'width', (70 * p).toFixed(1));
        attr(barRun, 'width', (604 * p).toFixed(1));
        op(multChip, P(p, 0.6, 0.35, pop));
      }
    }
  };
});
