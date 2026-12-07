/* Scene 0: Cold open (no card). Lab S1: Rohan's Thermal Physics mock myths -> Dr Patel's Celsius crime
   bust -> Joule's animated +273 Kelvin Shield -> Mole's particle/electron check -> Cell's sweating &
   water SHC cameo -> LAB NOTES LIVE Episode 31 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 31: Absolute Zero Excuses'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 Thermal Physics', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "20 °C → 40 °C doubles molecule KE"\n2. "Sharp knives increase hand force"\n3. "Liquid particles sit far apart"\n4. "Thermos vacuum stops radiation"',
    { w: 690, size: 26, tab: "ROHAN'S THERMAL MOCK", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  FORGOT KELVIN!', '#EF4444');
  const cBump = pill('20 °C → 40 °C  =  293 K → 313 K  (barely +7%!)', { size: 23, fill: '#450A0A', stroke: '#FF6B6B' });

  // Bespoke animated +273 Kelvin Shield Lock panel for Joule
  const gLock = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gLock);
  T(gLock, 0, -148, 'THE +273 KELVIN SHIELD — ACTIVATED!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Padlock icon centred
  const shackle = E('path', { d: 'M-34,-40 L-34,-74 A34,34 0 0 1 34,-74 L34,-40', fill: 'none', stroke: '#FFE45C', 'stroke-width': 11, 'stroke-linecap': 'round' }, gLock);
  E('rect', { x: -58, y: -42, width: 116, height: 90, rx: 16, fill: linGrad('#F59E0B', '#B45309', true), stroke: '#FFE45C', 'stroke-width': 4 }, gLock);
  T(gLock, 0, 14, '+273', { size: 38, weight: 800, anchor: 'middle', fill: '#0C1826' });
  const cLeft = chip(gLock, 'T(°C)', { size: 24, w: 120, fill: '#1E293B', stroke: '#38BDF8', sw: 3, color: '#38BDF8' }); tr(cLeft, -210, 0);
  const cRight = chip(gLock, 'T(K)', { size: 24, w: 120, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#56D69B' }); tr(cRight, 210, 0);
  const arL = arrow(gLock, -142, 0, -72, 0, { color: '#FFE45C', width: 5, head: 13 });
  const arR = arrow(gLock, 72, 0, 142, 0, { color: '#56D69B', width: 5, head: 13 });
  T(gLock, 0, 96, 'Auditing: **Density · Fluid Pressure · Gas Laws · SHC**', { size: 23, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(gLock, 0, 142, '0 K = −273 °C  ·  SI units mandatory on every line!', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const cMole = sci11Card(d.fg,
    '**PARTICLE REALITY CHECK:**\n• Liquids: particles stay **close together** (sliding)\n• Gas pressure: rapid **wall collisions** (F ÷ A)\n• Metals: **free (delocalised) electrons** conduct fast!',
    { w: 690, size: 26, tab: 'PARTICLE AUDIT', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell = sci11Card(d.fg,
    '**BIOLOGY × THERMAL PHYSICS:**\n• Sweating → fastest molecules escape (**evaporative cooling**)\n• Water **c = 4,200 J/(kg K)** → buffers living cells & coasts!',
    { w: 690, size: 26, tab: 'BIO CAMEO', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 360);
  d.pop(stmp, at('patel1') + 0.1, end('patel1') + 0.25, 610, 275);
  d.pop(cBump, at('patel1') + 0.65, end('patel1') + 0.25, 610, 410);
  d.pop(gLock, at('joule1') + 0.06, end('joule1') + 0.2, 785, 365);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 360);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.25, 785, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) stmp.set(P(t, at('patel1') + 0.1, 0.35, linear));
    if (t >= at('joule1') && t < at('mole1')) {
      const p = P(t, at('joule1') + 0.2, 0.7, easeOut);
      tr(shackle, 0, lerp(-18, 0, p));
      arL.set(p); arR.set(p);
    }
  };
});
