/* Scene 5: Galaxies, redshift & the Big Bang.
   1. Scale of the Universe bar + Light-Year distance card (Milky Way 200-400B stars, 1 ly ≈ 9.46×10¹⁵ m, looking back in time).
   2. Showpiece: Animated Lab vs Redshifted Galaxy Spectral Lines + Inflating Cosmic Balloon (NO special centre!).
   3. Redshift formula & Worked Example 1 steps ((λ - λ₀)/λ₀ = v/c; 400 -> 420 nm -> v = 1.5×10⁷ m/s).
   4. Worked Example 2 & Denominator Trap steps (656 -> 689 nm; divide by λ₀ = 656 -> v = 1.51×10⁷ m/s).
   5. Showpiece: All-Sky CMBR Microwave Dome (Big Bang ~13.8B yr, stretched uniform microwaves from ALL directions)
      + Two Big Bang Pillars + slamming stamp ONLY BIG BANG EXPLAINS CMBR! (Steady State ruled out). */
scene('bigbang', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. Scale of the Universe & Light-Year Card
  const gScale = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gScale);
  T(gScale, 0, -180, 'GALAXIES, LIGHT-YEARS & THE SCALE OF THE UNIVERSE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const scales = [
    ['Solar\nSystem', 'Sun + 8 planets', -266, 118, '#F59E0B'],
    ['Milky Way', '200–400B stars\n~100,000 ly', -110, 166, '#38BDF8'],
    ['Andromeda', 'Nearest spiral\n~2.5M ly', 62, 148, '#56D69B'],
    ['Observable\nUniverse', '~2 trillion galaxies\n~93 billion ly', 236, 174, '#A78BFA'],
  ];
  scales.forEach(([title, sub, sx, sw, col]) => {
    E('rect', { x: sx - sw / 2, y: -144, width: sw, height: 130, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, gScale);
    T(gScale, sx, -110, title, { size: 16.5, weight: 800, anchor: 'middle', fill: col, lh: 19 });
    T(gScale, sx, -56, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 18 });
  });
  // Light-year definition box
  E('rect', { x: -328, y: 12, width: 656, height: 112, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#C4B5FD', 'stroke-width': 3 }, gScale);
  T(gScale, 0, 48, '**1 LIGHT-YEAR (ly) = A UNIT OF DISTANCE (NEVER TIME!)**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(gScale, 0, 82, 'Distance light travels in 1 year = c × t = **3.0 × 10⁸ × 3.15 × 10⁷ ≈ 9.46 × 10¹⁵ m**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  const lookBack = chip(gScale, '100 MILLION ly AWAY  =  LOOKING 100 MILLION YEARS BACK IN TIME!', { size: 16.5, w: 642, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(lookBack, 0, 170);

  // 2. SHOWPIECE: Lab vs Redshifted Galaxy Spectrum + Inflating Cosmic Balloon (redshift + expand)
  const gRed = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, gRed);
  T(gRed, 0, -188, 'COSMOLOGICAL REDSHIFT & THE EXPANDING UNIVERSE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Lab vs Distant Galaxy Spectral Bars
  E('rect', { x: -338, y: -158, width: 416, height: 288, rx: 14, fill: '#071120', stroke: '#334155', 'stroke-width': 2.5 }, gRed);
  const specG = linGrad('#7C3AED', '#EF4444', false);
  T(gRed, -322, -132, 'LABORATORY SOURCE (at rest)', { size: 15, weight: 800, fill: '#BAE6FD' });
  E('rect', { x: -322, y: -120, width: 382, height: 38, rx: 6, fill: specG, stroke: '#94A3B8', 'stroke-width': 1.5 }, gRed);
  // Reference dark absorption lines at x = -222, -142, -52
  const refXs = [-222, -142, -52];
  refXs.forEach(rx => E('rect', { x: rx, y: -120, width: 6, height: 38, fill: '#060E1A' }, gRed));
  T(gRed, -320, -64, 'BLUE (shorter λ)', { size: 13, weight: 800, fill: '#60A5FA' });
  T(gRed, 58, -64, 'RED (longer λ)', { size: 13, weight: 800, anchor: 'end', fill: '#FB7185' });

  // Distant receding galaxy spectrum (label placed cleanly below bar so shift arrows never cross text!)
  E('rect', { x: -322, y: -6, width: 382, height: 38, rx: 6, fill: specG, stroke: '#FB7185', 'stroke-width': 2 }, gRed);
  const galLines = refXs.map(rx => E('rect', { x: rx + 58, y: -6, width: 6, height: 38, fill: '#060E1A' }, gRed));
  // Shift arrows cleanly in empty band between the two bars (y: -58..-10)
  const shArrows = refXs.map(rx => arrow(gRed, rx + 3, -54, rx + 61, -10, { color: '#FFE45C', width: 3, head: 10 }));
  T(gRed, -322, 54, 'DISTANT GALAXY (receding →)', { size: 15, weight: 800, fill: '#FDA4AF' });
  T(gRed, -130, 82, 'Lines shift RIGHT (longer λ) = **REDSHIFT**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FB7185', font: FB });
  T(gRed, -130, 108, 'Moving AWAY · (Blueshift = moving TOWARD)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right half: Inflating Cosmic Balloon Model (highlights on `expand`)
  const balG = G(gRed);
  E('rect', { x: 92, y: -158, width: 246, height: 288, rx: 14, fill: '#071120', stroke: '#38BDF8', 'stroke-width': 2.5 }, balG);
  T(balG, 215, -130, 'EXPANDING SPACE', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const balShell = E('circle', { cx: 215, cy: -16, r: 70, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, balG);
  const balDots = [
    [-0.45, -0.38], [0.42, -0.35], [-0.52, 0.25], [0.48, 0.30], [0, -0.58], [0, 0.05], [0.05, 0.56],
  ].map(([ux, uy]) => ({ el: E('circle', { cx: 215, cy: -16, r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.5 }, balG), ux, uy }));
  T(balG, 215, 86, 'Dots = galaxies\nSurface = stretching space!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 18 });
  T(balG, 215, 118, '**NO SPECIAL CENTRE!**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });

  const expPill = chip(gRed, 'FURTHER GALAXY = BIGGER REDSHIFT = FASTER RECESSION (v ∝ d)!', { size: 16.5, w: 668, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(expPill, 0, 178);

  // 3. Redshift Equation & Worked Example 1 Steps
  const sEq1 = sci11Steps(d.fg, 'COSMOLOGICAL REDSHIFT FORMULA · EXAMPLE 1', [
    ['FORMULA', '(λ − λ₀) ÷ λ₀ = **v ÷ c**  (same λ units!)'],
    ['GIVEN', 'λ₀ = **400 nm** · λ = **420 nm** · c = 3.0×10⁸ m/s'],
    ['STEP 1', 'Δλ ÷ λ₀ = (420 − 400) ÷ 400 = **0.05**'],
    ['ANSWER', 'v = 0.05 × 3.0×10⁸ = **1.5 × 10⁷ m/s** ✓'],
  ], { w: 735, stroke: SCI11.gold });

  // 4. Worked Example 2 & Denominator Trap
  const sEq2 = sci11Steps(d.fg, 'EXAMPLE 2 · WATCH THE λ₀ DENOMINATOR TRAP!', [
    ['GIVEN', 'Ref λ₀ = **656 nm** · Observed λ = **689 nm**'],
    ['STEP 1', 'Δλ = 689 − 656 = **33 nm**'],
    ['TRAP CHECK', 'Divide by **λ₀ = 656** — NEVER observed 689!'],
    ['ANSWER', '(33 ÷ 656) × 3.0×10⁸ = **1.51 × 10⁷ m/s** ✓'],
  ], { w: 735, stroke: SCI11.rose });

  // 5. SHOWPIECE: All-Sky CMBR Microwave Dome + Two Big Bang Pillars + Stamp (cmbr + pillars)
  const gCMBR = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gCMBR);
  T(gCMBR, 0, -188, 'BIG BANG (~13.8B YR)  &  ALL-SKY CMBR MICROWAVE DOME', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: All-Sky CMBR Dome with incoming stretched microwaves from all angles
  E('rect', { x: -338, y: -158, width: 332, height: 292, rx: 14, fill: '#06101F', stroke: '#38BDF8', 'stroke-width': 2.5 }, gCMBR);
  const DCX = -172, DCY = 54;
  // Uniform microwave sky dome arc
  E('path', { d: `M ${DCX - 135} ${DCY} A 135 135 0 0 1 ${DCX + 135} ${DCY}`, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 4 }, gCMBR);
  E('path', { d: `M ${DCX - 95} ${DCY} A 95 95 0 0 1 ${DCX + 95} ${DCY}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '7 6', opacity: 0.7 }, gCMBR);
  // Radio telescope dish at centre bottom
  E('path', { d: `M ${DCX - 24} ${DCY - 6} Q ${DCX} ${DCY + 14} ${DCX + 24} ${DCY - 6}`, fill: 'none', stroke: '#F8FAFC', 'stroke-width': 4 }, gCMBR);
  E('line', { x1: DCX, y1: DCY + 4, x2: DCX, y2: DCY + 28, stroke: '#94A3B8', 'stroke-width': 4 }, gCMBR);
  T(gCMBR, DCX, DCY + 52, 'UNIFORM MICROWAVES FROM\nEVERY DIRECTION IN THE SKY!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 17 });
  // Animated incoming microwave pulses along 5 dome angles
  const cmbrDots = [];
  for (let i = 0; i < 5; i++) {
    const ang = -Math.PI + (i + 1) * Math.PI / 6;
    cmbrDots.push({ el: E('circle', { cx: DCX, cy: DCY, r: 6.5, fill: '#FFE45C' }, gCMBR), ang, ph: i * 0.2 });
  }
  T(gCMBR, DCX, -128, 'Short early waves → stretched\ninto cool MICROWAVES!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 17 });

  // Right: Two Big Bang Pillars box
  const pilG = G(gCMBR);
  E('rect', { x: 10, y: -158, width: 328, height: 292, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#F5B731', 'stroke-width': 2.5 }, pilG);
  T(pilG, 174, -126, 'TWO PILLARS OF BIG BANG', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 26, y: -102, width: 296, height: 96, rx: 12, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2 }, pilG);
  T(pilG, 174, -76, '1. GALACTIC REDSHIFT', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(pilG, 174, -46, 'More distant → greater shift\n→ Universe is **EXPANDING**!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 20 });

  E('rect', { x: 26, y: 12, width: 296, height: 108, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, pilG);
  T(pilG, 174, 38, '2. CMBR (Penzias & Wilson 1965)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pilG, 174, 66, 'Predicted BEFORE discovery!\nProves **HOT, DENSE ORIGIN**!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 20 });

  // Slamming Stamp: ONLY BIG BANG EXPLAINS CMBR!
  const bbStamp = sci11Stamp(gCMBR, 'ONLY BIG BANG EXPLAINS CMBR!', '#EF4444');
  tr(bbStamp, 0, 184, 0.56);

  d.shot(0, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('redshift') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('expand') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('eq') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('eq2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cmbr') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pillars') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 435, s: 1.0, mood: 'smug' } } });

  d.shake(at('pillars') + 0.45, 8);
  d.pop(gScale, at('scale') + 0.05, end('scale') + 0.2, 780, 385);
  d.pop(gRed, at('redshift') + 0.05, end('expand') + 0.25, 780, 385);
  d.pop(sEq1, at('eq') + 0.05, end('eq') + 0.2, 780, 385);
  d.pop(sEq2, at('eq2') + 0.05, end('eq2') + 0.2, 780, 385);
  d.pop(gCMBR, at('cmbr') + 0.05, end('pillars') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('redshift') && t <= end('expand') + 0.3) {
      const shP = P(t, at('redshift') + 0.3, 1.4, easeOut);
      const shiftPx = 58 * shP + (t >= at('expand') ? 22 * wave(t, 2.2) : 0);
      galLines.forEach((el, i) => attr(el, 'x', refXs[i] + shiftPx));
      shArrows.forEach(a => a.set(shP));
      // Balloon inflates cleanly during `expand`
      const expOn = P(t, at('expand') - 0.05, 0.4, linear);
      op(balG, 0.3 + 0.7 * expOn);
      const balR = 52 + 34 * (0.35 + 0.65 * wave(t, 3.0));
      attr(balShell, 'r', balR);
      balDots.forEach(({ el, ux, uy }) => {
        attr(el, 'cx', 215 + ux * balR * 1.15);
        attr(el, 'cy', -16 + uy * balR * 1.15);
      });
    }
    if (t >= at('eq') && t <= end('eq') + 0.3) {
      const f = clamp((t - at('eq')) / Math.max(0.1, end('eq') - at('eq')));
      sEq1.step(1 + f * 3.6);
    }
    if (t >= at('eq2') && t <= end('eq2') + 0.3) {
      const f = clamp((t - at('eq2')) / Math.max(0.1, end('eq2') - at('eq2')));
      sEq2.step(1 + f * 3.6);
    }
    if (t >= at('cmbr') && t <= end('pillars') + 0.3) {
      cmbrDots.forEach(({ el, ang, ph }) => {
        const p = ((t - at('cmbr')) * 0.55 + ph) % 1;
        const rad = lerp(135, 16, p);
        attr(el, 'cx', DCX + Math.cos(ang) * rad);
        attr(el, 'cy', DCY + Math.sin(ang) * rad);
        el.style.opacity = Math.sin(p * Math.PI).toFixed(3);
      });
      op(pilG, 0.45 + 0.55 * P(t, at('pillars') - 0.05, 0.35, linear));
      if (t >= at('pillars') + 0.4) bbStamp.set(P(t, at('pillars') + 0.4, 0.35, linear));
      else op(bbStamp, 0);
    }
  };
});
