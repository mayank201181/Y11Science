/* Scene 0: Cold open (no card). Lab S1: Rohan's 5 energy blunders + matte-black boba mug ->
   Dr Patel's red stamp + radiating matte-black mug -> Joule's SIGNATURE Energy Shield Showcase ->
   Mole & Cell cameos -> LAB NOTES LIVE Ep 30 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.gold, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 30: Energy Is Never Used Up!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 · JOULE SPECIAL', { stroke: SCI11.gold, size: 22 });

  const cRohan = sci11Card(d.fg,
    '1. "Electricity is a store; 25% lamp destroys 75%!"\n2. "Heated water particles puff up so heat rises!"\n3. "3 kg ball at 4 m/s → KE = 6 J!"\n4. "500 W × 4 min = 2,000 J!"',
    { w: 700, size: 23, tab: "ROHAN'S MOCK SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 5  NEVER USED UP!', '#EF4444');

  // Matte-black boba mug radiating IR waves (pops beside Dr Patel on patel1)
  const bobaMug = G(d.fg);
  E('rect', { x: -145, y: -118, width: 290, height: 236, rx: 18, fill: 'rgba(12,24,38,0.95)', stroke: '#FF8A3D', 'stroke-width': 3.5 }, bobaMug);
  const irWavesL = heatWaves(bobaMug, { n: 2, h: 42, spacing: 18, color: '#FF6B5C', width: 3.5 });
  tr(irWavesL, -74, 18, 0.9, -90);
  const irWavesR = heatWaves(bobaMug, { n: 2, h: 42, spacing: 18, color: '#FF6B5C', width: 3.5 });
  tr(irWavesR, 74, 18, 0.9, 90);
  const irWavesT = heatWaves(bobaMug, { n: 3, h: 30, spacing: 18, color: '#FF8A3D', width: 3.5 });
  tr(irWavesT, 0, -56);
  // Matte-black insulated mug body
  E('path', { d: 'M-42,-48 L42,-48 L34,54 L-34,54 Z', fill: '#18181B', stroke: '#52525B', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, bobaMug);
  E('rect', { x: -46, y: -56, width: 92, height: 11, rx: 5, fill: '#27272A', stroke: '#71717A', 'stroke-width': 2.5 }, bobaMug);
  E('rect', { x: -5, y: -86, width: 10, height: 32, rx: 3, fill: '#2DD4BF', stroke: '#0F172A', 'stroke-width': 2 }, bobaMug);
  T(bobaMug, 0, 8, 'MATTE', { size: 15, weight: 800, anchor: 'middle', fill: '#A1A1AA' });
  T(bobaMug, 0, 28, 'BLACK', { size: 15, weight: 800, anchor: 'middle', fill: '#A1A1AA' });
  T(bobaMug, 0, 92, 'BEST IR EMITTER = COOLS FAST!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bespoke animated Joule SIGNATURE Energy Shield Preview (joule1)
  const shieldPanel = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, shieldPanel);
  T(shieldPanel, 0, -156, "JOULE'S SIGNATURE EPISODE — SI UNIT OF ENERGY (J)", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.8 });
  const shieldHalo = E('circle', { cx: 0, cy: 16, r: 108, fill: glow('#F59E0B'), opacity: 0.6 }, shieldPanel);
  E('path', { d: 'M0,-84 L74,-46 L64,46 L0,94 L-64,46 L-74,-46 Z', fill: ball('#F59E0B', '#B45309'), stroke: '#FFE45C', 'stroke-width': 4 }, shieldPanel);
  T(shieldPanel, 0, -4, '1 J = 1 N m', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(shieldPanel, 0, 28, '1 W = 1 J/s', { size: 18, weight: 800, anchor: 'middle', fill: '#FFF7C2', font: FB });
  [
    [-226, -50, '8 STORES · 4 PATHS', 'Sankey & Efficiency', '#38BDF8'],
    [226, -50, 'THERMAL 3-WAY', 'Cond · Conv · IR', '#FF8A3D'],
    [-226, 98, 'GPE ↔ KE SWAP', 'mgh = ½mv²', '#56D69B'],
    [226, 98, 'WORK & POWER', 'W = Fd · P = E/t', '#F5B731'],
  ].forEach(([cx, cy, t1, t2, col]) => {
    E('rect', { x: cx - 104, y: cy - 38, width: 208, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, shieldPanel);
    T(shieldPanel, cx, cy - 8, t1, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(shieldPanel, cx, cy + 20, t2, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  const cMole1 = sci11Card(d.fg,
    '**CHEMISTRY LINK — BONDS & PARTICLES:**\n• Fuels & batteries hold a **chemical energy store**\n• Heated water molecules move faster & further apart — **individual molecules NEVER expand!**',
    { w: 700, size: 23, tab: 'PARTICLE TRUTH', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell1 = sci11Card(d.fg,
    '**BIOLOGY LINK — LIVING ENERGY CHAINS:**\n• Food holds a **chemical store** (glucose)\n• Muscles transfer it to **kinetic** (movement) + **thermal** (body heat)!',
    { w: 700, size: 23, tab: 'BIO-PHYS BRIDGE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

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
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.1, end('patel1') + 0.25, 610, 215);
  d.pop(bobaMug, at('patel1') + 1.2, end('patel1') + 0.25, 610, 445);
  d.pop(shieldPanel, at('joule1') + 0.06, end('joule1') + 0.2, 785, 355);
  d.pop(cMole1, at('mole1') + 0.08, end('mole1') + 0.2, 785, 355);
  d.pop(cCell1, at('cell1') + 0.08, end('cell1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) {
      stmp.set(P(t, at('patel1') + 0.1, 0.35, linear));
      irWavesL.upd(t); irWavesR.upd(t); irWavesT.upd(t);
    }
    if (t >= at('joule1') && t < at('mole1')) {
      tr(shieldHalo, 0, 16, 0.92 + 0.1 * wave(t, 1.3));
    }
  };
});
