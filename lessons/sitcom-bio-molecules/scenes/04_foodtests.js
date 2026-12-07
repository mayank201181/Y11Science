/* Scene 4: The four core food tests — Live 4-Test-Tube Food Test Bench with animated colour
   transitions (Iodine: orange-brown -> blue-black; Benedict's: blue -> brick-red precipitate;
   Biuret: blue -> purple/violet; Ethanol emulsion: clear -> cloudy white emulsion) and a live
   Bunsen flame + 80 °C water bath placed STRICTLY under Tube 2 (Benedict's) ONLY, plus a
   5-tube Semi-Quantitative Benedict's rainbow (blue -> green -> yellow -> orange -> brick-red). */
scene('foodtests', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const mixHex = (a, b, p) => {
    p = clamp(p);
    const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    const r = Math.round(lerp((pa >> 16) & 255, (pb >> 16) & 255, p));
    const g = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, p));
    const bl = Math.round(lerp(pa & 255, pb & 255, p));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
  };

  // === MAIN 4-TUBE FOOD TEST BENCH (bench, iodine, ben, biuret, ethanol) ===
  const benchPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, benchPanel);
  const benchHead = T(benchPanel, 0, -192, 'THE 4-TUBE FOOD TEST BENCH', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Spotlight frame behind the active tube
  const spotBox = E('rect', { x: -315, y: -158, width: 150, height: 318, rx: 16, fill: 'rgba(255,228,92,0.09)', stroke: '#FFE45C', 'stroke-width': 3 }, benchPanel);

  // Wooden/metal rack bar across the 4 tubes
  E('rect', { x: -310, y: 78, width: 620, height: 12, rx: 5, fill: '#475569', stroke: '#1E293B', 'stroke-width': 2 }, benchPanel);

  // Tube X coordinates
  const XS = [-240, -80, 80, 240];

  // TUBE 1: STARCH (IODINE · NO HEAT)
  T(benchPanel, XS[0], -134, '1. STARCH', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(benchPanel, XS[0], -112, 'Iodine · No heat', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const tIod = testTube(benchPanel, 44, 152, { level: 0.65, liquid: '#EA580C' }); tr(tIod, XS[0], -14);
  const iodDrop = E('circle', { cx: XS[0], cy: -100, r: 6, fill: '#F97316' }, benchPanel);
  T(benchPanel, XS[0], 116, 'Orange-brown', { size: 15, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB });
  T(benchPanel, XS[0], 136, '→ Blue-black', { size: 16, weight: 800, anchor: 'middle', fill: '#60A5FA', font: FB });

  // TUBE 2: REDUCING SUGAR (BENEDICT'S · 80 °C WATER BATH + BUNSEN FLAME ONLY HERE!)
  T(benchPanel, XS[1], -134, '2. RED. SUGAR', { size: 19, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(benchPanel, XS[1], -112, "Benedict's · 80°C", { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const benBath = beaker(benchPanel, 108, 102, { level: 0.72, liquid: '#38BDF8', opacity: 0.28, marks: false }); tr(benBath, XS[1], 10);
  const tBen = testTube(benchPanel, 44, 150, { level: 0.65, liquid: '#2563EB' }); tr(tBen, XS[1], -18);
  // Precipitate granules settling at bottom of Tube 2
  const pptG = G(benchPanel);
  [[-10, 40], [0, 46], [10, 40], [-6, 32], [6, 33], [0, 27]].forEach(([dx, dy]) => {
    E('circle', { cx: XS[1] + dx, cy: dy, r: 4.5, fill: '#9A3412', stroke: '#FB923C', 'stroke-width': 1 }, pptG);
  });
  const benFlame = bunsen(benchPanel, 0.30); tr(benFlame, XS[1], 122); benFlame.set('blue');
  const benHeat = heatWaves(benchPanel, { n: 2, h: 36, spacing: 18, color: '#FF8A3D', width: 3.5 }); tr(benHeat, XS[1], -84);
  T(benchPanel, XS[1], 150, 'Blue → Brick-red', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });

  // TUBE 3: PROTEIN (BIURET · NO HEAT)
  T(benchPanel, XS[2], -134, '3. PROTEIN', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(benchPanel, XS[2], -112, 'Biuret · No heat', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const tBiu = testTube(benchPanel, 44, 152, { level: 0.65, liquid: '#2563EB' }); tr(tBiu, XS[2], -14);
  T(benchPanel, XS[2], 116, 'Blue →', { size: 15, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(benchPanel, XS[2], 136, 'Purple / violet', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });

  // TUBE 4: LIPIDS (ETHANOL -> COLD WATER · NO HEAT)
  T(benchPanel, XS[3], -134, '4. LIPIDS', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(benchPanel, XS[3], -112, 'Ethanol → H₂O', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const tEth = testTube(benchPanel, 44, 152, { level: 0.65, liquid: '#CBD5E1', opacity: 0.35 }); tr(tEth, XS[3], -14);
  const emulDots = G(benchPanel);
  const er = rng(42);
  for (let i = 0; i < 16; i++) {
    E('circle', { cx: XS[3] - 13 + er() * 26, cy: -30 + er() * 76, r: 2.5 + er() * 2.5, fill: '#FFFFFF', opacity: 0.9 }, emulDots);
  }
  T(benchPanel, XS[3], 116, 'Clear → Cloudy', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(benchPanel, XS[3], 136, 'white emulsion', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Bottom live detail banner inside benchPanel
  E('rect', { x: -330, y: 168, width: 660, height: 48, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#334155', 'stroke-width': 2 }, benchPanel);
  const benchNote = T(benchPanel, 0, 199, '', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // === SEMI-QUANTITATIVE BENEDICT'S RAINBOW PANEL ('semi') ===
  const semiPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, semiPanel);
  T(semiPanel, 0, -178, "SEMI-QUANTITATIVE BENEDICT'S CONCENTRATION SCALE", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const RAINBOW = [
    ['BLUE', 'None', '#2563EB', -240],
    ['GREEN', 'Low (+)', '#16A34A', -120],
    ['YELLOW', 'Medium', '#EAB308', 0],
    ['ORANGE', 'High', '#EA580C', 120],
    ['BRICK-RED', 'Very high', '#B91C1C', 240],
  ];
  const rTubes = RAINBOW.map(([colName, level, hex, rx]) => {
    const g = G(semiPanel);
    const tt = testTube(g, 42, 148, { level: 0.68, liquid: hex }); tr(tt, rx, -16);
    T(g, rx, 92, colName, { size: 17, weight: 800, anchor: 'middle', fill: hex === '#2563EB' ? '#93C5FD' : (hex === '#B91C1C' ? '#FCA5A5' : hex) });
    T(g, rx, 118, level, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });
  const sArrow = arrow(semiPanel, -250, -124, 250, -124, { color: '#FFE45C', width: 5, head: 14 });
  T(semiPanel, 0, -138, 'Increasing reducing-sugar concentration →', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(semiPanel, 0, 168, '**Green** is positive (low sugar) · Approximate ranking, not exact!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('iodine') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('ben') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('semi') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('biuret') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('ethanol') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  // Keep benchPanel visible across the whole scene, switching to semiPanel overlay during 'semi'
  d.pop(benchPanel, at('bench') + 0.05, end('ethanol') + 0.3, 780, 385);
  d.pop(semiPanel, at('semi') + 0.05, end('semi') + 0.2, 780, 385);

  return t => {
    d.upd(t);
    const inSemi = t >= at('semi') - 0.02 && t <= end('semi') + 0.25;
    if (t >= at('bench') && t <= end('ethanol') + 0.35) {
      // Animate Bunsen flame strictly under Tube 2 whenever ben or later
      const heatOn = t >= at('ben') - 0.05;
      benFlame.set(heatOn ? 'blue' : 'off');
      if (heatOn) { benFlame.upd(t); benHeat.upd(t); }
      op(benHeat, heatOn ? 1 : 0);

      // Tube 1 Iodine transition
      const pIod = P(t, at('iodine') + 0.5, 1.5, ease);
      tIod.set(0.65, mixHex('#EA580C', '#172554', pIod));
      const dropOn = t >= at('iodine') && t < at('iodine') + 1.4;
      op(iodDrop, dropOn ? 1 : 0);
      attr(iodDrop, 'cy', lerp(-104, -22, P(t, at('iodine') + 0.1, 0.9, easeIn)));

      // Tube 2 Benedict's transition
      const pBen = P(t, at('ben') + 1.0, 2.2, ease);
      const benCol = pBen < 0.35 ? mixHex('#2563EB', '#16A34A', pBen / 0.35)
        : pBen < 0.7 ? mixHex('#16A34A', '#EA580C', (pBen - 0.35) / 0.35)
          : mixHex('#EA580C', '#B91C1C', (pBen - 0.7) / 0.3);
      tBen.set(0.65, benCol);
      op(pptG, P(t, at('ben') + 2.4, 0.8, linear));

      // Tube 3 Biuret transition
      const pBiu = P(t, at('biuret') + 0.7, 1.6, ease);
      tBiu.set(0.65, mixHex('#2563EB', '#7C3AED', pBiu));

      // Tube 4 Ethanol emulsion transition
      const pEth = P(t, at('ethanol') + 0.8, 1.8, ease);
      tEth.set(0.65, mixHex('#94A3B8', '#F8FAFC', pEth));
      attr(tEth.liquid, 'opacity', lerp(0.32, 0.92, pEth));
      op(emulDots, pEth);

      // Spotlight & bottom note per beat
      if (t < at('iodine') - 0.05) {
        op(spotBox, 0);
        setText(benchNote, 'State: Reagent · Heat rule · Starting colour → Positive result');
      } else if (t < at('ben') - 0.05) {
        op(spotBox, 1); attr(spotBox, 'x', XS[0] - 75);
        setText(benchNote, 'Starch + Iodine (NO heat): orange-brown → blue-black (NEVER purple!)');
      } else if (t < at('biuret') - 0.05) {
        op(spotBox, 1); attr(spotBox, 'x', XS[1] - 75);
        setText(benchNote, "ONLY Benedict's uses 80 °C water bath: blue → brick-red Cu₂O precipitate!");
      } else if (t < at('ethanol') - 0.05) {
        op(spotBox, 1); attr(spotBox, 'x', XS[2] - 75);
        setText(benchNote, 'Protein + Biuret (NO heat): Cu²⁺ + peptide bonds → blue to purple / violet');
      } else {
        op(spotBox, 1); attr(spotBox, 'x', XS[3] - 75);
        setText(benchNote, 'Lipid: ETHANOL FIRST, then cold water → cloudy white emulsion (physical!)');
      }
      if (inSemi) op(benchPanel, 0);
    }
    if (inSemi) {
      const p = P(t, at('semi') + 0.3, 1.4, easeOut);
      sArrow.set(p);
      rTubes.forEach((g, i) => op(g, P(t, at('semi') + 0.15 + i * 0.25, 0.4, pop)));
    }
  };
});
