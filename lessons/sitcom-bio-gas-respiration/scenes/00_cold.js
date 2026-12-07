/* Scene 0: Cold open (no card). Lab S1: Rohan sprints in with 4 classic misconceptions ->
   Dr Patel 0/4 red-pen stamp -> Cell's RESPIRATION != BREATHING split card ->
   Joule's animated Boyle's Law pressure piston -> Mole's 3-way equation & smoke check ->
   Episode 10 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 10: Respiration Is Not Breathing'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  // Rohan's error-packed track-test card
  const cRohan = sci11Card(d.fg,
    '1. "My lungs expand themselves to pull air in!"\n2. "Mitochondria make energy!"\n3. "Human muscles ferment CO₂!"\n4. "Carbon monoxide causes lung cancer!"',
    { w: 700, size: 24, tab: "ROHAN'S TRACK NOTES", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  MARK-SCHEME ALERT', '#EF4444');

  // Cell's RESPIRATION != BREATHING split panel (stays well above y=580 lower third)
  const respG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, respG);
  const rbStamp = chip(respG, 'RESPIRATION ≠ BREATHING!', { size: 25, fill: '#991B1B', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(rbStamp, 0, -142);

  // Left box: Ventilation
  E('rect', { x: -326, y: -92, width: 310, height: 254, rx: 16, fill: 'rgba(14,116,144,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, respG);
  T(respG, -171, -54, 'BREATHING (VENTILATION)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const cLungs = lungs(respG, 0.34); tr(cLungs, -171, 22);
  T(respG, -171, 108, 'Physical process:\nchest muscles move air\nIN & OUT of lungs', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });

  // Right box: Cellular Respiration
  E('rect', { x: 16, y: -92, width: 310, height: 254, rx: 16, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 3 }, respG);
  T(respG, 171, -54, 'CELLULAR RESPIRATION', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cMito = mitochondrion(respG, 118, 54, { glow: true }); tr(cMito, 171, 20);
  const cSpark = spark(respG, 14, { color: '#FFE45C', seed: 4 }); tr(cSpark, 240, -2);
  T(respG, 171, 108, 'Exothermic chemical\nreaction RELEASING\nenergy from glucose!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB, lh: 23 });

  // Joule's mini Boyle's Law Piston teaser
  const boyleG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, boyleG);
  T(boyleG, 0, -150, "BOYLE'S LAW: VOLUME & PRESSURE DRIVE AIR", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cylinder wall
  E('rect', { x: -290, y: -98, width: 250, height: 228, rx: 16, fill: 'rgba(56,189,248,0.1)', stroke: '#CFE7F5', 'stroke-width': 4 }, boyleG);
  const piston = E('rect', { x: -284, y: 60, width: 238, height: 22, rx: 8, fill: '#FB7185', stroke: '#FFE4E6', 'stroke-width': 2.5 }, boyleG);
  const pHandle = E('line', { x1: -165, y1: 82, x2: -165, y2: 145, stroke: '#FB7185', 'stroke-width': 8, 'stroke-linecap': 'round' }, boyleG);
  const jLung = lungs(boyleG, 0.38); tr(jLung, -165, -22);
  // Right meters
  const mVol = meter(boyleG, { w: 280, h: 28, color: '#38BDF8', label: 'Thoracic Volume', labelSize: 21, labelFill: '#BAE6FD' }); tr(mVol, 12, -52);
  const mPres = meter(boyleG, { w: 280, h: 28, color: '#F5B731', label: 'Internal Pressure', labelSize: 21, labelFill: '#FEF3C7' }); tr(mPres, 12, 34);
  const pNote = chip(boyleG, 'LUNGS HAVE ZERO MUSCLE!', { size: 19, fill: '#7C2D12', stroke: '#F5B731', sw: 2.5, color: '#FEF3C7' });
  tr(pNote, 152, 118);

  // Mole's 3-way equation & smoking teaser
  const moleCmp = sci11Compare(d.fg,
    { title: 'RESPIRATION PRODUCTS', body: 'Aerobic: **CO₂ + H₂O**\nHuman muscle: **Lactic acid**\nYeast: **Ethanol + CO₂**', col: SCI11.emerald },
    { title: 'SMOKING CHEMICALS', body: '**Tar** → carcinogens & dead cilia\n**CO** → carboxyhaemoglobin\n**Nicotine** → addiction & ↑ HR', col: SCI11.gold },
    { w: 710 });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 490, s: 0.94, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 485, s: 0.94, mood: 'deadpan' }, rohan: { x: 1020, y: 495, s: 0.85, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 410, s: 0.98, mood: 'annoyed' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 410, s: 0.96, mood: 'happy' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 410, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.6);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.lower('joule', at('joule1') + 0.1, 2.6);
  d.lower('mole', at('mole1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(respG, at('cell1') + 0.06, end('cell1') + 0.2, 785, 355);
  d.pop(boyleG, at('joule1') + 0.06, end('joule1') + 0.2, 785, 355);
  d.pop(moleCmp, at('mole1') + 0.08, end('mole1') + 0.22, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('joule1')) {
      cLungs.set(wave(t, 2.2));
      cMito.upd(t);
      cSpark.upd(t);
    }
    if (t >= at('joule1') && t < at('mole1')) {
      const b = wave(t, 2.6);
      const py = lerp(32, 92, b);
      attr(piston, 'y', py);
      attr(pHandle, 'y1', py + 22);
      attr(pHandle, 'y2', py + 58);
      jLung.set(b);
      mVol.set(0.25 + 0.68 * b);
      mPres.set(0.92 - 0.68 * b);
    }
  };
});
