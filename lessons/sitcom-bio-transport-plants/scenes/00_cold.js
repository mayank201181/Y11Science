/* Scene 0: Cold open (no card). Lab S1: Rohan's 4-blunder Transport in Plants claims -> Dr Patel airlock alert ->
   Cell's bespoke Xylem One-Way Straw vs Phloem Two-Way Lift preview + Zero Root Chloroplasts ->
   Mole's Sucrose & Amino Acids + ATP ion pump -> Joule's Wind/Cohesion/Potometer maths -> Episode 7 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 7: Dead Straws & Sugar Couriers'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Phloem pumps glucose downward only"\n2. "Root hairs pack chloroplasts for ATP"\n3. "Wind cools stomata shut"\n4. "Cut the potometer shoot in mid-air!"',
    { w: 690, size: 25, tab: "ROHAN'S LAB NOTES", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, 'AIRLOCK ALERT!  0 / 4', '#EF4444');

  // Bespoke Cell preview: Xylem Dead Lignin Straw UP vs Phloem Living Lift UP & DOWN + Zero Root Chloroplasts
  const cellPanel = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, cellPanel);
  T(cellPanel, 0, -150, 'PLANT TRANSPORT — TWO SPECIALISED PIPES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.8 });

  // Left box: Xylem UP only
  E('rect', { x: -318, y: -116, width: 298, height: 224, rx: 16, fill: 'rgba(12,74,110,0.38)', stroke: '#38BDF8', 'stroke-width': 3 }, cellPanel);
  T(cellPanel, -169, -82, 'XYLEM · DEAD STRAW', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -205, y: -62, width: 72, height: 120, rx: 8, fill: '#0C2D48', stroke: '#D97706', 'stroke-width': 4 }, cellPanel);
  for (let i = 0; i < 4; i++) E('line', { x1: -205, y1: -42 + i * 28, x2: -133, y2: -42 + i * 28, stroke: '#F59E0B', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, cellPanel);
  const xyDrops = [];
  for (let i = 0; i < 4; i++) xyDrops.push({ el: E('circle', { r: 6.5, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 1.5 }, cellPanel), ph: i * 0.25 });
  arrow(cellPanel, -110, 48, -110, -52, { color: '#38BDF8', width: 4.5, head: 11 });
  T(cellPanel, -169, 86, 'Water & ions **UP ONLY**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', boldFill: '#FFE45C', font: FB });

  // Right box: Phloem UP & DOWN
  E('rect', { x: 20, y: -116, width: 298, height: 224, rx: 16, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, cellPanel);
  T(cellPanel, 169, -82, 'PHLOEM · LIVING LIFT', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 133, y: -62, width: 72, height: 120, rx: 8, fill: '#0B3B24', stroke: '#56D69B', 'stroke-width': 3.5 }, cellPanel);
  E('line', { x1: 133, y1: -22, x2: 205, y2: -22, stroke: '#86EFAC', 'stroke-width': 3.5, 'stroke-dasharray': '6 5' }, cellPanel);
  E('line', { x1: 133, y1: 18, x2: 205, y2: 18, stroke: '#86EFAC', 'stroke-width': 3.5, 'stroke-dasharray': '6 5' }, cellPanel);
  const phUp = E('rect', { x: 147, y: 0, width: 14, height: 14, rx: 3, fill: '#FBBF24' }, cellPanel);
  const phDn = E('rect', { x: 177, y: 0, width: 14, height: 14, rx: 3, fill: '#F472B6' }, cellPanel);
  arrow(cellPanel, 224, 46, 224, -46, { color: '#56D69B', width: 3.5, head: 9 });
  arrow(cellPanel, 244, -46, 244, 46, { color: '#FBBF24', width: 3.5, head: 9 });
  T(cellPanel, 169, 86, 'Sugars **BOTH WAYS**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#DCFCE7', boldFill: '#FFE45C', font: FB });

  const rootBadge = chip(cellPanel, 'ROOT HAIR CELLS = ZERO CHLOROPLASTS (PITCH DARK!)', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(rootBadge, 0, 150);

  const cMole = sci11Card(d.fg,
    '**CHEMICAL PRECISION CHECK:**\n• Phloem carries **SUCROSE & AMINO ACIDS** — NEVER say glucose!\n• Root hairs use **mitochondrial ATP** to actively pump mineral ions uphill!',
    { w: 690, size: 24, tab: 'NO GLUCOSE IN PHLOEM', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**FORCES, GRADIENT & POTOMETER MATHS:**\n• **Wind UP → transpiration UP** (clears humid boundary layer!)\n• **Cohesion–tension** lifts water 30 m with **no heart** · Rate = **π r² d ÷ t**!',
    { w: 690, size: 24, tab: 'PHYSICS & RATE', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 425, s: 1.02, mood: 'annoyed' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 425, s: 1.0, mood: 'happy' } } })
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
  d.shake(at('patel1') + 0.1, 10);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(cellPanel, at('cell1') + 0.06, end('cell1') + 0.2, 785, 365);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 355);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('mole1')) {
      xyDrops.forEach(dr => {
        const p = ((t * 0.65) + dr.ph) % 1;
        attr(dr.el, 'cx', -169 + Math.sin(t * 4 + dr.ph * 8) * 10);
        attr(dr.el, 'cy', lerp(50, -54, p));
        op(dr.el, Math.sin(p * Math.PI));
      });
      const p1 = (t * 0.55) % 1, p2 = (t * 0.55 + 0.5) % 1;
      attr(phUp, 'y', lerp(42, -56, p1));
      attr(phDn, 'y', lerp(-56, 42, p2));
    }
  };
});
