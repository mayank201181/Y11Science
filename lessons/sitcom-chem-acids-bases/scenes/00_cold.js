/* Scene 0: Cold open (no card). Lab S1: Rohan's 4 Acids & Bases mock blunders -> Dr Patel's red stamp +
   confiscated rainbow burette & unreactive copper-in-acid beaker -> Mole's Proton-Catch & 3-Route Salt preview ->
   Joule's pH Log-10 & conductivity preview -> Cell's bio-pH bridge -> LAB NOTES LIVE Ep 23 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.gold, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 23: Hot-Pink Titrations'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 · ACIDS, BASES & SALTS', { stroke: SCI11.gold, size: 22 });

  const cRohan = sci11Card(d.fg,
    '1. "Drop copper metal into dilute H₂SO₄ for CuSO₄!"\n2. "Titrate with universal indicator — rainbow colours!"\n3. "1 mol/dm³ ethanoic acid is more dilute than HCl!"\n4. "Boil blue CuSO₄ straight to complete dryness!"',
    { w: 700, size: 23, tab: "ROHAN'S LAB PLAN", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  CHECK YOUR IONS!', '#EF4444');

  // Confiscated props panel: rainbow titration burette + unreactive copper strip in H2SO4
  const propsPanel = G(d.fg);
  E('rect', { x: -245, y: -118, width: 490, height: 236, rx: 18, fill: 'rgba(12,24,38,0.95)', stroke: SCI11.accent, 'stroke-width': 3.5 }, propsPanel);
  // Left prop: Rainbow burette + flask
  E('rect', { x: -168, y: -92, width: 16, height: 78, rx: 3, fill: 'none', stroke: '#CFE7F5', 'stroke-width': 2.5 }, propsPanel);
  E('rect', { x: -166, y: -56, width: 12, height: 40, fill: '#FB7185', opacity: 0.7 }, propsPanel);
  E('rect', { x: -174, y: -16, width: 28, height: 6, rx: 2, fill: '#F5B731' }, propsPanel);
  const fRain = flask(propsPanel, 0.45, { level: 0.55, liquid: '#A855F7' });
  tr(fRain, -160, 42);
  T(propsPanel, -125, 102, 'RAINBOW UI FLASK ✗', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  // Right prop: Copper strip sitting lazily in H2SO4 (0 bubbles!)
  const bkCu = beaker(propsPanel, 100, 108, { level: 0.62, liquid: '#38BDF8', marks: false });
  tr(bkCu, 115, 14);
  E('rect', { x: 84, y: 42, width: 62, height: 14, rx: 4, fill: '#D97706', stroke: '#92400E', 'stroke-width': 2.5 }, propsPanel);
  T(propsPanel, 115, 53, 'Cu', { size: 12, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(propsPanel, 115, -56, '0 BUBBLES (Cu < H)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(propsPanel, 115, 102, 'Cu + H₂SO₄ → NOTHING ✗', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Bespoke Mole preview: Proton Donor/Catcher + 3 Salt Prep Routes (mole1)
  const molePanel = G(d.fg);
  E('rect', { x: -348, y: -200, width: 696, height: 400, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, molePanel);
  T(molePanel, 0, -154, "MOLE'S ION & SALT MATCHMAKER", { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  const pHalo = E('circle', { cx: 0, cy: -58, r: 44, fill: glow('#F472B6'), opacity: 0.65 }, molePanel);
  E('circle', { cx: 0, cy: -58, r: 30, fill: ball('#EC4899', '#9D174D'), stroke: '#FBCFE8', 'stroke-width': 3 }, molePanel);
  T(molePanel, 0, -49, 'H⁺', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const aLeft = chip(molePanel, 'ACID = H⁺ DONOR', { size: 18, fill: '#991B1B', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(aLeft, -205, -58);
  const aRight = chip(molePanel, 'BASE = H⁺ CATCHER', { size: 18, fill: '#0369A1', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(aRight, 205, -58);
  arrow(molePanel, -104, -58, -36, -58, { color: '#FFE45C', width: 4 });
  arrow(molePanel, 36, -58, 102, -58, { color: '#FFE45C', width: 4 });
  [
    [-214, 78, 'ROUTE 1', 'Excess Base', 'CuO + H₂SO₄', '#2DD4BF'],
    [0, 78, 'ROUTE 2', 'Titration', 'NaOH + HCl', '#F472B6'],
    [214, 78, 'ROUTE 3', 'Precipitation', 'BaSO₄ · AgCl', '#F5B731'],
  ].forEach(([cx, cy, rTag, title, ex, col]) => {
    E('rect', { x: cx - 98, y: cy - 58, width: 196, height: 126, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, molePanel);
    T(molePanel, cx, cy - 26, rTag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(molePanel, cx, cy + 8, title, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(molePanel, cx, cy + 42, ex, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });

  // Joule preview: pH Log-10 Ladder & Conductivity (joule1)
  const cJoule1 = sci11Card(d.fg,
    '**JOULE ON THE NUMBERS:**\n• Every **1 pH drop** = **×10 higher [H⁺]** (**pH 7 → 4 = 1,000×!**)\n• **Electrical conductivity** counts **free mobile ions** — strong **HCl** shines bright while weak **CH₃COOH** barely glows!',
    { w: 695, size: 23.5, tab: 'LOG-10 & IONS', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // Cell preview: Bio-pH Bridge (cell1)
  const cCell1 = sci11Card(d.fg,
    '**BIOLOGY LIVES ON THE pH SCALE:**\n• **Stomach HCl**: **pH 1–2** (kills pathogens, optimum for pepsin!)\n• **Human blood**: tightly buffered at **pH 7.4** — tiny pH shifts mean huge **[H⁺]** swings!',
    { w: 695, size: 23.5, tab: 'BIO-CHEM BRIDGE', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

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
  d.lower('mole', at('mole1') + 0.1, 2.8);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 220, 0.84);
  d.pop(propsPanel, at('patel1') + 0.85, end('patel1') + 0.25, 615, 440);
  d.pop(molePanel, at('mole1') + 0.06, end('mole1') + 0.2, 785, 355);
  d.pop(cJoule1, at('joule1') + 0.08, end('joule1') + 0.2, 785, 355);
  d.pop(cCell1, at('cell1') + 0.08, end('cell1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('joule1')) {
      tr(pHalo, 0, -58, 0.9 + 0.14 * wave(t, 1.2));
    }
  };
});
