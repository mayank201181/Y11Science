/* Scene 3: Hormones, adrenaline & blood glucose.
   Showpiece: Animated Negative-Feedback Blood Glucose Loop separating INSULIN, GLUCAGON, and GLYCOGEN
   (glycogenesis vs glycogenolysis), plus Nervous vs Hormonal comparison, Adrenaline dashboard, and Diabetes. */
scene('hormones', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Nervous vs Hormonal comparison
  const cCmp = sci11Compare(d.fg,
    { title: 'NERVOUS CONTROL', col: SCI11.sky, body: '• **Speed:** very fast (milliseconds)\n• **Signal:** electrical along neurones\n• **Duration:** short-lived\n• **Target:** specific effector (e.g. reflex)' },
    { title: 'HORMONAL CONTROL', col: SCI11.gold, body: '• **Speed:** slower (seconds to hours)\n• **Signal:** chemical in **blood plasma**\n• **Duration:** long-lasting\n• **Target:** all organs with receptors' },
    { w: 720 });

  // 2. Adrenaline Fight-or-Flight Dashboard + Triple hormones bar
  const adrPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.rose, 'stroke-width': 4 }, adrPanel);
  T(adrPanel, 0, -182, 'ADRENALINE — FIGHT-OR-FLIGHT HORMONE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(adrPanel, 0, -148, 'Secreted by adrenal glands (above kidneys) straight into blood', { size: 18, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  const aCards = [
    [-218, -62, 'Heart & Breathing', 'Rate increases\n→ more O₂ & glucose', '#FF6B6B'],
    [0, -62, 'Blood Diverted', 'Away from gut\n→ to skeletal muscles', '#38BDF8'],
    [218, -62, 'Pupils & Airways', 'Dilate for wide view\n& extra oxygen', '#A78BFA'],
  ];
  aCards.forEach(([cx, cy, t1, t2, col]) => {
    E('rect', { x: cx - 102, y: cy - 52, width: 204, height: 112, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, adrPanel);
    T(adrPanel, cx, cy - 16, t1, { size: 18.5, weight: 800, anchor: 'middle', fill: col });
    T(adrPanel, cx, cy + 16, t2, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
  });
  const adrFuel = chip(adrPanel, 'Liver glycogen → glucose  (instant fuel for respiration!)', { size: 20, fill: '#451A03', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(adrFuel, 0, 56);
  const beatSpark = spark(adrPanel, 18, { color: '#FF6B6B', seed: 3 }); tr(beatSpark, -285, -182);
  E('rect', { x: -322, y: 108, width: 644, height: 84, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, adrPanel);
  T(adrPanel, 0, 140, 'OTHER KEY HORMONES (*TRIPLE ONLY):', { size: 17.5, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(adrPanel, 0, 172, 'Oestrogen · Progesterone · Testosterone · *Pituitary FSH, LH, ADH', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. SHOWPIECE: Animated Negative-Feedback Blood Glucose Loop (covers 'gluc' and 'low')
  const loopPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, loopPanel);
  const loopTitle = T(loopPanel, 0, -192, 'BLOOD GLUCOSE — NEGATIVE FEEDBACK LOOP', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Centre normal set-point badge
  E('rect', { x: -120, y: -32, width: 240, height: 64, rx: 32, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3.5 }, loopPanel);
  T(loopPanel, 0, -2, 'NORMAL SET POINT', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(loopPanel, 0, 21, 'Blood glucose stable', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // TOP HALF: High glucose -> Pancreas INSULIN -> Liver/muscles Glucose -> Glycogen
  const topLoop = G(loopPanel);
  E('rect', { x: -325, y: -158, width: 192, height: 74, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#FF6B6B', 'stroke-width': 3 }, topLoop);
  T(topLoop, -229, -126, 'TOO HIGH (meal)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(topLoop, -229, -102, 'Pancreas → INSULIN', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(topLoop, -128, -122, -46, -122, { color: '#38BDF8', width: 5, head: 14 });
  E('rect', { x: -42, y: -158, width: 368, height: 74, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, topLoop);
  T(topLoop, 142, -126, 'Liver & muscle cells: GLYCOGENESIS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(topLoop, 142, -100, 'Glucose → GLYCOGEN (stored) → level FALLS', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  arrow(topLoop, 142, -82, 82, -36, { color: '#56D69B', width: 4.5, head: 13 });
  arrow(topLoop, -82, -36, -210, -82, { color: '#FF6B6B', width: 4.5, head: 13 });

  // BOTTOM HALF: Low glucose -> Pancreas GLUCAGON -> Liver Glycogen -> Glucose
  const botLoop = G(loopPanel);
  E('rect', { x: -325, y: 66, width: 192, height: 74, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3 }, botLoop);
  T(botLoop, -229, 98, 'TOO LOW (fasting)', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(botLoop, -229, 122, 'Pancreas → GLUCAGON', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(botLoop, -128, 102, -46, 102, { color: '#A78BFA', width: 5, head: 14 });
  E('rect', { x: -42, y: 66, width: 368, height: 74, rx: 14, fill: 'rgba(167,139,250,0.18)', stroke: '#A78BFA', 'stroke-width': 3 }, botLoop);
  T(botLoop, 142, 98, 'Liver cells: GLYCOGENOLYSIS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(botLoop, 142, 124, 'GLYCOGEN → Glucose released → level RISES', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  arrow(botLoop, 142, 64, 82, 36, { color: '#56D69B', width: 4.5, head: 13 });
  arrow(botLoop, -82, 36, -210, 64, { color: '#F5B731', width: 4.5, head: 13 });

  // Bottom spelling guard banner
  const spellBar = chip(loopPanel, 'GLYCOGEN = storage carb   ≠   GLUCAGON = hormone (glucose GONE!)', { size: 17.5, fill: '#4C1D95', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(spellBar, 0, 186);

  // 4. Type 1 vs Type 2 Diabetes card
  const cDiab = sci11Compare(d.fg,
    { title: 'TYPE 1 DIABETES (extra)', col: SCI11.bad, body: '• Pancreas **cannot make insulin**\n• Blood glucose spikes → spills into urine\n• Treat: monitor + **inject insulin**\n• Never tablets — **proteases digest protein!**' },
    { title: 'TYPE 2 DIABETES (extra)', col: SCI11.gold, body: '• Body cells become **resistant** (less responsive) to insulin\n• Blood glucose stays elevated\n• Managed with diet, exercise & medication' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('adren') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('gluc') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('low') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('diab') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cCmp, at('cmp') + 0.05, end('cmp') + 0.2, 780, 380);
  d.pop(adrPanel, at('adren') + 0.05, end('adren') + 0.2, 780, 385);
  d.pop(loopPanel, at('gluc') + 0.05, end('low') + 0.2, 780, 385);
  d.pop(cDiab, at('diab') + 0.06, end('diab') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('adren') && t <= end('adren') + 0.3) {
      beatSpark.upd(t);
    }
    if (t >= at('gluc') && t <= end('low') + 0.3) {
      const onLow = t >= at('low') - 0.05;
      op(topLoop, onLow ? 0.32 : 1);
      op(botLoop, onLow ? 1 : 0.28);
      op(spellBar, onLow ? 1 : 0.35);
      setText(loopTitle, onLow ? 'LOW GLUCOSE → GLUCAGON (BEYOND 4BI1)' : 'HIGH GLUCOSE → INSULIN (GLYCOGENESIS)');
    }
  };
});
