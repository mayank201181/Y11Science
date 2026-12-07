/* Scene 0: Cold open (no card). Lab S1: Rohan's 5 electricity blunders ->
   Dr Patel's 0/5 stamp + sparking frayed toaster -> Joule's Electricity Formula Hub Preview ->
   Mole & Cell cameos -> LAB NOTES LIVE Ep 34 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.gold, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 34: Current Is Never Used Up!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 · JOULE ELECTRICITY SPECIAL', { stroke: SCI11.gold, size: 21 });

  const cRohan = sci11Card(d.fg,
    '1. "Protons rub off wool onto a polythene rod!"\n2. "The first bulb uses up half the current!"\n3. "Filament lamps curve because of AC!"\n4. "Parallel branches increase total resistance!"\n5. "A 5 A fuse fits a 1,200 W kettle!"',
    { w: 700, size: 22, tab: "ROHAN'S ELECTRICITY MOCK", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 5  UNPLUG THAT!', '#EF4444');

  // Sparking frayed metal toaster prop (pops beside Dr Patel on patel1)
  const toaster = G(d.fg);
  E('rect', { x: -165, y: -115, width: 330, height: 230, rx: 18, fill: 'rgba(12,24,38,0.95)', stroke: '#EF4444', 'stroke-width': 3.5 }, toaster);
  // Metal toaster body
  E('rect', { x: -66, y: -44, width: 132, height: 84, rx: 16, fill: linGrad('#CBD5E1', '#64748B', true), stroke: '#F8FAFC', 'stroke-width': 3 }, toaster);
  E('rect', { x: -46, y: -52, width: 38, height: 10, rx: 4, fill: '#0F172A' }, toaster);
  E('rect', { x: 8, y: -52, width: 38, height: 10, rx: 4, fill: '#0F172A' }, toaster);
  E('rect', { x: 66, y: -14, width: 16, height: 12, rx: 4, fill: '#1E293B' }, toaster);
  T(toaster, 0, 8, 'METAL CASE', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Frayed brown live cord entering left side + danger sparks
  E('path', { d: 'M-142,24 Q-105,30 -66,12', fill: 'none', stroke: '#B45309', 'stroke-width': 6, 'stroke-linecap': 'round' }, toaster);
  const sp1 = spark(toaster, 15, { color: '#FFE45C', seed: 1 }); tr(sp1, -72, 12);
  const sp2 = spark(toaster, 12, { color: '#FF6B5C', seed: 3 }); tr(sp2, -56, -24);
  T(toaster, 0, -76, 'FRAYED LIVE WIRE TOUCHING CASE!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(toaster, 0, 74, 'NEEDS EARTH WIRE + LIVE-WIRE FUSE!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bespoke animated Joule Electricity Formula Hub Preview (joule1)
  const hubPanel = G(d.fg);
  E('rect', { x: -350, y: -206, width: 700, height: 412, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, hubPanel);
  T(hubPanel, 0, -162, "JOULE'S ELECTRICITY FORMULA HUB  ·  1 V = 1 J/C", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.6 });
  const hubHalo = E('circle', { cx: 0, cy: 14, r: 102, fill: glow('#F59E0B'), opacity: 0.6 }, hubPanel);
  E('path', { d: 'M0,-82 L72,-44 L62,44 L0,90 L-62,44 L-72,-44 Z', fill: ball('#F59E0B', '#B45309'), stroke: '#FFE45C', 'stroke-width': 4 }, hubPanel);
  T(hubPanel, 0, -4, '1 V = 1 J/C', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hubPanel, 0, 26, '1 A = 1 C/s', { size: 18, weight: 800, anchor: 'middle', fill: '#FFF7C2', font: FB });
  [
    [-226, -52, 'CHARGE & VOLTAGE', 'Q = It  ·  E = QV', '#38BDF8'],
    [226, -52, "OHM'S LAW & I–V", 'V = IR · LDR & NTC', '#56D69B'],
    [-226, 98, 'SERIES & PARALLEL', 'I same vs V same', '#A78BFA'],
    [226, 98, 'POWER & SAFETY', 'P = IV · 3-Pin Plug', '#F5B731'],
  ].forEach(([cx, cy, t1, t2, col]) => {
    E('rect', { x: cx - 104, y: cy - 38, width: 208, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, hubPanel);
    T(hubPanel, cx, cy - 8, t1, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(hubPanel, cx, cy + 20, t2, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  const cMole1 = sci11Card(d.fg,
    '**CHEMISTRY RULE — METALS & NUCLEI:**\n• Metal wires conduct via free **delocalised electrons**\n• Positive **protons** are locked inside atomic nuclei — **NEVER rubbed off by a woollen cloth!**',
    { w: 700, size: 23, tab: 'ELECTRONS ONLY', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell1 = sci11Card(d.fg,
    '**BIOLOGY SAFETY CHECK — HUMAN HEART:**\n• Just **30 mA** leaking through a person can stop the heart\n• **Residual Current Devices (RCDs)** cut mains power in **milliseconds**!',
    { w: 700, size: 23, tab: 'BIO-SAFETY LINK', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1020, y: 500, s: 0.86, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 425, s: 1.04, mood: 'smug' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.48, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.52, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('joule', at('joule1') + 0.1, 2.9);
  d.lower('mole', at('mole1') + 0.1, 2.5);
  d.lower('cell', at('cell1') + 0.1, 2.5);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('joule1') + 0.12, 7);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 355);
  d.pop(stmp, at('patel1') + 0.1, end('patel1') + 0.25, 610, 210);
  d.pop(toaster, at('patel1') + 1.0, end('patel1') + 0.25, 610, 445);
  d.pop(hubPanel, at('joule1') + 0.06, end('joule1') + 0.2, 785, 360);
  d.pop(cMole1, at('mole1') + 0.08, end('mole1') + 0.2, 785, 360);
  d.pop(cCell1, at('cell1') + 0.08, end('cell1') + 0.25, 785, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) {
      stmp.set(P(t, at('patel1') + 0.1, 0.35, linear));
      sp1.upd(t); sp2.upd(t);
    }
    if (t >= at('joule1') && t < at('mole1')) {
      tr(hubHalo, 0, 14, 0.92 + 0.1 * wave(t, 1.3));
    }
  };
});
