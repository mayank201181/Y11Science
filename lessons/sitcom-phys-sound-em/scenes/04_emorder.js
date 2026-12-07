/* Scene 4: The 7-band EM spectrum & c = f λ.
   1. Animated Transverse Oscillating E & B Fields through Vacuum + slamming ALL 3.0 × 10^8 m/s stamp!
   2. Supernova Race Visual: Gamma Ray vs Radio Wave exact dead-heat tie at c = 3.0 × 10^8 m/s!
   3. Bespoke Animated Full 7-Band EM Spectrum Rainbow Ribbon (R-M-I-V-U-X-G) with live chirped
      wavelength curve, ROYGBIV zoom inset, opposite λ / f-energy arrows, and slamming vacuum speed stamp!
   4. Worked X-ray c = f λ calculation steps (λ = 1.0 × 10^-10 m, checking 8 - 18 = -10!).
   5. Worked Satellite Microwave Relay steps (72,000 km = 7.2 × 10^7 m -> t = 0.24 s). */
scene('emorder', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Transverse Oscillating E & B Fields through Vacuum (props)
  const gProps = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gProps);
  T(gProps, 0, -178, 'ALL ELECTROMAGNETIC (EM) WAVES SHARE 4 LAWS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Space / Vacuum box
  E('rect', { x: -328, y: -146, width: 656, height: 196, rx: 14, fill: '#060D1A', stroke: '#38BDF8', 'stroke-width': 2.5 }, gProps);
  // Subtle starfield dots
  const sr = rng(3304);
  for (let i = 0; i < 18; i++) E('circle', { cx: -310 + sr() * 620, cy: -134 + sr() * 170, r: 1.5 + sr() * 1.5, fill: '#FFFFFF', opacity: 0.45 }, gProps);
  // Central axis of propagation
  arrow(gProps, -298, -48, 298, -48, { color: '#94A3B8', width: 2.5, head: 11 });
  // Vertical Electric field wave (E) in gold
  const eWave = sineWave(gProps, { w: 560, amp: 50, wl: 160, color: '#FFE45C', width: 4.5 });
  tr(eWave, -280, -48);
  // Tilted/compressed Magnetic field wave (B) in cyan-rose showing perpendicular plane
  const bWave = sineWave(gProps, { w: 560, amp: 22, wl: 160, color: '#38BDF8', width: 3.5 });
  tr(bWave, -280, -48);
  T(gProps, -274, -124, 'Electric field (E) ↕', { size: 16, weight: 800, fill: '#FFE45C' });
  T(gProps, 274, -124, 'Magnetic field (B) ⤢  (90° to E & travel!)', { size: 16, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(gProps, 0, 32, 'TRANSVERSE · NO MEDIUM NEEDED · TRAVELS THROUGH VACUUM', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Slamming speed badge below
  const cBig = chip(gProps, 'ALL EM IN VACUUM:  c = 3.0 × 10⁸ m/s', { size: 22, w: 580, fill: '#14532D', stroke: '#56D69B', sw: 3.5, color: '#FFE45C' });
  tr(cBig, 0, 102);
  T(gProps, 0, 174, 'All obey the universal wave equation: **c = f × λ**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });

  // 2. Supernova Race Debunking Gamma > Radio (supernova)
  const gRace = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, gRace);
  T(gRace, 0, -172, 'SUPERNOVA VACUUM RACE · EXACT DEAD-HEAT TIE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -140, width: 656, height: 224, rx: 14, fill: '#060D1A', stroke: '#475569', 'stroke-width': 2.5 }, gRace);

  // Star on left, Earth on right
  E('circle', { cx: -270, cy: -28, r: 34, fill: glow('#FFE45C') }, gRace);
  E('circle', { cx: -270, cy: -28, r: 16, fill: '#FFE45C' }, gRace);
  T(gRace, -270, 36, 'Supernova', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: 274, cy: -28, r: 22, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 2 }, gRace);
  T(gRace, 274, 36, 'Earth', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // 4 parallel vacuum lanes: Radio, Visible, X-rays, Gamma — ALL moving at identical x!
  const lanes = [
    ['Radio', '#94A3B8', -100],
    ['Visible', '#56D69B', -52],
    ['X-rays', '#38BDF8', -4],
    ['Gamma', '#F06A8A', 44],
  ];
  const racers = lanes.map(([lbl, col, ly]) => {
    E('line', { x1: -222, y1: ly, x2: 242, y2: ly, stroke: '#1E293B', 'stroke-width': 3 }, gRace);
    T(gRace, -218, ly - 8, lbl, { size: 14, weight: 800, fill: col });
    const dot = E('circle', { cx: -222, cy: ly, r: 8, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, gRace);
    return { dot, ly };
  });
  const tieLine = E('line', { x1: -222, y1: -116, x2: -222, y2: 60, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, gRace);
  const tieStamp = sci11Stamp(gRace, 'EXACT TIE: 3.0 × 10⁸ m/s', '#56D69B');
  tr(tieStamp, 0, 146, 0.72);

  // 3. Bespoke Full 7-Band EM Spectrum Rainbow Ribbon (ribbon + trends)
  const gRib = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gRib);
  T(gRib, 0, -184, 'THE 7-BAND ELECTROMAGNETIC SPECTRUM (R-M-I-V-U-X-G)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Opposite trend arrows at top
  arrow(gRib, 304, -148, -304, -148, { color: '#FB7185', width: 3.5, head: 12 });
  T(gRib, -146, -158, '← LONGER WAVELENGTH (λ)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  arrow(gRib, -304, -118, 304, -118, { color: '#38BDF8', width: 3.5, head: 12 });
  T(gRib, 140, -126, 'HIGHER FREQUENCY (f) & ENERGY →', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Continuous chirped transverse wave spanning x = -322 to +322 above the 7 bands
  const chirpPath = E('path', { d: '', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, gRib);

  // Rainbow gradient for Visible band
  const visId = 'ep33_visgrad';
  const vg = E('linearGradient', { id: visId, x1: 0, y1: 0, x2: 1, y2: 0 }, defs());
  [['0%', '#EF4444'], ['17%', '#F97316'], ['33%', '#EAB308'], ['50%', '#22C55E'], ['67%', '#3B82F6'], ['83%', '#6366F1'], ['100%', '#A855F7']].forEach(([off, col]) => {
    E('stop', { offset: off, 'stop-color': col }, vg);
  });

  const bands = [
    ['Radio',      'R', '#475569', '#94A3B8'],
    ['Micro-\nwaves', 'M', '#1D4ED8', '#60A5FA'],
    ['Infra-\nred',   'I', '#B45309', '#FBBF24'],
    ['Visible',    'V', `url(#${visId})`, '#FFFFFF'],
    ['Ultra-\nviolet', 'U', '#6D28D9', '#C4B5FD'],
    ['X-rays',     'X', '#0E7490', '#38BDF8'],
    ['Gamma',      'G', '#BE185D', '#F472B6'],
  ];
  const bw = 88, bGap = 5, startX = -323;
  const bandEls = bands.map(([name, init, fill, stroke], i) => {
    const bx = startX + i * (bw + bGap);
    const bg = G(gRib);
    E('rect', { x: bx, y: -22, width: bw, height: 74, rx: 8, fill, stroke, 'stroke-width': 2.5 }, bg);
    const lines = name.split('\n');
    if (lines.length === 1) T(bg, bx + bw / 2, 22, lines[0], { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    else {
      T(bg, bx + bw / 2, 11, lines[0], { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      T(bg, bx + bw / 2, 31, lines[1], { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    }
    T(bg, bx + bw / 2, -30, init, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return bg;
  });

  // Mnemonic line
  T(gRib, 0, 82, '**R**aging **M**artians **I**nvaded **V**enus **U**sing **X**-ray **G**uns', { size: 20, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // Visible ROYGBIV inset bar (revealed during trends)
  const royG = G(gRib);
  E('rect', { x: -315, y: 102, width: 630, height: 52, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#FFFFFF', 'stroke-width': 2 }, royG);
  E('rect', { x: -298, y: 112, width: 596, height: 14, rx: 5, fill: `url(#${visId})` }, royG);
  T(royG, -296, 146, 'RED (longest λ, low f)', { size: 15, weight: 800, fill: '#FCA5A5' });
  T(royG, 0, 146, 'O · Y · G · B · I', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(royG, 296, 146, '(shortest λ, high f) VIOLET', { size: 15, weight: 800, anchor: 'end', fill: '#DDD6FE' });

  // Slamming bottom badge
  const vacChip = chip(gRib, 'ALL 7 BANDS: TRANSVERSE · 3.0 × 10⁸ m/s IN VACUUM!', { size: 17.5, w: 636, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFE45C' });
  tr(vacChip, 0, 192);

  // 4. Worked X-ray c = f λ calculation (xraycalc)
  const sXray = sci11Steps(d.fg, 'WORKED c = f × λ · X-RAY WAVELENGTH', [
    ['GIVEN', 'c = 3.0 × 10⁸ m/s,   f = **3.0 × 10¹⁸ Hz**'],
    ['FORMULA', 'Rearrange c = f × λ  →  **λ = c ÷ f**'],
    ['DIVIDE', 'λ = (3.0 × 10⁸) ÷ (3.0 × 10¹⁸) = **1.0 × 10⁻¹⁰ m**'],
    ['INDICES!', 'Subtract powers: **8 − 18 = −10** (NOT +10!)'],
  ], { w: 725, stroke: SCI11.sky });

  // 5. Worked Satellite Microwave Relay calculation (satcalc)
  const sSat = sci11Steps(d.fg, 'WORKED EM TIMING · SATELLITE RELAY', [
    ['PATH', '36,000 km up + 36,000 km down = **72,000 km**'],
    ['UNITS!', 'Convert km → m (× 1,000): **7.2 × 10⁷ m**'],
    ['SPEED', 'Microwaves travel at **c = 3.0 × 10⁸ m/s**'],
    ['TIME', 't = (7.2 × 10⁷) ÷ (3.0 × 10⁸) = **0.24 s**'],
  ], { w: 725, stroke: SCI11.gold });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('supernova') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('ribbon') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trends') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('xraycalc') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('satcalc') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(gProps, at('props') + 0.05, end('props') + 0.2, 780, 385);
  d.pop(gRace, at('supernova') + 0.05, end('supernova') + 0.2, 780, 385);
  d.pop(gRib, at('ribbon') + 0.05, end('trends') + 0.25, 780, 385);
  d.pop(sXray, at('xraycalc') + 0.05, end('xraycalc') + 0.2, 780, 385);
  d.pop(sSat, at('satcalc') + 0.05, end('satcalc') + 0.2, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('props') && t <= end('props') + 0.3) {
      eWave.set({ phase: t * 1.15 });
      bWave.set({ phase: t * 1.15 + 0.25 });
    }
    if (t >= at('supernova') && t <= end('supernova') + 0.3) {
      const f = ((t - at('supernova')) * 0.42) % 1;
      const rx = lerp(-222, 242, ease(f));
      racers.forEach(({ dot }) => attr(dot, 'cx', rx));
      attr(tieLine, 'x1', rx); attr(tieLine, 'x2', rx);
      tieStamp.set(P(t, at('supernova') + 0.4, 0.38, linear));
    }
    if (t >= at('ribbon') && t <= end('trends') + 0.3) {
      // Smoothly increasing frequency chirp from Radio (left) to Gamma (right)
      let pStr = '';
      for (let k = 0; k <= 160; k++) {
        const u = k / 160; // 0..1
        const x = -320 + u * 640;
        // Phase integrates smoothly from slow (Radio) to rapid (Gamma)
        const phi = 2.0 * u + 16.0 * u * u * u - t * 2.4;
        const y = -74 - 22 * Math.sin(TAU * phi);
        pStr += (k === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1);
      }
      chirpPath.setAttribute('d', pStr);
      // Highlight bands sequentially during 'ribbon'
      const rf = clamp((t - at('ribbon')) / Math.max(0.1, end('ribbon') - at('ribbon')));
      bandEls.forEach((bg, i) => {
        const active = t < at('trends') && Math.abs(rf * 7 - (i + 0.5)) < 0.7;
        op(bg, active ? 1 : 0.88);
      });
      op(royG, P(t, at('trends') + 0.08, 0.4, pop));
    }
    if (t >= at('xraycalc') && t <= end('xraycalc') + 0.3) {
      const f = clamp((t - at('xraycalc')) / Math.max(0.1, end('xraycalc') - at('xraycalc')));
      sXray.step(1 + f * 3.5);
    }
    if (t >= at('satcalc') && t <= end('satcalc') + 0.3) {
      const f = clamp((t - at('satcalc')) / Math.max(0.1, end('satcalc') - at('satcalc')));
      sSat.step(1 + f * 3.5);
    }
  };
});
