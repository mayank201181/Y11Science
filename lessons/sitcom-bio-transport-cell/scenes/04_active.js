/* Scene 4: Active transport & the 3-lane clash.
   Active transport definition; Bespoke Animated Carrier Protein Pump powered by mitochondrion ATP sparks;
   Cyanide / No-O2 Respiratory Inhibitor Test (freezes active transport while passive diffusion keeps going);
   Three IGCSE Biological Examples (Root Hair Ions, Small Intestine Glucose, Kidney Nephron Reabsorption);
   Bespoke Animated 3-Lane Membrane Showdown (Diffusion vs Osmosis vs Active Transport). */
scene('active', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Definition card ('def')
  const cDef = sci11Card(d.fg,
    '**ACTIVE TRANSPORT — EXACT DEFINITION**\nMovement of molecules or ions across a cell membrane **AGAINST** their concentration gradient (**LOW → HIGH**), using **energy from respiration**.',
    { w: 710, size: 27, tab: 'UPHILL MOVEMENT', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 2. Bespoke Animated Carrier Protein Pump + Cyanide Inhibitor Switch ('pump' + 'inhib')
  const gPump = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gPump);
  const pumpHead = T(gPump, 0, -184, 'CARRIER PROTEIN PUMP — POWERED BY ATP FROM RESPIRATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left (LOW) & Right (HIGH) regions
  E('rect', { x: -322, y: -146, width: 280, height: 245, rx: 14, fill: 'rgba(148,163,184,0.08)', stroke: '#64748B', 'stroke-width': 2.5 }, gPump);
  E('rect', { x: 42, y: -146, width: 280, height: 245, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, gPump);
  T(gPump, -182, -118, 'LOW concentration (outside)', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(gPump, 182, -118, 'HIGH concentration (inside)', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Membrane bilayer columns above & below carrier protein
  E('rect', { x: -34, y: -146, width: 68, height: 82, rx: 10, fill: '#334155', stroke: '#F5B731', 'stroke-width': 3 }, gPump);
  E('rect', { x: -34, y: 18, width: 68, height: 81, rx: 10, fill: '#334155', stroke: '#F5B731', 'stroke-width': 3 }, gPump);
  // Animated shape-changing Carrier Protein gate (2 jaws tilting open left vs right)
  const jawTop = E('path', { d: 'M-44,-56 Q0,-40 44,-56 L44,-26 Q0,-18 -44,-26 Z', fill: '#14B8A6', stroke: '#99F6E4', 'stroke-width': 3 }, gPump);
  const jawBot = E('path', { d: 'M-44,12 Q0,-4 44,12 L44,-14 Q0,-22 -44,-14 Z', fill: '#14B8A6', stroke: '#99F6E4', 'stroke-width': 3 }, gPump);
  // Static ions: few on left, crowded on right
  [[-260, -45], [-210, 35]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 10, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, gPump));
  [[115, -72], [175, -52], [240, -68], [140, -10], [210, 8], [268, -14], [118, 48], [188, 56], [255, 46]].forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 10, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, gPump);
  });
  // Active cargo ion riding through carrier protein
  const cargo = G(gPump);
  E('circle', { r: 13, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cargo);
  T(cargo, 0, 5, 'NO₃⁻', { size: 9, weight: 800, anchor: 'middle', fill: '#0C1826' });
  // Mitochondrion + ATP spark below membrane on inside
  const pMito = mitochondrion(gPump, 114, 50, { glow: true, folds: 5 }); tr(pMito, 215, 146);
  const atp1 = spark(gPump, 18, { color: '#FFE45C', seed: 2 });
  const atpLbl = T(gPump, 96, 152, 'ATP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Passive diffusion bypass lane (visible on 'inhib' to prove diffusion is unaffected!)
  const inhibG = G(gPump);
  const stopStamp = chip(inhibG, 'CYANIDE / NO O₂ → PUMP SLOWS!', { size: 18, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FCA5A5' });
  tr(stopStamp, -125, 146);
  const diffDot = E('circle', { r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, inhibG);
  T(inhibG, 0, -90, 'Passive diffusion → STILL FLOWS!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const pumpFoot = T(gPump, 0, 198, '', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. Biological Examples 1 & 2: Root Hair + Small Intestine ('roots')
  const gRoots = sci11Compare(d.fg,
    { title: '1. ROOT HAIR CELLS', col: '#56D69B',
      body: 'Soil water has **lower** mineral ion concentration (**nitrate, potassium**) than cytoplasm.\n\n**Active transport** pumps ions **uphill** into root hair cells for growth & protein synthesis!' },
    { title: '2. SMALL INTESTINE', col: '#38BDF8',
      body: 'Late in digestion, gut lumen **glucose** falls below cell concentration.\n\nDense **mitochondria** (ATP) + folded **microvilli** (huge SA) pump remaining glucose into blood!' },
    { w: 720 });

  // 4. Biological Example 3: Kidney Nephron Tubule ('kidney')
  const cKidney = sci11Card(d.fg,
    '**3. KIDNEY NEPHRON TUBULE CELLS**\n• Filtered glucose enters the kidney tubule.\n• As filtrate concentration falls below tubule cells, **active transport** reabsorbs ALL remaining glucose back into the blood.\n• Result: healthy urine contains **ZERO glucose**!',
    { w: 710, size: 25, tab: 'EXAMPLE 3 · KIDNEY', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 5. Bespoke Animated 3-Lane Membrane Showdown ('lanes')
  const gLanes = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gLanes);
  T(gLanes, 0, -190, 'THREE-LANE TRANSPORT SHOWDOWN ACROSS THE MEMBRANE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const laneSpecs = [
    ['DIFFUSION', '#38BDF8', -108, 'Any particles · HIGH → LOW', 'PASSIVE · 0 ATP'],
    ['OSMOSIS', '#56D69B', 8, 'Water ONLY · HIGH → LOW WP', 'PASSIVE · 0 ATP'],
    ['ACTIVE TRANSPORT', '#F5B731', 124, 'Ions/sugars · LOW → HIGH', 'CARRIER + ATP!'],
  ];
  const laneDots = [];
  laneSpecs.forEach(([title, col, cy, midTxt, badgeTxt], idx) => {
    E('rect', { x: -330, y: cy - 48, width: 660, height: 96, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, gLanes);
    // Vertical membrane divider in dedicated clear animation channel at x = 66
    E('line', { x1: 66, y1: cy - 46, x2: 66, y2: cy + 46, stroke: '#94A3B8', 'stroke-width': 4, 'stroke-dasharray': idx === 1 ? '6 5' : (idx === 0 ? '4 6' : '') }, gLanes);
    T(gLanes, -312, cy - 12, title, { size: 21, weight: 800, fill: col });
    T(gLanes, -312, cy + 20, midTxt, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
    const b = chip(gLanes, badgeTxt, { size: 16, w: 172, fill: idx === 2 ? '#78350F' : '#14532D', stroke: col, sw: 2.5, color: '#FFFFFF' });
    tr(b, 232, cy);
    // Moving dot across membrane in each lane (x: 18 -> 114)
    const dot = E('circle', { r: 9, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, gLanes);
    laneDots.push({ el: dot, cy, idx });
  });
  const laneAtp = spark(gLanes, 14, { color: '#FFE45C', seed: 9 }); tr(laneAtp, 66, 124);
  T(gLanes, 0, 198, 'Only **ACTIVE TRANSPORT** needs carrier proteins & **ATP from respiration**!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pump') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('inhib') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('roots') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('kidney') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lanes') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(cDef, at('def') + 0.05, end('def') + 0.2, 775, 370);
  d.pop(gPump, at('pump') + 0.05, end('inhib') + 0.2, 780, 385);
  d.pop(gRoots, at('roots') + 0.05, end('roots') + 0.2, 780, 380);
  d.pop(cKidney, at('kidney') + 0.06, end('kidney') + 0.2, 780, 375);
  d.pop(gLanes, at('lanes') + 0.05, end('lanes') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('pump') && t <= end('inhib') + 0.3) {
      const onInhib = t >= at('inhib') - 0.05;
      pMito.upd(t);
      op(inhibG, onInhib ? 1 : 0);
      op(atp1, onInhib ? 0.1 : 1);
      op(atpLbl, onInhib ? 0.25 : 1);
      if (!onInhib) {
        const f = (t * 0.45) % 1;
        tr(cargo, lerp(-140, 120, ease(f)), -20);
        const tilt = Math.sin(f * TAU) * 10;
        jawTop.setAttribute('transform', `rotate(${tilt.toFixed(1)} 0 -36)`);
        jawBot.setAttribute('transform', `rotate(${(-tilt).toFixed(1)} 0 0)`);
        tr(atp1, lerp(130, 12, f), lerp(142, 22, f));
        atp1.upd(t);
        setText(pumpHead, 'CARRIER PROTEIN PUMP — POWERED BY ATP FROM RESPIRATION');
        setText(pumpFoot, 'Cargo binds LOW side → ATP flips carrier → releases on HIGH side!');
      } else {
        tr(cargo, -95, -20);
        jawTop.setAttribute('transform', '');
        jawBot.setAttribute('transform', '');
        const df = (t * 0.6) % 1;
        attr(diffDot, 'cx', lerp(120, -120, df));
        attr(diffDot, 'cy', -72);
        setText(pumpHead, 'RESPIRATORY INHIBITOR TEST (CYANIDE / NO O₂)');
        setText(pumpFoot, 'Less ATP → active transport SLOWS or stops · Diffusion continues!');
      }
    }
    if (t >= at('lanes') && t <= end('lanes') + 0.3) {
      laneAtp.upd(t);
      laneDots.forEach(d_ => {
        const f = ((t * 0.55 + d_.idx * 0.3) % 1);
        const x = d_.idx === 2 ? lerp(18, 114, ease(f)) : lerp(18, 114, f);
        attr(d_.el, 'cx', x);
        attr(d_.el, 'cy', d_.cy);
      });
    }
  };
});
