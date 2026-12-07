/* Scene 2: Displacement reactions & ionic redox.
   SHOWPIECE 2A: Animated Displacement Test Tube (Zn + CuSO4 -> ZnSO4 + Cu) — blue liquid fades to colourless,
   reddish-brown copper coats the zinc strip, thermometer rises, spectator SO4^2- cancels, and 2e- visibly jump
   from Zn to Cu2+ with OIL RIG badges!
   SHOWPIECE 2B: Blazing Thermite Reaction (2Al + Fe2O3 -> Al2O3 + 2Fe) highlighting Fe2O3 as oxidising agent! */
scene('displacement', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. General Displacement Rule Card ('rule')
  const cRule = sci11Card(d.fg,
    '**DISPLACEMENT RULE**\nMore reactive metal  +  less reactive metal’s compound\n→  less reactive metal  +  more reactive metal’s compound\nWorks with **salt solutions** OR **solid oxides**!',
    { w: 710, size: 24, tab: 'DISPLACEMENT', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE 2A: Animated Zn + CuSO4 Displacement Test Tube ('zncu' + 'ionic' + 'redox')
  const dpG = G(d.fg);
  E('rect', { x: -356, y: -240, width: 712, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, dpG);
  const dpHead = T(dpG, 0, -200, 'DISPLACEMENT:  Zn(s) + CuSO₄(aq)  →  ZnSO₄(aq) + Cu(s)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Large Test Tube + Zinc strip + Copper deposit + Thermometer
  const tube = testTube(dpG, 118, 260, { level: 0.72, liquid: '#2563EB', opacity: 0.72 });
  tr(tube, -218, -22);
  // Zinc metal strip dipped inside
  E('rect', { x: -232, y: -116, width: 28, height: 196, rx: 5, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2.5 }, dpG);
  T(dpG, -218, -134, 'Zn strip', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // Growing reddish-brown copper coating on lower submerged part of zinc strip
  const cuCoat = E('rect', { x: -235, y: -38, width: 34, height: 122, rx: 6, fill: '#C2410C', stroke: '#FDBA74', 'stroke-width': 2.5, opacity: 0 }, dpG);
  const cuLabel = T(dpG, -220, 132, 'Red-brown Cu deposit', { size: 14, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  // Thermometer next to tube
  const therm = thermometer(dpG, 152, '#EF4444'); tr(therm, -112, 82);
  T(dpG, -112, -88, 'Temp ↑', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right half sub-panels that switch cleanly across 'zncu' -> 'ionic' -> 'redox'
  // Sub-panel A: Observations ('zncu')
  const obsP = G(dpG);
  const obsRows = [
    [-112, '1. SOLUTION COLOUR', 'Blue Cu²⁺ fades to **colourless** (Zn²⁺)', '#38BDF8'],
    [-18, '2. SOLID DEPOSIT', '**Reddish-brown copper** coats zinc strip', '#FDBA74'],
    [76, '3. ENERGY CHANGE', 'Exothermic — **temperature rises**!', '#FB7185'],
  ];
  obsRows.forEach(([y, hd, bd, col]) => {
    E('rect', { x: -58, y: y - 34, width: 394, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.4 }, obsP);
    T(obsP, -36, y - 4, hd, { size: 16, weight: 800, fill: col });
    T(obsP, -36, y + 26, bd, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  });

  // Sub-panel B: Spectator Cancellation & Ionic Equation ('ionic')
  const ionP = G(dpG);
  E('rect', { x: -58, y: -146, width: 394, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2.2 }, ionP);
  T(ionP, 139, -112, 'SPECTATOR IONS CANCEL (SO₄²⁻)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(ionP, -40, -68, 'Zn + Cu²⁺ +', { size: 16, weight: 800, fill: '#F8FAFC' });
  T(ionP, 78, -68, 'SO₄²⁻', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ionP, 146, -68, '→  Zn²⁺ +', { size: 16, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(ionP, 226, -68, 'SO₄²⁻', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ionP, 260, -68, '+ Cu', { size: 16, weight: 800, fill: '#F8FAFC' });
  const str1 = strike(ionP, 50, -73, 106, '#EF4444');
  const str2 = strike(ionP, 198, -73, 254, '#EF4444');
  E('rect', { x: -58, y: -10, width: 394, height: 122, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, ionP);
  T(ionP, 139, 26, 'IONIC EQUATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ionP, 139, 70, 'Zn(s) + Cu²⁺(aq)  →  Zn²⁺(aq) + Cu(s)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ionP, 139, 98, 'Atoms balanced · Charge +2 both sides ✓', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Sub-panel C: Animated 2e- Electron Jump + OIL RIG ('redox')
  const redP = G(dpG);
  E('rect', { x: -58, y: -152, width: 394, height: 132, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#FFE45C', 'stroke-width': 2.6 }, redP);
  // Zn donor circle -> Cu2+ acceptor circle
  E('circle', { cx: 22, cy: -86, r: 30, fill: ball('#94A3B8', '#475569'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, redP);
  T(redP, 22, -80, 'Zn', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: 256, cy: -86, r: 30, fill: ball('#38BDF8', '#1D4ED8'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, redP);
  T(redP, 256, -80, 'Cu²⁺', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('path', { d: 'M56,-98 Q139,-146 222,-98', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, redP);
  const eFly = G(redP);
  E('circle', { r: 15, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2 }, eFly);
  T(eFly, 0, 5, '2e⁻', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(redP, 139, -40, 'OIL RIG: Loss = Oxidation · Gain = Reduction', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -58, y: -4, width: 394, height: 64, rx: 12, fill: 'rgba(251,113,133,0.14)', stroke: '#FB7185', 'stroke-width': 2.4 }, redP);
  T(redP, 139, 22, 'Zn → Zn²⁺ + 2e⁻   (**OXIDISED**)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB7185' });
  T(redP, 139, 48, 'Donates e⁻ → Zn is the **reducing agent**', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -58, y: 72, width: 394, height: 64, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.4 }, redP);
  T(redP, 139, 98, 'Cu²⁺ + 2e⁻ → Cu   (**REDUCED**)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(redP, 139, 124, 'Accepts e⁻ → Cu²⁺ is the **oxidising agent**', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // Bottom equation strip inside dpG
  E('rect', { x: -334, y: 160, width: 668, height: 58, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.2 }, dpG);
  const dpFoot = T(dpG, 0, 196, 'Zn is above Cu in the reactivity series → spontaneous electron transfer!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E0F2FE' });

  // 3. Iron vs Copper Reverse Test ('fecu')
  const feCmp = sci11Compare(d.fg,
    { title: '✓  Fe + CuSO₄(aq)', col: SCI11.good, body: 'Fe sits **above** Cu → reacts!\n• **Fe + CuSO₄ → FeSO₄ + Cu**\n• Blue fades to **pale green** (Fe²⁺)\n• Reddish-brown Cu coats iron' },
    { title: '✗  Cu + FeSO₄(aq)', col: SCI11.bad, body: 'Cu sits **below** Fe!\n• Copper CANNOT displace iron\n• **NO REACTION OCCURS**\n• Solution stays pale green' },
    { w: 720 });

  // 4. SHOWPIECE 2B: Blazing Thermite Reaction ('thermite')
  const thG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F97316', 'stroke-width': 4 }, thG);
  T(thG, 0, -190, 'OXIDE DISPLACEMENT — THE THERMITE REACTION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const thGlow = E('ellipse', { cx: -175, cy: -38, rx: 122, ry: 95, fill: glow('#FF8A3D'), opacity: 0.7 }, thG);
  // Crucible + glowing molten iron pour
  E('path', { d: 'M-255,-95 L-232,20 L-118,20 L-95,-95 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3.5 }, thG);
  T(thG, -175, -52, 'Al + Fe₂O₃', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const thSparks = [[-220, -120], [-185, -142], [-145, -135], [-115, -112]].map(([sx, sy], i) => {
    const sp = spark(thG, 14, { color: i % 2 ? '#FFE45C' : '#FB923C' });
    tr(sp, sx, sy);
    return { sp, sx, sy, ph: i * 0.25 };
  });
  const ironStream = E('rect', { x: -183, y: 20, width: 16, height: 84, rx: 6, fill: '#FB923C', stroke: '#FDE047', 'stroke-width': 2 }, thG);
  E('ellipse', { cx: -175, cy: 108, rx: 58, ry: 16, fill: '#F97316', stroke: '#FDE047', 'stroke-width': 2.5 }, thG);
  T(thG, -175, 113, 'Molten Fe(l)', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Right-side thermite redox breakdown
  E('rect', { x: -30, y: -146, width: 356, height: 74, rx: 14, fill: 'rgba(249,115,22,0.16)', stroke: '#FB923C', 'stroke-width': 2.8 }, thG);
  T(thG, 148, -101, '2Al(s) + Fe₂O₃(s) → Al₂O₃(s) + 2Fe(l)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -30, y: -54, width: 356, height: 80, rx: 14, fill: 'rgba(251,113,133,0.14)', stroke: '#FB7185', 'stroke-width': 2.4 }, thG);
  T(thG, 148, -22, 'Al GAINS oxygen → **OXIDISED**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB7185' });
  T(thG, 148, 8, 'Al sits above Fe · **Reducing agent**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -30, y: 44, width: 356, height: 86, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.8 }, thG);
  T(thG, 148, 76, 'Fe₂O₃ LOSES oxygen → **REDUCED**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(thG, 148, 108, 'Gives O / Fe³⁺ gains e⁻ → **OXIDISING AGENT**!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  T(thG, 0, 178, 'EXAM TRAP: **Fe₂O₃** is the **oxidising agent** because it oxidises Al!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // 5. Carbon Link to Extraction ('extractlink')
  const cLink = sci11Steps(d.fg, 'LINKING DISPLACEMENT TO EXTRACTION VIA CARBON (C)', [
    ['ABOVE C', '**K–Al** → stable oxides → **ELECTROLYSIS**'],
    ['BELOW C', '**Zn, Fe** → reduced by **C / CO** in furnace'],
    ['BOTTOM', '**Cu, Ag, Au** → often found **NATIVE**!'],
  ], { w: 716, stroke: SCI11.violet });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('zncu') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('ionic') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('redox') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fecu') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('thermite') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('extractlink') - 0.05, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } });

  d.pop(cRule, at('rule') + 0.05, end('rule') + 0.2, 780, 365);
  d.pop(dpG, at('zncu') + 0.05, end('redox') + 0.2, 780, 388);
  d.pop(feCmp, at('fecu') + 0.05, end('fecu') + 0.2, 785, 375);
  d.pop(thG, at('thermite') + 0.05, end('thermite') + 0.2, 780, 388);
  d.pop(cLink, at('extractlink') + 0.05, end('extractlink') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('zncu') && t <= end('redox') + 0.3) {
      const inIon = t >= at('ionic') - 0.05 && t < at('redox') - 0.05;
      const inRed = t >= at('redox') - 0.05;
      const fadeP = P(t, at('zncu') + 0.4, Math.max(2.5, end('zncu') - at('zncu') - 0.5));
      // Smoothly transition solution from blue (#2563EB) to pale/colourless (#CBD5E1)
      const r = Math.round(lerp(37, 203, fadeP)), g = Math.round(lerp(99, 213, fadeP)), b = Math.round(lerp(235, 225, fadeP));
      tube.set(0.72, `rgb(${r},${g},${b})`);
      attr(tube.liquid, 'opacity', lerp(0.76, 0.22, fadeP));
      op(cuCoat, fadeP);
      op(cuLabel, clamp(fadeP * 1.5));
      therm.set(lerp(0.28, 0.78, fadeP));

      op(obsP, !inIon && !inRed ? 1 : 0);
      op(ionP, inIon ? 1 : 0);
      op(redP, inRed ? 1 : 0);

      if (inIon) {
        const sp = P(t, mid('ionic', 0.25), 0.55);
        str1.set(sp); str2.set(sp);
      } else { str1.set(0); str2.set(0); }

      if (inRed) {
        const u = (t * 0.55) % 1;
        const ex = lerp(52, 226, u), ey = -96 - Math.sin(u * Math.PI) * 44;
        tr(eFly, ex, ey);
      }

      setText(dpHead, inRed
        ? 'REDOX HALF-EQUATIONS — OIL RIG ELECTRON TRANSFER'
        : (inIon ? 'CANCEL SPECTATOR IONS (SO₄²⁻) → IONIC EQUATION'
                 : 'DISPLACEMENT:  Zn(s) + CuSO₄(aq)  →  ZnSO₄(aq) + Cu(s)'));
      setText(dpFoot, inRed
        ? 'More reactive metal = better reducing agent (loses e⁻ most readily)!'
        : (inIon ? 'Spectator ions appear unchanged on both sides → remove them cleanly!'
                 : 'Blue Cu²⁺ fades to colourless Zn²⁺ · Reddish-brown Cu coats Zn!'));
    }
    if (t >= at('thermite') && t <= end('thermite') + 0.3) {
      tr(thGlow, -175, -38, 0.92 + 0.14 * wave(t, 0.9));
      thSparks.forEach(s => {
        const k = 0.65 + 0.5 * wave(t, 0.7, s.ph);
        tr(s.sp, s.sx + Math.sin(t * 9 + s.ph * 8) * 6, s.sy - wave(t, 0.9, s.ph) * 14, k);
      });
      attr(ironStream, 'opacity', 0.78 + 0.22 * wave(t, 0.6));
    }
    if (t >= at('extractlink') && t <= end('extractlink') + 0.35) {
      cLink.step(1 + P(t, at('extractlink') + 0.2, Math.max(1.8, end('extractlink') - at('extractlink') - 0.5), linear) * 2.5);
    }
  };
});
