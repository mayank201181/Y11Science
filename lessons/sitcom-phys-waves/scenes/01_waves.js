/* Scene 1: Waves, equations & the Doppler effect.
   1. Animated Pond Ripple + Bobbing Leaf (energy & information without matter + wavefronts).
   2. Bespoke Animated Transverse Sine Wave vs Longitudinal Slinky Compressions/Rarefactions.
   3. Bespoke Animated Wave Ruler (A rest-to-crest vs 2A cross-out; λ crest-to-crest vs ½λ cross-out; T = 1/f).
   4. Wave equation v = f λ card + worked example 1 (0.5 Hz × 3.0 m = 1.5 m/s).
   5. Worked example 2 steps (340 m/s, T = 0.0025 s → f = 400 Hz → λ = 0.85 m; 40 waves in 8 s).
   6. Bespoke Animated Moving Ambulance Doppler Wavefront Compression/Stretching (v constant!). */
scene('waves', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Pond Ripple + Bobbing Leaf (energy without matter + wavefronts)
  const gPond = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gPond);
  T(gPond, 0, -170, 'WAVES TRANSFER ENERGY & INFO — NOT MATTER!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Water surface band
  E('rect', { x: -325, y: -135, width: 650, height: 225, rx: 14, fill: '#0C2D48', stroke: '#38BDF8', 'stroke-width': 2.5 }, gPond);
  const pondWave = sineWave(gPond, { w: 610, amp: 34, wl: 152, color: '#38BDF8', width: 5 });
  tr(pondWave, -305, -24);
  // Floating leaf bobbing strictly vertically at x = 70
  const leafG = G(gPond);
  E('ellipse', { cx: 0, cy: 0, rx: 28, ry: 12, fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 2.5 }, leafG);
  E('line', { x1: -22, y1: 0, x2: 24, y2: 0, stroke: '#14532D', 'stroke-width': 2 }, leafG);
  // Up-down vertical motion guide at x=70
  E('line', { x1: 70, y1: -76, x2: 70, y2: 28, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, gPond);
  T(gPond, 168, -90, 'Leaf bobs UP & DOWN\n(stays at same x!)', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB, lh: 22 });
  // Energy travel arrow
  arrow(gPond, -240, 48, 220, 48, { color: '#FFE45C', width: 5, head: 16 });
  T(gPond, -10, 76, 'ENERGY & WAVEFRONTS TRAVEL OUTWARD →', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Wavefront definition footer
  T(gPond, 0, 134, '**Wavefronts:** imaginary lines connecting all points in the **same phase**', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#38BDF8', font: FB });
  T(gPond, 0, 170, '(e.g. every crest in a ripple tank) — medium oscillates in place!', { size: 19, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Bespoke Transverse Sine Wave vs Longitudinal Slinky Compressions/Rarefactions
  const gTypes = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gTypes);
  T(gTypes, 0, -182, 'TRANSVERSE (90°)  vs  LONGITUDINAL (PARALLEL)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: Transverse
  E('rect', { x: -330, y: -154, width: 660, height: 158, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gTypes);
  T(gTypes, -312, -124, 'TRANSVERSE (⊥, 90°)', { size: 19, weight: 800, fill: '#38BDF8' });
  T(gTypes, 314, -124, 'Light/EM · Water · String · S-waves', { size: 16, weight: 700, anchor: 'end', fill: '#BAE6FD', font: FB });
  E('line', { x1: -290, y1: -66, x2: 290, y2: -66, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, gTypes);
  const trWave = sineWave(gTypes, { w: 560, amp: 32, wl: 160, color: '#38BDF8', width: 5 });
  tr(trWave, -280, -66);
  const trBead = E('circle', { cx: -120, cy: -66, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, gTypes);
  E('line', { x1: -120, y1: -102, x2: -120, y2: -30, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '3 3' }, gTypes);
  T(gTypes, -220, -104, 'Crest', { size: 16, weight: 800, fill: '#FFE45C' });
  T(gTypes, -20, -18, 'Trough', { size: 16, weight: 800, fill: '#F06A8A' });
  T(gTypes, 210, -14, 'Wave travel →', { size: 16, weight: 700, fill: '#94A3B8', font: FB });

  // Bottom box: Longitudinal Slinky
  E('rect', { x: -330, y: 20, width: 660, height: 176, rx: 14, fill: 'rgba(167,139,250,0.09)', stroke: '#A78BFA', 'stroke-width': 2.5 }, gTypes);
  T(gTypes, -310, 50, 'LONGITUDINAL — Oscillation ∥ to travel', { size: 19, weight: 800, fill: '#C4B5FD' });
  T(gTypes, 312, 50, 'Sound in air · Seismic P-waves', { size: 16, weight: 700, anchor: 'end', fill: '#DDD6FE', font: FB });
  const slinkyBars = [];
  const N_BARS = 34;
  for (let i = 0; i < N_BARS; i++) {
    const bx = -285 + (i / (N_BARS - 1)) * 570;
    const isMark = i === 12;
    const bar = E('line', { x1: bx, y1: 78, x2: bx, y2: 140, stroke: isMark ? '#FFE45C' : '#C4B5FD', 'stroke-width': isMark ? 6 : 3.5, 'stroke-linecap': 'round' }, gTypes);
    slinkyBars.push({ bar, bx, i, isMark });
  }
  const compLbl = chip(gTypes, 'Compression (high P)', { size: 15, w: 185, h: 30, fill: '#4C1D95', stroke: '#C4B5FD', sw: 2, color: '#FFE45C' });
  const rareLbl = chip(gTypes, 'Rarefaction (low P)', { size: 15, w: 178, h: 30, fill: '#1E293B', stroke: '#94A3B8', sw: 2, color: '#E2E8F0' });
  tr(compLbl, -140, 170);
  tr(rareLbl, 130, 170);

  // 3. Bespoke Wave Ruler: Wavelength (λ), Amplitude (A), Frequency (f), Period (T = 1/f)
  const gRuler = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gRuler);
  T(gRuler, 0, -180, 'WAVE QUANTITIES · AVOID THE ½λ AND 2A TRAPS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Equilibrium dashed line
  E('line', { x1: -310, y1: -35, x2: 310, y2: -35, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, gRuler);
  T(gRuler, 315, -30, 'Rest', { size: 16, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  // Static crisp wave: wl = 240, amp = 75, starts at x = -280
  // Crests at -280 + 60 = -220, and -280 + 300 = +20; Trough at -280 + 180 = -100
  const rulerWave = sineWave(gRuler, { w: 580, amp: 74, wl: 240, color: '#38BDF8', width: 5.5 });
  tr(rulerWave, -280, -35);

  // Crest-to-crest λ brace (x = -220 to x = +20, y = -132)
  E('line', { x1: -220, y1: -132, x2: 20, y2: -132, stroke: '#A78BFA', 'stroke-width': 4 }, gRuler);
  E('line', { x1: -220, y1: -144, x2: -220, y2: -112, stroke: '#A78BFA', 'stroke-width': 3.5 }, gRuler);
  E('line', { x1: 20, y1: -144, x2: 20, y2: -112, stroke: '#A78BFA', 'stroke-width': 3.5 }, gRuler);
  T(gRuler, -100, -142, '✓ Wavelength λ (crest to next crest, m)', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Rest-to-crest Amplitude A brace at x = 20 (y = -109 to -35) with crisp dark backing pill so wave never cuts text
  E('line', { x1: 20, y1: -109, x2: 20, y2: -35, stroke: '#56D69B', 'stroke-width': 4.5 }, gRuler);
  E('line', { x1: 10, y1: -109, x2: 30, y2: -109, stroke: '#56D69B', 'stroke-width': 3.5 }, gRuler);
  E('line', { x1: 10, y1: -35, x2: 30, y2: -35, stroke: '#56D69B', 'stroke-width': 3.5 }, gRuler);
  E('rect', { x: 42, y: -104, width: 178, height: 54, rx: 10, fill: 'rgba(12,24,38,0.92)', stroke: '#56D69B', 'stroke-width': 2 }, gRuler);
  T(gRuler, 131, -80, '✓ Amplitude A\n(rest to crest!)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 20 });

  // Crossed-out traps box
  E('rect', { x: -328, y: 66, width: 656, height: 130, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, gRuler);
  T(gRuler, -305, 100, '✗ Crest-to-trough = **½ λ** (NOT λ!)   ·   ✗ Peak-to-trough = **2 A** (NOT A!)', { size: 18, weight: 700, fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });
  T(gRuler, -305, 136, '✓ **Energy ∝ A²**   ·   **Frequency f** (Hz) = waves per second', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(gRuler, -305, 172, '✓ **Time period T** (s) = time for 1 wave   ·   **T = 1 ÷ f**  &  **f = 1 ÷ T**', { size: 19, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Wave equation card (eq1)
  const cEq1 = sci11Card(d.fg,
    '**THE WAVE EQUATION:  v = f × λ**\n• **v** = speed (**m/s**)  ·  **f** = frequency (**Hz**)  ·  **λ** = wavelength (**m**)\n• Worked: **f = 0.5 Hz**, **λ = 3.0 m** → **v = 0.5 × 3.0 = 1.5 m/s**\n• **Medium** sets speed **v**  ·  **Source** sets frequency **f**!',
    { w: 720, size: 24, tab: 'v = f × λ', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 5. Worked example 2 steps (eq2)
  const sEq2 = sci11Steps(d.fg, 'TWO-STEP WAVE & PERIOD WORKED EXAMPLES', [
    ['SOUND', 'v = 340 m/s,  T = 2.5 × 10⁻³ s (0.0025 s)'],
    ['STEP 1', 'f = 1 ÷ T = 1 ÷ 0.0025 = **400 Hz**'],
    ['STEP 2', 'λ = v ÷ f = 340 ÷ 400 = **0.85 m**'],
    ['TRAP CHECK', '40 waves in 8 s → f = **5 Hz**, T = **0.20 s**'],
  ], { w: 730, stroke: SCI11.sky });

  // 6. Bespoke Animated Moving Ambulance Doppler Wavefront Compression/Stretching (doppler + amb)
  const gDop = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, gDop);
  T(gDop, 0, -182, 'THE DOPPLER EFFECT · MOVING WAVEFRONTS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Wavefront stage window (clipped)
  const dopClipId = 'dopclip32';
  const dopCp = E('clipPath', { id: dopClipId }, defs());
  E('rect', { x: -330, y: -152, width: 660, height: 244, rx: 14 }, dopCp);
  E('rect', { x: -330, y: -152, width: 660, height: 244, rx: 14, fill: '#0A192F', stroke: '#38BDF8', 'stroke-width': 2.5 }, gDop);
  const dopInner = G(gDop, { 'clip-path': `url(#${dopClipId})` });
  // Road strip inside Doppler stage
  E('rect', { x: -330, y: -6, width: 660, height: 46, fill: '#1E293B', opacity: 0.7 }, dopInner);
  E('line', { x1: -330, y1: 17, x2: 330, y2: 17, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '14 10', opacity: 0.6 }, dopInner);

  // Expanding circular wavefronts emitted from moving ambulance
  const N_RINGS = 7;
  const dopRings = [];
  for (let i = 0; i < N_RINGS; i++) {
    dopRings.push(E('circle', { cx: 0, cy: 10, r: 20, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, dopInner));
  }
  // Cute SVG Ambulance moving right
  const ambG = G(dopInner);
  E('rect', { x: -34, y: -22, width: 64, height: 34, rx: 6, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 2.5 }, ambG);
  E('rect', { x: 20, y: -14, width: 16, height: 14, rx: 2, fill: '#38BDF8' }, ambG);
  // Red cross on side
  E('rect', { x: -16, y: -14, width: 18, height: 6, fill: '#EF4444' }, ambG);
  E('rect', { x: -10, y: -20, width: 6, height: 18, fill: '#EF4444' }, ambG);
  // Flashing siren light
  const siren = E('circle', { cx: 2, cy: -26, r: 7, fill: '#EF4444' }, ambG);
  E('circle', { cx: -18, cy: 14, r: 8, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2 }, ambG);
  E('circle', { cx: 18, cy: 14, r: 8, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2 }, ambG);
  // Direction arrow above ambulance
  T(dopInner, 0, -124, 'Source moves RIGHT →', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Observers left (behind) and right (ahead)
  E('circle', { cx: -292, cy: 6, r: 13, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, dopInner);
  T(dopInner, -292, 42, 'BEHIND', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: 292, cy: 6, r: 13, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, dopInner);
  T(dopInner, 292, 42, 'AHEAD', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom readout badges
  const recChip = chip(gDop, 'RECEDING: λ ↑  f ↓  (Red-shift)', { size: 17, w: 312, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(recChip, -166, 126);
  const appChip = chip(gDop, 'APPROACHING: λ ↓  f ↑  (Blue-shift)', { size: 17, w: 318, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(appChip, 166, 126);
  const vConstBadge = chip(gDop, 'ANCHOR: WAVE SPEED v STAYS CONSTANT!  f = v ÷ λ', { size: 19, w: 620, fill: '#0C4A6E', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(vConstBadge, 0, 180);

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('types') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('quant') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('eq1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('eq2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('doppler') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('amb') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gPond, at('energy') + 0.05, end('energy') + 0.2, 780, 385);
  d.pop(gTypes, at('types') + 0.05, end('types') + 0.2, 780, 385);
  d.pop(gRuler, at('quant') + 0.05, end('quant') + 0.2, 780, 385);
  d.pop(cEq1, at('eq1') + 0.06, end('eq1') + 0.2, 780, 375);
  d.pop(sEq2, at('eq2') + 0.05, end('eq2') + 0.2, 780, 385);
  d.pop(gDop, at('doppler') + 0.05, end('amb') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('energy') && t <= end('energy') + 0.3) {
      const ph = t * 0.95;
      pondWave.set({ phase: ph });
      // Leaf at x=70 in gPond corresponds to wave x = 70 - (-305) = 375
      const ly = -24 - 34 * Math.sin(TAU * (375 / 152 - ph));
      tr(leafG, 70, ly, 1, Math.cos(TAU * (375 / 152 - ph)) * 12);
    }
    if (t >= at('types') && t <= end('types') + 0.3) {
      const ph = t * 0.85;
      trWave.set({ phase: ph });
      // Transverse bead at x=-120 -> wave x = 160
      const by = -66 - 32 * Math.sin(TAU * (160 / 160 - ph));
      attr(trBead, 'cy', by);
      // Longitudinal slinky bars oscillating parallel to x
      slinkyBars.forEach(({ bar, bx }) => {
        const dx = 18 * Math.sin(TAU * ((bx + 285) / 220 - ph));
        attr(bar, 'x1', bx + dx);
        attr(bar, 'x2', bx + dx);
      });
    }
    if (t >= at('eq2') && t <= end('eq2') + 0.3) {
      const f = clamp((t - at('eq2')) / Math.max(0.1, end('eq2') - at('eq2')));
      sEq2.step(1 + f * 3.6);
    }
    if (t >= at('doppler') && t <= end('amb') + 0.3) {
      // Ambulance glides gently around x = 25..75 while emitting expanding shifted rings
      const cycle = ((t - at('doppler')) * 0.9) % 1;
      const ambX = 38;
      tr(ambG, ambX, 8);
      siren.setAttribute('fill', Math.sin(t * 14) > 0 ? '#EF4444' : '#38BDF8');
      dopRings.forEach((ringEl, i) => {
        const age = (i + cycle) / N_RINGS; // 0..1
        const r = age * 235;
        // Older rings were emitted further to the LEFT (source speed ~ 0.45 * wave speed)
        const emitX = ambX - age * 108;
        attr(ringEl, 'cx', emitX);
        attr(ringEl, 'cy', 10);
        attr(ringEl, 'r', r);
        ringEl.style.opacity = clamp((1 - age) * 1.35).toFixed(3);
      });
      const showAmb = P(t, at('amb') + 0.05, 0.35, pop);
      op(recChip, showAmb);
      op(appChip, showAmb);
    }
  };
});
