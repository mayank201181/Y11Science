/* Scene 0: Cold open (no card). Lab S1: Rohan's "dead enzyme" lab report -> Dr Patel "NO PULSE!" red-pen stamp ->
   Cell's animated Active Site Crime-Scene Lock panel -> Mole's Cold & Catalyst rules -> Joule's KE & 1/t warning ->
   LAB NOTES LIVE Episode 4 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 4: The Dead Enzyme Crime'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 · Enzymes', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "At 60 °C the amylase was killed dead"\n2. "Freezing at −10 °C ruined it forever"\n3. "Starch has the exact same shape as the active site"',
    { w: 700, size: 26, tab: "ROHAN'S LAB REPORT", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 3  NO PULSE!', '#EF4444');

  // Bespoke animated Active-Site Crime-Scene panel for Cell
  const crimeG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, crimeG);
  // Yellow crime-tape header bar
  E('rect', { x: -332, y: -178, width: 664, height: 42, rx: 10, fill: '#F5B731' }, crimeG);
  T(crimeG, 0, -149, 'ACTIVE-SITE CRIME SCENE  ·  DO NOT SAY "KILLED"', { size: 22, weight: 800, anchor: 'middle', fill: '#0C1826', ls: 1 });

  // Left: intact enzyme with wedge notch + complementary substrate fitting in
  const goodEnz = G(crimeG); tr(goodEnz, -165, -20);
  E('path', { d: 'M-90,-55 Q-90,-82 -55,-82 L40,-82 Q78,-82 78,-42 L78,-26 L30,0 L78,26 L78,42 Q78,82 40,82 L-55,82 Q-90,82 -90,55 Z', fill: '#0F766E', stroke: '#2DD4BF', 'stroke-width': 4 }, goodEnz);
  T(goodEnz, -22, 6, 'Active\nsite', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', lh: 22 });
  const goodSub = G(crimeG);
  E('path', { d: 'M-26,0 L22,-25 L22,25 Z', fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-linejoin': 'round' }, goodSub);
  T(goodSub, 10, 44, 'Substrate', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: heat-warped denatured enzyme + bouncing substrate
  const badEnz = G(crimeG); tr(badEnz, 175, -20);
  E('path', { d: 'M-82,-52 Q-72,-84 -32,-76 L46,-70 Q84,-58 76,-16 L54,2 L80,26 Q72,82 32,78 L-48,84 Q-88,72 -82,36 Z', fill: '#7F1D1D', stroke: '#FF6B6B', 'stroke-width': 4 }, badEnz);
  T(badEnz, -16, 6, 'Warped\nsite!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 22 });
  const badSub = G(crimeG);
  E('path', { d: 'M-26,0 L22,-25 L22,25 Z', fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-linejoin': 'round' }, badSub);
  const badX = cross(crimeG, 14, '#FF6B6B'); tr(badX, 240, -68);

  // Bottom badges
  const b1 = chip(crimeG, '✓  DENATURED (not killed!)', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(b1, -172, 108);
  const b2 = chip(crimeG, '✓  COMPLEMENTARY (not same!)', { size: 17, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' }); tr(b2, 172, 108);
  T(crimeG, 0, 162, 'High heat permanently changes the **active-site shape**!', { size: 22, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  const cMole = sci11Card(d.fg,
    '**COLD NEVER DENATURES!**\n• Freezing only slows collisions **reversibly** — warming restores activity.\n• Enzymes are **biological catalysts**: reused without being **used up**!',
    { w: 700, size: 26, tab: 'CATALYST RULES', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**KINETIC ENERGY & PRACTICAL RATES:**\n• Higher temp (up to optimum) → more **kinetic energy** → more frequent **successful collisions**.\n• **Rate ∝ 1 ÷ time** — shorter time means a **FASTER** rate!',
    { w: 700, size: 26, tab: 'ENERGY & RATE', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.8);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(crimeG, at('cell1') + 0.06, end('cell1') + 0.2, 785, 360);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 355);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('mole1')) {
      const dock = S.reduce ? 0.5 : wave(t, 2.2);
      tr(goodSub, lerp(-112, -74, dock), -20);
      const bounce = S.reduce ? 18 : Math.abs(Math.sin(t * 3.6)) * 28;
      tr(badSub, 268 + bounce, -20, 1, 14);
    }
  };
});
