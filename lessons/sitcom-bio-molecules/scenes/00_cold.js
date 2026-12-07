/* Scene 0: Cold open (no card). Lab S1: Rohan's 3-error lunchbox cheat-sheet -> Dr Patel red-pen alert ->
   Mole's CHON nitrogen check -> Cell's bespoke HOT TUB VIP PASS (only Benedict's gets 80 °C heat!) ->
   Joule's Ethanol Emulsion order lock -> LAB NOTES LIVE Episode 3 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, "Episode 3: Only Benedict's Gets the Hot Tub"), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Boil Biuret until protein turns brick-red"\n2. "Shake crisps in water FIRST, then ethanol"\n3. "Starch, fat & protein all contain Nitrogen"',
    { w: 700, size: 27, tab: "ROHAN'S LUNCHBOX SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 3  RED-PEN ALERT', '#EF4444');

  // Bespoke CHON element check panel for Mole
  const chonG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, chonG);
  T(chonG, 0, -135, 'ONLY PROTEINS INVITE NITROGEN!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chonRows = [
    ['CARBOHYDRATES', ['C', 'H', 'O'], '#38BDF8', -56],
    ['LIPIDS (FATS)', ['C', 'H', 'O'], '#F5B731', 22],
    ['PROTEINS', ['C', 'H', 'O', 'N'], '#56D69B', 100],
  ];
  const nBadgeG = G(chonG);
  chonRows.forEach(([lbl, els, col, y]) => {
    T(chonG, -305, y + 8, lbl, { size: 22, weight: 800, fill: col });
    els.forEach((el, idx) => {
      const cx = -30 + idx * 84;
      const isN = el === 'N';
      const holder = isN ? nBadgeG : chonG;
      E('rect', { x: cx - 28, y: y - 24, width: 56, height: 48, rx: 12, fill: isN ? '#14532D' : 'rgba(255,255,255,0.08)', stroke: isN ? '#56D69B' : col, 'stroke-width': isN ? 4 : 2.5 }, holder);
      T(holder, cx, y + 9, el, { size: 26, weight: 800, anchor: 'middle', fill: isN ? '#FFE45C' : '#FFFFFF' });
    });
    if (els.length === 3) {
      T(chonG, 240, y + 8, 'NO N!', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
    } else {
      T(chonG, 294, y + 8, '+ S', { size: 21, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
    }
  });

  // Bespoke HOT TUB VIP PASS panel for Cell (Benedict's in 80 °C water bath; Biuret stays cool!)
  const tubG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, tubG);
  T(tubG, 0, -158, "ONLY BENEDICT'S GETS THE HOT TUB!", { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left side: Benedict's in heated beaker
  const hotBath = beaker(tubG, 165, 130, { level: 0.72, liquid: '#38BDF8', opacity: 0.35 }); tr(hotBath, -155, 22);
  const benTube = testTube(tubG, 40, 145, { level: 0.65, liquid: '#C2410C' }); tr(benTube, -155, -8);
  const hotBurn = bunsen(tubG, 0.56); tr(hotBurn, -155, 152); hotBurn.set('blue');
  const hotSteam = heatWaves(tubG, { n: 3, h: 48, spacing: 20, color: '#FF8A3D', width: 4 }); tr(hotSteam, -155, -82);
  const benTag = chip(tubG, "BENEDICT'S · 80 °C", { size: 19, fill: '#7C2D12', stroke: '#FB923C', sw: 2.5, color: '#FED7AA' }); tr(benTag, -155, -108);
  T(tubG, -155, 178, 'Blue → Brick-red (Reducing sugar)', { size: 18, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB });
  // Divider line
  E('line', { x1: 15, y1: -120, x2: 15, y2: 165, stroke: '#334155', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, tubG);
  // Right side: Biuret cool (NO HEAT)
  const biuTube = testTube(tubG, 44, 150, { level: 0.65, liquid: '#7C3AED' }); tr(biuTube, 175, 4);
  const noHeatTag = chip(tubG, 'BIURET · ZERO HEAT!', { size: 19, fill: '#3B0764', stroke: '#A78BFA', sw: 2.5, color: '#E9D5FF' }); tr(noHeatTag, 175, -108);
  T(tubG, 175, 120, 'Room temperature only', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(tubG, 175, 150, 'Blue → Purple / violet (Protein)', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });

  // Ethanol order card for Joule
  const cJoule = sci11Card(d.fg,
    '**ETHANOL EMULSION ORDER (NO HEAT!):**\n1. Shake food with **ETHANOL FIRST** (fat dissolves)\n2. Pour extract into **COLD WATER** → **cloudy white emulsion**\nKeep flammable ethanol far away from flames!',
    { w: 700, size: 26, tab: 'SAFETY & ORDER', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.02, mood: 'annoyed' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.0, mood: 'annoyed' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.7);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.8);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(chonG, at('mole1') + 0.06, end('mole1') + 0.2, 785, 355);
  d.pop(tubG, at('cell1') + 0.06, end('cell1') + 0.2, 785, 370);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('cell1')) {
      const pulse = 1 + 0.08 * wave(t, 0.9);
      tr(nBadgeG, 222 * (1 - pulse), 100 * (1 - pulse), pulse);
    }
    if (t >= at('cell1') && t < at('joule1')) {
      hotBurn.upd(t);
      hotSteam.upd(t);
    }
  };
});
