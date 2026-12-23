/* Scene 3: Hearing range, ultrasound & Doppler.
   1. Animated Human Audible Range Bar (< 20 Hz Infrasound | 20 Hz–20 kHz Human | > 20 kHz Ultrasound).
   2. Pre-natal Ultrasound Scanning Visual (tissue boundary reflection + NON-IONISING SAFE badge).
   3. Bespoke Animated Ship Sonar Depth-Finding Echo Visual (v = 1,500 m/s, t = 0.40 s -> depth = 300 m).
   4. Industrial Cleaning (Cavitation) + Medical Kidney-Stone Echo Calculation (6.2 cm).
   5. Bespoke Animated Moving Ambulance Doppler Wavefronts (bunched ahead, stretched behind, v CONSTANT!). */
scene('ultrasound', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Human Audible Range Spectrum Bar (range)
  const gRng = G(d.fg);
  E('rect', { x: -355, y: -218, width: 710, height: 436, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gRng);
  T(gRng, 0, -174, 'HUMAN AUDIBLE RANGE · 20 Hz TO 20,000 Hz (20 kHz)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3-band bar
  E('rect', { x: -322, y: -118, width: 170, height: 84, rx: 12, fill: '#4C1D95', stroke: '#A78BFA', 'stroke-width': 3 }, gRng);
  T(gRng, -237, -84, 'INFRASOUND', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(gRng, -237, -54, '< 20 Hz', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -142, y: -118, width: 284, height: 84, rx: 12, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 3.5 }, gRng);
  T(gRng, 0, -84, 'HUMAN HEARING', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gRng, 0, -54, '20 Hz – 20 kHz', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 152, y: -118, width: 170, height: 84, rx: 12, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, gRng);
  T(gRng, 237, -84, 'ULTRASOUND', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(gRng, 237, -54, '> 20 kHz', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated scanning indicator pill across the bar
  const rngPin = E('polygon', { points: '0,-122 -10,-142 10,-142', fill: '#FFE45C' }, gRng);

  // Examples row
  T(gRng, -237, -6, 'Earthquakes\nElephants', { size: 16, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB, lh: 21 });
  T(gRng, 0, -6, 'Narrows with age\n(upper limit lost first)', { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB, lh: 21 });
  T(gRng, 237, -6, 'Bats · Dolphins\nMedical scanners', { size: 16, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB, lh: 21 });

  // Piezoelectric note box
  E('rect', { x: -322, y: 74, width: 644, height: 112, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gRng);
  T(gRng, 0, 114, '**Ultrasound (> 20,000 Hz)** is made by vibrating **piezoelectric crystals**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gRng, 0, 154, 'Still a **longitudinal sound wave** — just too high-pitched for human ears!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  // 2. Pre-natal Ultrasound Scanning Visual (prenatal)
  const cPre = sci11Card(d.fg,
    '**USE 1 (BEYOND 4PH1): PRE-NATAL SCANNING**\n• Probe sends ultrasound pulses into the body\n• At each **tissue density boundary**, part **reflects** & part transmits\n• Echo time delays calculate depth → **2-D / 3-D image**\n• **NON-IONISING** (safe for foetal DNA — unlike X-rays!)\n• **Shorter wavelength** than audible sound → sharper **resolution**!',
    { w: 720, size: 22.5, tab: 'NON-IONISING SAFE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 3. Bespoke Animated Ship Sonar Echo-Sounding Diagram (sonar)
  const gSon = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gSon);
  T(gSon, 0, -180, 'USE 2: SONAR DEPTH FINDING · ALWAYS DIVIDE BY 2!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Ocean scene on left half (-326..40)
  E('rect', { x: -326, y: -146, width: 356, height: 320, rx: 14, fill: '#0C2340', stroke: '#38BDF8', 'stroke-width': 2.5 }, gSon);
  // Sky band at top of ocean box
  E('rect', { x: -326, y: -146, width: 356, height: 68, rx: 12, fill: '#0F172A' }, gSon);
  // Ship hull & cabin
  E('polygon', { points: '-218,-78 -78,-78 -62,-56 -234,-56', fill: '#A78BFA', stroke: '#DDD6FE', 'stroke-width': 2.5 }, gSon);
  E('rect', { x: -178, y: -108, width: 58, height: 30, rx: 4, fill: '#C4B5FD' }, gSon);
  E('rect', { x: -158, y: -56, width: 20, height: 10, fill: '#F59E0B' }, gSon);
  // Seabed
  E('rect', { x: -326, y: 126, width: 356, height: 48, rx: 8, fill: '#78350F', stroke: '#F59E0B', 'stroke-width': 2 }, gSon);
  T(gSon, -148, 157, 'SEABED', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Downward pulse path & upward echo path
  arrow(gSon, -162, -44, -162, 120, { color: '#38BDF8', width: 4, head: 13 });
  arrow(gSon, -134, 120, -134, -44, { color: '#56D69B', width: 4, head: 13 });
  const sonDown = E('circle', { cx: -162, cy: -40, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, gSon);
  const sonUp = E('circle', { cx: -134, cy: 118, r: 9, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, gSon);
  T(gSon, -242, 42, 'Pulse\nDOWN', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 20 });
  T(gSon, -56, 42, 'Echo\nBACK', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 20 });

  // Right side worked calculation panel
  E('rect', { x: 48, y: -146, width: 282, height: 320, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, gSon);
  T(gSon, 189, -110, 'SONAR WORKED EXAMPLE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gSon, 189, -68, 'v = 1,500 m/s (seawater)', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(gSon, 189, -36, 'round-trip t = 0.40 s', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('line', { x1: 72, y1: -14, x2: 306, y2: -14, stroke: '#334155', 'stroke-width': 2 }, gSon);
  T(gSon, 189, 22, 'Total = 1,500 × 0.40', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gSon, 189, 54, '= **600 m** (down + up)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  const depChip = chip(gSon, 'depth = 600 ÷ 2 = 300 m', { size: 18, w: 256, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFE45C' });
  tr(depChip, 189, 118);
  T(gSon, 0, 202, 'Formula: **depth = (v × t) ÷ 2** — forgetting ÷ 2 gives 600 m (wrong!)', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 4. Industrial Cleaning & Kidney-Stone Check (clean)
  const cClean = sci11Card(d.fg,
    '**USE 3 (BEYOND 4PH1): CLEANING & MEDICAL CHECK**\n• **Ultrasonic bath:** rapid pressure swings form & collapse tiny bubbles (**cavitation**) → blasts dirt off jewellery & surgical tools!\n• **Kidney-stone echo** (**v = 1,540 m/s**, **t = 80 × 10⁻⁶ s**):\n  Total = **0.1232 m** → **depth = 0.1232 ÷ 2 = 0.0616 m ≈ 6.2 cm**!',
    { w: 720, size: 22.5, tab: 'CAVITATION & ECHOES', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 5. Bespoke Animated Moving Ambulance Doppler Wavefronts (doppler + doprule + doptrap)
  const gDop = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, gDop);
  T(gDop, 0, -180, 'EDEXCEL 3.8 · THE DOPPLER EFFECT & WAVEFRONTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dopClipId = 'ep33_dopclip';
  const dopCp = E('clipPath', { id: dopClipId }, defs());
  E('rect', { x: -330, y: -152, width: 660, height: 242, rx: 14 }, dopCp);
  E('rect', { x: -330, y: -152, width: 660, height: 242, rx: 14, fill: '#0A192F', stroke: '#38BDF8', 'stroke-width': 2.5 }, gDop);
  const dopIn = G(gDop, { 'clip-path': `url(#${dopClipId})` });
  E('rect', { x: -330, y: -8, width: 660, height: 46, fill: '#1E293B', opacity: 0.7 }, dopIn);
  E('line', { x1: -330, y1: 15, x2: 330, y2: 15, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '14 10', opacity: 0.6 }, dopIn);

  const N_DRINGS = 7;
  const dopRings = [];
  for (let i = 0; i < N_DRINGS; i++) dopRings.push(E('circle', { cx: 0, cy: 8, r: 20, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, dopIn));

  const ambG = G(dopIn);
  E('rect', { x: -34, y: -22, width: 64, height: 34, rx: 6, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2.5 }, ambG);
  E('rect', { x: 20, y: -14, width: 16, height: 14, rx: 2, fill: '#38BDF8' }, ambG);
  E('rect', { x: -16, y: -14, width: 18, height: 6, fill: '#EF4444' }, ambG);
  E('rect', { x: -10, y: -20, width: 6, height: 18, fill: '#EF4444' }, ambG);
  const siren = E('circle', { cx: 2, cy: -26, r: 7, fill: '#EF4444' }, ambG);
  E('circle', { cx: -18, cy: 14, r: 8, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2 }, ambG);
  E('circle', { cx: 18, cy: 14, r: 8, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2 }, ambG);
  T(dopIn, 0, -124, 'Ambulance moving RIGHT →', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('circle', { cx: -292, cy: 6, r: 13, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, dopIn);
  T(dopIn, -292, 42, 'BEHIND', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: 292, cy: 6, r: 13, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, dopIn);
  T(dopIn, 292, 42, 'AHEAD', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const recBadge = chip(gDop, 'RECEDING: λ ↑  f ↓ (Red-shift)', { size: 17, w: 312, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(recBadge, -166, 124);
  const appBadge = chip(gDop, 'APPROACHING: λ ↓  f ↑ (Blue-shift)', { size: 17, w: 318, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(appBadge, 166, 124);
  const vBadge = chip(gDop, '1-MARK ANCHOR: WAVE SPEED v IN AIR STAYS CONSTANT!', { size: 18, w: 632, fill: '#0C4A6E', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(vBadge, 0, 180);

  d.shot(0, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('prenatal') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('sonar') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('clean') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('doppler') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('doprule') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('doptrap') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 235, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(gRng, at('range') + 0.05, end('range') + 0.2, 780, 385);
  d.pop(cPre, at('prenatal') + 0.06, end('prenatal') + 0.2, 780, 380);
  d.pop(gSon, at('sonar') + 0.05, end('sonar') + 0.2, 780, 385);
  d.pop(cClean, at('clean') + 0.06, end('clean') + 0.2, 780, 380);
  d.pop(gDop, at('doppler') + 0.05, end('doptrap') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('range') && t <= end('range') + 0.3) {
      const f = clamp((t - at('range')) / Math.max(0.1, end('range') - at('range')));
      const px = f < 0.35 ? 0 : (f < 0.65 ? -237 : 237);
      tr(rngPin, px, 0);
    }
    if (t >= at('sonar') && t <= end('sonar') + 0.3) {
      const cyc = ((t - at('sonar')) * 0.55) % 1;
      if (cyc < 0.5) {
        op(sonDown, 1); op(sonUp, 0);
        attr(sonDown, 'cy', lerp(-40, 118, cyc * 2));
      } else {
        op(sonDown, 0); op(sonUp, 1);
        attr(sonUp, 'cy', lerp(118, -40, (cyc - 0.5) * 2));
      }
    }
    if (t >= at('doppler') && t <= end('doptrap') + 0.3) {
      const cyc = ((t - at('doppler')) * 0.9) % 1;
      const ambX = 38;
      tr(ambG, ambX, 8);
      siren.setAttribute('fill', Math.sin(t * 14) > 0 ? '#EF4444' : '#38BDF8');
      dopRings.forEach((rg, i) => {
        const age = (i + cyc) / N_DRINGS;
        attr(rg, 'cx', ambX - age * 108);
        attr(rg, 'cy', 8);
        attr(rg, 'r', age * 235);
        rg.style.opacity = clamp((1 - age) * 1.35).toFixed(3);
      });
      op(recBadge, P(t, at('doprule') + 0.05, 0.35, pop));
      op(appBadge, P(t, at('doprule') + 0.05, 0.35, pop));
      op(vBadge, 0.35 + 0.65 * P(t, at('doptrap') + 0.05, 0.3, pop));
    }
  };
});
