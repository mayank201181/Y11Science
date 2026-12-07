/* Scene 4: Thermoregulation, kidney nephron & ADH osmoregulation.
   Showpiece 1: Animated Skin Cross-Section Vasodilation vs Vasoconstriction stamping "VESSELS NEVER MOVE!".
   Showpiece 2: Animated Kidney Nephron 3-Stage Pipeline (Ultrafiltration -> PCT 100% Glucose ->
   Loop of Henle & Collecting Duct) + ADH Osmoregulation Negative-Feedback Loop. */
scene('homeostasis', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. 37°C Hypothalamus Thermostat panel ('thermo')
  const thermPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, thermPanel);
  T(thermPanel, 0, -178, 'HOMEOSTASIS — 37 °C ENZYME OPTIMUM', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const thm = thermometer(thermPanel, 210, '#FF6B6B'); tr(thm, -235, 118);
  T(thermPanel, -235, 165, '37 °C Set Point', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Three explanation rows on right of thermometer
  const tRows = [
    [-148, -108, 'Homeostasis', 'Keeps internal environment constant despite outside changes', '#2DD4BF'],
    [-148, -24, 'Hypothalamus', 'Brain thermostat monitoring blood temperature directly', '#FFE45C'],
    [-148, 60, 'Why 37 °C?', 'Too hot: enzymes DENATURE · Too cold: fewer collisions', '#FF6B6B'],
  ];
  tRows.forEach(([x, y, hd, bd, col]) => {
    E('rect', { x, y: y - 34, width: 478, height: 70, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, thermPanel);
    T(thermPanel, x + 16, y - 6, hd, { size: 19, weight: 800, fill: col });
    T(thermPanel, x + 16, y + 20, bd, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
  });

  // 2. SHOWPIECE 1: Skin Arteriole Vasodilation vs Vasoconstriction + "VESSELS NEVER MOVE!"
  const skinPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, skinPanel);
  T(skinPanel, 0, -190, 'SKIN THERMOREGULATION — ARTERIOLES WIDEN OR NARROW', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: TOO HOT (Vasodilation)
  E('rect', { x: -332, y: -158, width: 322, height: 298, rx: 16, fill: 'rgba(239,68,68,0.1)', stroke: '#FF6B6B', 'stroke-width': 3 }, skinPanel);
  T(skinPanel, -171, -126, 'TOO HOT — VASODILATION', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  // Fixed skin surface bar & fixed capillary depth
  E('rect', { x: -312, y: -74, width: 282, height: 18, rx: 6, fill: '#D99B72', stroke: '#9A5B36', 'stroke-width': 2 }, skinPanel);
  T(skinPanel, -171, -60, 'Skin surface (capillaries fixed)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#1E293B' });
  // Flat hairs
  E('line', { x1: -285, y1: -74, x2: -245, y2: -80, stroke: '#CBD5E1', 'stroke-width': 3, 'stroke-linecap': 'round' }, skinPanel);
  E('line', { x1: -100, y1: -74, x2: -60, y2: -80, stroke: '#CBD5E1', 'stroke-width': 3, 'stroke-linecap': 'round' }, skinPanel);
  // Wide arteriole + rushing red blood cells
  E('rect', { x: -292, y: -40, width: 242, height: 48, rx: 22, fill: 'rgba(239,68,68,0.34)', stroke: '#FF6B6B', 'stroke-width': 4.5 }, skinPanel);
  const hotCells = [];
  for (let i = 0; i < 6; i++) hotCells.push(E('ellipse', { rx: 11, ry: 6, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 1.5 }, skinPanel));
  const hotWaves = heatWaves(skinPanel, { n: 3, h: 24, spacing: 26, width: 3.5, color: '#FFE45C' }); tr(hotWaves, -171, -78);
  // Sweat drops evaporating
  const sw1 = E('circle', { cx: -262, cy: -84, r: 5, fill: '#38BDF8' }, skinPanel);
  const sw2 = E('circle', { cx: -86, cy: -84, r: 5, fill: '#38BDF8' }, skinPanel);
  T(skinPanel, -171, 34, 'Arterioles WIDEN → MORE blood flow', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(skinPanel, -171, 60, 'More heat lost by radiation', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(skinPanel, -171, 86, 'Sweat evaporates (latent heat)', { size: 16, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(skinPanel, -171, 112, 'Hairs lie flat', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right box: TOO COLD (Vasoconstriction)
  E('rect', { x: 10, y: -158, width: 322, height: 298, rx: 16, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 3 }, skinPanel);
  T(skinPanel, 171, -126, 'TOO COLD — VASOCONSTRICTION', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 30, y: -74, width: 282, height: 18, rx: 6, fill: '#D99B72', stroke: '#9A5B36', 'stroke-width': 2 }, skinPanel);
  T(skinPanel, 171, -60, 'Skin surface (same vessel depth!)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#1E293B' });
  // Upright hairs trapping air
  [65, 115, 225, 275].forEach(x => E('line', { x1: x, y1: -74, x2: x - 6, y2: -102, stroke: '#CBD5E1', 'stroke-width': 3, 'stroke-linecap': 'round' }, skinPanel));
  // Narrow constricted arteriole + trickle of blood cells
  E('rect', { x: 50, y: -25, width: 242, height: 18, rx: 9, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3.5 }, skinPanel);
  const coldCells = [];
  for (let i = 0; i < 3; i++) coldCells.push(E('ellipse', { rx: 8, ry: 4.5, fill: '#FB7185' }, skinPanel));
  T(skinPanel, 171, 34, 'Arterioles NARROW → LESS blood flow', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(skinPanel, 171, 60, 'Less heat lost to environment', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(skinPanel, 171, 86, 'Shivering generates heat (respiration)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(skinPanel, 171, 112, 'Hairs stand up (traps insulating air)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Red stamp along bottom
  const noMove = sci11Stamp(skinPanel, 'VESSELS NEVER MOVE!', '#EF4444');
  tr(noMove, 0, 182, 0.72);

  // 3. Excretion vs Egestion + Urinary pathway card ('excr')
  const cExcr = sci11Card(d.fg,
    '**Excretion** = removing toxic **metabolic waste** made inside cells\n• **NEVER egestion** (undigested fibre in faeces never entered cells!)\n• **Plants:** O₂ (daylight) & CO₂ via **stomata**\n• **Humans:** Lungs (CO₂, H₂O) · Skin (sweat) · Kidneys (water, **urea**, ions)\n• **Urinary path:** Kidney → **Ureter** → Bladder → **Urethra**',
    { w: 720, size: 22, tab: 'EXCRETION ≠ EGESTION', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 4. SHOWPIECE 2: Kidney Nephron 3-Stage Pipeline ('nephron')
  const nephPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, nephPanel);
  T(nephPanel, 0, -192, 'THE KIDNEY NEPHRON — 180 L FILTRATE → 1.5 L URINE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 1. Glomerulus + Bowman's capsule
  E('circle', { cx: -245, cy: -80, r: 44, fill: 'none', stroke: '#38BDF8', 'stroke-width': 6 }, nephPanel);
  E('circle', { cx: -250, cy: -80, r: 24, fill: 'rgba(251,113,133,0.35)', stroke: '#FB7185', 'stroke-width': 4 }, nephPanel);
  T(nephPanel, -245, -138, '1. Ultrafiltration', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(nephPanel, -245, -12, 'High pressure:\nsmall mols IN', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 19 });
  // 2. PCT
  E('path', { d: 'M-201,-80 Q-145,-122 -95,-80 T-5,-80', fill: 'none', stroke: '#F5B731', 'stroke-width': 8, 'stroke-linecap': 'round' }, nephPanel);
  T(nephPanel, -102, -138, '2. PCT (Glucose)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nephPanel, -102, -16, '100% glucose → blood\n(ACTIVE TRANSPORT)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 19 });
  // 3. Loop of Henle
  E('path', { d: 'M-5,-80 L-5,18 Q28,54 61,18 L61,-80 Q112,-106 160,-80', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, nephPanel);
  T(nephPanel, 30, 74, '3. Loop of Henle', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // 4. Collecting Duct
  E('line', { x1: 160, y1: -102, x2: 160, y2: 52, stroke: '#A78BFA', 'stroke-width': 11, 'stroke-linecap': 'round' }, nephPanel);
  T(nephPanel, 248, -94, '4. Collecting\nDuct (+ ADH)', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD', lh: 21 });
  T(nephPanel, 248, -28, 'Water osmosis →\nurea concentrates!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 20 });
  // Moving filtrate bead
  const fDot = E('circle', { r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, nephPanel);
  // Concentration table strip at bottom (verbatim from bio-coordination.ts!)
  E('rect', { x: -328, y: 102, width: 656, height: 104, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, nephPanel);
  T(nephPanel, 0, 128, 'FLUID CONCENTRATIONS (g/dm³):  Plasma  →  Filtrate  →  Urine', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nephPanel, -214, 160, 'Protein: 70 → 0 → 0', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(nephPanel, 0, 160, 'Glucose: 1.0 → 1.0 → 0', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nephPanel, 214, 160, 'Urea: 0.3 → 0.3 → 20.0', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(nephPanel, 0, 190, 'Proteins stay in blood · 100% glucose active-transported · Water osmosis concentrates urea!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. ADH Osmoregulation Negative-Feedback card ('adh')
  const adhCard = sci11Compare(d.fg,
    { title: 'DEHYDRATED (LOW H₂O)', col: SCI11.gold, body: '1. Hypothalamus → **Pituitary gland**\n2. Secretes **MORE ADH**\n3. **Collecting duct MORE permeable**\n4. More water reabsorbed by **osmosis**\n5. **Small, concentrated urine**' },
    { title: 'HYDRATED (HIGH H₂O)', col: SCI11.sky, body: '1. Hypothalamus → **Pituitary gland**\n2. Secretes **LESS ADH**\n3. **Collecting duct LESS permeable**\n4. Less water reabsorbed\n5. **Large, dilute urine**' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hotcold') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('excr') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('nephron') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('adh') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(thermPanel, at('thermo') + 0.05, end('thermo') + 0.2, 780, 385);
  d.pop(skinPanel, at('hotcold') + 0.05, end('hotcold') + 0.2, 780, 385);
  d.pop(cExcr, at('excr') + 0.05, end('excr') + 0.2, 780, 380);
  d.pop(nephPanel, at('nephron') + 0.05, end('nephron') + 0.2, 780, 385);
  d.pop(adhCard, at('adh') + 0.06, end('adh') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('thermo') && t <= end('thermo') + 0.3) {
      thm.set(0.55 + 0.12 * Math.sin(t * 2.2));
    }
    if (t >= at('hotcold') && t <= end('hotcold') + 0.3) {
      hotWaves.upd(t);
      hotCells.forEach((c, i) => {
        const u = (t * 0.7 + i / 6) % 1;
        tr(c, lerp(-276, -66, u), -16 + ((i % 2) ? 9 : -9));
      });
      coldCells.forEach((c, i) => {
        const u = (t * 0.25 + i / 3) % 1;
        tr(c, lerp(66, 276, u), -16);
      });
      const ev = (t * 0.8) % 1;
      attr(sw1, 'cy', -78 - ev * 20); op(sw1, 1 - ev);
      attr(sw2, 'cy', -78 - ((ev + 0.5) % 1) * 20); op(sw2, 1 - ((ev + 0.5) % 1));
      noMove.set(P(t, mid('hotcold', 0.28), 0.35, linear));
    }
    if (t >= at('nephron') && t <= end('nephron') + 0.3) {
      const p = (t * 0.35) % 1;
      let fx, fy;
      if (p < 0.35) { const u = p / 0.35; fx = lerp(-201, -5, u); fy = -80 - Math.sin(u * Math.PI * 2) * 20; }
      else if (p < 0.72) { const u = (p - 0.35) / 0.37; fx = lerp(-5, 160, u); fy = u < 0.5 ? lerp(-80, 34, u * 2) : lerp(34, -80, (u - 0.5) * 2); }
      else { const u = (p - 0.72) / 0.28; fx = 160; fy = lerp(-80, 50, u); }
      attr(fDot, 'cx', fx); attr(fDot, 'cy', fy);
    }
  };
});
