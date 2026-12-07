/* Scene 4: Four environmental factors & desert xerophytes.
   Showpieces: (A) Interactive 4-Factor Humidity / Wind / Temperature / Light Transpiration Rate Dashboard with live
   animated gauges & boundary-layer visualiser, (B) Desert Xerophyte Blueprint (thick waxy cuticle, sunken stomata
   in hairy humid pits, spines slashing surface area & night opening). */
scene('factors', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. HWLT Mnemonic Overview ('hwlt')
  const hwltCard = sci11Card(d.fg,
    '**FOUR ENVIRONMENTAL FACTORS — MNEMONIC: HWLT**\n• **H**umidity DOWN → Rate **UP** (only inverse factor!)\n• **W**ind UP · **L**ight UP · **T**emperature UP → Rate **UP**\n• Note: leaf area & cuticle thickness are **plant features**, not environmental variables!',
    { w: 710, size: 23, tab: 'HWLT SUMMARY', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 4A: 4-Factor Transpiration Rate Dashboard ('temp'..'light')
  const dash = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, dash);
  T(dash, 0, -208, 'TRANSPIRATION RATE — 4-FACTOR DASHBOARD', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Quad 1 (Top-Left): Temperature UP -> Rate UP
  const qTemp = G(dash);
  E('rect', { x: -332, y: -182, width: 320, height: 182, rx: 16, fill: 'rgba(124,45,18,0.35)', stroke: '#FB923C', 'stroke-width': 3 }, qTemp);
  T(qTemp, -172, -150, '1. TEMPERATURE ↑  →  RATE ↑', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const th = thermometer(qTemp, 96, '#EF4444'); tr(th, -292, -32);
  T(qTemp, -148, -110, '↑ Kinetic energy of H₂O', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(qTemp, -148, -82, 'Faster mesophyll evaporation', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });
  T(qTemp, -148, -54, '→ steeper vapour gradient!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const mTemp = meter(qTemp, { w: 185, h: 16, color: '#FB923C' }); tr(mTemp, -242, -32);

  // Quad 2 (Top-Right): Humidity UP -> Rate DOWN (Inverse!)
  const qHum = G(dash);
  E('rect', { x: 12, y: -182, width: 320, height: 182, rx: 16, fill: 'rgba(127,29,29,0.35)', stroke: '#FB7185', 'stroke-width': 3 }, qHum);
  T(qHum, 172, -150, '2. HUMIDITY ↑  →  RATE ↓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const humDots = [];
  for (let i = 0; i < 8; i++) humDots.push(E('circle', { cx: 30 + (i % 4) * 16, cy: -116 + Math.floor(i / 4) * 24, r: 5, fill: '#38BDF8', opacity: 0.8 }, qHum));
  T(qHum, 206, -110, 'Air already humid outside', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(qHum, 206, -82, '**Smaller vapour gradient**', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(qHum, 206, -54, '→ slower diffusion (~100% stops)', { size: 14, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  const mHum = meter(qHum, { w: 185, h: 16, color: '#FB7185' }); tr(mHum, 80, -32);

  // Quad 3 (Bottom-Left): Wind UP -> Rate UP
  const qWind = G(dash);
  E('rect', { x: -332, y: 12, width: 320, height: 182, rx: 16, fill: 'rgba(12,74,110,0.4)', stroke: '#38BDF8', 'stroke-width': 3 }, qWind);
  T(qWind, -172, 44, '3. WIND ↑  →  RATE ↑', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const wLines = [0, 1, 2].map(i => E('path', { d: `M-318,${80 + i * 24} Q-294,${72 + i * 24} -270,${80 + i * 24}`, fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, qWind));
  T(qWind, -130, 84, 'Sweeps humid **boundary layer**', { size: 14.2, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(qWind, -130, 112, 'away → restores **steep gradient**', { size: 14.2, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });
  T(qWind, -130, 138, '(Levels off once fully cleared!)', { size: 14, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const mWind = meter(qWind, { w: 185, h: 16, color: '#38BDF8' }); tr(mWind, -242, 162);

  // Quad 4 (Bottom-Right): Light UP -> Rate UP
  const qLight = G(dash);
  E('rect', { x: 12, y: 12, width: 320, height: 182, rx: 16, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, qLight);
  T(qLight, 172, 44, '4. LIGHT ↑  →  RATE ↑', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const miniSun = sun(qLight, 17); tr(miniSun, 52, 102);
  T(qLight, 202, 84, 'Guard cells take up K⁺ → turgid', { size: 14.2, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(qLight, 202, 112, '**Stomata open wider** → H₂O out', { size: 14.2, weight: 700, anchor: 'middle', fill: '#DCFCE7', boldFill: '#FFE45C', font: FB });
  T(qLight, 202, 138, 'Darkness = closed even if warm!', { size: 14, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const mLight = meter(qLight, { w: 185, h: 16, color: '#56D69B' }); tr(mLight, 80, 162);

  const dashFoot = T(dash, 0, 224, '', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 4B: Desert Xerophyte Adaptations ('xero1'..'xero2')
  const xeroPanel = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, xeroPanel);
  T(xeroPanel, 0, -190, 'DESERT XEROPHYTES — CUTTING WATER LOSS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Sunken stoma pit & waxy cuticle cross-section + mini cactus
  const gPit = G(xeroPanel);
  E('rect', { x: -328, y: -152, width: 312, height: 324, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.8 }, gPit);
  T(gPit, -172, -120, 'SUNKEN STOMA PIT + THICK WAX', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Thick waxy cuticle dipping into a pit
  E('path', { d: 'M-306,-86 L-220,-86 L-220,16 L-124,16 L-124,-86 L-38,-86 L-38,-66 L-104,-66 L-104,36 L-240,36 L-240,-66 L-306,-66 Z', fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 2 }, gPit);
  // Green epidermis below
  E('rect', { x: -306, y: 36, width: 268, height: 48, rx: 6, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 2 }, gPit);
  // Stoma at bottom of pit
  E('ellipse', { cx: -172, cy: 36, rx: 16, ry: 7, fill: '#0C1826', stroke: '#56D69B', 'stroke-width': 2.5 }, gPit);
  // Leaf hairs across pit opening trapping humid air
  [[-218, -68, -196, -54], [-218, -38, -192, -30], [-126, -68, -148, -54], [-126, -38, -152, -30]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#DCFCE7', 'stroke-width': 3, 'stroke-linecap': 'round' }, gPit);
  });
  // Trapped humid microclimate dots oscillating inside pit
  const pitDots = [];
  for (let i = 0; i < 6; i++) pitDots.push({ el: E('circle', { r: 5, fill: '#38BDF8', opacity: 0.85 }, gPit), bx: -196 + (i % 3) * 24, by: -26 + Math.floor(i / 3) * 28, ph: i });
  T(gPit, -172, 114, 'Hairs + sunken pit trap **humid air**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(gPit, -172, 140, '→ smaller concentration gradient!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Stacked adaptation cards (Thick cuticle, Sunken pits, Spines & Night Opening)
  const xBoxes = [
    ['1. THICK WAXY CUTICLE', 'Waterproof barrier reduces cuticular transpiration', '#F59E0B', -152],
    ['2. SUNKEN PITS & LEAF HAIRS', 'Trap humid microclimate → flattens diffusion gradient', '#38BDF8', -42],
    ['3. SPINES & ROLLED LEAVES', 'Slashes exposed surface area + cacti open stomata at NIGHT!', '#56D69B', 68],
  ].map(([hd, bd, col, yy]) => {
    const bg = G(xeroPanel);
    E('rect', { x: 10, y: yy, width: 320, height: 96, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, bg);
    T(bg, 26, yy + 30, hd, { size: 17, weight: 800, fill: col });
    sci11Wrap(bd, 15.5, 288, FB, 600).forEach((ln, k) => T(bg, 26, yy + 56 + k * 21, ln, { size: 15.5, weight: 600, fill: '#F8FAFC', font: FB }));
    return bg;
  });

  T(xeroPanel, 0, 204, 'Memory hook: **Spines + Thick Wax + Sunken Stomata Pits!**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('temp') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('humid') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('wind') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('light') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('xero1') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('xero2') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(hwltCard, at('hwlt') + 0.06, end('hwlt') + 0.2, 780, 365);
  d.pop(dash, at('temp') + 0.05, end('light') + 0.2, 780, 385);
  d.pop(xeroPanel, at('xero1') + 0.05, end('xero2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('temp') && t <= end('light') + 0.3) {
      const sT = t < at('humid') - 0.05;
      const sH = t >= at('humid') - 0.05 && t < at('wind') - 0.05;
      const sW = t >= at('wind') - 0.05 && t < at('light') - 0.05;
      const sL = t >= at('light') - 0.05;
      op(qTemp, sT ? 1 : 0.38); op(qHum, sH ? 1 : 0.38);
      op(qWind, sW ? 1 : 0.38); op(qLight, sL ? 1 : 0.38);
      const pulse = 0.72 + 0.22 * wave(t, 1.8);
      th.set(sT ? pulse : 0.45);
      mTemp.set(sT ? pulse : 0.75);
      mHum.set(sH ? 0.18 + 0.08 * wave(t, 2.0) : 0.22);
      mWind.set(sW ? pulse : 0.78);
      mLight.set(sL ? pulse : 0.78);
      miniSun.upd(t);
      wLines.forEach((wl, i) => tr(wl, ((t * 36 + i * 10) % 18) - 4, 0));
      if (sT) setText(dashFoot, 'Temperature ↑ → more kinetic energy → faster evaporation → steeper gradient');
      else if (sH) setText(dashFoot, 'Humidity ↑ → SMALLER concentration gradient → slower diffusion (sole inverse!)');
      else if (sW) setText(dashFoot, 'Wind ↑ sweeps away humid boundary layer → steep gradient → faster diffusion!');
      else setText(dashFoot, 'Light ↑ opens stomata wider (K⁺ + osmosis) · Dark closes stomata even if warm!');
    }
    if (t >= at('xero1') && t <= end('xero2') + 0.3) {
      const s2 = t >= at('xero2') - 0.05;
      op(xBoxes[0], s2 ? 0.45 : 1);
      op(xBoxes[1], s2 ? 0.45 : 1);
      op(xBoxes[2], s2 ? 1 : 0.45);
      pitDots.forEach(pd => {
        attr(pd.el, 'cx', pd.bx + Math.sin(t * 2.5 + pd.ph) * 6);
        attr(pd.el, 'cy', pd.by + Math.cos(t * 2.1 + pd.ph) * 5);
      });
    }
  };
});
