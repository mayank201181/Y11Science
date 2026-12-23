/* Scene 5: Haber & Contact industrial compromises.
   Rate vs Yield compare -> SHOWPIECE: Haber Reactor Flow & 4 mol → 2 mol Gas-Mole Counter +
   Temperature (450°C) & Pressure (200 atm) Tug-of-War + Iron Catalyst Zero-Shift + Condenser/Recycle Loop
   (500 - 420 = 80 mol -> 16%, 160 mol NH3) -> Contact Process (2SO2 + O2 ⇌ 2SO3, 3 → 2 mol, ~98% at 1–2 atm). */
scene('haber', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Rate vs Yield separation ('rateyield')
  const ryComp = sci11Compare(d.fg,
    { title: 'RATE ("HOW FAST?")', col: '#FF8A3D', body: '• Explained by **Collision Theory**\n• Faster with higher T, higher P, catalyst\n• Controls how quickly equilibrium is reached!' },
    { title: 'YIELD ("HOW MUCH?")', col: '#56D69B', body: '• Explained by **Le Chatelier**\n• Exo forward: **low T** & **fewer gas moles (high P)** boost yield\n• Industry runs on **COMPROMISE**!' },
    { w: 724 });

  // 2. SHOWPIECE: Haber Process Reactor & 4 mol → 2 mol Counter ('habereq'..'recycle')
  const hPanel = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, hPanel);
  const hTitle = T(hPanel, 0, -200, 'HABER PROCESS (EXTRA) · 4 → 2 GAS RULE (IN 4CH1)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Equation + persistent 4 mol -> 2 mol Gas Counter bar
  E('rect', { x: -332, y: -176, width: 664, height: 74, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, hPanel);
  T(hPanel, 0, -144, 'N₂(g)  +  3H₂(g)   ⇌   2NH₃(g)      ΔH = −92 kJ/mol (EXO)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const cLhs = chip(hPanel, 'LHS: 1 + 3 = 4 mol GAS', { size: 15.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2, color: '#FFE45C' });
  tr(cLhs, -155, -118);
  const cRhs = chip(hPanel, 'RHS: 2 mol GAS (FEWER!)', { size: 15.5, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(cRhs, 155, -118);
  T(hPanel, 0, -112, '→', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sub-view A: Raw materials ('habereq')
  const gRaw = G(hPanel);
  E('rect', { x: -324, y: -80, width: 304, height: 210, rx: 16, fill: 'rgba(12,74,110,0.4)', stroke: '#38BDF8', 'stroke-width': 3 }, gRaw);
  T(gRaw, -172, -40, 'NITROGEN (N₂)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gRaw, -172, 6, 'Fractional distillation\nof liquid air\n(~78% of dry air!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  E('rect', { x: 20, y: -80, width: 304, height: 210, rx: 16, fill: 'rgba(20,83,45,0.4)', stroke: '#56D69B', 'stroke-width': 3 }, gRaw);
  T(gRaw, 172, -40, 'HYDROGEN (H₂)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gRaw, 172, 6, 'Natural gas (methane)\nvia steam reforming\n(CH₄ + steam)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });

  // Sub-view B: Temperature Compromise ~450 °C ('habertemp')
  const gTemp = G(hPanel);
  T(gTemp, 0, -66, 'EQUILIBRIUM NH₃ YIELD AT 200 atm (EXOTHERMIC FORWARD)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [
    [-216, '350 °C', '51%', 'Too SLOW!', '#38BDF8', 88],
    [0, '450 °C ✓', '27%', 'COMPROMISE!', '#56D69B', 47],
    [216, '550 °C', '13%', 'Yield too low!', '#FF6B6B', 22],
  ].forEach(([cx, deg, pct, note, col, bh]) => {
    E('rect', { x: cx - 78, y: 78 - bh, width: 156, height: bh, rx: 10, fill: col, opacity: 0.85, stroke: '#FFFFFF', 'stroke-width': 2.5 }, gTemp);
    T(gTemp, cx, 70 - bh, pct, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(gTemp, cx, 102, deg, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(gTemp, cx, 126, note, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // Sub-view C: Pressure Compromise ~200 atm ('haberpress')
  const gPress = G(hPanel);
  E('rect', { x: -324, y: -80, width: 304, height: 212, rx: 16, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, gPress);
  T(gPress, -172, -44, 'HIGH PRESSURE HELPS BOTH!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gPress, -172, -4, '1. RATE ↑ (more frequent\n   gas collisions)\n2. YIELD ↑ (shifts 4 → 2\n   fewer gas moles!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });
  E('rect', { x: 20, y: -80, width: 304, height: 212, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, gPress);
  T(gPress, 172, -44, 'WHY NOT 1,000 atm?', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gPress, 172, -4, '• Huge energy & thick\n  steel plant COSTS\n• Severe EXPLOSION risk\n• Compromise: ~200 atm!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });

  // Sub-view D: Iron Catalyst Badge ('habercat')
  const gCat = G(hPanel);
  E('rect', { x: -290, y: -74, width: 580, height: 204, rx: 18, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 3.5 }, gCat);
  T(gCat, 0, -34, 'IRON CATALYST BED (with K₂O / Al₂O₃ promoters)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gCat, 0, 12, '• Speeds forward & reverse rates EQUALLY\n• Reaches equilibrium MUCH FASTER at 450 °C', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  const feBadge = chip(gCat, 'ZERO SHIFT IN EQUILIBRIUM YIELD!', { size: 20, fill: '#713F12', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(feBadge, 0, 92);

  // Sub-view E: Condenser + Recycle Loop ('recycle')
  const gRec = G(hPanel);
  // Reactor box
  E('rect', { x: -316, y: -40, width: 178, height: 104, rx: 14, fill: '#1E293B', stroke: '#F5B731', 'stroke-width': 3 }, gRec);
  T(gRec, -227, -2, 'REACTOR', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gRec, -227, 26, '450 °C · 200 atm\nIron catalyst', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
  // Arrow to Condenser
  arrow(gRec, -134, 12, -64, 12, { color: '#38BDF8', width: 5, head: 13 });
  // Condenser box
  E('rect', { x: -58, y: -40, width: 190, height: 104, rx: 14, fill: 'rgba(12,74,110,0.55)', stroke: '#38BDF8', 'stroke-width': 3 }, gRec);
  T(gRec, 37, -4, 'CONDENSER (COOL)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gRec, 37, 24, 'NH₃(l) liquefies\n& drains out!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
  // Liquid NH3 drop down (clean, zero crossing!)
  arrow(gRec, 37, 68, 37, 114, { color: '#38BDF8', width: 5, head: 13 });
  T(gRec, 37, 138, 'LIQUID NH₃ OUT (pulls right!)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Recycle loop cleanly routed OVER THE TOP back into Reactor!
  E('path', { d: 'M136,12 L178,12 L178,-78 L-227,-78 L-227,-48', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, gRec);
  arrow(gRec, -227, -64, -227, -42, { color: '#56D69B', width: 4.5, head: 12 });
  T(gRec, -24, -84, 'RECYCLE UNREACTED N₂ + H₂', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Conversion numbers card on right
  E('rect', { x: 200, y: -64, width: 132, height: 186, rx: 12, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2.5 }, gRec);
  T(gRec, 266, -34, '1 PASS:', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gRec, 266, -4, '500 N₂ in\n420 out\n= 80 used\n= 16%!\n→ 160 NH₃', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
  const recDot = E('circle', { r: 7, fill: '#56D69B' }, gRec);

  // Bottom readout bar inside hPanel
  E('rect', { x: -332, y: 164, width: 664, height: 62, rx: 13, fill: 'rgba(15,23,42,0.92)', stroke: SCI11.gold, 'stroke-width': 2.5 }, hPanel);
  const hFoot1 = T(hPanel, 0, 191, 'Haber conditions: ~450 °C  ·  ~200 atm  ·  Iron catalyst!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hFoot2 = T(hPanel, 0, 215, 'N₂ from liquid air · H₂ from natural gas (methane) via steam reforming!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Contact Process panel ('contact')
  const ctPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, ctPanel);
  T(ctPanel, 0, -178, 'CONTACT PROCESS (EXTRA TO 4CH1) — SPOT THE DIFFERENCE!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -148, width: 648, height: 58, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#C084FC', 'stroke-width': 3 }, ctPanel);
  T(ctPanel, 0, -112, '2SO₂(g) + O₂(g)  ⇌  2SO₃(g)    ΔH = −196 kJ/mol  (3 → 2 mol gas)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const ctRows = [
    ['TEMP', '~450 °C — same exothermic rate-vs-yield compromise as Haber!'],
    ['CATALYST', 'Vanadium(V) oxide (V₂O₅) — speeds equilibrium, ZERO shift!'],
    ['PRESSURE', '~1–2 atm (NOT 200 atm!) — yield is ALREADY ~98% at low P!'],
  ];
  ctRows.forEach(([tag, desc], i) => {
    const yy = -50 + i * 74;
    E('rect', { x: -324, y: yy - 24, width: 134, height: 48, rx: 10, fill: 'rgba(167,139,250,0.2)', stroke: '#C084FC', 'stroke-width': 2.5 }, ctPanel);
    T(ctPanel, -257, yy + 8, tag, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ctPanel, -174, yy + 6, desc, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  });
  E('rect', { x: -324, y: 150, width: 648, height: 52, rx: 12, fill: 'rgba(127,29,29,0.6)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, ctPanel);
  T(ctPanel, 0, 183, 'TRAP: High P WOULD nudge 3 → 2 slightly — skipped ONLY as ~98% is enough!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('habereq') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('habertemp') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('haberpress') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('habercat') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('recycle') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('contact') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(ryComp, at('rateyield') + 0.06, end('rateyield') + 0.12, 785, 375);
  d.pop(hPanel, at('habereq') + 0.05, end('recycle') + 0.15, 780, 384);
  d.pop(ctPanel, at('contact') + 0.06, end('contact') + 0.2, 785, 378);

  return t => {
    d.upd(t);
    if (t >= at('habereq') - 0.05 && t <= end('recycle') + 0.25) {
      const m = t >= at('recycle') - 0.05 ? 4
        : t >= at('habercat') - 0.05 ? 3
        : t >= at('haberpress') - 0.05 ? 2
        : t >= at('habertemp') - 0.05 ? 1 : 0;
      op(gRaw, m === 0 ? 1 : 0);
      op(gTemp, m === 1 ? 1 : 0);
      op(gPress, m === 2 ? 1 : 0);
      op(gCat, m === 3 ? 1 : 0);
      op(gRec, m === 4 ? 1 : 0);
      if (m === 0) {
        setText(hTitle, 'HABER PROCESS (EXTRA) · 4 → 2 GAS RULE (IN 4CH1)');
        setText(hFoot1, 'Haber conditions: ~450 °C  ·  ~200 atm  ·  Iron catalyst!');
        setText(hFoot2, 'N₂ from liquid air · H₂ from natural gas (methane) via steam reforming!');
      } else if (m === 1) {
        setText(hTitle, 'TEMPERATURE COMPROMISE (~450 °C): YIELD vs RATE');
        setText(hFoot1, 'Low T raises yield (exothermic) but slows rate — 450 °C is the COMPROMISE!');
        setText(hFoot2, '27% at equilibrium (450 °C, 200 atm); ~15–25% per pass at an economic rate!');
      } else if (m === 2) {
        setText(hTitle, 'PRESSURE COMPROMISE (~200 atm): 4 → 2 GAS MOLES');
        setText(hFoot1, 'Higher pressure increases BOTH rate (frequency) AND yield (4 → 2 gas moles)!');
        setText(hFoot2, '200 atm balances high yield against engineering cost & explosion hazard!');
      } else if (m === 3) {
        setText(hTitle, 'IRON CATALYST: FASTER EQUILIBRIUM, ZERO YIELD SHIFT!');
        setText(hFoot1, 'Iron lowers Ea equally for forward & reverse → ZERO shift in yield!');
        setText(hFoot2, 'Economically vital — without iron, the rate at 450 °C is far too slow!');
      } else {
        setText(hTitle, 'LIQUEFY NH₃ & RECYCLE UNREACTED N₂ + H₂!');
        setText(hFoot1, 'Removing liquid NH₃ pulls equilibrium RIGHT; recycling avoids wasted gas!');
        setText(hFoot2, '500 − 420 = 80 mol N₂ reacted (16% per pass → 160 mol NH₃) → high total yield!');
        const f = ((t - at('recycle')) * 0.55) % 1;
        if (f < 0.2) { attr(recDot, 'cx', lerp(136, 178, f / 0.2)); attr(recDot, 'cy', 12); }
        else if (f < 0.45) { attr(recDot, 'cx', 178); attr(recDot, 'cy', lerp(12, -78, (f - 0.2) / 0.25)); }
        else if (f < 0.85) { attr(recDot, 'cx', lerp(178, -227, (f - 0.45) / 0.4)); attr(recDot, 'cy', -78); }
        else { attr(recDot, 'cx', -227); attr(recDot, 'cy', lerp(-78, -48, (f - 0.85) / 0.15)); }
      }
    }
  };
});
