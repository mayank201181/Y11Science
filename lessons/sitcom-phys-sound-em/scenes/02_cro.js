/* Scene 2: Oscilloscope traces, pitch & loudness.
   1. Frequency->Pitch vs Amplitude->Loudness comparison card (sci11Compare).
   2. Bespoke Oscilloscope (CRO) Console Intro (microphone -> voltage vs time + time-base & y-gain dials).
   3. Bespoke Live 4-Panel Oscilloscope Screen comparing Low/Quiet, Low/Loud, High/Quiet, High/Loud traces!
   4. Independence visual: Trace 1 (high pitch, quiet) vs Trace 2 (low pitch, loud).
   5. Bespoke Time-Base Grid (2 ms/div, 1 wave = 4 divisions -> T = 8 ms -> 0.008 s!).
   6. Frequency calculation steps (f = 1 / 0.008 = 125 Hz vs 1 / 8 = 0.125 Hz trap!). */
scene('cro', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule');

  // 1. Frequency -> Pitch vs Amplitude -> Loudness (pitchloud)
  const cmpPL = sci11Compare(d.fg,
    { title: 'FREQUENCY → PITCH', col: SCI11.sky,
      body: '• Complete vibrations **per second**\n• Measured in **hertz (Hz)** or **kHz**\n• **Higher f → higher pitch** (440 Hz)\n• **Lower f → lower pitch** (80 Hz bass)' },
    { title: 'AMPLITUDE → LOUDNESS', col: SCI11.gold,
      body: '• Max displacement from **rest line**\n• Linked to wave **energy**\n• **Larger A → louder** sound\n• **NEVER swap** pitch & loudness!' },
    { w: 720 });

  // 2. CRO Instrument Intro (crointro)
  const gIntro = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gIntro);
  T(gIntro, 0, -176, 'CATHODE-RAY OSCILLOSCOPE (CRO) CONSOLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Oscilloscope screen bezel on left
  E('rect', { x: -326, y: -144, width: 410, height: 248, rx: 14, fill: '#052E16', stroke: '#22C55E', 'stroke-width': 3.5 }, gIntro);
  // Subtle green grid inside CRO screen
  for (let gx = -276; gx <= 44; gx += 52) E('line', { x1: gx, y1: -142, x2: gx, y2: 102, stroke: '#166534', 'stroke-width': 1.5 }, gIntro);
  for (let gy = -94; gy <= 66; gy += 40) E('line', { x1: -324, y1: gy, x2: 82, y2: gy, stroke: '#166534', 'stroke-width': 1.5 }, gIntro);
  // Centre axis
  E('line', { x1: -324, y1: -20, x2: 82, y2: -20, stroke: '#4ADE80', 'stroke-width': 2, 'stroke-dasharray': '6 5', opacity: 0.7 }, gIntro);
  const introWave = sineWave(gIntro, { w: 392, amp: 56, wl: 130, color: '#4ADE80', width: 4.5 });
  tr(introWave, -318, -20);
  T(gIntro, -121, 90, 'Horizontal = TIME  ·  Vertical = VOLTAGE', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // Right control panel with 2 rotary dials
  E('rect', { x: 104, y: -144, width: 224, height: 248, rx: 14, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2.5 }, gIntro);
  const drawDial = (cy, title, sub, col) => {
    E('circle', { cx: 216, cy, r: 26, fill: '#0F172A', stroke: col, 'stroke-width': 3.5 }, gIntro);
    const ptr = E('line', { x1: 216, y1: cy, x2: 216, y2: cy - 19, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, gIntro);
    T(gIntro, 216, cy + 44, title, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(gIntro, 216, cy + 62, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return ptr;
  };
  const dialTB = drawDial(-102, 'TIME-BASE', 'time / horiz. square', '#38BDF8');
  const dialYG = drawDial(22, 'Y-GAIN', 'volts / vert. square', '#F59E0B');

  // Warning footer
  const longWarn = chip(gIntro, 'SOUND IS STILL LONGITUDINAL — THIS IS A VOLTAGE-TIME GRAPH!', { size: 17, w: 650, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(longWarn, 0, 158);

  // 3. Bespoke Live 4-Panel Oscilloscope Comparison (traces)
  const gFour = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gFour);
  T(gFour, 0, -180, 'OSCILLOSCOPE TRACES · SAME TIME-BASE & Y-GAIN!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const panels = [
    { x: -168, y: -64, title: 'Low pitch · Quiet', sub: 'Wide λ · Short peak', amp: 16, wl: 136, col: '#34D399' },
    { x: 168,  y: -64, title: 'Low pitch · LOUD',  sub: 'Wide λ · TALL peak', amp: 38, wl: 136, col: '#38BDF8' },
    { x: -168, y: 106, title: 'HIGH pitch · Quiet', sub: 'Close waves · Short', amp: 16, wl: 68,  col: '#FBBF24' },
    { x: 168,  y: 106, title: 'HIGH pitch · LOUD',  sub: 'Close waves · TALL',  amp: 38, wl: 68,  col: '#FB7185' },
  ];
  const fourWaves = panels.map(p => {
    const pg = G(gFour); tr(pg, p.x, p.y);
    E('rect', { x: -154, y: -76, width: 308, height: 152, rx: 12, fill: '#05231B', stroke: p.col, 'stroke-width': 2.5 }, pg);
    E('line', { x1: -144, y1: -20, x2: 144, y2: -20, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, pg);
    const sw = sineWave(pg, { w: 276, amp: p.amp, wl: p.wl, color: p.col, width: 3.8 });
    tr(sw, -138, -20);
    T(pg, 0, 44, p.title, { size: 17, weight: 800, anchor: 'middle', fill: p.col });
    T(pg, 0, 64, p.sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return sw;
  });
  T(gFour, 0, 204, '**Spacing** = frequency (**pitch**)   ·   **Height from centre** = amplitude (**loudness**)', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Independent Pitch & Loudness Challenge (indep)
  const gInd = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gInd);
  T(gInd, 0, -172, 'PITCH & LOUDNESS ARE INDEPENDENT!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Trace 1 box: high frequency, small amplitude
  E('rect', { x: -326, y: -136, width: 314, height: 220, rx: 14, fill: '#05231B', stroke: '#FBBF24', 'stroke-width': 3 }, gInd);
  T(gInd, -169, -104, 'TRACE 1', { size: 21, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  E('line', { x1: -310, y1: -32, x2: -28, y2: -32, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, gInd);
  const indW1 = sineWave(gInd, { w: 272, amp: 24, wl: 68, color: '#FBBF24', width: 4 });
  tr(indW1, -305, -32);
  T(gInd, -169, 32, '2× closer waves', { size: 17, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(gInd, -169, 64, '→ **HIGHER PITCH** (quieter)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Trace 2 box: low frequency, tall amplitude
  E('rect', { x: 12, y: -136, width: 314, height: 220, rx: 14, fill: '#05231B', stroke: '#38BDF8', 'stroke-width': 3 }, gInd);
  T(gInd, 169, -104, 'TRACE 2', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: 28, y1: -32, x2: 310, y2: -32, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, gInd);
  const indW2 = sineWave(gInd, { w: 272, amp: 52, wl: 136, color: '#38BDF8', width: 4 });
  tr(indW2, 33, -32);
  T(gInd, 169, 44, '2× taller peaks', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(gInd, 169, 72, '→ **LOUDER** (lower pitch)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  T(gInd, 0, 140, 'A sound can be **high-pitched & quiet**, OR **low-pitched & loud**!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Bespoke Time-Base Grid Calculation (calc1)
  const gGrid = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gGrid);
  T(gGrid, 0, -180, 'READING PERIOD T FROM THE TIME-BASE GRID', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 8-column x 4-row oscilloscope grid: cell = 72 px wide x 48 px tall, total 576 x 192
  const gx0 = -288, gy0 = -132, cw = 72, ch = 48;
  E('rect', { x: gx0, y: gy0, width: cw * 8, height: ch * 4, rx: 10, fill: '#052E16', stroke: '#22C55E', 'stroke-width': 3 }, gGrid);
  for (let i = 1; i < 8; i++) E('line', { x1: gx0 + i * cw, y1: gy0, x2: gx0 + i * cw, y2: gy0 + ch * 4, stroke: '#166534', 'stroke-width': 1.8 }, gGrid);
  for (let j = 1; j < 4; j++) E('line', { x1: gx0, y1: gy0 + j * ch, x2: gx0 + cw * 8, y2: gy0 + j * ch, stroke: j === 2 ? '#4ADE80' : '#166534', 'stroke-width': j === 2 ? 2 : 1.5, 'stroke-dasharray': j === 2 ? '6 4' : '' }, gGrid);
  // Highlight 1 complete wave across first 4 divisions (x = -288 to 0)
  const hiBand = E('rect', { x: gx0, y: gy0, width: cw * 4, height: ch * 4, fill: 'rgba(251,191,36,0.16)', stroke: '#FFE45C', 'stroke-width': 3 }, gGrid);
  // Exact 2 full waves across 8 divisions (wl = 4 * 72 = 288 px)
  const gridWave = sineWave(gGrid, { w: cw * 8, amp: 68, wl: cw * 4, color: '#4ADE80', width: 5 });
  tr(gridWave, gx0, gy0 + ch * 2);
  // Bracket below first 4 divisions
  E('line', { x1: gx0, y1: gy0 + ch * 4 + 18, x2: gx0 + cw * 4, y2: gy0 + ch * 4 + 18, stroke: '#FFE45C', 'stroke-width': 3.5 }, gGrid);
  T(gGrid, gx0 + cw * 2, gy0 + ch * 4 + 44, '1 full wave = 4 divisions', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gGrid, gx0 + cw * 6, gy0 + ch * 4 + 44, 'Time-base = 2 ms / div', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Conversion warning box
  E('rect', { x: -322, y: 124, width: 644, height: 82, rx: 14, fill: 'rgba(127,29,29,0.55)', stroke: '#FCA5A5', 'stroke-width': 3 }, gGrid);
  T(gGrid, 0, 156, 'Step 1: **T = 4 × 2 = 8 ms**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(gGrid, 0, 190, 'Step 2: **CONVERT ms → s (÷ 1,000)  →  T = 0.008 s!**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  // 6. Frequency Calculation Steps (calc2)
  const sFreq = sci11Steps(d.fg, 'CALCULATING FREQUENCY f = 1 ÷ T', [
    ['GRID', '1 full wave = 4 div × 2 ms/div = **8 ms**'],
    ['UNITS!', 'Convert ms → s (÷ 1,000): **T = 0.008 s**'],
    ['FORMULA', 'f = 1 ÷ T = 1 ÷ 0.008 = **125 Hz**'],
    ['TRAP ✗', 'Forgetting ÷ 1,000 gives 1 ÷ 8 = 0.125 Hz!'],
  ], { w: 725, stroke: SCI11.gold });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('crointro') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('traces') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('indep') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('calc1') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('calc2') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(cmpPL, at('pitchloud') + 0.06, end('pitchloud') + 0.2, 780, 380);
  d.pop(gIntro, at('crointro') + 0.05, end('crointro') + 0.2, 780, 385);
  d.pop(gFour, at('traces') + 0.05, end('traces') + 0.2, 780, 385);
  d.pop(gInd, at('indep') + 0.05, end('indep') + 0.2, 780, 385);
  d.pop(gGrid, at('calc1') + 0.05, end('calc1') + 0.2, 780, 385);
  d.pop(sFreq, at('calc2') + 0.05, end('calc2') + 0.2, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('crointro') && t <= end('crointro') + 0.3) {
      introWave.set({ phase: t * 0.9 });
      const ang1 = Math.sin(t * 2.2) * 35;
      const ang2 = Math.cos(t * 1.9) * 35;
      dialTB.setAttribute('transform', `rotate(${ang1.toFixed(1)} 216 -102)`);
      dialYG.setAttribute('transform', `rotate(${ang2.toFixed(1)} 216 22)`);
    }
    if (t >= at('traces') && t <= end('traces') + 0.3) {
      fourWaves.forEach((sw, i) => sw.set({ phase: t * (i < 2 ? 0.5 : 1.0) }));
    }
    if (t >= at('indep') && t <= end('indep') + 0.3) {
      indW1.set({ phase: t * 1.1 });
      indW2.set({ phase: t * 0.55 });
    }
    if (t >= at('calc1') && t <= end('calc1') + 0.3) {
      op(hiBand, 0.5 + 0.5 * Math.sin(t * 4));
    }
    if (t >= at('calc2') && t <= end('calc2') + 0.3) {
      const f = clamp((t - at('calc2')) / Math.max(0.1, end('calc2') - at('calc2')));
      sFreq.step(1 + f * 3.5);
    }
  };
});
