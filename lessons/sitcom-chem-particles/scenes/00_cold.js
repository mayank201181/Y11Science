/* Scene 0: Cold open (no card). Lab S1: Rohan's 3-error Chemistry card -> Dr Patel red-pen alert ->
   Mole confiscates the Lab S1 kettle (animated intact H2O molecules separating as weak intermolecular
   forces snap while covalent O-H bonds stay intact!) -> Joule's kinetic collision warning ->
   Cell's NH3 vs HCl teaser -> LAB NOTES LIVE Episode 15 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 15: No Covalent Bonds Were Harmed'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 Chemistry', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Boiling water breaks covalent O–H bonds"\n2. "Liquid particles float far apart"\n3. "NH₃ + HCl white ring forms nearer NH₃"',
    { w: 690, size: 26, tab: "ROHAN'S CHEMISTRY CARD", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 3  RED-PEN ALERT', '#EF4444');

  // Bespoke Confiscated Kettle & Intact H2O Molecule Panel for Mole
  const ketG = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, ketG);
  T(ketG, 0, -156, 'LAB S1 KETTLE CONFISCATED!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Kettle silhouette on left
  const kBody = G(ketG); tr(kBody, -185, 20);
  E('path', { d: 'M-58,64 L-48,-52 Q-46,-70 0,-70 Q46,-70 48,-52 L58,64 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 4 }, kBody);
  E('rect', { x: -64, y: 62, width: 128, height: 14, rx: 6, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 3 }, kBody);
  E('path', { d: 'M46,-46 Q92,-38 88,24 Q86,52 54,48', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 10, 'stroke-linecap': 'round' }, kBody);
  E('path', { d: 'M-48,-40 L-82,-64 L-72,-28 Z', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 3 }, kBody);
  E('rect', { x: -34, y: -14, width: 68, height: 52, rx: 8, fill: 'rgba(56,189,248,0.35)', stroke: '#38BDF8', 'stroke-width': 2.5 }, kBody);
  T(kBody, 0, 20, '100 °C', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const kHeat = heatWaves(kBody, { n: 3, h: 48, spacing: 18, color: '#BAE6FD', width: 4 }); tr(kHeat, -72, -68);

  // Right side: two intact H2O molecules pulling apart across a snapping intermolecular dashed line
  const imfLine = E('line', { x1: 20, y1: -18, x2: 190, y2: -18, stroke: '#FB923C', 'stroke-width': 4, 'stroke-dasharray': '8 7' }, ketG);
  const imfLbl = T(ketG, 105, -66, 'Weak intermolecular force', { size: 17, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB });
  const w1 = molH2O(ketG, 24, { letter: true });
  const w2 = molH2O(ketG, 24, { letter: true });
  const intactChip = chip(ketG, '✓ COVALENT O–H BONDS STAY INTACT!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(intactChip, 95, 76);
  T(ketG, 0, 152, 'Boiling tea does **NOT** release explosive H₂ + O₂ rocket fuel!', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  const cMole2 = sci11Card(d.fg,
    '• Boiling overcomes weak **intermolecular forces** between intact **H₂O** molecules\n• **Liquid** particles stay **close and touching** with a **fixed volume**',
    { w: 700, size: 26, tab: 'CHEMISTRY FACT CHECK', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**GAS HEATING WARNING:**\nParticles **NEVER** swell bigger when heated!\nHigher temperature → higher **kinetic energy** → **faster wall collisions**',
    { w: 700, size: 26, tab: 'COLLISION PHYSICS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cCell = sci11Card(d.fg,
    '**NH₃ + HCl GLASS TUBE RACE:**\nLighter **ammonia (Mr = 17)** sprints past halfway\nWhite ring of **NH₄Cl** forms closer to **HCl (Mr = 36.5)**!',
    { w: 700, size: 26, tab: 'DIFFUSION TEASER', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 210, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mole2') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.46, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.5);
  d.lower('mole', at('mole1') + 0.1, 2.8);
  d.lower('joule', at('joule1') + 0.1, 2.5);
  d.lower('cell', at('cell1') + 0.1, 2.5);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 350);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(ketG, at('mole1') + 0.06, end('mole1') + 0.2, 785, 360);
  d.pop(cMole2, at('mole2') + 0.08, end('mole2') + 0.2, 785, 360);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.2, 785, 360);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.25, 785, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('mole2')) {
      kHeat.upd(t);
      const sep = wave(t - at('mole1'), 2.6);
      const x1 = lerp(24, -18, sep), x2 = lerp(186, 232, sep);
      tr(w1, x1, -18 + Math.sin(t * 3) * 4);
      tr(w2, x2, -18 + Math.cos(t * 3.2) * 4);
      attr(imfLine, 'x1', x1 + 32); attr(imfLine, 'x2', x2 - 32);
      op(imfLine, clamp(1 - sep * 1.15));
      op(imfLbl, clamp(1 - sep * 0.6));
    }
  };
});
