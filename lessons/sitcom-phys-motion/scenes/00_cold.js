/* Scene 0: Cold open (no card). Lab S1: Edexcel 4PH1 Physics launches -> Rohan's error-packed
   motion mock -> Dr Patel red-pen alert (15 m/s = 54 km/h) -> Joule's animated Physics Motion Alert
   Console -> Cell's 0.2 s reaction-time cameo -> Mole's air-molecule drag -> Episode 28 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, "Episode 28: Flat Line Doesn't Mean Stopped!"), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 Physics', { stroke: SCI11.gold });

  const cRohan = sci11Card(d.fg,
    '1. "400 m lap in 50 s → velocity = 8 m/s"\n2. "Flat v–t line at 15 m/s = stopped!"\n3. "Triangle area = base × height"\n4. "Parachute flies skydiver upwards!"',
    { w: 700, size: 25, tab: "ROHAN'S MOTION MOCK", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  MOTION ALERT', '#EF4444');
  const redLight = chip(d.fg, '15 m/s = 54 km/h — RUNNING A RED LIGHT!', { size: 22, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 3, color: '#FFFFFF' });

  // Bespoke animated Physics Motion Alert Console for Joule
  const conG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, conG);
  T(conG, 0, -148, 'JOULE PHYSICS SHIELD · MOTION RULES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Left alert box: v-t != d-t
  E('rect', { x: -325, y: -116, width: 310, height: 174, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 3 }, conG);
  const vtBadge = chip(conG, 'v–t  ≠  d–t', { size: 26, w: 220, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFE45C' });
  tr(vtBadge, -170, -72);
  T(conG, -170, -14, 'Flat v–t = **CONSTANT SPEED**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(conG, -170, 22, 'Triangle area = **½ × b × h**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  // Right alert box: locked hairdryer skydiver
  E('rect', { x: 15, y: -116, width: 310, height: 174, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#F06A8A', 'stroke-width': 3 }, conG);
  // Mini parachute + skydiver icon
  const paraG = G(conG);
  E('path', { d: 'M-38,-22 Q0,-64 38,-22 Z', fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2.5 }, paraG);
  E('line', { x1: -32, y1: -22, x2: 0, y2: 14, stroke: '#CBD5E1', 'stroke-width': 2 }, paraG);
  E('line', { x1: 32, y1: -22, x2: 0, y2: 14, stroke: '#CBD5E1', 'stroke-width': 2 }, paraG);
  E('circle', { cx: 0, cy: 18, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, paraG);
  tr(paraG, 170, -52);
  const paraWarn = chip(conG, 'NEVER FLIES UPWARDS!', { size: 19, w: 268, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(paraWarn, 170, 22);
  // Bottom SI units strip
  T(conG, 0, 96, 'MANDATORY SI UNITS ON EVERY ANSWER:', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  const siUnits = [
    ['m', -225, '#38BDF8'], ['s', -75, '#56D69B'], ['m/s', 75, '#FFE45C'], ['m/s²', 225, '#F06A8A'],
  ];
  const siChips = siUnits.map(([txt, cx, col]) => {
    const ch = chip(conG, txt, { size: 24, w: 122, fill: 'rgba(15,23,42,0.9)', stroke: col, sw: 3, color: col });
    tr(ch, cx, 144);
    return { ch, cx };
  });

  const cCell = sci11Card(d.fg,
    '**HUMAN REACTION TIME ≈ 0.2 s**\n• Seeing a drop → nerve impulse → pressing stopwatch\n• On short falls, **0.2 s** creates huge random error!\n• Fix: use **electronic timing** (light gates / trapdoor)',
    { w: 690, size: 25, tab: 'BIOLOGY LINK', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  const cMole = sci11Card(d.fg,
    '**AIR MOLECULES = UPWARD DRAG**\n• Faster fall → more air-molecule collisions per second\n• Upward **air resistance (drag)** grows with speed\n• When **drag = weight**, acceleration hits **zero**!',
    { w: 690, size: 25, tab: 'FLUID DRAG', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 425, s: 1.04, mood: 'happy' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.0, mood: 'smug' } } })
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
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.lower('mole', at('mole1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 275);
  d.pop(redLight, at('patel1') + 0.45, end('patel1') + 0.25, 615, 385);
  d.pop(conG, at('joule1') + 0.06, end('joule1') + 0.22, 785, 375);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.2, 785, 365);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('joule1') && t < at('cell1')) {
      const bob = Math.sin(t * 4.2) * 5;
      tr(paraG, 170, -52 + bob);
      const pulse = 1 + 0.05 * Math.sin(t * 6);
      tr(vtBadge, -170, -72, pulse);
      siChips.forEach(({ ch, cx }, i) => {
        const s = 1 + 0.06 * Math.max(0, Math.sin(t * 4 - i * 0.9));
        tr(ch, cx, 144, s);
      });
    }
  };
});
