/* Scene 1: Longitudinal sound, medium & echoes.
   1. Animated Speaker Cone + Longitudinal Particle Chain (compressions C & rarefactions R, rest oscillation, λ).
   2. Bespoke Animated Bell-Jar Vacuum Pump Sound Cutoff (air pumped out -> 0 dB while light still passes!).
   3. Speed of Sound Bars (Air 340, Seawater 1,500, Steel 5,100 m/s) + v = f λ check (170 Hz -> 2.0 m).
   4. Reflection (i = r), 17 m minimum echo distance & concert hall reverberation card.
   5. Bespoke Animated Cliff Echo 2d Round-Trip Radar (85 m there & back = 170 m -> 340 m/s vs 170 trap).
   6. Lightning One-Way vs Echo Round-Trip comparison (sci11Compare).
   7. Bespoke Animated Two-Microphone Electronic Timer Lab Bench (d = 2.00 m -> zero reaction-time error!). */
scene('sound', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Speaker Cone + Longitudinal Particle Chain (longi)
  const gLong = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gLong);
  T(gLong, 0, -178, 'SOUND = LONGITUDINAL WAVE (PARALLEL VIBRATIONS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -330, y: -146, width: 660, height: 228, rx: 14, fill: '#0A192F', stroke: '#38BDF8', 'stroke-width': 2.5 }, gLong);

  // Vibrating speaker cone on left
  E('rect', { x: -312, y: -62, width: 22, height: 64, rx: 4, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, gLong);
  const cone = E('polygon', { points: '-290,-56 -250,-84 -250,24 -290,-4', fill: '#38BDF8', stroke: '#BAE6FD', 'stroke-width': 2.5 }, gLong);
  T(gLong, -280, 52, 'Cone', { size: 16, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });

  // Direction arrow along top of chamber
  arrow(gLong, -210, -112, 270, -112, { color: '#94A3B8', width: 3.5, head: 12 });
  T(gLong, 30, -122, 'Direction of wave travel (energy) →', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5 rows x 22 columns of air particles oscillating horizontally (parallel to travel!)
  const longPts = [];
  const COLS = 22, ROWS = 5;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const bx = -220 + (c / (COLS - 1)) * 515;
      const by = -78 + r * 24;
      const isTracked = r === 2 && c === 9;
      const dot = E('circle', {
        cx: bx, cy: by, r: isTracked ? 8.5 : 4.8,
        fill: isTracked ? '#FFE45C' : '#38BDF8',
        stroke: isTracked ? '#0F172A' : 'none', 'stroke-width': 2,
      }, gLong);
      longPts.push({ dot, bx, by, isTracked });
    }
  }
  // Rest position marker for tracked particle
  const trackX = -220 + (9 / (COLS - 1)) * 515;
  E('line', { x1: trackX, y1: -92, x2: trackX, y2: 36, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 4', opacity: 0.7 }, gLong);
  T(gLong, trackX, 58, 'Oscillates about REST (never drifts!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Legend & wavelength note below
  const cChip = chip(gLong, 'Compression (C): High pressure', { size: 17, w: 306, fill: '#064E3B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  const rChip = chip(gLong, 'Rarefaction (R): Low pressure', { size: 17, w: 306, fill: '#7F1D1D', stroke: '#FB7185', sw: 2.5, color: '#FCA5A5' });
  tr(cChip, -162, 118);
  tr(rChip, 162, 118);
  T(gLong, 0, 178, '**Wavelength λ** = distance from one **compression** to the next compression', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Bespoke Animated Bell-Jar Vacuum Pump Sound Cutoff (belljar)
  const gJar = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gJar);
  T(gJar, 0, -178, 'BELL-JAR EXPERIMENT · SOUND NEEDS A MEDIUM!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bell jar on left half of panel
  E('rect', { x: -292, y: 78, width: 280, height: 24, rx: 6, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 3 }, gJar);
  // Glass dome
  E('path', { d: 'M-266,78 L-266,-56 A114,96 0 0 1 -38,-56 L-38,78 Z', fill: 'rgba(186,230,253,0.10)', stroke: '#BAE6FD', 'stroke-width': 4 }, gJar);
  // Wires hanging bell from top stopper
  E('rect', { x: -168, y: -156, width: 32, height: 18, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, gJar);
  E('line', { x1: -152, y1: -138, x2: -152, y2: -76, stroke: '#94A3B8', 'stroke-width': 3 }, gJar);
  // Electric bell
  const jarBell = G(gJar);
  E('path', { d: 'M-30,0 Q-30,-42 0,-42 Q30,-42 30,0 L40,26 L-40,26 Z', fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2.5 }, jarBell);
  const clapper = E('circle', { cx: 0, cy: 33, r: 9, fill: '#FFE45C', stroke: '#78350F', 'stroke-width': 2 }, jarBell);
  tr(jarBell, -152, -46);

  // Expanding sound rings inside jar (fade out as air is pumped out)
  const jarRings = [48, 72, 96].map(rr => E('circle', { cx: -152, cy: -22, r: rr, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, gJar));
  // Air particles inside jar (disappear as vacuum increases!)
  const airRand = rng(3301);
  const airDots = [];
  for (let i = 0; i < 24; i++) {
    const ax = -246 + airRand() * 188, ay = -112 + airRand() * 176;
    airDots.push({ el: E('circle', { cx: ax, cy: ay, r: 4, fill: '#7DD3FC' }, gJar), ax, ay, ph: airRand() * TAU, thresh: i / 24 });
  }
  // Yellow light ray passing straight through dome (light needs NO medium!)
  arrow(gJar, -326, -24, 18, -24, { color: '#FFE45C', width: 4, head: 14 });
  T(gJar, -298, -38, 'Light', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pump tube at bottom right of base
  E('path', { d: 'M-152,102 L-152,134 L48,134', fill: 'none', stroke: '#94A3B8', 'stroke-width': 8, 'stroke-linecap': 'round' }, gJar);
  const pumpBox = G(gJar); tr(pumpBox, 126, 134);
  E('rect', { x: -76, y: -28, width: 152, height: 56, rx: 12, fill: '#1E293B', stroke: '#A78BFA', 'stroke-width': 3 }, pumpBox);
  T(pumpBox, 0, 8, 'VACUUM PUMP', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });

  // Right side live meters: Air Pressure & Sound Volume
  E('rect', { x: 40, y: -136, width: 290, height: 224, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#64748B', 'stroke-width': 2.5 }, gJar);
  T(gJar, 185, -104, 'LIVE LAB READOUTS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mAir = meter(gJar, { w: 236, h: 24, color: '#38BDF8', label: 'Air particles inside jar', labelSize: 18, labelFill: '#BAE6FD' });
  tr(mAir, 66, -50);
  const mSnd = meter(gJar, { w: 236, h: 24, color: '#56D69B', label: 'Sound heard outside', labelSize: 18, labelFill: '#A7F3D0' });
  tr(mSnd, 66, 22);
  const jarStatus = T(gJar, 185, 74, 'Air present: bell rings loudly', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(gJar, 0, 192, 'Clapper still moves (light crosses vacuum) · **Zero particles = ZERO sound!**', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });

  // 3. Speed of Sound Bars + v = f λ check (speeds)
  const gSpd = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gSpd);
  T(gSpd, 0, -178, 'SPEED OF SOUND · FASTEST IN SOLIDS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const spdData = [
    ['GAS · Air', '330–340 m/s', 48, '#38BDF8', -112],
    ['LIQUID · Seawater', '1,500 m/s', 155, '#14B8A6', -36],
    ['SOLID · Steel', '5,100 m/s', 300, '#F59E0B', 40],
  ];
  const spdBars = spdData.map(([lbl, val, bw, col, cy]) => {
    T(gSpd, -322, cy - 10, lbl, { size: 20, weight: 800, fill: '#F8FAFC' });
    E('rect', { x: -102, y: cy - 30, width: 424, height: 34, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#334155', 'stroke-width': 2 }, gSpd);
    const bar = E('rect', { x: -102, y: cy - 30, width: 10, height: 34, rx: 10, fill: col }, gSpd);
    T(gSpd, 314, cy - 6, val, { size: 19, weight: 800, anchor: 'end', fill: '#FFE45C' });
    return { bar, bw };
  });
  E('rect', { x: -324, y: 92, width: 648, height: 106, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gSpd);
  T(gSpd, 0, 126, 'Closer particles & stiffer bonds transfer vibrations faster!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(gSpd, 0, 168, '**v = f × λ**  →  At **170 Hz** in air (**340 m/s**): **λ = 340 ÷ 170 = 2.0 m**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Reflection & Reverberation card (reflect)
  const cRefl = sci11Card(d.fg,
    '**REFLECTION OF SOUND & REVERBERATION**\n• Obeys law of reflection: **angle of incidence = angle of reflection**\n• **Echo:** distinct reflected sound — wall must be ≥ **17 m** away\n  (human hearing persistence ~0.1 s → **340 × 0.1 ÷ 2 = 17 m**)\n• **Reverberation:** multiple hall reflections — soft furnishings **absorb** sound!',
    { w: 715, size: 23, tab: 'ECHOES & HALLS', tabCol: '#0E7490', stroke: SCI11.sky, boldFill: '#FFE45C' });

  // 5. Bespoke Animated Cliff Echo 2d Round-Trip Radar (echo)
  const gEcho = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.good, 'stroke-width': 4 }, gEcho);
  T(gEcho, 0, -178, 'CLIFF ECHO RADAR · THERE AND BACK = 2d!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stage box: student on left, tall flat cliff on right
  E('rect', { x: -330, y: -146, width: 660, height: 214, rx: 14, fill: '#0A192F', stroke: '#38BDF8', 'stroke-width': 2.5 }, gEcho);
  // Ground
  E('rect', { x: -330, y: 36, width: 660, height: 32, rx: 6, fill: '#1E293B' }, gEcho);
  // Cliff wall on right
  E('path', { d: 'M235,36 L235,-128 L330,-128 L330,36 Z', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 3 }, gEcho);
  T(gEcho, 282, -46, 'FLAT\nCLIFF', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', lh: 22 });
  // Clapping student icon on left
  E('circle', { cx: -272, cy: -36, r: 16, fill: '#C68B59', stroke: '#FFFFFF', 'stroke-width': 2 }, gEcho);
  E('rect', { x: -286, y: -18, width: 28, height: 54, rx: 8, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2 }, gEcho);
  T(gEcho, -272, 58, 'CLAP!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Distance bracket d = 85 m
  E('line', { x1: -242, y1: 16, x2: 232, y2: 16, stroke: '#FFE45C', 'stroke-width': 2.5 }, gEcho);
  T(gEcho, -5, 10, 'one-way distance d = 85 m', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Outbound blue arrow & pulse dot (top lane y = -82)
  arrow(gEcho, -238, -82, 224, -82, { color: '#38BDF8', width: 4, head: 14 });
  T(gEcho, -5, -94, '1. Sound OUT: 85 m →', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const outPulse = E('circle', { cx: -238, cy: -82, r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, gEcho);

  // Return emerald arrow & pulse dot (mid lane y = -36)
  arrow(gEcho, 224, -36, -238, -36, { color: '#56D69B', width: 4, head: 14 });
  T(gEcho, -5, -48, '← 2. Echo BACK: 85 m  (t = 0.50 s)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const backPulse = E('circle', { cx: 224, cy: -36, r: 10, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, gEcho);

  // Formula & worked answer box below
  E('rect', { x: -330, y: 84, width: 660, height: 118, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, gEcho);
  T(gEcho, 0, 122, '**v = 2d ÷ t**  =  **(2 × 85) ÷ 0.50**  =  **170 ÷ 0.50**  =  **340 m/s**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(gEcho, 0, 168, '✗ Rohan forgot ×2: 85 ÷ 0.50 = 170 m/s  →  **ALWAYS DOUBLE d FOR ECHOES!**', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#56D69B', font: FB });

  // 6. Lightning One-Way vs Echo Round-Trip comparison (thunder)
  const cmpTh = sci11Compare(d.fg,
    { title: 'LIGHTNING → THUNDER', col: SCI11.sky,
      body: '• Light arrives almost **instantly**\n• Sound travels **ONE-WAY** only\n• **NO factor of 2!**\n• 3 s delay: **340 × 3 = 1,020 m** (~1 km)' },
    { title: 'CLIFF ECHO / SONAR', col: SCI11.gold,
      body: '• Sound goes **THERE AND BACK**\n• Total distance = **2 × d**\n• **v = 2d ÷ t**  or  **d = (v × t) ÷ 2**\n• NEVER drop the factor of **2**!' },
    { w: 720 });

  // 7. Two-Microphone Speed of Sound Lab Bench (twomic)
  const gMic = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gMic);
  T(gMic, 0, -172, 'TWO-MICROPHONE LAB METHOD · ZERO REACTION ERROR!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bench surface
  E('rect', { x: -322, y: 12, width: 644, height: 18, rx: 4, fill: '#475569' }, gMic);
  // Metal blocks tapped on left
  E('rect', { x: -292, y: -38, width: 28, height: 48, rx: 4, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, gMic);
  E('rect', { x: -258, y: -38, width: 28, height: 48, rx: 4, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, gMic);
  T(gMic, -261, -54, 'TAP!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mic 1 & Mic 2
  const drawMic = (mx, lbl, col) => {
    E('rect', { x: mx - 6, y: -48, width: 12, height: 60, fill: '#64748B' }, gMic);
    E('circle', { cx: mx, cy: -58, r: 16, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, gMic);
    T(gMic, mx, 52, lbl, { size: 17, weight: 800, anchor: 'middle', fill: col });
  };
  drawMic(-165, 'Mic 1 (START)', '#38BDF8');
  drawMic(185, 'Mic 2 (STOP)', '#56D69B');
  // Metre rule between Mic 1 and Mic 2
  E('rect', { x: -165, y: 2, width: 350, height: 10, fill: '#F59E0B' }, gMic);
  T(gMic, 10, -10, 'Measured distance d = 2.00 m (metre rule)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Travelling sound pulse from Mic 1 to Mic 2
  const micPulse = E('circle', { cx: -165, cy: -58, r: 12, fill: '#FFE45C', opacity: 0.9 }, gMic);
  // Electronic digital timer box at top centre
  E('rect', { x: -115, y: -144, width: 230, height: 58, rx: 12, fill: '#0F172A', stroke: '#56D69B', 'stroke-width': 3 }, gMic);
  const timerTxt = T(gMic, 0, -108, 't = 0.0059 s', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Wires from mics to timer
  E('path', { d: 'M-165,-74 L-165,-115 L-115,-115', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, gMic);
  E('path', { d: 'M185,-74 L185,-115 L115,-115', fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, gMic);
  // Footer summary
  E('rect', { x: -315, y: 78, width: 630, height: 108, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gMic);
  T(gMic, 0, 114, 'Electronic timer / dual-beam CRO eliminates human reaction time!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(gMic, 0, 156, 'Repeat for several distances → **v = d ÷ t** (one-way, NO factor of 2!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('belljar') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('speeds') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('reflect') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('echo') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('thunder') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('twomic') - 0.05, { set: 'room', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } });

  d.pop(gLong, at('longi') + 0.05, end('longi') + 0.2, 780, 385);
  d.pop(gJar, at('belljar') + 0.05, end('belljar') + 0.2, 780, 385);
  d.pop(gSpd, at('speeds') + 0.05, end('speeds') + 0.2, 780, 385);
  d.pop(cRefl, at('reflect') + 0.06, end('reflect') + 0.2, 780, 375);
  d.pop(gEcho, at('echo') + 0.05, end('echo') + 0.2, 780, 385);
  d.pop(cmpTh, at('thunder') + 0.06, end('thunder') + 0.2, 785, 380);
  d.pop(gMic, at('twomic') + 0.05, end('twomic') + 0.2, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('longi') && t <= end('longi') + 0.3) {
      const ph = t * 1.1;
      const cxOff = 10 * Math.sin(TAU * ph);
      cone.setAttribute('points', `${-290 + cxOff},-56 ${-250 + cxOff},-84 ${-250 + cxOff},24 ${-290 + cxOff},-4`);
      longPts.forEach(({ dot, bx, isTracked }) => {
        const dx = 16 * Math.sin(TAU * ((bx + 220) / 185 - ph));
        attr(dot, 'cx', bx + dx);
        if (!isTracked) {
          // Derivative of sin is cos -> high density (compression) when cos < 0
          const dens = -Math.cos(TAU * ((bx + 220) / 185 - ph));
          dot.setAttribute('fill', dens > 0.3 ? '#56D69B' : (dens < -0.3 ? '#FB7185' : '#38BDF8'));
        }
      });
    }
    if (t >= at('belljar') && t <= end('belljar') + 0.3) {
      const f = clamp((t - at('belljar')) / Math.max(0.1, (end('belljar') - at('belljar')) * 0.72));
      const airLevel = 1 - f;
      tr(jarBell, -152, -46, 1, Math.sin(t * 32) * 8);
      attr(clapper, 'cx', Math.sin(t * 32) * 14);
      mAir.set(airLevel);
      mSnd.set(airLevel);
      jarRings.forEach((rg, i) => {
        const pulse = (t * 1.2 + i * 0.33) % 1;
        attr(rg, 'r', 36 + pulse * 68);
        op(rg, airLevel * (1 - pulse));
      });
      airDots.forEach(({ el, ax, ay, ph, thresh }) => {
        const alive = airLevel > thresh ? 1 : 0;
        op(el, alive * 0.85);
        if (alive) { attr(el, 'cx', ax + Math.sin(t * 5 + ph) * 6); attr(el, 'cy', ay + Math.cos(t * 4.3 + ph) * 6); }
      });
      setText(jarStatus, airLevel > 0.25 ? 'Pumping air out… sound fading!' : 'VACUUM (0 kPa) · NO SOUND AT ALL!');
      jarStatus.setAttribute('fill', airLevel > 0.25 ? '#FFE45C' : '#FCA5A5');
    }
    if (t >= at('speeds') && t <= end('speeds') + 0.3) {
      const p = P(t, at('speeds') + 0.1, 1.2, easeOut);
      spdBars.forEach(({ bar, bw }) => attr(bar, 'width', Math.max(12, bw * p)));
    }
    if (t >= at('echo') && t <= end('echo') + 0.3) {
      const cyc = ((t - at('echo')) * 0.55) % 1;
      if (cyc < 0.5) {
        const q = cyc * 2;
        op(outPulse, 1); op(backPulse, 0);
        attr(outPulse, 'cx', lerp(-238, 224, q));
      } else {
        const q = (cyc - 0.5) * 2;
        op(outPulse, 0); op(backPulse, 1);
        attr(backPulse, 'cx', lerp(224, -238, q));
      }
    }
    if (t >= at('twomic') && t <= end('twomic') + 0.3) {
      const cyc = ((t - at('twomic')) * 0.45) % 1;
      const run = clamp(cyc / 0.72);
      attr(micPulse, 'cx', lerp(-165, 185, run));
      op(micPulse, cyc < 0.75 ? 1 : 0.25);
      setText(timerTxt, `t = ${(run * 0.0059).toFixed(4)} s`);
    }
  };
});
