/* Scene 0: Cold open (no card). Lab S1: Edexcel 4PH1 Sound & EM Spectrum -> Rohan's 4-mistake mock ->
   Dr Patel 0/4 Wave Alert (ALL EM = 3.0x10^8 m/s in vacuum!) -> Joule's bespoke Bell-Jar & EM Shield
   Console -> Mole's medium vs fields card -> Cell's ultrasound vs ionising DNA link -> Ep 33 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 33: No Sound in Space!'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4PH1 Physics', { stroke: SCI11.gold });

  const cRohan = sci11Card(d.fg,
    '1. "Space supernovae boom & gamma beats radio!"\n2. "85 m cliff echo in 0.50 s → v = 170 m/s"\n3. "Taller oscilloscope peaks = higher pitch"\n4. "Microwave ovens cook with radioactive waves!"',
    { w: 710, size: 24, tab: "ROHAN'S SOUND & EM MOCK", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  WAVE ALERT', '#EF4444');
  const emWarn = chip(d.fg, 'NO SOUND IN VACUUM · ALL EM = 3.0 × 10⁸ m/s!', { size: 21, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 3, color: '#FFFFFF' });

  // Bespoke animated Bell-Jar & EM Shield Console for Joule
  const conG = G(d.fg);
  E('rect', { x: -355, y: -202, width: 710, height: 404, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, conG);
  T(conG, 0, -156, 'JOULE PHYSICS SHIELD · SOUND & EM CONSOLE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });

  // Left mini-panel: Sealed Bell-Jar with vibrating bell & vanishing rings
  E('rect', { x: -328, y: -124, width: 314, height: 186, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 3 }, conG);
  // Glass dome outline
  E('path', { d: 'M-228,8 L-228,-62 A58,52 0 0 1 -112,-62 L-112,8 Z', fill: 'rgba(186,230,253,0.12)', stroke: '#BAE6FD', 'stroke-width': 3.5 }, conG);
  E('rect', { x: -242, y: 8, width: 144, height: 14, rx: 5, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, conG);
  // Bell inside dome
  const miniBell = G(conG);
  E('path', { d: 'M-18,-22 Q-18,-44 0,-44 Q18,-44 18,-22 L24,-4 L-24,-4 Z', fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, miniBell);
  E('circle', { cx: 0, cy: 1, r: 5.5, fill: '#FFE45C' }, miniBell);
  tr(miniBell, -170, -28);
  const miniRing1 = E('circle', { cx: -170, cy: -42, r: 28, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5 }, conG);
  const miniRing2 = E('circle', { cx: -170, cy: -42, r: 44, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2 }, conG);
  T(conG, -170, 48, 'VACUUM = **ZERO SOUND**', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });

  // Right mini-panel: EM wave flying through vacuum + c = 3.0 × 10^8 m/s
  E('rect', { x: 14, y: -124, width: 314, height: 186, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#F06A8A', 'stroke-width': 3 }, conG);
  const miniEM = sineWave(conG, { w: 266, amp: 24, wl: 76, color: '#F06A8A', width: 4.5 });
  tr(miniEM, 38, -68);
  const cBadge = chip(conG, 'ALL EM: c = 3.0 × 10⁸ m/s', { size: 17, w: 274, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(cBadge, 171, 6);
  T(conG, 171, 48, 'R · M · I · V · U · X · G', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });

  // Bottom 4 core formulas
  T(conG, 0, 102, 'FOUR CORE SOUND & EM LAWS:', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  const eqs = [
    ['v = f × λ', -246, '#38BDF8', 132],
    ['v = 2d ÷ t', -86, '#56D69B', 142],
    ['f = 1 ÷ T', 72, '#FFE45C', 132],
    ['c = 3×10⁸ m/s', 238, '#F06A8A', 166],
  ];
  const eqChips = eqs.map(([txt, cx, col, w_]) => {
    const ch = chip(conG, txt, { size: 19, w: w_, fill: 'rgba(15,23,42,0.92)', stroke: col, sw: 3, color: col });
    tr(ch, cx, 150);
    return { ch, cx };
  });

  const cMole = sci11Card(d.fg,
    '**SOUND vs ELECTROMAGNETIC WAVES**\n• **Sound:** longitudinal mechanical wave — **needs particles**!\n• **EM waves:** transverse **electric & magnetic fields**\n• EM waves cross empty space (**vacuum**) with ZERO medium!',
    { w: 700, size: 24, tab: 'MEDIUM vs FIELDS', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cCell = sci11Card(d.fg,
    '**BIOLOGY MEETS WAVES**\n• **Pre-natal ultrasound (> 20 kHz):** **non-ionising** & safe for foetus\n• **UV, X-rays & Gamma:** **ionising** — knock electrons off atoms\n• Ionising radiation damages **DNA** → mutations & cancer risk!',
    { w: 700, size: 24, tab: 'BIOLOGY LINK', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 425, s: 1.04, mood: 'happy' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 425, s: 1.0, mood: 'smug' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 425, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      joule: { x: 600, y: 625, s: 0.50, mood: 'happy' },
      cell: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      mole: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.8);
  d.lower('mole', at('mole1') + 0.1, 2.6);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 780, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 270);
  d.pop(emWarn, at('patel1') + 0.45, end('patel1') + 0.25, 615, 382);
  d.pop(conG, at('joule1') + 0.06, end('joule1') + 0.22, 785, 375);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.2, 785, 365);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('joule1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('joule1') && t < at('mole1')) {
      miniEM.set({ phase: t * 1.6 });
      tr(miniBell, -170, -28, 1, Math.sin(t * 28) * 10);
      const fade = 0.5 + 0.5 * Math.cos(t * 1.4);
      op(miniRing1, fade * 0.85);
      op(miniRing2, fade * 0.55);
      eqChips.forEach(({ ch, cx }, i) => {
        const s = 1 + 0.05 * Math.max(0, Math.sin(t * 4 - i * 0.9));
        tr(ch, cx, 150, s);
      });
    }
  };
});
