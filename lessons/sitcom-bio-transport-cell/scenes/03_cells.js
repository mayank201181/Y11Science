/* Scene 3: Osmosis in plant & animal cells.
   Cell-wall vs no-wall + solution vocabulary card;
   Bespoke Animated Plant Cell 3-State Triptych (TURGID -> FLACCID -> PLASMOLYSED with reversible animation);
   Bespoke Animated Red Blood Cell Trio (HAEMOLYSIS burst vs ISOTONIC 0.9% NaCl vs CRENATION wrinkled);
   Hospital IV saline drip card + 4-mark Celery exam blueprint. */
scene('cells', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Solution Vocabulary + Cell Wall Key Card ('wall')
  const sWall = sci11Steps(d.fg, 'PLANT CELL WALL vs THREE SOLUTIONS', [
    ['HYPOTONIC', '**More dilute** (higher WP than cell) → water **ENTERS**'],
    ['ISOTONIC', '**Equal** water potential → **NO net water movement**'],
    ['HYPERTONIC', '**More concentrated** (lower WP) → water **LEAVES**'],
    ['KEY DIFFERENCE', 'Plant cells have a rigid **cellulose wall** · Animal cells do **NOT**'],
  ], { w: 730, stroke: SCI11.accent });

  // 2. Bespoke Plant Cell 3-State Triptych (turgid + turgor + plasm + recover)
  const gPlant = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gPlant);
  const plHead = T(gPlant, 0, -190, 'PLANT CELLS IN HYPOTONIC, ISOTONIC & HYPERTONIC SOLUTIONS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: TURGID plant cell
  const gTurg = G(gPlant); tr(gTurg, -225, -10);
  E('rect', { x: -86, y: -115, width: 172, height: 220, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 8 }, gTurg);
  E('rect', { x: -78, y: -107, width: 156, height: 204, rx: 11, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, gTurg);
  const tVac = E('ellipse', { cx: 0, cy: -5, rx: 58, ry: 76, fill: 'rgba(56,189,248,0.55)', stroke: '#38BDF8', 'stroke-width': 3 }, gTurg);
  T(gTurg, 0, 0, 'Full\nvacuole', { size: 17, weight: 800, anchor: 'middle', fill: '#E0F2FE', lh: 20 });
  const tArrs = G(gTurg);
  [[0, -82, 0, -105], [0, 74, 0, 95], [-58, -5, -77, -5], [58, -5, 77, -5]].forEach(([x1, y1, x2, y2]) => {
    arrow(tArrs, x1, y1, x2, y2, { color: '#FFE45C', width: 3.5, head: 10 });
  });
  T(gTurg, 0, -134, 'HYPOTONIC', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gTurg, 0, 134, 'TURGID', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Centre: FLACCID plant cell
  const gFlac = G(gPlant); tr(gFlac, 0, -10);
  E('rect', { x: -86, y: -115, width: 172, height: 220, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 8 }, gFlac);
  E('rect', { x: -74, y: -102, width: 148, height: 194, rx: 14, fill: 'rgba(20,83,45,0.32)', stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, gFlac);
  E('ellipse', { cx: 0, cy: -5, rx: 40, ry: 54, fill: 'rgba(56,189,248,0.38)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gFlac);
  T(gFlac, 0, 0, 'Low\nturgor', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', lh: 20 });
  T(gFlac, 0, -134, 'WATER LOSS', { size: 18, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(gFlac, 0, 134, 'FLACCID', { size: 22, weight: 800, anchor: 'middle', fill: '#F5B731' });

  // Right: PLASMOLYSED plant cell (animated reversible membrane!)
  const gPlas = G(gPlant); tr(gPlas, 225, -10);
  E('rect', { x: -86, y: -115, width: 172, height: 220, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 8 }, gPlas);
  const pMem = E('ellipse', { cx: 0, cy: -5, rx: 48, ry: 68, fill: 'rgba(20,83,45,0.42)', stroke: '#56D69B', 'stroke-width': 3 }, gPlas);
  const pVac = E('ellipse', { cx: 0, cy: -5, rx: 28, ry: 40, fill: 'rgba(56,189,248,0.35)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gPlas);
  const gapLbl = T(gPlas, 56, -78, 'GAP!', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(gPlas, 0, -134, 'HYPERTONIC', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const pTag = T(gPlas, 0, 134, 'PLASMOLYSED', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  const plFoot = T(gPlant, 0, 188, '', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. Bespoke Red Blood Cell Trio ('rbc')
  const gRBC = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#FB7185', 'stroke-width': 4 }, gRBC);
  T(gRBC, 0, -184, 'ANIMAL CELLS (RED BLOOD CELLS) — NO CELL WALL!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Pure water -> Swells & bursts (HAEMOLYSIS)
  E('rect', { x: -330, y: -145, width: 206, height: 286, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, gRBC);
  T(gRBC, -227, -114, 'PURE WATER', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const rbcBurst = G(gRBC); tr(rbcBurst, -227, -10);
  const burstRing = E('circle', { r: 44, fill: 'rgba(239,68,68,0.45)', stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '18 10' }, rbcBurst);
  const burstShards = [];
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8;
    burstShards.push({ el: E('circle', { r: 6, fill: '#FF6B6B' }, rbcBurst), a });
  }
  T(gRBC, -227, 86, 'Swells & BURSTS', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(gRBC, -227, 118, 'HAEMOLYSIS', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Centre: 0.9% NaCl -> Normal biconcave (ISOTONIC)
  E('rect', { x: -103, y: -145, width: 206, height: 286, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, gRBC);
  T(gRBC, 0, -114, '0.9% NaCl', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const rbcOk = G(gRBC); tr(rbcOk, 0, -10);
  E('circle', { r: 48, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 3 }, rbcOk);
  E('circle', { r: 22, fill: 'rgba(127,29,29,0.55)' }, rbcOk);
  T(gRBC, 0, 86, 'Normal shape', { size: 18, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(gRBC, 0, 118, 'ISOTONIC', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Concentrated salt -> Shrinks & wrinkles (CRENATION)
  E('rect', { x: 124, y: -145, width: 206, height: 286, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, gRBC);
  T(gRBC, 227, -114, 'CONC. SALT', { size: 19, weight: 800, anchor: 'middle', fill: '#F5B731' });
  const rbcCren = G(gRBC); tr(rbcCren, 227, -10);
  let spD = '';
  for (let i = 0; i < 20; i++) {
    const a = i * TAU / 20, rr_ = i % 2 ? 23 : 37;
    spD += (i ? 'L' : 'M') + (Math.cos(a) * rr_).toFixed(1) + ',' + (Math.sin(a) * rr_).toFixed(1);
  }
  E('path', { d: spD + 'Z', fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, rbcCren);
  T(gRBC, 227, 86, 'Shrinks & wrinkles', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(gRBC, 227, 118, 'CRENATION', { size: 21, weight: 800, anchor: 'middle', fill: '#F5B731' });

  T(gRBC, 0, 186, 'Water enters in pure water → NO cell wall → BURSTS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Hospital IV Saline Drip Card ('drip')
  const cDrip = sci11Card(d.fg,
    '**WHY IV DRIPS USE 0.9% SALINE (ISOTONIC):**\n• Matches blood plasma\'s water potential → **no net osmosis**\n• Pure water IV → RBCs swell & **burst (haemolysis)**\n• Strong salt IV → RBCs shrink & **wrinkle (crenation)**',
    { w: 710, size: 25, tab: 'CLINICAL BIOLOGY', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#56D69B' });

  // 5. 4-Mark Celery Exam Blueprint ('celery')
  const cCelery = sci11Compare(d.fg,
    { title: 'CELERY IN WATER (CRISP)', col: '#56D69B',
      body: 'Pure water = **higher WP** than cells.\nWater **enters by osmosis** → vacuole swells → cells **turgid** (turgor pressure) → crisp!' },
    { title: 'CELERY IN SALT (LIMP)', col: '#FF6B6B',
      body: 'Salt solution = **lower WP** than cells.\nWater **leaves by osmosis** → vacuoles shrink → **flaccid / plasmolysis** → limp!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('turgid') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('turgor') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('plasm') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('recover') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('rbc') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('drip') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('celery') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(sWall, at('wall') + 0.05, end('wall') + 0.2, 780, 385);
  d.pop(gPlant, at('turgid') + 0.05, end('recover') + 0.2, 780, 385);
  d.pop(gRBC, at('rbc') + 0.05, end('rbc') + 0.2, 780, 385);
  d.pop(cDrip, at('drip') + 0.06, end('drip') + 0.2, 780, 375);
  d.pop(cCelery, at('celery') + 0.06, end('celery') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('wall') && t <= end('wall') + 0.3) {
      const f = clamp((t - at('wall')) / Math.max(0.1, end('wall') - at('wall')));
      sWall.step(1 + f * 3.8);
    }
    if (t >= at('turgid') && t <= end('recover') + 0.3) {
      const onPlasm = t >= at('plasm') - 0.05 && t < at('recover') - 0.05;
      const onRec = t >= at('recover') - 0.05;
      const onTurg = !onPlasm && !onRec;
      op(gTurg, onTurg ? 1 : 0.32);
      op(gFlac, onPlasm ? 1 : 0.32);
      op(gPlas, (onPlasm || onRec) ? 1 : 0.32);
      const pulse = 1 + 0.05 * wave(t, 1.3);
      attr(tVac, 'rx', 58 * pulse); attr(tVac, 'ry', 76 * pulse);
      op(tArrs, onTurg ? (0.45 + 0.55 * wave(t, 1.3)) : 0.2);
      const pRec = onRec ? P(t, at('recover') + 0.3, 2.0, ease) : 0;
      attr(pMem, 'rx', lerp(48, 76, pRec)); attr(pMem, 'ry', lerp(68, 98, pRec));
      attr(pVac, 'rx', lerp(28, 54, pRec)); attr(pVac, 'ry', lerp(40, 72, pRec));
      op(gapLbl, onRec ? (1 - pRec) : (onPlasm ? (0.5 + 0.5 * wave(t, 1.0)) : 0.3));
      setText(pTag, pRec > 0.6 ? 'RECOVERING!' : 'PLASMOLYSED');
      if (onRec) {
        setText(plHead, 'PLASMOLYSIS IS REVERSIBLE IN PURE WATER!');
        setText(plFoot, 'Water re-enters by osmosis → membrane pushed back against wall!');
      } else if (onPlasm) {
        setText(plHead, 'HYPERTONIC SOLUTION: FLACCID → PLASMOLYSIS');
        setText(plFoot, 'Water leaves by osmosis → vacuole shrinks → membrane pulls from wall!');
      } else if (t >= at('turgor') - 0.05) {
        setText(plHead, 'TURGOR PRESSURE vs INWARD WALL PRESSURE');
        setText(plFoot, 'Inelastic cellulose cell wall prevents bursting & supports plant stems!');
      } else {
        setText(plHead, 'HYPOTONIC SOLUTION: PLANT CELL BECOMES TURGID');
        setText(plFoot, 'Water enters vacuole by osmosis → presses cytoplasm firmly against wall');
      }
    }
    if (t >= at('rbc') && t <= end('rbc') + 0.3) {
      const f = (t * 0.75) % 1;
      const rPop = lerp(36, 54, easeOut(f));
      attr(burstRing, 'r', rPop);
      op(burstRing, 1 - f * 0.45);
      burstShards.forEach(s => {
        const d_ = lerp(38, 62, f);
        attr(s.el, 'cx', Math.cos(s.a) * d_);
        attr(s.el, 'cy', Math.sin(s.a) * d_);
        op(s.el, f > 0.3 ? (1 - f) * 1.4 : 0);
      });
      tr(rbcCren, 227, -10, 0.94 + 0.06 * wave(t, 1.5), Math.sin(t * 2) * 5);
    }
  };
});
