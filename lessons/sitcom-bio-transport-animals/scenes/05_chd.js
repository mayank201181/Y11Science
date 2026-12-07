/* Scene 5: Coronary heart disease (CHD), exercise heart rate & cardiac-output maths.
   Showpieces: (A) Coronary Artery Plaque Cutaway (Healthy -> Angina narrowing -> Clot blockage / Heart Attack) +
   5 CHD Risk Factors & Smoking CO/Nicotine Breakdown, (B) Prevention vs Treatment Visual Split (Diet/Statins vs
   Expanding Wire-Mesh Stent + Coronary Bypass Graft), (C) Exercise Heart-Rate Control Chain & Live Cardiac-Output
   Maths Board (70x70 = 4,900 = 4.9 dm3/min; Athlete 50x100 = 5.0 vs Untrained 75x70 = 5.25 dm3/min; 4 vs 9 min). */
scene('chd', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 5A: Coronary Artery Plaque Progression & Risk Factors ('ath'..'risks')
  const chdPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, chdPanel);
  T(chdPanel, 0, -208, 'CORONARY HEART DISEASE (CHD) — PLAQUE TO HEART ATTACK', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 coronary lumen cutaways across top half
  const gStg1 = G(chdPanel);
  E('rect', { x: -330, y: -176, width: 208, height: 174, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#56D69B', 'stroke-width': 2.5 }, gStg1);
  T(gStg1, -226, -150, '1. HEALTHY ARTERY', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('circle', { cx: -226, cy: -86, r: 44, fill: '#991B1B', stroke: '#FB7185', 'stroke-width': 5 }, gStg1);
  E('circle', { cx: -226, cy: -86, r: 30, fill: '#DC2626' }, gStg1);
  T(gStg1, -226, -24, 'Wide lumen → full O₂', { size: 13.5, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  const gStg2 = G(chdPanel);
  E('rect', { x: -104, y: -176, width: 208, height: 174, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F59E0B', 'stroke-width': 2.5 }, gStg2);
  T(gStg2, 0, -150, '2. PLAQUE → ANGINA', { size: 15, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  E('circle', { cx: 0, cy: -86, r: 44, fill: '#991B1B', stroke: '#FB7185', 'stroke-width': 5 }, gStg2);
  E('circle', { cx: 0, cy: -86, r: 30, fill: '#DC2626' }, gStg2);
  // Yellow cholesterol plaque crescent narrowing lumen
  const plqArc = E('path', { d: 'M-28,-86 A28,28 0 1 1 28,-86 Q0,-64 -28,-86 Z', fill: '#EAB308', stroke: '#FEF08A', 'stroke-width': 2 }, gStg2);
  T(gStg2, 0, -24, 'Narrow → pain on exertion', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const gStg3 = G(chdPanel);
  E('rect', { x: 122, y: -176, width: 208, height: 174, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, gStg3);
  T(gStg3, 226, -150, '3. CLOT → HEART ATTACK', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: 226, cy: -86, r: 44, fill: '#991B1B', stroke: '#FB7185', 'stroke-width': 5 }, gStg3);
  E('path', { d: 'M198,-86 A28,28 0 1 1 254,-86 Q226,-62 198,-86 Z', fill: '#EAB308', stroke: '#FEF08A', 'stroke-width': 2 }, gStg3);
  // Clot plugging remaining lumen completely
  const clotPlug = E('ellipse', { cx: 226, cy: -68, rx: 22, ry: 12, fill: '#450A0A', stroke: '#FFE45C', 'stroke-width': 2.5 }, gStg3);
  T(gStg3, 226, -24, '0 O₂ → anaerobic → **dies**!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', boldFill: '#FFE45C', font: FB });

  // Bottom half: 5 Risk Factors + Smoking Mechanism box
  const gRisk = G(chdPanel);
  E('rect', { x: -330, y: 14, width: 660, height: 172, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#C4B5FD', 'stroke-width': 2.8 }, gRisk);
  T(gRisk, 0, 42, 'FIVE CHD RISK FACTORS  (LINK EACH TO ITS MECHANISM!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const rPills = [
    ['Saturated fat / LDL', -222, 76],
    ['Lack of exercise', -14, 76],
    ['Stress & Genetics', 194, 76],
  ];
  rPills.forEach(([txt, rx, ry]) => {
    const ch = chip(gRisk, txt, { size: 14.5, fill: '#1E293B', stroke: '#FBBF24', sw: 2 }); tr(ch, rx, ry);
  });
  E('rect', { x: -310, y: 104, width: 620, height: 68, rx: 12, fill: 'rgba(127,29,29,0.52)', stroke: '#FB7185', 'stroke-width': 2.2 }, gRisk);
  T(gRisk, 0, 130, '**SMOKING — TRIPLE THREAT:**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(gRisk, 0, 156, '**CO** binds haemoglobin (less O₂) · **Nicotine** raises BP · Chemicals damage walls!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDA4AF', font: FB });

  const chdFoot = T(chdPanel, 0, 222, '', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. SHOWPIECE 5B: Prevention vs Treatment Split ('treat')
  const trPanel = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, trPanel);
  T(trPanel, 0, -200, 'CHD: PREVENTION (BEFORE)  vs  TREATMENT (BLOCKED)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Prevention
  E('rect', { x: -330, y: -164, width: 288, height: 356, rx: 16, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 3 }, trPanel);
  T(trPanel, -186, -132, 'PREVENTION', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [
    '• Low saturated fat, high fibre',
    '• Stop smoking immediately',
    '• Aerobic exercise (30 min, 5×/wk)',
    '• Healthy body mass',
    '• **Statins** (lower cholesterol)',
  ].forEach((ln, k) => T(trPanel, -314, -84 + k * 46, ln, { size: 14.8, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
  T(trPanel, -186, 166, 'Reduces risk before blockage!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Right: Treatment (Stent + Coronary Bypass diagrams)
  E('rect', { x: -24, y: -164, width: 354, height: 356, rx: 16, fill: 'rgba(12,74,110,0.38)', stroke: '#38BDF8', 'stroke-width': 3 }, trPanel);
  T(trPanel, 153, -132, 'TREATMENT (ALREADY NARROWED)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Stent mini-diagram
  E('rect', { x: -4, y: -108, width: 314, height: 112, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#FFE45C', 'stroke-width': 2.2 }, trPanel);
  T(trPanel, 14, -84, '1. STENT (Wire-mesh tube)', { size: 15.5, weight: 800, fill: '#FFE45C' });
  // Artery tube + expanding mesh
  E('rect', { x: 24, y: -68, width: 256, height: 32, rx: 8, fill: '#991B1B', stroke: '#FB7185', 'stroke-width': 2.5 }, trPanel);
  const stentMesh = E('rect', { x: 100, y: -64, width: 104, height: 24, rx: 4, fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, trPanel);
  T(trPanel, 153, -14, 'Holds artery open · Quick recovery (may re-narrow)', { size: 12, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  // Coronary Bypass mini-diagram
  E('rect', { x: -4, y: 16, width: 314, height: 120, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#FB7185', 'stroke-width': 2.2 }, trPanel);
  T(trPanel, 14, 40, '2. CORONARY BYPASS SURGERY', { size: 15.5, weight: 800, fill: '#FDA4AF' });
  // Blocked vessel + arched graft detour
  E('line', { x1: 28, y1: 86, x2: 276, y2: 86, stroke: '#991B1B', 'stroke-width': 12 }, trPanel);
  E('rect', { x: 134, y: 78, width: 36, height: 16, rx: 4, fill: '#EAB308' }, trPanel);
  E('path', { d: 'M72,86 Q152,36 232,86', fill: 'none', stroke: '#56D69B', 'stroke-width': 8 }, trPanel);
  arrow(trPanel, 134, 60, 174, 60, { color: '#FFE45C', width: 3.5, head: 8 });
  T(trPanel, 153, 120, 'Grafts healthy vessel around clot · Major surgery', { size: 12.2, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });

  T(trPanel, 153, 168, '+ **Aspirin** (reduces clotting) & **Statins**', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 5C: Exercise Heart-Rate Control Chain & Cardiac-Output Maths Board ('exercise'..'co2')
  const exPanel = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, exPanel);
  T(exPanel, 0, -208, 'EXERCISE HEART RATE  &  CARDIAC-OUTPUT MATHS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top Band: Exercise Reflex Chain ('exercise')
  const gEx = G(exPanel);
  E('rect', { x: -332, y: -178, width: 664, height: 134, rx: 14, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 2.8 }, gEx);
  T(gEx, 0, -152, 'WHY HEART RATE RISES DURING EXERCISE (FULL-MARK CHAIN)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const chain = [
    ['Muscles\n↑ CO₂ (↓ pH)', -262],
    ['Chemo-\nreceptors', -132],
    ['Brain\nMedulla', -2],
    ['SAN fires\nfaster!', 128],
    ['↑ HR & SV\n(+ Adrenaline)', 260],
  ];
  chain.forEach(([txt, xx], i) => {
    E('rect', { x: xx - 54, y: -136, width: 108, height: 52, rx: 10, fill: '#0F172A', stroke: i === 4 ? '#FFE45C' : '#56D69B', 'stroke-width': 2.2 }, gEx);
    T(gEx, xx, -112, txt, { size: 12.5, weight: 800, anchor: 'middle', fill: i === 4 ? '#FFE45C' : '#FFFFFF', font: FB });
    if (i < chain.length - 1) arrow(gEx, xx + 55, -110, xx + 74, -110, { color: '#FFE45C', width: 3, head: 7 });
  });
  T(gEx, 0, -60, 'Delivers more **O₂ & glucose** to muscles and removes **CO₂** faster!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#DCFCE7', boldFill: '#FFE45C', font: FB });

  // Middle Row: Formula & Adult Rest Calculation ('co1')
  const gCo1 = G(exPanel);
  E('rect', { x: -332, y: -30, width: 664, height: 100, rx: 14, fill: 'rgba(12,74,110,0.42)', stroke: '#38BDF8', 'stroke-width': 2.8 }, gCo1);
  T(gCo1, -314, -4, '1. CARDIAC OUTPUT  =  Heart Rate (HR)  ×  Stroke Volume (SV)', { size: 16.5, weight: 800, fill: '#7DD3FC' });
  T(gCo1, -314, 24, 'Adult rest:  70 beats/min × 70 cm³  =  **4,900 cm³/min**', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gCo1, -314, 52, 'Convert to dm³ (÷ 1,000):  4,900 ÷ 1,000  =  **4.9 dm³ per minute**', { size: 17, weight: 800, fill: '#E0F2FE', boldFill: '#56D69B', font: FB });

  // Bottom Row: Athlete vs Untrained Comparison ('co2')
  const gCo2 = G(exPanel);
  E('rect', { x: -332, y: 84, width: 664, height: 112, rx: 14, fill: 'rgba(109,40,217,0.28)', stroke: '#C4B5FD', 'stroke-width': 2.8 }, gCo2);
  T(gCo2, -314, 110, '2. TRAINED ATHLETE  vs  UNTRAINED ADULT  (RESTING OUTPUT ≈ 5 dm³/min)', { size: 15.5, weight: 800, fill: '#DDD6FE' });
  T(gCo2, -314, 136, '• **Athlete:** 50 bpm × 100 cm³ = 5,000 cm³/min = **5.0 dm³/min** (Recovers in **4 min**)', { size: 13.8, weight: 700, fill: '#DCFCE7', boldFill: '#FFE45C', font: FB });
  T(gCo2, -314, 162, '• **Untrained:** 75 bpm × 70 cm³ = 5,250 cm³/min = **5.25 dm³/min** (Recovers in **9 min**)', { size: 13.8, weight: 700, fill: '#FFE4E6', boldFill: '#FDA4AF', font: FB });
  T(gCo2, -314, 186, 'Stronger, larger left ventricle (**cardiac hypertrophy**) → ↑ **stroke volume** → lower resting HR!', { size: 13, weight: 700, fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  const exFoot = T(exPanel, 0, 224, '', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('angina') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('risks') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'deadpan' } } })
    .shot(at('treat') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('exercise') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('co1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('co2') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } });

  d.pop(chdPanel, at('ath') + 0.05, end('risks') + 0.2, 780, 385);
  d.pop(trPanel, at('treat') + 0.05, end('treat') + 0.2, 780, 385);
  d.pop(exPanel, at('exercise') + 0.05, end('co2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ath') && t <= end('risks') + 0.3) {
      const sAth = t < at('angina') - 0.05;
      const sAng = t >= at('angina') - 0.05 && t < at('risks') - 0.05;
      const sRsk = t >= at('risks') - 0.05;
      op(gStg1, sAth ? 1 : 0.45);
      op(gStg2, (sAth || sAng) ? 1 : 0.48);
      op(gStg3, sAng ? 1 : 0.48);
      op(gRisk, sRsk ? 1 : 0.4);
      op(clotPlug, sAng ? (0.65 + 0.35 * wave(t, 0.8)) : 0.9);
      if (sAth) setText(chdFoot, 'Atherosclerosis: fatty cholesterol plaques narrow coronary arteries supplying heart muscle');
      else if (sAng) setText(chdFoot, 'Angina = chest pain on exertion · Heart attack = clot stops O₂ → muscle dies!');
      else setText(chdFoot, 'Smoking: CO cuts O₂ binding, nicotine raises BP, chemicals damage arterial walls');
    }
    if (t >= at('treat') && t <= end('treat') + 0.3) {
      const p = P(t, at('treat') + 0.5, 1.5, ease);
      attr(stentMesh, 'height', lerp(10, 24, p));
      attr(stentMesh, 'y', lerp(-57, -64, p));
    }
    if (t >= at('exercise') && t <= end('co2') + 0.3) {
      const sEx = t < at('co1') - 0.05;
      const sC1 = t >= at('co1') - 0.05 && t < at('co2') - 0.05;
      const sC2 = t >= at('co2') - 0.05;
      op(gEx, sEx ? 1 : 0.45);
      op(gCo1, sC1 ? 1 : (sEx ? 0.25 : 0.55));
      op(gCo2, sC2 ? 1 : 0.25);
      if (sEx) setText(exFoot, 'Mention CO₂, chemoreceptors, medulla, SAN AND adrenaline for full exam marks!');
      else if (sC1) setText(exFoot, 'Always convert cm³ to dm³ by dividing by 1,000 — and include units (dm³/min)!');
      else setText(exFoot, 'Always explain athlete low resting HR via higher stroke volume & cardiac hypertrophy!');
    }
  };
});
