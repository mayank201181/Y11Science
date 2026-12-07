/* Scene 0: Cold open (no card). Lab S1: Rohan's 5-error Periodic Table cheat-sheet -> Dr Patel red-pen alert ->
   Mole deploys the Safety Screen & Lilac Flame preview (OH- makes it alkaline!) -> Joule's Opposite Reactivity Arrows ->
   Cell's Acidic SO2 & Full-Shell Noble Gas card -> LAB NOTES LIVE Episode 17 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 17: Lilac Flames & Halogen Muggers'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 Chemistry', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Ordered by atomic mass"\n2. "H₂ gas makes Group I water alkaline"\n3. "Bromine displaces chlorine"\n4. "SO₂ makes alkaline rain · Noble gases have 0 e⁻"',
    { w: 710, size: 23.5, tab: "ROHAN'S CHEAT-SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 5  RED-PEN ALERT', '#EF4444');

  // Bespoke animated Safety Screen & Lilac Flame preview for Mole (mole1)
  const flameG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, flameG);
  T(flameG, 0, -138, 'SAFETY SCREEN DOWN — POTASSIUM + WATER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Glass water trough on left
  E('rect', { x: -310, y: -56, width: 268, height: 150, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#CFE7F5', 'stroke-width': 4 }, flameG);
  // Purple alkaline water layer
  E('rect', { x: -306, y: 12, width: 260, height: 78, rx: 10, fill: 'rgba(168,85,247,0.45)' }, flameG);
  E('line', { x1: -306, y1: 12, x2: -46, y2: 12, stroke: '#E9D5FF', 'stroke-width': 3 }, flameG);
  T(flameG, -176, 62, 'OH⁻(aq)  →  pH 14', { size: 21, weight: 800, anchor: 'middle', fill: '#F3E8FF' });
  // Floating K bead + animated lilac flame
  const kFlame = G(flameG); tr(kFlame, -176, 8);
  E('circle', { cx: 0, cy: -36, r: 54, fill: glow('#C084FC') }, kFlame);
  E('path', { d: 'M0,0 C-24,-18 -20,-62 0,-96 C20,-62 24,-18 0,0 Z', fill: '#C084FC', stroke: '#F5D0FE', 'stroke-width': 2.5 }, kFlame);
  E('path', { d: 'M0,-2 C-11,-14 -10,-38 0,-60 C10,-38 11,-14 0,-2 Z', fill: '#FAF5FF' }, kFlame);
  E('circle', { cx: 0, cy: 2, r: 10, fill: '#E2E8F0', stroke: '#0F172A', 'stroke-width': 2 }, kFlame);
  T(flameG, -176, -104, 'LILAC FLAME!', { size: 19, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  // Right-side warning box
  E('rect', { x: -16, y: -88, width: 332, height: 184, rx: 16, fill: 'rgba(88,28,135,0.38)', stroke: '#C084FC', 'stroke-width': 3 }, flameG);
  T(flameG, 150, -44, '2K + 2H₂O → 2KOH + H₂', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flameG, 150, -4, 'H₂ gas bubbles off', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(flameG, 150, 30, 'OH⁻ ions turn water ALKALINE!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(flameG, 150, 72, 'Universal indicator → PURPLE', { size: 19, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });
  const mStamp = sci11Stamp(flameG, 'OH⁻ ALKALINE · NEVER H₂', '#A855F7');
  tr(mStamp, 0, 134, 0.52);

  const cJoule = sci11Card(d.fg,
    '**OPPOSITE REACTIVITY TRENDS!**\n• **Group I (Lose e⁻):** reactivity **INCREASES** down (**Li < Na < K**)\n• **Group VII (Gain e⁻):** reactivity **DECREASES** down (**Cl₂ > Br₂ > I₂**)\n• **Br₂** is weaker than **Cl₂** → **CANNOT mug Cl⁻**!',
    { w: 710, size: 23.5, tab: 'HALOGEN MUGGER RULE', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cCell = sci11Card(d.fg,
    '**OXIDES & UNBOTHERED NOBLE GASES**\n• **SO₂** is a **non-metal oxide** → dissolves to form **ACIDIC** rain\n• **Group 0 (He, Ne, Ar):** **FULL outer shells**, NEVER "zero electrons"!',
    { w: 710, size: 24, tab: 'ACIDIC OXIDES & GROUP 0', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 425, s: 1.0, mood: 'annoyed' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('mole', at('mole1') + 0.1, 2.8);
  d.lower('joule', at('joule1') + 0.1, 2.6);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('mole1') + 0.35, 7);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 780, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(flameG, at('mole1') + 0.06, end('mole1') + 0.2, 785, 365);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.2, 785, 365);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.25, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('joule1')) {
      const f = S.reduce ? 1 : (1 + 0.08 * Math.sin(t * 15));
      tr(kFlame, -176 + (S.reduce ? 0 : Math.sin(t * 5) * 18), 8, f);
      mStamp.set(P(t, at('mole1') + 0.35, 0.35, linear));
    }
  };
});
