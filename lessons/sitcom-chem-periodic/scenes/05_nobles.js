/* Scene 5: Group 0 noble gases & transition elements.
   SHOWPIECE 1: Group 0 Full-Shell Noble Shield (He 2, Ne 2,8, Ar 2,8,8 glowing rings deflecting rogue e- +
   Group 0 BP rise + Helium/Neon/Argon uses cards).
   SHOWPIECE 2: Transition Elements 4-Badge Showcase (Na 98 C vs Iron 1538 C, glowing coloured ion test tubes
   Cu2+ blue / Fe2+ pale green / Fe3+ yellow-brown / MnO4- purple, 4 industrial catalysts, & Zinc exception!). */
scene('nobles', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 1: Group 0 Full-Shell Noble Shield ('noble', 'bp0')
  const nobG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, nobG);
  const nobHead = T(nobG, 0, -190, 'GROUP 0 NOBLE GASES — FULL OUTER SHELLS = UNREACTIVE!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const shellsLayer = G(nobG);
  const nobAtoms = [
    { sym: 'He', cfg: '2',       x: -222, radii: [42],         counts: [2],       col: '#38BDF8' },
    { sym: 'Ne', cfg: '2, 8',    x: 0,    radii: [30, 56],     counts: [2, 8],    col: '#F59E0B' },
    { sym: 'Ar', cfg: '2, 8, 8', x: 222,  radii: [22, 44, 68], counts: [2, 8, 8], col: '#A78BFA' },
  ];
  const shieldHalos = [];
  nobAtoms.forEach(a => {
    const cy = -48;
    const halo = E('circle', { cx: a.x, cy, r: a.radii[a.radii.length - 1] + 18, fill: glow(a.col), opacity: 0.45 }, shellsLayer);
    shieldHalos.push(halo);
    a.radii.forEach((r, si) => {
      const outer = si === a.radii.length - 1;
      E('circle', { cx: a.x, cy, r, fill: 'none', stroke: outer ? a.col : '#64748B', 'stroke-width': outer ? 3.5 : 2 }, shellsLayer);
      const n = a.counts[si];
      for (let i = 0; i < n; i++) {
        const ang = -Math.PI / 2 + i * TAU / n;
        E('circle', { cx: a.x + Math.cos(ang) * r, cy: cy + Math.sin(ang) * r, r: outer ? 5.5 : 4, fill: outer ? '#FFE45C' : '#94A3B8' }, shellsLayer);
      }
    });
    E('circle', { cx: a.x, cy, r: 16, fill: '#1E293B', stroke: a.col, 'stroke-width': 2.5 }, shellsLayer);
    T(shellsLayer, a.x, cy + 6, a.sym, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(shellsLayer, a.x, 54, `${a.sym}:  ${a.cfg}`, { size: 21, weight: 800, anchor: 'middle', fill: a.col });
    T(shellsLayer, a.x, 80, 'FULL OUTER SHELL', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  });
  E('rect', { x: -326, y: 106, width: 652, height: 96, rx: 14, fill: 'rgba(139,92,246,0.18)', stroke: '#A78BFA', 'stroke-width': 2.5 }, shellsLayer);
  T(shellsLayer, 0, 142, 'Stable full shell → **NO tendency to gain, lose, or share electrons**!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(shellsLayer, 0, 176, 'Chemically INERT · Exist as **MONATOMIC** gases (single unbonded atoms)!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', boldFill: '#56D69B', font: FB });

  // BP trend layer inside nobG ('bp0')
  const bp0Layer = G(nobG);
  const bp0Data = [
    { sym: 'He', bp: '−269 °C', h: 42,  x: -228, col: '#38BDF8' },
    { sym: 'Ne', bp: '−246 °C', h: 72,  x: -76,  col: '#F59E0B' },
    { sym: 'Ar', bp: '−186 °C', h: 122, x: 76,   col: '#A78BFA' },
    { sym: 'Kr', bp: '−153 °C', h: 162, x: 228,  col: '#56D69B' },
  ];
  bp0Data.forEach(b => {
    E('rect', { x: b.x - 46, y: 72 - b.h, width: 92, height: b.h, rx: 10, fill: b.col, opacity: 0.78, stroke: '#FFFFFF', 'stroke-width': 2 }, bp0Layer);
    T(bp0Layer, b.x, 72 - b.h - 14, b.bp, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(bp0Layer, b.x, 104, b.sym, { size: 22, weight: 800, anchor: 'middle', fill: b.col });
  });
  E('line', { x1: -296, y1: 74, x2: 296, y2: 74, stroke: '#64748B', 'stroke-width': 3 }, bp0Layer);
  T(bp0Layer, 0, 148, 'More electrons down Group 0 → **stronger weak intermolecular forces**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(bp0Layer, 0, 182, 'More energy needed to separate atoms → BP rises (no chemical bonds break!)', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2. Noble gas uses ('uses')
  const usesCard = sci11Steps(d.fg, 'NOBLE GAS USES — ALL EXPLOIT INERTNESS!', [
    ['HELIUM', 'Balloons/airships (**low density + non-flammable**); cooling magnets'],
    ['NEON',   'Red-orange **discharge signs** (excited by current, no reaction)'],
    ['ARGON',  '**Light bulbs** (stops filament oxidising & slows evaporation); welding'],
  ], { w: 715, stroke: SCI11.emerald });

  // 3. Transition Metal Property 1: Na vs Fe comparison ('trans')
  const cmpNaFe = sci11Compare(d.fg,
    { title: 'GROUP I: SODIUM (Na)', col: SCI11.sky,
      body: '• Soft (cut with knife)\n• Low MP: **98 °C**\n• Low density (floats!)\n• Forms ONLY **Na⁺**\n• White compounds' },
    { title: 'TRANSITION: IRON (Fe)', col: SCI11.gold,
      body: '• Hard, strong, high density\n• High MP: **1538 °C**\n• Variable ions: **Fe²⁺ & Fe³⁺**\n• **Coloured** compounds\n• **Catalyst** (Haber process)' },
    { w: 720 });

  // 4. SHOWPIECE 2: Coloured Transition Metal Ions & Variable States ('varcol')
  const colG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, colG);
  T(colG, 0, -190, 'TRANSITION METALS — VARIABLE OXIDATION STATES & COLOURS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tubes = [
    { ion: 'Cu²⁺', col: '#0284C7', name: 'Blue',         extra: 'Cu⁺ / Cu²⁺', x: -240 },
    { ion: 'Fe²⁺', col: '#4ADE80', name: 'Pale green',   extra: 'Iron(II)',   x: -80 },
    { ion: 'Fe³⁺', col: '#D97706', name: 'Yellow-brown', extra: 'Iron(III)',  x: 80 },
    { ion: 'MnO₄⁻',col: '#9333EA', name: 'Purple',       extra: 'Mn (+7)',    x: 240 },
  ];
  const tubeEls = tubes.map(tb => {
    const g = G(colG); tr(g, tb.x, -44);
    const tt = testTube(g, 56, 175, { level: 0.72, liquid: tb.col, opacity: 0.92 });
    T(g, 0, -108, tb.ion, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 122, tb.name, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 148, tb.extra, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { g, tt };
  });
  E('rect', { x: -326, y: 136, width: 652, height: 68, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, colG);
  T(colG, 0, 166, 'Also **Cr³⁺ = green**  ·  Variable charges: **Fe²⁺/Fe³⁺**, **Cu⁺/Cu²⁺**, **Mn (+2 to +7)**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(colG, 0, 192, 'Exam tip: Always give a SPECIFIC NAMED ION + COLOUR for full marks!', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 5. Catalysts ('cat')
  const catCard = sci11Steps(d.fg, 'PROPERTY 4: CATALYSTS (SPEED UP · NOT USED UP)', [
    ['IRON (Fe)',   '**Haber process** — N₂ + 3H₂ ⇌ 2NH₃ (ammonia)'],
    ['V₂O₅',        '**Contact process** — making sulfuric acid (H₂SO₄)'],
    ['NICKEL (Ni)', '**Hydrogenation** of vegetable oils → margarine'],
    ['MnO₂',        'Decomposes peroxide: **2H₂O₂ → 2H₂O + O₂**'],
  ], { w: 720, stroke: SCI11.accent });

  // 6. Zinc exception ('zn')
  const cZn = sci11Card(d.fg,
    '**THE ZINC (Zn) EXCEPTION — d-BLOCK SPECIAL CASE!**\n• Sits in the central d-block: hard, dense metal\n• **BUT** forms ONLY **Zn²⁺** (NO variable oxidation states!)\n• Compounds are **WHITE / COLOURLESS** (NOT coloured!)',
    { w: 710, size: 24, tab: 'EXAM EXCEPTION: ZINC', tabCol: '#B91C1C', stroke: '#F87171', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bp0') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('uses') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('trans') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('varcol') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cat') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('zn') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(nobG, at('noble') + 0.05, end('bp0') + 0.2, 780, 385);
  d.pop(usesCard, at('uses') + 0.05, end('uses') + 0.2, 785, 385);
  d.pop(cmpNaFe, at('trans') + 0.05, end('trans') + 0.2, 780, 380);
  d.pop(colG, at('varcol') + 0.05, end('varcol') + 0.2, 780, 385);
  d.pop(catCard, at('cat') + 0.05, end('cat') + 0.2, 785, 385);
  d.pop(cZn, at('zn') + 0.05, end('zn') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('noble') && t <= end('bp0') + 0.3) {
      const isBp = t >= at('bp0') - 0.05;
      op(shellsLayer, isBp ? 0 : 1);
      op(bp0Layer, isBp ? P(t, at('bp0') + 0.05, 0.35) : 0);
      setText(nobHead, isBp ? 'GROUP 0 BOILING POINTS — INCREASE DOWN THE GROUP!' : 'GROUP 0 NOBLE GASES — FULL OUTER SHELLS = UNREACTIVE!');
      if (!isBp) {
        const pulse = S.reduce ? 0.45 : (0.35 + 0.2 * wave(t, 1.8));
        shieldHalos.forEach(h => attr(h, 'opacity', pulse));
      }
    }
    if (t >= at('uses') && t <= end('uses') + 0.3) {
      const f = clamp((t - at('uses')) / Math.max(1, end('uses') - at('uses')));
      usesCard.step(1 + f * 3.6);
    }
    if (t >= at('varcol') && t <= end('varcol') + 0.3) {
      tubeEls.forEach(({ tt }, i) => {
        const lvl = 0.2 + 0.54 * P(t, at('varcol') + 0.1 + i * 0.25, 0.55, easeOut);
        tt.set(lvl);
      });
    }
    if (t >= at('cat') && t <= end('cat') + 0.3) {
      const f = clamp((t - at('cat')) / Math.max(1, end('cat') - at('cat')));
      catCard.step(1 + f * 4.6);
    }
  };
});
