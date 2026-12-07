/* Scene 0: Cold open (no card). Lab S1: Rohan's desk lamp over buried seeds + 4 bogus revision claims ->
   Dr Patel red-pen alert -> Cell's Pollination ≠ Fertilisation & Oviduct ≠ Uterus -> Mole's Placenta No-Mixing ->
   Joule's W-O-W Germination -> LAB NOTES LIVE Episode 12 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 12: Pollination Is Not Fertilisation'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  // Bespoke animated Desk Lamp + Buried Pea Seeds Pot + Rohan's 4 Claims Panel
  const rohanG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, rohanG);
  const rTab = chip(rohanG, "ROHAN'S BENCH & REVISION CARD", { size: 22, fill: '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(rTab, -355 + 26 + rTab.w / 2, -205, 1, -1.5);
  // Left side: desk lamp shining onto pot of buried seeds
  const lampCone = E('polygon', { points: '-235,-96 -320,66 -150,66', fill: '#FFE45C', opacity: 0.22 }, rohanG);
  E('path', { d: 'M-292,126 L-292,-128 Q-292,-146 -272,-146 L-238,-146', fill: 'none', stroke: '#94A3B8', 'stroke-width': 8, 'stroke-linecap': 'round' }, rohanG);
  E('rect', { x: -322, y: 122, width: 64, height: 14, rx: 6, fill: '#64748B' }, rohanG);
  E('path', { d: 'M-260,-148 L-212,-148 L-198,-96 L-272,-96 Z', fill: '#F59E0B', stroke: SC_INK, 'stroke-width': 3 }, rohanG);
  // Soil pot
  E('path', { d: 'M-282,66 L-188,66 L-200,136 L-270,136 Z', fill: '#9A3412', stroke: '#EA580C', 'stroke-width': 3 }, rohanG);
  E('rect', { x: -288, y: 58, width: 106, height: 14, rx: 4, fill: '#C2410C' }, rohanG);
  E('rect', { x: -278, y: 72, width: 86, height: 52, rx: 4, fill: '#451A03' }, rohanG);
  [[-254, 102], [-235, 110], [-216, 100]].forEach(([sx, sy]) => {
    E('ellipse', { cx: sx, cy: sy, rx: 8, ry: 6, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 1.5 }, rohanG);
  });
  T(rohanG, -235, 162, 'Buried seeds\nunder lamp?!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB, lh: 21 });
  // Right side: 4 bogus claims
  const claims = [
    '1. "Buried seeds need light"',
    '2. "Pollination = fertilisation"',
    '3. "Fertilisation in the uterus"',
    '4. "Mother blood pours to fetus"',
  ];
  claims.forEach((txt, i) => {
    E('rect', { x: -120, y: -136 + i * 74, width: 446, height: 58, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2.5 }, rohanG);
    T(rohanG, -98, -100 + i * 74, txt, { size: 22, weight: 700, fill: '#FFFFFF', font: FB });
  });

  const stmp = sci11Stamp(d.fg, '0 / 4  RED-PEN ALERT', '#EF4444');

  // Bespoke split alert panel for Cell
  const cellG = G(d.fg);
  E('rect', { x: -350, y: -175, width: 700, height: 350, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, cellG);
  T(cellG, 0, -126, 'BIOLOGY TERMINOLOGY CHECKPOINT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const cTop = chip(cellG, 'POLLINATION  ≠  FERTILISATION', { size: 26, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3.5, color: '#FFFFFF' });
  tr(cTop, 0, -56);
  T(cellG, 0, 2, 'Anther → Stigma (transfer)  vs  Gamete nuclei fusing in **OVULE**', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  const cBot = chip(cellG, 'HUMAN FERTILISATION  =  OVIDUCT', { size: 24, fill: '#14532D', stroke: '#56D69B', sw: 3.5, color: '#FFFFFF' });
  tr(cBot, 0, 74);
  T(cellG, 0, 134, 'NEVER in the uterus — embryo only **implants** in the uterus later!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  const cMole = sci11Card(d.fg,
    '**PLACENTA GOLDEN RULE:**\n• Maternal & fetal blood **NEVER mix!**\n• O₂, glucose, amino acids, CO₂ & urea cross thin membranes by **diffusion & active transport**',
    { w: 700, size: 26, tab: 'NO BLOOD MIXING', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**UNPLUG THAT LAMP — GERMINATION IS W-O-W:**\n• **W**ater · **O**xygen · **W**armth\n• **Light is NOT required!** Stored food fuels growth underground.',
    { w: 700, size: 26, tab: 'W-O-W SEEDS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('cell', at('cell1') + 0.1, 2.7);
  d.lower('mole', at('mole1') + 0.1, 2.6);
  d.lower('joule', at('joule1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(rohanG, at('rohan1') + 0.06, end('rohan1') + 0.2, 780, 365);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(cellG, at('cell1') + 0.06, end('cell1') + 0.2, 785, 355);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 355);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('rohan1') && t < at('patel1')) {
      attr(lampCone, 'opacity', 0.16 + 0.12 * wave(t, 1.2));
    }
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('mole1')) {
      tr(cTop, 0, -56 + Math.sin(t * 4) * 3);
      tr(cBot, 0, 74 + Math.cos(t * 3.5) * 3);
    }
  };
});
