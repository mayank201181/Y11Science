/* Scene 1: Periodic Table & Period 3 trends.
   SHOWPIECE 1: Interactive Outline Periodic Table (increasing proton number, Periods = shells, Groups = outer e-,
   Metals vs Non-metals diagonal boundary) + Sodium/Chlorine/MgCl2 decode steps.
   SHOWPIECE 2: Period 3 Dashboard (Na -> Ar strip with shrinking atomic radius, Oxide Character Bar Basic -> Amphoteric Al2O3 -> Acidic,
   and Period 3 Melting-Point Curve peaking at Giant Covalent Silicon 1414 C!). */
scene('table', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 1: Outline Periodic Table ('order', 'pg', 'metals')
  const ptG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, ptG);
  const ptHead = T(ptG, 0, -190, 'MODERN PERIODIC TABLE — ORDERED BY PROTON NUMBER (Z)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Group headers across top (I, II, Transition block, III–VII, 0)
  const cols = [
    { lbl: 'I',   x: -284 },
    { lbl: 'II',  x: -224 },
    { lbl: 'III', x: 8 },
    { lbl: 'IV',  x: 64 },
    { lbl: 'V',   x: 120 },
    { lbl: 'VI',  x: 176 },
    { lbl: 'VII', x: 232 },
    { lbl: '0',   x: 288 },
  ];
  cols.forEach(c => T(ptG, c.x, -142, c.lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' }));
  const rowY = [-108, -54, 0, 54];
  [1, 2, 3, 4].forEach((p, i) => T(ptG, -328, rowY[i] + 7, 'P' + p, { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' }));

  const tile = (x, y, sym, fill, tc) => {
    const g = G(ptG); tr(g, x, y);
    E('rect', { x: -24, y: -21, width: 48, height: 42, rx: 7, fill, stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 2 }, g);
    T(g, 0, 8, sym, { size: 19, weight: 800, anchor: 'middle', fill: tc || '#FFFFFF' });
    return g;
  };

  // Period 1
  tile(-284, rowY[0], 'H',  '#15803D');
  tile(288,  rowY[0], 'He', '#6D28D9');
  // Period 2
  tile(-284, rowY[1], 'Li', '#0369A1'); tile(-224, rowY[1], 'Be', '#0369A1');
  tile(8,    rowY[1], 'B',  '#0F766E'); tile(64,   rowY[1], 'C',  '#15803D');
  tile(120,  rowY[1], 'N',  '#15803D'); tile(176,  rowY[1], 'O',  '#15803D');
  tile(232,  rowY[1], 'F',  '#B45309'); tile(288,  rowY[1], 'Ne', '#6D28D9');
  // Period 3
  tile(-284, rowY[2], 'Na', '#0369A1'); tile(-224, rowY[2], 'Mg', '#0369A1');
  tile(8,    rowY[2], 'Al', '#0369A1'); tile(64,   rowY[2], 'Si', '#0F766E');
  tile(120,  rowY[2], 'P',  '#15803D'); tile(176,  rowY[2], 'S',  '#15803D');
  tile(232,  rowY[2], 'Cl', '#B45309'); tile(288,  rowY[2], 'Ar', '#6D28D9');
  // Period 4
  tile(-284, rowY[3], 'K',  '#0369A1'); tile(-224, rowY[3], 'Ca', '#0369A1');
  // Transition block
  E('rect', { x: -190, y: rowY[3] - 21, width: 164, height: 42, rx: 7, fill: '#9F1239', stroke: 'rgba(255,255,255,0.25)', 'stroke-width': 2 }, ptG);
  T(ptG, -108, rowY[3] + 7, 'Transitions (Sc–Zn)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE4E6' });
  tile(8,    rowY[3], 'Ga', '#0369A1'); tile(64,   rowY[3], 'Ge', '#0F766E');
  tile(120,  rowY[3], 'As', '#0F766E'); tile(176,  rowY[3], 'Se', '#15803D');
  tile(232,  rowY[3], 'Br', '#B45309'); tile(288,  rowY[3], 'Kr', '#6D28D9');

  // Highlight overlays
  const zArrow = arrow(ptG, -310, 112, 312, 112, { color: '#38BDF8', width: 5, head: 16 });
  const zLbl = T(ptG, 0, 146, 'Increasing Proton Number (Atomic Number, Z)  →  Periodicity!', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Period row highlight (Period 3) & Group col highlight (Group I) for 'pg'
  const perHilite = E('rect', { x: -314, y: rowY[2] - 26, width: 632, height: 52, rx: 10, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5 }, ptG);
  const grpHilite = E('rect', { x: -312, y: rowY[1] - 26, width: 56, height: 160, rx: 10, fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5 }, ptG);
  const pgNote = G(ptG);
  E('rect', { x: -326, y: 100, width: 314, height: 96, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pgNote);
  T(pgNote, -169, 136, 'PERIOD (Row)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pgNote, -169, 168, '= Occupied electron shells', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 12, y: 100, width: 314, height: 96, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, pgNote);
  T(pgNote, 169, 136, 'GROUP (Col I–VII)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pgNote, 169, 168, '= Outer (valence) e⁻ & valency', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Diagonal metal / non-metal staircase for 'metals' (cleanly along tile boundaries: Be|B, Al|Si, Ga|Ge)
  const diagG = G(ptG);
  E('path', { d: 'M-22,-80 L-22,-27 L36,-27 L36,80', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '10 6', 'stroke-linecap': 'round' }, diagG);
  E('rect', { x: -326, y: 100, width: 314, height: 96, rx: 12, fill: 'rgba(3,105,161,0.35)', stroke: '#38BDF8', 'stroke-width': 2.5 }, diagG);
  T(diagG, -169, 134, 'METALS (Left & Centre)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(diagG, -169, 166, 'Conduct (free e⁻) · Malleable · + ions', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 12, y: 100, width: 314, height: 96, rx: 12, fill: 'rgba(21,128,61,0.35)', stroke: '#56D69B', 'stroke-width': 2.5 }, diagG);
  T(diagG, 169, 134, 'NON-METALS (Top Right)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(diagG, 169, 166, 'Poor conductors · − ions / covalent', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Worked decode steps ('decode')
  const decCard = sci11Steps(d.fg, 'POSITION → ION CHARGE → FORMULA', [
    ['Na (2,8,1)', 'Period 3, Group I  →  loses 1e⁻ → **Na⁺** (metal)'],
    ['Cl (2,8,7)', 'Period 3, Group VII  →  gains 1e⁻ → **Cl⁻**'],
    ['Mg (Gp II)', '2 outer e⁻ → loses 2e⁻ → **Mg²⁺**'],
    ['FORMULA', 'One **Mg²⁺** + two **Cl⁻**  →  **MgCl₂**!'],
  ], { w: 710, stroke: SCI11.gold });

  // 3. SHOWPIECE 2: Period 3 Dashboard ('p3', 'oxides', 'mp')
  const p3G = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, p3G);
  const p3Head = T(p3G, 0, -190, 'ACROSS PERIOD 3 (Na → Ar) — SAME 3 SHELLS, MORE PROTONS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const p3Els = [
    { sym: 'Na', z: 11, r: 28, col: '#38BDF8', mp: 98,   ox: 'Na₂O' },
    { sym: 'Mg', z: 12, r: 25, col: '#38BDF8', mp: 650,  ox: 'MgO' },
    { sym: 'Al', z: 13, r: 22, col: '#38BDF8', mp: 660,  ox: 'Al₂O₃' },
    { sym: 'Si', z: 14, r: 20, col: '#2DD4BF', mp: 1414, ox: 'SiO₂' },
    { sym: 'P',  z: 15, r: 18, col: '#56D69B', mp: 44,   ox: 'P₄O₁₀' },
    { sym: 'S',  z: 16, r: 17, col: '#56D69B', mp: 115,  ox: 'SO₂/₃' },
    { sym: 'Cl', z: 17, r: 16, col: '#F5B731', mp: -101, ox: 'Cl₂O₇' },
    { sym: 'Ar', z: 18, r: 15, col: '#A78BFA', mp: -189, ox: '—' },
  ];
  const p3Xs = p3Els.map((_, i) => -294 + i * 84);

  // Layer A: Shrinking Atomic Radius & Metallic Character ('p3')
  const radG = G(p3G);
  p3Els.forEach((el, i) => {
    const x = p3Xs[i];
    E('circle', { cx: x, cy: -84, r: el.r, fill: el.col, opacity: 0.28, stroke: el.col, 'stroke-width': 3 }, radG);
    T(radG, x, -77, el.sym, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(radG, x, -34, 'Z=' + el.z, { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  E('rect', { x: -326, y: 0, width: 224, height: 54, rx: 10, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 2.5 }, radG);
  T(radG, -214, 34, 'METALS (Na, Mg, Al)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: -88, y: 0, width: 118, height: 54, rx: 10, fill: 'rgba(45,212,191,0.2)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, radG);
  T(radG, -29, 34, 'METALLOID', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  E('rect', { x: 44, y: 0, width: 282, height: 54, rx: 10, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 2.5 }, radG);
  T(radG, 185, 34, 'NON-METALS (P, S, Cl, Ar)', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(radG, 0, 108, 'Same 3 shells + higher nuclear charge → **atomic radius DECREASES**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(radG, 0, 148, 'Conductors (Na–Al)  →  Semiconductor (Si)  →  Insulators (P–Ar)', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Layer B: Oxide Character Bar ('oxides')
  const oxG = G(p3G);
  E('rect', { x: -326, y: -130, width: 206, height: 224, rx: 16, fill: 'rgba(59,130,246,0.22)', stroke: '#60A5FA', 'stroke-width': 3 }, oxG);
  T(oxG, -223, -88, 'BASIC OXIDES', { size: 20, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(oxG, -223, -44, 'Na₂O · MgO', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(oxG, -223, 2, 'Metal oxides', { size: 18, weight: 700, anchor: 'middle', fill: '#DBEAFE', font: FB });
  T(oxG, -223, 36, 'React with ACIDS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(oxG, -223, 72, 'pH > 7 in water', { size: 17, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });

  E('rect', { x: -102, y: -130, width: 204, height: 224, rx: 16, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 3.5 }, oxG);
  T(oxG, 0, -88, 'AMPHOTERIC', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(oxG, 0, -44, 'Al₂O₃', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(oxG, 0, 2, 'Aluminium oxide', { size: 18, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(oxG, 0, 36, 'Reacts with BOTH', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(oxG, 0, 68, 'ACIDS & BASES!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 120, y: -130, width: 206, height: 224, rx: 16, fill: 'rgba(239,68,68,0.22)', stroke: '#F87171', 'stroke-width': 3 }, oxG);
  T(oxG, 223, -88, 'ACIDIC OXIDES', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(oxG, 223, -44, 'SiO₂·P₄O₁₀·SO₂', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(oxG, 223, 2, 'Non-metal oxides', { size: 18, weight: 700, anchor: 'middle', fill: '#FEE2E2', font: FB });
  T(oxG, 223, 36, 'Form ACIDS (pH < 7)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(oxG, 223, 72, 'SO₂ = ACID RAIN!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(oxG, 0, 152, 'NEVER call Al₂O₃ neutral · NEVER call SO₂ alkaline!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Layer C: Period 3 Melting-Point Curve ('mp')
  const mpG = G(p3G);
  // Axes
  E('line', { x1: -310, y1: 122, x2: 318, y2: 122, stroke: '#64748B', 'stroke-width': 3 }, mpG);
  E('line', { x1: -310, y1: -135, x2: -310, y2: 122, stroke: '#64748B', 'stroke-width': 3 }, mpG);
  T(mpG, -304, -142, 'MP (°C)', { size: 16, weight: 700, fill: '#94A3B8', font: FB });
  // Map mp (-200..1500) -> y (116..-120)
  const mpY = v => 116 - ((v + 200) / 1700) * 236;
  const mpPts = p3Els.map((el, i) => [-268 + i * 78, mpY(el.mp)]);
  const mpCurve = E('path', {
    d: 'M' + mpPts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, mpG);
  p3Els.forEach((el, i) => {
    const [x, y] = mpPts[i];
    E('circle', { cx: x, cy: y, r: el.sym === 'Si' ? 9 : 6.5, fill: el.sym === 'Si' ? '#2DD4BF' : el.col, stroke: '#0F172A', 'stroke-width': 2 }, mpG);
    T(mpG, x, 148, el.sym, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // Peak annotations (clear of curve)
  T(mpG, mpPts[3][0] + 16, mpPts[3][1] - 4, 'Si: 1414 °C (Giant Covalent!)', { size: 18, weight: 800, fill: '#5EEAD4' });
  T(mpG, mpPts[0][0] - 12, mpPts[0][1] - 20, 'Na 98°', { size: 15.5, weight: 700, fill: '#7DD3FC', font: FB });
  T(mpG, mpPts[2][0] - 46, mpPts[2][1] - 16, 'Al 660°', { size: 16, weight: 800, fill: '#7DD3FC', font: FB });
  T(mpG, 196, -54, 'Simple molecular:\nP₄, S₈ (115°), Cl₂, Ar\nWeak IMF → low MP!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', lh: 22, font: FB });
  T(mpG, 0, 192, 'Metallic rises Na→Al  ·  Peaks at Giant Covalent Si  ·  Drops at Simple Molecules', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pg') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('decode') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('metals') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('p3') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('oxides') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mp') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } });

  d.pop(decCard, at('decode') + 0.05, end('decode') + 0.2, 785, 385);
  d.pop(p3G, at('p3') + 0.05, end('mp') + 0.3, 780, 385);

  // Re-show ptG cleanly on 'metals' via direct visibility management inside return loop?
  // Better: use a second pop entry? No, d.pop only hides outside [t0, t1], so a second d.pop on the same element would conflict!
  // Instead, keep ptG popped across order..metals and hide it during decode via op? No, pop overrides op!
  // Cleanest way: give ptG its own small helper inside the render loop (sci11Out) for 'order'..'pg' and 'metals'!
  // Let's remove ptG from d.pop and manage ptG directly in the render function cleanly!
  // Wait — let's build ptG managed cleanly in update(t) without d.pop conflict!
  return t => {
    d.upd(t);
    // Manage ptG across ('order'..'pg') and ('metals')
    const inOrderPg = t >= at('order') - 0.02 && t <= end('pg') + 0.25;
    const inMetals = t >= at('metals') - 0.02 && t <= end('metals') + 0.25;
    if (inOrderPg) {
      sci11Out(ptG, t, at('order') + 0.05, end('pg') + 0.15, 780, 385);
      const isPg = t >= at('pg') - 0.05;
      op(zArrow, isPg ? 0 : 1); op(zLbl, isPg ? 0 : 1);
      if (!isPg) zArrow.set(P(t, at('order') + 0.2, 0.9));
      op(perHilite, isPg ? P(t, at('pg') + 0.05, 0.35) : 0);
      op(grpHilite, isPg ? P(t, mid('pg', 0.35), 0.35) : 0);
      op(pgNote, isPg ? P(t, at('pg') + 0.1, 0.35) : 0);
      op(diagG, 0);
      setText(ptHead, isPg ? 'PERIODS = SHELLS  ·  GROUPS (I–VII) = OUTER ELECTRONS' : 'MODERN PERIODIC TABLE — ORDERED BY PROTON NUMBER (Z)');
    } else if (inMetals) {
      sci11Out(ptG, t, at('metals') + 0.05, end('metals') + 0.15, 780, 385);
      op(zArrow, 0); op(zLbl, 0); op(perHilite, 0); op(grpHilite, 0); op(pgNote, 0);
      op(diagG, P(t, at('metals') + 0.1, 0.4));
      setText(ptHead, 'DIAGONAL BOUNDARY — METALS vs NON-METALS');
    } else {
      op(ptG, 0);
    }

    if (t >= at('decode') && t <= end('decode') + 0.3) {
      const f = clamp((t - at('decode')) / Math.max(1, end('decode') - at('decode')));
      decCard.step(1 + f * 4.5);
    }

    if (t >= at('p3') - 0.05) {
      const isOx = t >= at('oxides') - 0.05 && t < at('mp') - 0.05;
      const isMp = t >= at('mp') - 0.05;
      op(radG, (!isOx && !isMp) ? 1 : 0);
      op(oxG, isOx ? P(t, at('oxides') + 0.05, 0.35) : 0);
      op(mpG, isMp ? P(t, at('mp') + 0.05, 0.35) : 0);
      if (isMp) {
        const p = P(t, at('mp') + 0.15, 1.5, easeOut);
        attr(mpCurve, 'stroke-dashoffset', (1 - p).toFixed(4));
        setText(p3Head, 'PERIOD 3 MELTING POINTS — GIANT COVALENT SILICON PEAK');
      } else if (isOx) {
        setText(p3Head, 'PERIOD 3 OXIDES — BASIC → AMPHOTERIC (Al₂O₃) → ACIDIC');
      } else {
        setText(p3Head, 'ACROSS PERIOD 3 (Na → Ar) — SAME 3 SHELLS, MORE PROTONS');
      }
    }
  };
});
