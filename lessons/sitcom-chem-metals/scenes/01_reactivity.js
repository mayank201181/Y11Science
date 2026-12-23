/* Scene 1: Metallic lattices & the reactivity series.
   SHOWPIECE 1A: Animated Giant Metallic Lattice (vibrating M+ ions + drifting delocalised e- sea).
   SHOWPIECE 1B: Full 12-Rung Reactivity Series Ladder (K..Au) with glowing Carbon Extraction Line & Hydrogen Acid Line!
   SHOWPIECE 1C: Cold Water (K lilac flame, Na skates, Ca milky) + Mg Steam vs Cold Water Trap + 4-Tube Dilute Acid Rack! */
scene('reactivity', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. SHOWPIECE 1A: Animated Giant Metallic Lattice ('lattice')
  const latG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, latG);
  T(latG, 0, -190, 'GIANT METALLIC LATTICE — POSITIVE IONS + ELECTRON SEA', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -158, width: 394, height: 248, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, latG);

  const mIons = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      const ix = -278 + col * 76, iy = -104 + row * 72;
      const g = G(latG);
      E('circle', { r: 22, fill: ball('#38BDF8', '#0369A1'), stroke: '#E0F2FE', 'stroke-width': 2.5 }, g);
      T(g, 0, 6, 'M⁺', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      tr(g, ix, iy);
      mIons.push({ g, ix, iy, ph: row * 1.7 + col * 0.9 });
    }
  }
  const eDots = [];
  for (let i = 0; i < 12; i++) {
    const eg = G(latG);
    E('circle', { r: 7.5, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 1.5 }, eg);
    T(eg, 0, 3.5, 'e⁻', { size: 8.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    eDots.push({ g: eg, y: -134 + (i % 4) * 68, ph: i / 12 });
  }
  // Right badges on lattice card
  const latNotes = [
    [-124, 'CONDUCTIVITY', 'Free e⁻ move (ions fixed!)', '#FFE45C'],
    [-34, 'MALLEABLE / DUCTILE', 'Regular layers slide smoothly', '#56D69B'],
    [56, 'EXCEPTIONS', 'Mercury = liquid · Na, K = soft', '#FB7185'],
  ];
  latNotes.forEach(([y, hd, bd, col]) => {
    E('rect', { x: 92, y: y - 34, width: 234, height: 74, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, latG);
    T(latG, 209, y - 6, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(latG, 209, y + 22, bd, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });
  T(latG, 0, 134, 'High melting points (strong metallic bonds) · Lustre (shiny) · Sonorous (ring)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -322, y: 158, width: 644, height: 50, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, latG);
  T(latG, 0, 190, 'EXAM RULE: Electrons carry electric current — NEVER say positive ions move!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 2. SHOWPIECE 1B: Full 12-Rung Reactivity Series Ladder ('ladder')
  const ladG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -206, 'THE REACTIVITY SERIES LADDER — ANCHORED BY (C) AND (H)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Ladder rails
  E('line', { x1: -260, y1: -176, x2: -260, y2: 204, stroke: '#64748B', 'stroke-width': 5, 'stroke-linecap': 'round' }, ladG);
  E('line', { x1: -64, y1: -176, x2: -64, y2: 204, stroke: '#64748B', 'stroke-width': 5, 'stroke-linecap': 'round' }, ladG);

  const RUNGS = [
    ['K', 'Potassium', '#FB7185', false],
    ['Na', 'Sodium', '#FB7185', false],
    ['Li', 'Lithium', '#FB7185', false],
    ['Ca', 'Calcium', '#FB7185', false],
    ['Mg', 'Magnesium', '#F5B731', false],
    ['Al', 'Aluminium', '#F5B731', false],
    ['(C)', 'CARBON', '#C084FC', true],
    ['Zn', 'Zinc', '#56D69B', false],
    ['Fe', 'Iron', '#56D69B', false],
    ['(H)', 'HYDROGEN', '#38BDF8', true],
    ['Cu', 'Copper', '#60A5FA', false],
    ['Ag', 'Silver', '#94A3B8', false],
    ['Au', 'Gold', '#FDE047', false],
  ];
  const rungEls = RUNGS.map(([sym, name, col, ref], i) => {
    const y = -164 + i * 29.8;
    const rg = G(ladG);
    E('line', { x1: -260, y1: y, x2: -64, y2: y, stroke: col, 'stroke-width': ref ? 3.5 : 2.5, 'stroke-dasharray': ref ? '8 5' : 'none' }, rg);
    if (ref) {
      E('rect', { x: -246, y: y - 13, width: 168, height: 26, rx: 8, fill: '#0F172A', stroke: col, 'stroke-width': 2.2 }, rg);
    } else {
      E('rect', { x: -222, y: y - 11, width: 120, height: 22, rx: 6, fill: '#0C1826', stroke: 'none' }, rg);
    }
    T(rg, -276, y + 6, sym, { size: 17, weight: 800, anchor: 'end', fill: col });
    T(rg, -162, y + 5.5, name, { size: ref ? 15 : 14.5, weight: 800, anchor: 'middle', fill: ref ? col : '#F8FAFC' });
    return rg;
  });

  // Glowing boundary callouts on the right side of the ladder
  const cZone = G(ladG);
  E('rect', { x: -34, y: -178, width: 372, height: 146, rx: 14, fill: 'rgba(251,113,133,0.12)', stroke: '#FB7185', 'stroke-width': 2.5 }, cZone);
  T(cZone, 152, -148, 'ABOVE CARBON (K → Al)', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(cZone, 152, -118, '• Lose electrons MOST easily', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(cZone, 152, -90, '• Oxides too stable for carbon', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(cZone, 152, -60, '• MUST extract by **ELECTROLYSIS**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const cLine = E('line', { x1: -64, y1: 14.8, x2: 338, y2: 14.8, stroke: '#C084FC', 'stroke-width': 3.5, 'stroke-dasharray': '9 5' }, ladG);
  E('rect', { x: 24, y: 2.8, width: 256, height: 24, rx: 8, fill: '#0C1826', stroke: '#C084FC', 'stroke-width': 1.8 }, ladG);
  T(ladG, 152, 19.5, 'CARBON EXTRACTION CUTOFF', { size: 13.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });

  const midZone = G(ladG);
  E('rect', { x: -34, y: 31, width: 372, height: 57, rx: 12, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, midZone);
  T(midZone, 152, 54, 'BELOW C · ABOVE H (Zn, Fe)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(midZone, 152, 77, 'Reduce with **C / CO** · Fizz dilute acid', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  const hLine = E('line', { x1: -64, y1: 104.2, x2: 338, y2: 104.2, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '9 5' }, ladG);
  E('rect', { x: 18, y: 92.2, width: 268, height: 24, rx: 8, fill: '#0C1826', stroke: '#38BDF8', 'stroke-width': 1.8 }, ladG);
  T(ladG, 152, 109, 'HYDROGEN DILUTE ACID CUTOFF', { size: 13.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  const lowZone = G(ladG);
  E('rect', { x: -34, y: 122, width: 372, height: 88, rx: 12, fill: 'rgba(96,165,250,0.12)', stroke: '#60A5FA', 'stroke-width': 2.5 }, lowZone);
  T(lowZone, 152, 150, 'BELOW HYDROGEN (Cu, Ag, Au)', { size: 16, weight: 800, anchor: 'middle', fill: '#60A5FA' });
  T(lowZone, 152, 175, 'NO reaction with dilute acid!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(lowZone, 152, 198, 'Often found **native** (uncombined)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 3. Cold Water Trough Bench ('coldwater')
  const cwG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, cwG);
  T(cwG, 0, -190, 'COLD WATER:  METAL + WATER  →  METAL HYDROXIDE + H₂', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cwBks = [
    [-218, 'K (Potassium)', '2K + 2H₂O → 2KOH + H₂', 'Violent! Lilac flame!', '#C084FC'],
    [0, 'Na (Sodium)', '2Na + 2H₂O → 2NaOH + H₂', 'Melts into ball & skates', '#38BDF8'],
    [218, 'Ca (Calcium)', 'Ca + 2H₂O → Ca(OH)₂ + H₂', 'Steady bubbles · Milky!', '#56D69B'],
  ];
  const cwBubs = [];
  let kFlame = null, naBall = null;
  cwBks.forEach(([cx, name, eq, obs, col], idx) => {
    const bk = beaker(cwG, 154, 146, { level: 0.65, liquid: idx === 2 ? '#E2E8F0' : '#38BDF8', opacity: idx === 2 ? 0.48 : 0.35, marks: false });
    tr(bk, cx, -32);
    T(cwG, cx, -132, name, { size: 18, weight: 800, anchor: 'middle', fill: col });
    const b = bubbles(cwG, cx - 44, -68, 88, 92, { n: idx === 0 ? 12 : (idx === 1 ? 9 : 7), r: 6, speed: 0.55 - idx * 0.1, color: '#FFFFFF', seed: 10 + idx * 7 });
    cwBubs.push(b);
    if (idx === 0) {
      kFlame = G(cwG);
      E('path', { d: 'M0,0 C-18,-22 -14,-56 0,-80 C14,-56 18,-22 0,0 Z', fill: '#C084FC', opacity: 0.9 }, kFlame);
      E('path', { d: 'M0,-4 C-8,-18 -6,-38 0,-52 C6,-38 8,-18 0,-4 Z', fill: '#F5D0FE' }, kFlame);
      tr(kFlame, cx, -58);
    }
    if (idx === 1) {
      naBall = E('circle', { cx: cx, cy: -54, r: 12, fill: '#E2E8F0', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cwG);
    }
    E('rect', { x: cx - 104, y: 62, width: 208, height: 92, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, cwG);
    T(cwG, cx, 94, eq, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cwG, cx, 128, obs, { size: 14.5, weight: 700, anchor: 'middle', fill: col, font: FB });
  });
  E('rect', { x: -322, y: 168, width: 644, height: 46, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.4 }, cwG);
  T(cwG, 0, 198, 'FORMULA CHECK: Calcium is Ca²⁺ → **Ca(OH)₂** (NEVER write CaOH!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // 4. Steam vs Cold Water Trap ('steam')
  const stCmp = sci11Compare(d.fg,
    { title: 'COLD WATER (K, Na, Li, Ca)', col: SCI11.sky, body: 'Forms **METAL HYDROXIDE + H₂**\n• **2Na + 2H₂O → 2NaOH + H₂**\n• **Ca + 2H₂O → Ca(OH)₂ + H₂**\n• Mg reacts VERY slowly cold' },
    { title: 'STEAM (Mg, Zn, Fe)', col: SCI11.gold, body: 'Forms **METAL OXIDE + H₂**!\n• **Mg(s) + H₂O(g) → MgO(s) + H₂(g)**\n• **3Fe + 4H₂O ⇌ Fe₃O₄ + 4H₂**\n• Cu, Ag, Au: **NO REACTION**!' },
    { w: 720 });
  const oxStamp = sci11Stamp(d.fg, 'OXIDE, NOT HYDROXIDE!', '#F5B731');

  // 5. SHOWPIECE 1C: 4-Tube Dilute Acid Test Rack ('acid')
  const acG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, acG);
  T(acG, 0, -194, 'DILUTE ACIDS:  METAL + ACID  →  SALT + H₂  (ABOVE H ONLY!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const acSpecs = [
    [-246, 'Mg', 'FURIOUS!', 'Mg + 2HCl\n→ MgCl₂ + H₂', '#FB7185', 14, 0.72],
    [-82, 'Zn', 'STEADY', 'Zn + H₂SO₄\n→ ZnSO₄ + H₂', '#F5B731', 9, 0.45],
    [82, 'Fe', 'SLOW', 'Fe + 2HCl\n→ FeCl₂ + H₂', '#56D69B', 5, 0.28],
    [246, 'Cu', 'NO FIZZ!', 'Below H →\nNO REACTION', '#60A5FA', 0, 0],
  ];
  const acBubs = [];
  acSpecs.forEach(([cx, sym, rate, eq, col, nb, spd], idx) => {
    const tt = testTube(acG, 56, 172, { level: 0.65, liquid: '#38BDF8', opacity: 0.3 });
    tr(tt, cx, -54);
    // metal lump at bottom of tube
    E('rect', { x: cx - 14, y: 6, width: 28, height: 14, rx: 4, fill: idx === 3 ? '#D97706' : '#CBD5E1', stroke: '#0F172A', 'stroke-width': 2 }, acG);
    T(acG, cx, -156, sym, { size: 22, weight: 800, anchor: 'middle', fill: col });
    if (nb > 0) {
      acBubs.push(bubbles(acG, cx - 20, -94, 40, 98, { n: nb, r: 5, speed: spd, color: '#FFFFFF', seed: 40 + idx * 13 }));
    } else {
      const cr = cross(acG, 18, '#EF4444'); tr(cr, cx, -54);
    }
    T(acG, cx, 58, rate, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(acG, cx, 84, eq, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 18 });
  });
  E('rect', { x: -322, y: 126, width: 644, height: 86, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, acG);
  T(acG, 0, 158, 'Gas test: **H₂ burns with a SQUEAKY POP** (NEVER say carbon dioxide!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(acG, 0, 192, 'K, Na, Li are too dangerous to test · Cu, Ag, Au sit below H → ZERO reaction!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Oxygen Reactions Card ('oxygen')
  const cOx = sci11Steps(d.fg, 'HEATED IN OXYGEN: METAL + O₂ → METAL OXIDE', [
    ['Mg + O₂', '**2Mg + O₂ → 2MgO** (brilliant white flame)'],
    ['Cu + O₂', '**2Cu + O₂ → 2CuO** (turns black, no flame)'],
    ['Fe + O₂', '**3Fe + 2O₂ → Fe₃O₄** (glows and sparks)'],
    ['Au & Pt', 'Do **NOT** react — never tarnish!'],
  ], { w: 716, stroke: SCI11.gold });

  // 7. Aluminium Passivation Cutaway ('alparadox')
  const alP = G(d.fg);
  E('rect', { x: -355, y: -214, width: 710, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, alP);
  T(alP, 0, -172, 'THE ALUMINIUM PASSIVATION PARADOX (Al > Zn!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Reactive Al core
  E('rect', { x: -240, y: -62, width: 480, height: 150, rx: 14, fill: linGrad('#94A3B8', '#64748B', true), stroke: '#CBD5E1', 'stroke-width': 3 }, alP);
  T(alP, 0, 22, 'REACTIVE ALUMINIUM METAL CORE (Al)', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Tough impermeable Al2O3 shield on top
  const shield = E('rect', { x: -246, y: -96, width: 492, height: 34, rx: 8, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3 }, alP);
  T(alP, 0, -72, 'THIN, TOUGH, IMPERMEABLE  Al₂O₃  OXIDE ARMOUR', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Bouncing water/acid droplets
  const drops = [-150, 0, 150].map((dx, i) => {
    const dg = G(alP);
    E('circle', { r: 12, fill: '#F87171', stroke: '#FFFFFF', 'stroke-width': 2 }, dg);
    T(dg, 0, 4, 'O₂', { size: 10, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return { dg, dx, ph: i * 0.33 };
  });
  T(alP, 0, 134, 'Al IS reactive — it instantly seals itself under Al₂O₃ (**passivation**)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(alP, 0, 174, 'Exam slip: NEVER claim "aluminium is unreactive" — explain the oxide layer!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 8. Unknowns Detective Card ('unknowns')
  const cUnk = sci11Steps(d.fg, 'DETECTIVE RANKING — UNKNOWN METALS X, Y, Z', [
    ['METAL Z', 'Fizzes **cold water** → Top of series (**Na**)'],
    ['METAL X', 'Fizzes **dilute HCl** only → Mid (**Fe / Zn**)'],
    ['METAL Y', 'Turns **black** in hot air only → **Copper**'],
    ['VERDICT', 'Decreasing reactivity:  **Z  >  X  >  Y**  ✓'],
  ], { w: 716, stroke: SCI11.accent });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('coldwater') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('steam') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('acid') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('oxygen') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('alparadox') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('unknowns') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(mid('steam', 0.45), 6);

  d.pop(latG, at('lattice') + 0.05, end('lattice') + 0.2, 780, 385);
  d.pop(ladG, at('ladder') + 0.05, end('ladder') + 0.2, 780, 388);
  d.pop(cwG, at('coldwater') + 0.05, end('coldwater') + 0.2, 780, 385);
  d.pop(stCmp, at('steam') + 0.05, end('steam') + 0.2, 785, 345);
  d.pop(oxStamp, mid('steam', 0.35), end('steam') + 0.2, 785, 575, 0.72);
  d.pop(acG, at('acid') + 0.05, end('acid') + 0.2, 780, 388);
  d.pop(cOx, at('oxygen') + 0.05, end('oxygen') + 0.2, 780, 380);
  d.pop(alP, at('alparadox') + 0.05, end('alparadox') + 0.2, 785, 380);
  d.pop(cUnk, at('unknowns') + 0.05, end('unknowns') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('lattice') && t <= end('lattice') + 0.3) {
      mIons.forEach(m => {
        const dx = Math.sin(t * 7 + m.ph) * 2.2, dy = Math.cos(t * 6 + m.ph) * 2.2;
        tr(m.g, m.ix + dx, m.iy + dy);
      });
      eDots.forEach(e => {
        const u = (t * 0.28 + e.ph) % 1;
        tr(e.g, lerp(-306, 54, u), e.y + Math.sin(t * 5 + e.ph * 12) * 8);
      });
    }
    if (t >= at('ladder') && t <= end('ladder') + 0.3) {
      const prog = P(t, at('ladder') + 0.1, Math.max(2.5, end('ladder') - at('ladder') - 0.8), linear);
      rungEls.forEach((rg, i) => op(rg, clamp(prog * 14 - i * 0.9)));
      const pulse = 0.65 + 0.35 * wave(t, 1.4);
      op(cLine, pulse); op(hLine, pulse);
    }
    if (t >= at('coldwater') && t <= end('coldwater') + 0.3) {
      cwBubs.forEach(b => b.upd(t, 1));
      if (kFlame) tr(kFlame, -218, -58, 0.9 + 0.16 * Math.sin(t * 14));
      if (naBall) attr(naBall, 'cx', Math.sin(t * 5) * 42);
    }
    if (t >= mid('steam', 0.35) && t <= end('steam') + 0.25) {
      oxStamp.set(P(t, mid('steam', 0.35), 0.35, linear));
    }
    if (t >= at('acid') && t <= end('acid') + 0.3) {
      acBubs.forEach(b => b.upd(t, 1));
    }
    if (t >= at('oxygen') && t <= end('oxygen') + 0.3) {
      cOx.step(1 + P(t, at('oxygen') + 0.2, Math.max(2, end('oxygen') - at('oxygen') - 0.5), linear) * 3.5);
    }
    if (t >= at('alparadox') && t <= end('alparadox') + 0.3) {
      attr(shield, 'opacity', 0.85 + 0.15 * wave(t, 1.6));
      drops.forEach(dr => {
        const u = (t * 0.65 + dr.ph) % 1;
        const y = u < 0.5 ? lerp(-148, -110, u * 2) : lerp(-110, -148, (u - 0.5) * 2);
        tr(dr.dg, dr.dx + Math.sin(u * TAU) * 14, y);
      });
    }
    if (t >= at('unknowns') && t <= end('unknowns') + 0.35) {
      cUnk.step(1 + P(t, at('unknowns') + 0.2, Math.max(2, end('unknowns') - at('unknowns') - 0.5), linear) * 3.5);
    }
  };
});
