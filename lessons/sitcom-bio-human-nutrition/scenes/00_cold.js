/* Scene 0: Cold open (no card). Lab S1: Rohan's error-packed Human Nutrition poster ->
   Dr Patel triple-error alert -> Mole's dish-soap bile droplet splitter -> Cell's villi tennis court &
   egestion warning -> Joule's food calorimetry warning -> LAB NOTES LIVE Episode 6 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 6: Bile Is Not an Enzyme'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology · Human Nutrition', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Bile is a fat-digesting enzyme made in the gall bladder"\n2. "Cellulose fibre gives slow-release glucose"\n3. "Egestion is just fancy excretion"',
    { w: 710, size: 25, tab: "ROHAN'S GUT POSTER", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 3  TRIPLE ERROR!', '#EF4444');

  // Bespoke animated Dish-Soap Bile Bottle + Fat Emulsifier panel for Mole
  const soapG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, soapG);
  const flashBar = E('rect', { x: -315, y: -172, width: 630, height: 48, rx: 12, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 3 }, soapG);
  T(soapG, 0, -140, 'BILE IS NOT AN ENZYME!', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1.5 });
  // Dish-soap bottle on left
  const bottle = G(soapG); tr(bottle, -230, 8, 1, 14);
  E('rect', { x: -32, y: -56, width: 64, height: 112, rx: 16, fill: linGrad('#10B981', '#047857', true), stroke: '#ECFDF5', 'stroke-width': 3 }, bottle);
  E('rect', { x: -16, y: -80, width: 32, height: 26, rx: 5, fill: '#F8FAFC', stroke: SC_INK, 'stroke-width': 2.5 }, bottle);
  E('polygon', { points: '-8,-80 8,-80 4,-96 -4,-96', fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 2 }, bottle);
  T(bottle, 0, -4, 'BILE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bottle, 0, 20, 'SOAP', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Giant fat globule on centre-left -> split droplets on right
  const bigGlob = E('circle', { cx: -75, cy: 12, r: 54, fill: ball('#F59E0B', '#B45309'), stroke: '#FDE68A', 'stroke-width': 3 }, soapG);
  T(soapG, -75, 19, 'FAT', { size: 22, weight: 800, anchor: 'middle', fill: '#451A03' });
  arrow(soapG, -8, 12, 62, 12, { color: '#2DD4BF', width: 6, head: 18 });
  T(soapG, 27, -14, 'Emulsifies', { size: 17, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  // 12 micro-droplets with soap rings
  const dropG = G(soapG);
  const rr = rng(66);
  const drops = [];
  for (let i = 0; i < 12; i++) {
    const col = i % 4, row = Math.floor(i / 4);
    const dx = 110 + col * 52 + (rr() - 0.5) * 12;
    const dy = -48 + row * 56 + (rr() - 0.5) * 12;
    const dg = G(dropG);
    E('circle', { r: 16, fill: 'none', stroke: '#2DD4BF', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, dg);
    E('circle', { r: 11, fill: ball('#F59E0B', '#B45309') }, dg);
    tr(dg, dx, dy);
    drops.push({ dg, dx, dy, ph: rr() * TAU });
  }
  T(soapG, 0, 128, 'Made in **LIVER** · Stored in **GALL BLADDER**', { size: 23, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(soapG, 0, 164, 'Physically **emulsifies** fat + **neutralises** stomach acid', { size: 21, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // Bespoke Cell panel: Villi carpet + Zero cellulase + Egestion != Excretion
  const cellG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, cellG);
  T(cellG, 0, -144, 'THREE HUMAN NUTRITION REALITIES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini wavy villi carpet
  let vd = 'M-295,12 ';
  for (let i = 0; i < 9; i++) {
    const x = -295 + i * 66;
    vd += `Q${x + 16},-72 ${x + 33},-72 Q${x + 50},-72 ${x + 66},12 `;
  }
  const villiWave = E('path', { d: vd, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, cellG);
  const courtChip = chip(cellG, 'Villi Carpet ≈ 30 m² (Half a Badminton Court!)', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(courtChip, 0, -96);
  const c1 = chip(cellG, 'ZERO human cellulase → Fibre NOT digested', { size: 20, w: 620, fill: '#1E293B', stroke: '#38BDF8', sw: 2.5, color: '#BAE6FD' });
  tr(c1, 0, 74);
  const c2 = chip(cellG, 'EGESTION (undigested faeces) ≠ EXCRETION (urea, CO₂)', { size: 18.5, w: 620, fill: '#450A0A', stroke: '#FF6B6B', sw: 2.5, color: '#FECACA' });
  tr(c2, 0, 138);

  // Joule calorimetry teaser card
  const cJoule = sci11Card(d.fg,
    '**CORE PRACTICAL 2.33B — FOOD CALORIMETRY:**\nE (J/g) = **(m_water × 4.2 × ΔT) ÷ m_food**\nSkip dividing by food mass → **lose half the marks!**',
    { w: 700, size: 26, tab: 'UNITS & MASS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.7);
  d.lower('mole', at('mole1') + 0.1, 2.8);
  d.lower('cell', at('cell1') + 0.1, 2.8);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(soapG, at('mole1') + 0.06, end('mole1') + 0.2, 785, 355);
  d.pop(cellG, at('cell1') + 0.06, end('cell1') + 0.2, 785, 355);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('cell1')) {
      const fl = 0.65 + 0.35 * wave(t, 0.65);
      attr(flashBar, 'fill', fl > 0.8 ? '#DC2626' : '#991B1B');
      tr(bottle, -230, 8 + Math.sin(t * 5) * 4, 1, 14 + Math.sin(t * 5) * 5);
      tr(bigGlob, 0, Math.sin(t * 3) * 3);
      drops.forEach(({ dg, dx, dy, ph }) => tr(dg, dx + Math.cos(t * 3 + ph) * 4, dy + Math.sin(t * 3.5 + ph) * 4));
    }
    if (t >= at('cell1') && t < at('joule1')) {
      tr(villiWave, 0, Math.sin(t * 3.2) * 3);
    }
  };
});
