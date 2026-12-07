/* Scene 0: Cold open (no card). Lab S1: Rohan's 4 organic chemistry blunders -> Dr Patel's red stamp +
   confiscated bromine dropper prop -> Mole's carbon-chain mission -> Joule's Boiling vs Cracking energy preview ->
   Cell's yeast fermentation & non-biodegradable plastics bridge -> LAB NOTES LIVE Ep 26 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.gold, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 26: Orange to Clear'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 · ORGANIC CHEMISTRY', { stroke: SCI11.gold, size: 23 });

  const cRohan = sci11Card(d.fg,
    '1. "Crude oil is a compound so **bitumen** fuels cars!"\n2. "Alkenes turn orange bromine water **clear**!"\n3. "Methanol + propanoic acid makes **propyl methanoate**!"\n4. "**Poly(ethene)** keeps its **C=C** double bond!"',
    { w: 710, size: 22.5, tab: "ROHAN'S MOCK SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  COLOURLESS!', '#EF4444');

  // Confiscated orange bromine-water dropper & test tube prop (patel1)
  const bromProp = G(d.fg);
  E('rect', { x: -165, y: -115, width: 330, height: 230, rx: 18, fill: 'rgba(12,24,38,0.95)', stroke: SCI11.accent, 'stroke-width': 3.5 }, bromProp);
  const propTube = testTube(bromProp, 44, 138, { level: 0.56, liquid: '#F97316', opacity: 0.88 });
  tr(propTube, -54, -4);
  // Dropper bottle on right
  const drp = G(bromProp); tr(drp, 62, 10);
  E('rect', { x: -24, y: -22, width: 48, height: 64, rx: 8, fill: '#9A3412', stroke: '#FED7AA', 'stroke-width': 3 }, drp);
  E('rect', { x: -10, y: -42, width: 20, height: 22, rx: 3, fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 2 }, drp);
  E('ellipse', { cx: 0, cy: -52, rx: 11, ry: 14, fill: '#EF4444', stroke: '#0F172A', 'stroke-width': 2.5 }, drp);
  T(drp, 0, 18, 'Br₂', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dropDot = E('circle', { cx: -54, cy: -52, r: 5.5, fill: '#FB923C' }, bromProp);
  T(bromProp, 0, 94, 'BROMINE DROPPER · CONFISCATED!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cMole1 = sci11Card(d.fg,
    '**ORGANIC CHEMISTRY MISSION — CARBON CHAINS:**\n• **Fractional distillation** & **dispersion forces** (physical!)\n• **Alkanes, structural isomers**, **cracking** & **bromine test**\n• **Alcohols, carboxylic acids, esters** & **polymers**!',
    { w: 700, size: 23, tab: 'CARBON-CHAIN AUDIT', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // Bespoke Boiling vs Cracking Energy Preview (joule1)
  const energyPanel = G(d.fg);
  E('rect', { x: -348, y: -195, width: 696, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, energyPanel);
  T(energyPanel, 0, -152, 'BOILING (PHYSICAL) vs CRACKING (CHEMICAL)!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.4 });
  // Left box: Boiling
  E('rect', { x: -322, y: -118, width: 304, height: 230, rx: 16, fill: 'rgba(14,116,144,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, energyPanel);
  T(energyPanel, -170, -84, 'BOILING (~25–350 °C)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const boilTop = G(energyPanel), boilBot = G(energyPanel);
  [-48, -16, 16, 48].forEach((dx, k) => {
    if (k < 3) E('line', { x1: dx, y1: 0, x2: dx + 32, y2: 0, stroke: '#F8FAFC', 'stroke-width': 4 }, boilTop);
    E('circle', { cx: dx, cy: 0, r: 10, fill: ball('#38BDF8', '#0284C7') }, boilTop);
    if (k < 3) E('line', { x1: dx, y1: 0, x2: dx + 32, y2: 0, stroke: '#F8FAFC', 'stroke-width': 4 }, boilBot);
    E('circle', { cx: dx, cy: 0, r: 10, fill: ball('#38BDF8', '#0284C7') }, boilBot);
  });
  const dashImf = E('line', { x1: -170, y1: -34, x2: -170, y2: 26, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, energyPanel);
  T(energyPanel, -170, 74, 'Overcomes WEAK forces\nBETWEEN molecules!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
  // Right box: Cracking
  E('rect', { x: 18, y: -118, width: 304, height: 230, rx: 16, fill: 'rgba(180,83,9,0.28)', stroke: '#FF8A3D', 'stroke-width': 3 }, energyPanel);
  T(energyPanel, 170, -84, 'CRACKING (600–700 °C)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const crkL = G(energyPanel), crkR = G(energyPanel);
  [-32, 0].forEach((dx, k) => {
    if (k === 0) E('line', { x1: -32, y1: 0, x2: 0, y2: 0, stroke: '#F8FAFC', 'stroke-width': 4 }, crkL);
    E('circle', { cx: dx, cy: 0, r: 11, fill: ball('#F59E0B', '#B45309') }, crkL);
  });
  [0, 32].forEach((dx, k) => {
    if (k === 0) E('line', { x1: 0, y1: -3, x2: 32, y2: -3, stroke: '#56D69B', 'stroke-width': 3.5 }, crkR);
    if (k === 0) E('line', { x1: 0, y1: 3, x2: 32, y2: 3, stroke: '#56D69B', 'stroke-width': 3.5 }, crkR);
    E('circle', { cx: dx, cy: 0, r: 11, fill: ball('#56D69B', '#15803D') }, crkR);
  });
  const crkSpark = spark(energyPanel, 16, { color: '#FFE45C' });
  tr(crkSpark, 170, -6);
  T(energyPanel, 170, 74, 'Snaps STRONG C–C\ncovalent bonds!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
  E('rect', { x: -322, y: 128, width: 644, height: 48, rx: 12, fill: 'rgba(20,83,45,0.55)', stroke: '#56D69B', 'stroke-width': 2.5 }, energyPanel);
  T(energyPanel, 0, 159, 'Know which force or bond breaks — instant IGCSE marks!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const cCell1 = sci11Card(d.fg,
    '**BIOLOGY–CHEMISTRY BRIDGE:**\n• **Fermentation:** yeast enzyme **zymase** turns glucose into ethanol at **~35 °C** (anaerobic!)\n• **Plastics:** most addition polymers are **non-biodegradable** — persisting in oceans for centuries!',
    { w: 700, size: 22.5, tab: 'BIO-CHEM BRIDGE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.02, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 425, s: 1.02, mood: 'happy' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.48, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.48, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.8);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('joule1') + 0.15, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.15, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.12, 775, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.15, 615, 204, 0.85);
  d.pop(bromProp, at('patel1') + 0.7, end('patel1') + 0.15, 615, 428);
  d.pop(cMole1, at('mole1') + 0.08, end('mole1') + 0.12, 785, 360);
  d.pop(energyPanel, at('joule1') + 0.06, end('joule1') + 0.12, 785, 360);
  d.pop(cCell1, at('cell1') + 0.08, end('cell1') + 0.15, 785, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) {
      stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
      const f = ((t - at('patel1')) * 1.1) % 1;
      attr(dropDot, 'cy', lerp(-68, 4, f));
      op(dropDot, f < 0.85 ? 1 : 0);
    }
    if (t >= at('joule1') && t < at('cell1')) {
      const w = 0.5 - 0.5 * Math.cos((t - at('joule1')) * 2.4);
      tr(boilTop, -170, -34 - w * 14);
      tr(boilBot, -170, 22 + w * 14);
      op(dashImf, 1 - 0.65 * w);
      const split = clamp((w - 0.25) / 0.55);
      tr(crkL, 148 - split * 26, -6);
      tr(crkR, 182 + split * 26, -6);
      crkSpark.upd(t);
      op(crkSpark, split > 0.15 ? 0.9 : 0.2);
    }
  };
});
