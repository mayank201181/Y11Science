/* Scene 3: Bespoke 3-Way Equation Comparator stamping RESPIRATION != BREATHING!
   (Aerobic in Mitochondria vs Human Muscle Anaerobic vs Yeast Fermentation),
   5 Essential ATP Jobs Hub, Oxygen-Debt Repayment Flow, and Oil-Sealed vs Open Yeast Tube Test. */
scene('respiration', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE: 3-Way Equation Comparator ('notbreath' + 'aerobic' + 'humanan' + 'yeast')
  const eqG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, eqG);
  const eqTitle = T(eqG, 0, -196, '3-WAY RESPIRATION EQUATION COMPARATOR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const colSpecs = [
    {
      cx: -228, col: '#56D69B', bg: 'rgba(20,83,45,0.34)', title: 'AEROBIC',
      sub: 'Mitochondria (cristae)', o2: 'O₂: YES (complete)',
      eq1: 'glucose + oxygen →', eq2: 'CO₂ + water', sym: 'C₆H₁₂O₆ + 6O₂ →\n6CO₂ + 6H₂O',
      en: 'HIGH (~2,870 kJ/mol)',
    },
    {
      cx: 0, col: '#FB7185', bg: 'rgba(136,19,55,0.34)', title: 'HUMAN ANAEROBIC',
      sub: 'Muscle cytoplasm', o2: 'O₂: NO (partial)',
      eq1: 'glucose →', eq2: 'LACTIC ACID', sym: 'NO CO₂ · NO H₂O!\nCauses fatigue/burn',
      en: 'LOW energy yield',
    },
    {
      cx: 228, col: '#C4B5FD', bg: 'rgba(76,29,149,0.34)', title: 'YEAST FERMENT.',
      sub: 'Yeast cytoplasm', o2: 'O₂: NO (partial)',
      eq1: 'glucose →', eq2: 'ethanol + CO₂', sym: 'C₆H₁₂O₆ →\n2C₂H₅OH + 2CO₂',
      en: 'LOW · Brew/Bake/Fuel',
    },
  ];
  const eqCols = colSpecs.map(c => {
    const cg = G(eqG);
    E('rect', { x: c.cx - 104, y: -158, width: 208, height: 314, rx: 16, fill: c.bg, stroke: c.col, 'stroke-width': 3 }, cg);
    T(cg, c.cx, -124, c.title, { size: 17.5, weight: 800, anchor: 'middle', fill: c.col });
    T(cg, c.cx, -98, c.sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('rect', { x: c.cx - 88, y: -82, width: 176, height: 30, rx: 8, fill: 'rgba(15,23,42,0.75)' }, cg);
    T(cg, c.cx, -61, c.o2, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(cg, c.cx, -24, c.eq1, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(cg, c.cx, 2, c.eq2, { size: 17, weight: 800, anchor: 'middle', fill: c.col, font: FB });
    T(cg, c.cx, 44, c.sym, { size: 15, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB, lh: 21 });
    E('rect', { x: c.cx - 90, y: 108, width: 180, height: 34, rx: 8, fill: 'rgba(15,23,42,0.85)', stroke: c.col, 'stroke-width': 1.5 }, cg);
    T(cg, c.cx, 130, c.en, { size: 13.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return cg;
  });
  // Bottom rule banner inside comparator
  E('rect', { x: -332, y: 168, width: 664, height: 50, rx: 12, fill: 'rgba(153,27,27,0.45)', stroke: '#FFE45C', 'stroke-width': 2.5 }, eqG);
  const eqFoot = T(eqG, 0, 199, 'EXOTHERMIC REACTION: RELEASES energy as ATP + heat — NEVER "creates" energy!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Slamming stamp over comparator during 'notbreath'
  const nbStamp = sci11Stamp(eqG, 'RESPIRATION ≠ BREATHING!', '#EF4444');
  tr(nbStamp, 0, -4, 0.92);

  // 2. Five Essential ATP Energy Uses Hub ('uses')
  const useG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, useG);
  T(useG, 0, -194, 'FIVE CELL JOBS POWERED BY RELEASED ATP ENERGY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const atpHub = G(useG); tr(atpHub, 0, 14);
  E('circle', { r: 62, fill: ball('#F59E0B', '#92400E'), stroke: '#FFE45C', 'stroke-width': 4 }, atpHub);
  const hubBolt = bolt(atpHub, 0.56); tr(hubBolt, 0, -12, 0.56);
  T(atpHub, 0, 38, 'ATP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFF7E8' });
  const jobs = [
    [-226, -96, '#38BDF8', '1. MUSCLE CONTRACTION', 'Powers body movement'],
    [226,  -96, '#56D69B', '2. ACTIVE TRANSPORT', 'Pumps against gradient'],
    [-236, 48,  '#C4B5FD', '3. PROTEIN SYNTHESIS', 'Builds enzymes & tissue'],
    [236,  48,  '#F5B731', '4. CELL DIVISION', 'Growth & tissue repair'],
    [0,    168, '#FB7185', '5. BODY TEMPERATURE', 'Keeps mammals warm (~37 °C)'],
  ];
  const jobEls = jobs.map(([x, y, col, hdr, desc]) => {
    const jg = G(useG);
    E('rect', { x: x - 112, y: y - 42, width: 224, height: 84, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, jg);
    T(jg, x, y - 8, hdr, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(jg, x, y + 20, desc, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return jg;
  });

  // 3. Oxygen Debt Repayment Diagram ('debt')
  const debtG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, debtG);
  T(debtG, 0, -194, 'OXYGEN DEBT — REPAYING ANAEROBIC SPRINTING', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dBoxes = [
    [-234, -46, '#FB7185', 'SPRINT MUSCLES', 'Low O₂ → anaerobic\nLactic acid builds up\n(fatigue + leg burn)'],
    [0,    -46, '#38BDF8', 'POST-EXERCISE', 'Fast deep breathing &\nhigh heart rate keep\ndelivering extra O₂'],
    [234,  -46, '#56D69B', 'LIVER + O₂', 'Extra O₂ oxidises\nlactic acid or converts\nit back to glucose!'],
  ];
  dBoxes.forEach(([cx, cy, col, hdr, txt]) => {
    E('rect', { x: cx - 102, y: cy - 84, width: 204, height: 176, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, debtG);
    T(debtG, cx, cy - 46, hdr, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(debtG, cx, cy - 4, txt, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
  });
  arrow(debtG, -128, -46, -106, -46, { color: '#FFE45C', width: 4, head: 11 });
  arrow(debtG, 106, -46, 128, -46, { color: '#FFE45C', width: 4, head: 11 });
  E('rect', { x: -326, y: 84, width: 652, height: 120, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F5B731', 'stroke-width': 2.5 }, debtG);
  T(debtG, 0, 118, '**OXYGEN DEBT (EPOC):** Extra O₂ needed after exercise to remove lactic acid!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(debtG, 0, 152, 'Aerobic oxidises glucose COMPLETELY → far higher ATP yield per glucose!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(debtG, 0, 182, 'Anaerobic leaves energy locked inside lactic acid (or ethanol in yeast).', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Oil-Sealed vs Open Yeast Tube Comparison ('oiltest')
  const oilG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, oilG);
  T(oilG, 0, -194, 'YEAST + GLUCOSE LAB TEST: SEALED vs OPEN TUBE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ttA = testTube(oilG, 68, 210, { level: 0.62, liquid: '#A78BFA', opacity: 0.72 }); tr(ttA, -172, -10);
  // Oil layer on Tube A
  E('rect', { x: -204, y: -44, width: 64, height: 14, rx: 3, fill: '#F5B731', stroke: '#FEF3C7', 'stroke-width': 1.5 }, oilG);
  const bubYA = bubbles(oilG, -196, -24, 48, 108, { n: 6, r: 5, speed: 0.4, seed: 5 });
  T(oilG, -172, -142, 'TUBE A: OIL LAYER', { size: 18, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(oilG, -172, 122, 'No air → Anaerobic fermentation', { size: 15.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });
  const c2A = chip(oilG, '2 CO₂ per glucose', { size: 16.5, fill: '#4C1D95', stroke: '#C4B5FD', sw: 2, color: '#EDE9FE' }); tr(c2A, -172, 162);

  const ttB = testTube(oilG, 68, 210, { level: 0.62, liquid: '#34D399', opacity: 0.72 }); tr(ttB, 172, -10);
  const bubYB = bubbles(oilG, 148, -24, 48, 108, { n: 12, r: 5.5, speed: 0.75, seed: 12 });
  T(oilG, 172, -142, 'TUBE B: OPEN TO AIR', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(oilG, 172, 122, 'O₂ present → Aerobic respiration', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  const c2B = chip(oilG, '6 CO₂ per glucose (3×!)', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#BBF7D0' }); tr(c2B, 172, 162);

  T(oilG, 0, 212, 'Both release CO₂ — via different chemical pathways!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('aerobic') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('uses') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('humanan') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('debt') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('yeast') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('oiltest') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('notbreath') + 0.12, 8);
  d.pop(eqG, at('notbreath') + 0.05, end('aerobic') + 0.2, 785, 385);
  d.pop(useG, at('uses') + 0.05, end('uses') + 0.2, 785, 385);
  d.pop(debtG, at('debt') + 0.05, end('debt') + 0.2, 785, 385);
  d.pop(oilG, at('oiltest') + 0.05, end('oiltest') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    // Keep eqG popped cleanly during humanan and yeast too (override d.pop after end('aerobic'))
    const inNot = t >= at('notbreath') - 0.02 && t < at('aerobic') - 0.05;
    const inAer = t >= at('aerobic') - 0.05 && t < at('uses') - 0.05;
    const inHum = t >= at('humanan') - 0.05 && t < at('debt') - 0.05;
    const inYea = t >= at('yeast') - 0.05 && t < at('oiltest') - 0.05;
    if (inHum) sci11Pop(eqG, t, at('humanan') + 0.05, 785, 385);
    else if (inYea) sci11Pop(eqG, t, at('yeast') + 0.05, 785, 385);
    else if (!inNot && !inAer) op(eqG, 0);

    if (inNot || inAer || inHum || inYea) {
      if (inNot) {
        eqCols.forEach(c => op(c, 0.3));
        nbStamp.set(P(t, at('notbreath') + 0.12, 0.35, linear));
        setText(eqTitle, 'EXOTHERMIC CELL REACTION — RELEASES ENERGY!');
        setText(eqFoot, 'NEVER write "creates" or "makes" energy — write RELEASES energy (ATP + heat)!');
      } else if (inAer) {
        op(nbStamp, 0);
        op(eqCols[0], 1); op(eqCols[1], 0.32); op(eqCols[2], 0.32);
        setText(eqTitle, '1. AEROBIC RESPIRATION — COMPLETE OXIDATION');
        setText(eqFoot, 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O · Mitochondria cristae · ~2,870 kJ/mol!');
      } else if (inHum) {
        op(nbStamp, 0);
        op(eqCols[0], 0.32); op(eqCols[1], 1); op(eqCols[2], 0.32);
        setText(eqTitle, '2. HUMAN MUSCLE ANAEROBIC RESPIRATION');
        setText(eqFoot, 'Partial breakdown in cytoplasm: glucose → LACTIC ACID (NO CO₂ · low ATP!)');
      } else if (inYea) {
        op(nbStamp, 0);
        op(eqCols[0], 0.32); op(eqCols[1], 0.32); op(eqCols[2], 1);
        setText(eqTitle, '3. YEAST ANAEROBIC FERMENTATION');
        setText(eqFoot, 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ · Powers brewing, baking (dough rises) & biofuel!');
      }
    }
    if (t >= at('uses') && t <= end('uses') + 0.25) {
      const f = clamp((t - at('uses')) / Math.max(0.5, end('uses') - at('uses')));
      tr(atpHub, 0, 14, 0.95 + 0.08 * wave(t, 1.2));
      jobEls.forEach((el, i) => op(el, P(f, i * 0.15, 0.16, pop)));
    }
    if (t >= at('oiltest') && t <= end('oiltest') + 0.35) {
      bubYA.upd(t, 0.55);
      bubYB.upd(t, 1.1);
    }
  };
});
