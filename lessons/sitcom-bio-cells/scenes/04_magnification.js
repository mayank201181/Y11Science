/* Scene 4: Magnification, units & resolution. Bespoke animated mm <-> µm <-> nm Unit-Conversion Bridge,
   I = A × M Formula Triangle, exact worked calculations (24 mm / 400 = 60 µm; 15,000 µm / 3 µm = ×5,000;
   45,000 µm / 750 = 60 µm + scale bar), compound microscope total magnification (×10 × ×4/×10/×40),
   and Light vs Electron Wavelength Resolution graphic (400-700 nm vs 25 nm ribosome). */
scene('magnification', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. Bespoke Unit-Conversion Bridge (mm <-> µm <-> nm)
  const gBridge = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gBridge);
  T(gBridge, 0, -172, 'UNIT-CONVERSION BRIDGE — SI METRIC LADDER', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const units = [
    ['mm', 'millimetre', -225, '#38BDF8'],
    ['µm', 'micrometre', 0, '#56D69B'],
    ['nm', 'nanometre', 225, '#A78BFA'],
  ];
  units.forEach(([sym, lbl, cx, col]) => {
    E('rect', { x: cx - 78, y: -56, width: 156, height: 108, rx: 18, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, gBridge);
    T(gBridge, cx, -2, sym, { size: 46, weight: 800, anchor: 'middle', fill: col });
    T(gBridge, cx, 34, lbl, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  // Forward x1000 curved top arrows
  const fwd1 = arrow(gBridge, -145, -60, -82, -60, { color: '#FFE45C', width: 5, head: 14, bend: 46 });
  const fwd2 = arrow(gBridge, 80, -60, 143, -60, { color: '#FFE45C', width: 5, head: 14, bend: 46 });
  T(gBridge, -112, -106, '× 1,000', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gBridge, 112, -106, '× 1,000', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Return ÷1000 curved bottom arrows
  const bwd1 = arrow(gBridge, -82, 58, -145, 58, { color: '#38BDF8', width: 5, head: 14, bend: 46 });
  const bwd2 = arrow(gBridge, 143, 58, 80, 58, { color: '#38BDF8', width: 5, head: 14, bend: 46 });
  T(gBridge, -112, 118, '÷ 1,000', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gBridge, 112, 118, '÷ 1,000', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gBridge, 0, 176, '**1 mm = 1,000 µm**    ·    **1 µm = 1,000 nm**', { size: 26, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C' });

  // 2. Bespoke I = A × M Formula Triangle
  const gTri = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gTri);
  T(gTri, 0, -180, 'MAGNIFICATION FORMULA TRIANGLE — I = A × M', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Big triangle on left
  E('polygon', { points: '-145,-128 -290,112 0,112', fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 5, 'stroke-linejoin': 'round' }, gTri);
  E('line', { x1: -217, y1: -8, x2: -73, y2: -8, stroke: '#FFE45C', 'stroke-width': 4 }, gTri);
  E('line', { x1: -145, y1: -8, x2: -145, y2: 112, stroke: '#FFE45C', 'stroke-width': 4 }, gTri);
  T(gTri, -145, -36, 'I', { size: 64, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gTri, -206, 78, 'A', { size: 58, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gTri, -145, 72, '×', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gTri, -84, 78, 'M', { size: 58, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Rearranged equations on right
  const eq1 = chip(gTri, 'M  =  I  ÷  A', { size: 28, w: 280, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' }); tr(eq1, 180, -68);
  const eq2 = chip(gTri, 'A  =  I  ÷  M', { size: 28, w: 280, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' }); tr(eq2, 180, 12);
  const eq3 = chip(gTri, 'I  =  A  ×  M', { size: 28, w: 280, fill: '#451A03', stroke: '#F5B731', sw: 3, color: '#FFE45C' }); tr(eq3, 180, 92);
  T(gTri, 0, 174, 'I = Image size  ·  A = Actual size  ·  M = Magnification', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Golden rule card
  const cRule = sci11Card(d.fg,
    '**GOLDEN RULE — MATCH UNITS FIRST!**\n• Image size (**I**) and Actual size (**A**) MUST be in the **SAME unit** before dividing.\n• **Magnification** is a pure ratio with **NO units** — write **×400**.',
    { w: 720, size: 27, tab: 'UNIT RULE', tabCol: '#DC2626', stroke: '#EF4444', boldFill: '#FFE45C' });

  // 4. Worked Example 1 (24 mm / 400 = 0.06 mm = 60 µm)
  const sEx1 = sci11Steps(d.fg, 'WORKED EXAMPLE 1: FIND ACTUAL SIZE IN µm', [
    ['GIVEN', 'Image size = **24 mm**, Magnification = **×400**'],
    ['FORMULA', 'Actual size = **Image size ÷ Magnification**'],
    ['DIVIDE', '24 mm ÷ 400 = **0.06 mm**'],
    ['CONVERT', '0.06 mm × 1,000 = **60 µm**'],
  ], { w: 730, stroke: SCI11.sky });

  // 5. Worked Example 2 (15 mm / 3 µm -> 15,000 µm / 3 µm = ×5,000)
  const sEx2 = sci11Steps(d.fg, 'WORKED EXAMPLE 2: THE UNIT-CONVERSION TRAP', [
    ['GIVEN', 'Photo = **15 mm**, Actual bacterium = **3 µm**'],
    ['CONVERT', '15 mm × 1,000 = **15,000 µm**  (same units!)'],
    ['DIVIDE', '15,000 µm ÷ 3 µm = **×5,000**'],
    ['TRAP ✗', '15 ÷ 3 = 5 is **1,000× TOO SMALL!**'],
  ], { w: 730, stroke: SCI11.gold });

  // 6. Worked Example 3 (45 mm / 750 = 60 µm) + Scale Bar panel
  const cScale = sci11Card(d.fg,
    '**Convert First Check:** 45 mm at ×750 → **45,000 µm ÷ 750 = 60 µm**.\n**Scale Bar Questions:**\n1. Measure the scale bar on the image (**in mm**).\n2. Convert to match its printed real length (e.g. **10 µm**).\n3. Divide: **Magnification = image bar ÷ real length**!',
    { w: 720, size: 24, tab: 'SCALE BARS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 7. Total microscope magnification card
  const sTotal = sci11Steps(d.fg, 'TOTAL MAGNIFICATION = EYEPIECE × OBJECTIVE', [
    ['LOW (×4)', '×10 eyepiece × ×4 objective = **×40**'],
    ['MED (×10)', '×10 eyepiece × ×10 objective = **×100**'],
    ['HIGH (×40)', '×10 eyepiece × ×40 objective = **×400**'],
  ], { w: 720, stroke: SCI11.emerald });

  // 8. Bespoke Resolution vs Magnification Wave Graphic
  const gRes = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gRes);
  T(gRes, 0, -184, 'MAGNIFICATION IS NOT RESOLUTION!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Visible light long wave (top row)
  T(gRes, -320, -124, 'Light microscope (visible light: 400–700 nm · limit ≈ 200 nm)', { size: 19, weight: 800, fill: '#FB923C' });
  const wLight = sineWave(gRes, { w: 520, amp: 24, wl: 170, color: '#FB923C', width: 5 });
  tr(wLight, -315, -72);
  E('circle', { cx: 255, cy: -72, r: 9, fill: '#FFE45C', opacity: 0.45 }, gRes);
  T(gRes, 255, -36, '25 nm ribosome\n(BLURRY!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB, lh: 20 });
  // Electron beam short wave (bottom row)
  T(gRes, -320, 26, 'Electron microscope (short-wavelength electron beam)', { size: 19, weight: 800, fill: '#56D69B' });
  const wElec = sineWave(gRes, { w: 520, amp: 20, wl: 26, color: '#56D69B', width: 3.5 });
  tr(wElec, -315, 76);
  E('circle', { cx: 255, cy: 76, r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, gRes);
  T(gRes, 255, 114, '25 nm ribosome\n(SHARP!)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 20 });
  T(gRes, 0, 178, '**Resolution** = smallest gap between 2 points still seen as separate!', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('tri') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('rule') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ex2') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('scale') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('total') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('res') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(gBridge, at('intro') + 0.05, end('intro') + 0.2, 780, 385);
  d.pop(gTri, at('tri') + 0.05, end('tri') + 0.2, 780, 385);
  d.pop(cRule, at('rule') + 0.06, end('rule') + 0.2, 780, 375);
  d.pop(sEx1, at('ex1') + 0.05, end('ex1') + 0.2, 780, 385);
  d.pop(sEx2, at('ex2') + 0.05, end('ex2') + 0.2, 785, 385);
  d.pop(cScale, at('scale') + 0.06, end('scale') + 0.2, 780, 380);
  d.pop(sTotal, at('total') + 0.05, end('total') + 0.2, 780, 380);
  d.pop(gRes, at('res') + 0.05, end('res') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('intro') && t <= end('intro') + 0.3) {
      const p1 = P(t, mid('intro', 0.35), 0.7, easeOut);
      const p2 = P(t, mid('intro', 0.65), 0.7, easeOut);
      fwd1.set(p1); bwd1.set(p1); fwd2.set(p2); bwd2.set(p2);
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      const f = clamp((t - at('ex1')) / Math.max(0.1, end('ex1') - at('ex1')));
      sEx1.step(1 + f * 3.6);
    }
    if (t >= at('ex2') && t <= end('ex2') + 0.3) {
      const f = clamp((t - at('ex2')) / Math.max(0.1, end('ex2') - at('ex2')));
      sEx2.step(1 + f * 3.6);
    }
    if (t >= at('total') && t <= end('total') + 0.3) {
      const f = clamp((t - at('total')) / Math.max(0.1, end('total') - at('total')));
      sTotal.step(1 + f * 2.8);
    }
    if (t >= at('res') && t <= end('res') + 0.3) {
      wLight.set({ phase: t * 0.7 });
      wElec.set({ phase: t * 1.8 });
    }
  };
});
