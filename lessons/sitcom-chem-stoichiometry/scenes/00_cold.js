/* Scene 0: Cold open (no card). Lab S1: Rohan's 4 stoichiometry blunders -> Dr Patel's red-pen alert ->
   Mole takes the headline spotlight with animated Mole Central Hub emblem -> Mole's road-map ->
   Joule's ÷ 1000 pipette alarm -> Cell's glucose & NH4NO3 two-nitrogen check -> LAB NOTES LIVE Ep 19 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 19: One Mole to Rule Them All'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill("Lab S1 · Singapore · Edexcel 4CH1 · MOLE'S SIGNATURE EPISODE", { stroke: SCI11.violet, size: 23 });

  const cRohan = sci11Card(d.fg,
    '1. "Balanced O by changing H₂O to H₂O₂!"\n2. "Mr(2H₂O) = 36 (folded in the 2!)"\n3. "25 cm³ of 0.2 mol/dm³ = 5.0 mol!"\n4. "115% percentage yield!"',
    { w: 690, size: 24, tab: "ROHAN'S MOCK SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  ÷ 1000 ALARM!', '#EF4444');

  // Bespoke animated Mole Spotlight Emblem (mole1)
  const hubPreview = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, hubPreview);
  T(hubPreview, 0, -148, 'MOLE CENTRAL HUB — HEADLINE EPISODE!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const ringOrbit = G(hubPreview); tr(ringOrbit, 0, 22);
  E('circle', { r: 122, fill: 'none', stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '10 8', opacity: 0.7 }, ringOrbit);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    E('circle', { cx: Math.cos(a) * 122, cy: Math.sin(a) * 122, r: 8, fill: '#FFE45C' }, ringOrbit);
  }
  E('circle', { cx: 0, cy: 22, r: 64, fill: ball('#8B5CF6', '#4C1D95'), stroke: '#FFE45C', 'stroke-width': 4 }, hubPreview);
  T(hubPreview, 0, 14, '1 MOLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hubPreview, 0, 40, '6.02×10²³', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [
    [-218, -52, 'MASS (g)', 'n = m ÷ M', '#38BDF8'],
    [218, -52, 'PARTICLES', 'N = n × 6.02×10²³', '#A78BFA'],
    [-218, 96, 'GAS (r.t.p.)', 'V = n × 24 dm³', '#56D69B'],
    [218, 96, 'SOLUTIONS', 'n = c × V (dm³)', '#F5B731'],
  ].forEach(([cx, cy, t1, t2, col]) => {
    E('rect', { x: cx - 102, y: cy - 38, width: 204, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, hubPreview);
    T(hubPreview, cx, cy - 8, t1, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(hubPreview, cx, cy + 20, t2, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  const cMole2 = sci11Card(d.fg,
    '**ONE ROAD-MAP FOR EVERY CALCULATION:**\n• Convert known → **MOLES (n)**\n• Apply **MOLE RATIO** from balanced equation\n• Convert back — NEVER put big coefficients in **Mr**!',
    { w: 695, size: 24, tab: 'GOLDEN ROAD-MAP', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**UNITS FIRST — ÷ 1,000 ALARM!**\n• In **n = c × V**, volume MUST be in **dm³**\n• **25 cm³ ÷ 1,000 = 0.025 dm³**\n• **n = 0.2 × 0.025 = 0.005 mol** (NOT 5.0 mol!)',
    { w: 695, size: 24, tab: 'SI UNIT CHECK', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cCell = sci11Card(d.fg,
    '**FORMULAE IN REAL LIFE:**\n• Glucose **C₆H₁₂O₆** = **6 ×** empirical **CH₂O**\n• Fertiliser **NH₄NO₃** hides **TWO** nitrogen atoms (**35.0% N**)!',
    { w: 695, size: 24, tab: 'ATOM COUNTING', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.02, mood: 'happy' } } })
    .shot(at('mole2') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.48, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('mole', at('mole1') + 0.1, 2.8);
  d.lower('joule', at('joule1') + 0.1, 2.6);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('joule1') + 0.15, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(hubPreview, at('mole1') + 0.06, end('mole1') + 0.2, 785, 355);
  d.pop(cMole2, at('mole2') + 0.08, end('mole2') + 0.2, 785, 350);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.2, 785, 350);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.25, 785, 350);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('mole2')) {
      tr(ringOrbit, 0, 22, 1, (t - at('mole1')) * 26);
    }
  };
});
