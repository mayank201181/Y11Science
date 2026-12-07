/* Scene 0: Cold open (no card). Lab S1: Edexcel 4PH1 Waves & Light -> Rohan's 4-mistake mock ->
   Dr Patel 0/4 Optics Alert (35 deg surface = 55 deg normal!) -> Joule's animated 90 deg Normal-Line
   & Wave-Shield Console -> Mole's particle-oscillation card -> Cell's eye-lens & endoscope cameo ->
   Episode 32 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 32: Measure From the Normal!'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 Physics', { stroke: SCI11.gold });

  const cRohan = sci11Card(d.fg,
    '1. "Pond ripples push leaves to the shore!"\n2. "Wavelength = crest to trough"\n3. "35° to mirror surface → reflects at 35°!"\n4. "Red light drops frequency inside glass!"',
    { w: 700, size: 25, tab: "ROHAN'S OPTICS MOCK", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  OPTICS ALERT', '#EF4444');
  const normWarn = chip(d.fg, '35° SURFACE  →  55° FROM THE NORMAL!', { size: 22, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 3, color: '#FFFFFF' });

  // Bespoke animated 90° Normal-Line & Wave-Shield Console for Joule
  const conG = G(d.fg);
  E('rect', { x: -355, y: -198, width: 710, height: 396, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, conG);
  T(conG, 0, -152, 'JOULE PHYSICS SHIELD · WAVES & OPTICS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });

  // Left mini-diagram: glowing 90 deg normal + live bouncing laser
  E('rect', { x: -328, y: -120, width: 316, height: 186, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 3 }, conG);
  E('line', { x1: -298, y1: 12, x2: -42, y2: 12, stroke: '#94A3B8', 'stroke-width': 6, 'stroke-linecap': 'round' }, conG);
  // 90 deg dashed normal
  E('line', { x1: -170, y1: -102, x2: -170, y2: 12, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, conG);
  E('rect', { x: -170, y: -4, width: 16, height: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2 }, conG);
  const incLaser = E('line', { x1: -275, y1: -85, x2: -170, y2: 12, stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, conG);
  const refLaser = E('line', { x1: -170, y1: 12, x2: -65, y2: -85, stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, conG);
  const lasDot = E('circle', { cx: -170, cy: 12, r: 7, fill: '#FFE45C' }, conG);
  T(conG, -170, 44, 'MEASURE FROM THE **90° NORMAL**', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // Right mini-panel: animated wave pulse + frequency constant stamp
  E('rect', { x: 12, y: -120, width: 316, height: 186, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#F06A8A', 'stroke-width': 3 }, conG);
  const miniWave = sineWave(conG, { w: 268, amp: 24, wl: 84, color: '#38BDF8', width: 4.5 });
  tr(miniWave, 36, -64);
  const freqChip = chip(conG, 'FREQUENCY NEVER CHANGES!', { size: 17, w: 280, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(freqChip, 170, 12);
  T(conG, 170, 50, 'Waves transfer **ENERGY**, not matter!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // Bottom 4 core formula pills
  T(conG, 0, 102, 'FOUR CORE OPTICS & WAVE LAWS:', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  const eqs = [
    ['v = f λ', -248, '#38BDF8'],
    ['i = r', -96, '#56D69B'],
    ['n = sin i / sin r', 72, '#FFE45C'],
    ['sin c = 1 / n', 248, '#F06A8A'],
  ];
  const eqChips = eqs.map(([txt, cx, col]) => {
    const w_ = txt.length > 10 ? 176 : 126;
    const ch = chip(conG, txt, { size: 20, w: w_, fill: 'rgba(15,23,42,0.92)', stroke: col, sw: 3, color: col });
    tr(ch, cx, 148);
    return { ch, cx };
  });

  const cMole = sci11Card(d.fg,
    '**MATTER NEVER TRAVELS WITH A WAVE**\n• Particles oscillate **in place** — only energy moves\n• **Transverse:** oscillations **perpendicular** (90°)\n• **Longitudinal:** oscillations **parallel** (sound!)',
    { w: 690, size: 25, tab: 'PARTICLE CHECK', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell = sci11Card(d.fg,
    '**BIOLOGY MEETS OPTICS**\n• Human eye: **converging lens** focuses on retina\n• Medical **endoscopes**: thin glass **optical fibres**\n• Steer light round bends using **Total Internal Reflection**!',
    { w: 690, size: 25, tab: 'BIOLOGY LINK', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 425, s: 1.04, mood: 'happy' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      joule: { x: 600, y: 625, s: 0.50, mood: 'happy' },
      cell: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      mole: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.8);
  d.lower('mole', at('mole1') + 0.1, 2.6);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 275);
  d.pop(normWarn, at('patel1') + 0.45, end('patel1') + 0.25, 615, 385);
  d.pop(conG, at('joule1') + 0.06, end('joule1') + 0.22, 785, 375);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 365);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('joule1') && t < at('mole1')) {
      miniWave.set({ phase: t * 1.4 });
      const angDeg = 38 + 16 * Math.sin(t * 2.2);
      const rad = angDeg * Math.PI / 180;
      const dx = Math.sin(rad) * 105, dy = Math.cos(rad) * 105;
      attr(incLaser, 'x1', -170 - dx); attr(incLaser, 'y1', 12 - dy);
      attr(refLaser, 'x2', -170 + dx); attr(refLaser, 'y2', 12 - dy);
      attr(lasDot, 'r', 6 + 2 * Math.sin(t * 7));
      eqChips.forEach(({ ch, cx }, i) => {
        const s = 1 + 0.05 * Math.max(0, Math.sin(t * 4 - i * 0.9));
        tr(ch, cx, 148, s);
      });
    }
  };
});
