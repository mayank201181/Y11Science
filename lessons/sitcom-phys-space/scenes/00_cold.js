/* Scene 0: Cold open (no card). Season Finale in Lab S1! Rohan's 4-mistake Space Physics poster ->
   Dr Patel 0/4 Cosmic Alert + OUR SUN NEVER GOES SUPERNOVA! -> Joule's animated Season Finale
   Astrophysics Shield Console (orbiting comet, blue-hot vs red-cool stars, redshifted spectrum,
   4 core laws) -> Mole & Cell finale cameos -> Episode 37 Season Finale title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Ep 37 (Season Finale): Our Sun Never Goes Supernova!'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 · SEASON FINALE', { stroke: SCI11.gold });

  const cRohan = sci11Card(d.fg,
    '1. "Our Sun will explode as a supernova → black hole!"\n2. "Red stars are hotter than blue — like bathroom taps!"\n3. "Comets orbit at constant speed!"\n4. "Steady State explains CMBR just like the Big Bang!"',
    { w: 710, size: 24, tab: "ROHAN'S APOCALYPSE POSTER", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  COSMIC ALERT', '#EF4444');
  const sunWarn = chip(d.fg, 'OUR SUN NEVER GOES SUPERNOVA!', { size: 22, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 3, color: '#FFFFFF' });

  // Bespoke Animated Season Finale Astrophysics Shield Console for Joule
  const conG = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, conG);
  T(conG, 0, -162, 'SEASON FINALE · ASTROPHYSICS SHIELD', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });

  // Left mini-window: animated Sun + elliptical comet + circular planet
  E('rect', { x: -328, y: -132, width: 316, height: 196, rx: 16, fill: '#071324', stroke: '#38BDF8', 'stroke-width': 3 }, conG);
  E('ellipse', { cx: -170, cy: -42, rx: 120, ry: 54, fill: 'none', stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, conG);
  E('circle', { cx: -222, cy: -42, r: 16, fill: ball('#FFE066', '#F59E0B') }, conG);
  const miniCometTail = E('line', { x1: -100, y1: -42, x2: -60, y2: -42, stroke: '#BAE6FD', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.75 }, conG);
  const miniComet = E('circle', { cx: -100, cy: -42, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, conG);
  T(conG, -170, 42, 'Elliptical Comet & **v = 2πr ÷ T**', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // Right mini-window: Blue-Hot vs Red-Cool stars + redshifted spectrum bar
  E('rect', { x: 12, y: -132, width: 316, height: 196, rx: 16, fill: '#071324', stroke: '#F06A8A', 'stroke-width': 3 }, conG);
  E('circle', { cx: 88, cy: -74, r: 24, fill: ball('#60A5FA', '#1D4ED8') }, conG);
  T(conG, 88, -32, 'BLUE = HOT', { size: 14, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  E('circle', { cx: 252, cy: -74, r: 24, fill: ball('#FB7185', '#B91C1C') }, conG);
  T(conG, 252, -32, 'RED = COOL', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const specGrad = linGrad('#60A5FA', '#EF4444', false);
  E('rect', { x: 40, y: -10, width: 260, height: 22, rx: 6, fill: specGrad }, conG);
  const sLine1 = E('rect', { x: 120, y: -10, width: 4, height: 22, fill: '#0F172A' }, conG);
  const sLine2 = E('rect', { x: 190, y: -10, width: 4, height: 22, fill: '#0F172A' }, conG);
  T(conG, 170, 42, 'HR Diagram · **Redshift & CMBR**', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Bottom 4 core formula pills
  T(conG, 0, 102, 'FOUR SPACE PHYSICS PILLARS:', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  const eqs = [
    ['v = 2πr ÷ T', -246, '#38BDF8', 152],
    ['4 ¹H → ⁴He', -82, '#FFE45C', 146],
    ['Δλ ÷ λ₀ = v ÷ c', 92, '#F06A8A', 172],
    ['CMBR', 256, '#56D69B', 118],
  ];
  const eqChips = eqs.map(([txt, cx, col, w_]) => {
    const ch = chip(conG, txt, { size: 19, w: w_, fill: 'rgba(15,23,42,0.92)', stroke: col, sw: 3, color: col });
    tr(ch, cx, 150);
    return { ch, cx };
  });

  const cMole = sci11Card(d.fg,
    '**SUPERNOVA ELEMENT FACTORY**\n• Big Bang made mainly **hydrogen & helium**\n• Massive stars & **supernovae** forge **carbon, iron & gold**\n• Scattered into new nebulae to build rocky planets!',
    { w: 695, size: 24, tab: 'CHEMISTRY FINALE', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell = sci11Card(d.fg,
    '**BIOLOGY MEETS ASTROPHYSICS**\n• Life on Earth relies on our stable **main-sequence Sun**\n• Every **iron** atom in red blood cell **haemoglobin**\n  was forged inside an ancient exploded star!',
    { w: 695, size: 24, tab: 'BIOLOGY FINALE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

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
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 360);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 275);
  d.pop(sunWarn, at('patel1') + 0.45, end('patel1') + 0.25, 615, 385);
  d.pop(conG, at('joule1') + 0.06, end('joule1') + 0.22, 785, 378);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 365);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('joule1') && t < at('mole1')) {
      const a = t * 1.9;
      const cx = -170 + 120 * Math.cos(a), cy = -42 + 54 * Math.sin(a);
      attr(miniComet, 'cx', cx); attr(miniComet, 'cy', cy);
      const dx = cx - (-222), dy = cy - (-42), L = Math.hypot(dx, dy) || 1;
      attr(miniCometTail, 'x1', cx); attr(miniCometTail, 'y1', cy);
      attr(miniCometTail, 'x2', cx + (dx / L) * 34); attr(miniCometTail, 'y2', cy + (dy / L) * 34);
      const sh = 18 * wave(t, 2.2);
      attr(sLine1, 'x', 110 + sh); attr(sLine2, 'x', 180 + sh);
      eqChips.forEach(({ ch, cx: ex }, i) => {
        const s = 1 + 0.05 * Math.max(0, Math.sin(t * 4 - i * 0.9));
        tr(ch, ex, 150, s);
      });
    }
  };
});
