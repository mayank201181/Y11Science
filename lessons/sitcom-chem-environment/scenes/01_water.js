/* Scene 1: Water tests, purity & domestic treatment.
   SHOWPIECE: Dual Water Presence vs Purity Lab Bench (white CuSO4 -> blue CuSO4.5H2O + reversible heating;
   blue CoCl2 paper -> pink; sharp 0°C/100°C vs impure 102°C thermometer & PRESENCE ≠ PURITY stamp) ->
   Domestic Water Treatment Pipeline (Filtration + Chlorination) -> Chlorine Dose Balance -> Distillation Energy Cost. */
scene('water', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('cell'); d.who('joule');

  // 1. SHOWPIECE: Water Presence vs Purity Bench ('cuso4', 'cocl2', 'prespur', 'impure')
  const bench = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, bench);
  T(bench, 0, -198, 'WATER BENCH: CHEMICAL PRESENCE vs PHYSICAL PURITY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column 1: Anhydrous CuSO4
  const col1 = G(bench);
  E('rect', { x: -336, y: -168, width: 214, height: 320, rx: 16, fill: 'rgba(30,58,138,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, col1);
  T(col1, -229, -136, 'TEST 1: CuSO₄', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(col1, -229, -112, 'Anhydrous powder', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Dish with powder
  E('path', { d: 'M-292,-12 Q-229,22 -166,-12 L-176,12 Q-229,34 -282,12 Z', fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2.5 }, col1);
  const cuWhite = E('path', { d: 'M-278,-12 Q-229,-48 -180,-12 Q-229,12 -278,-12 Z', fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 2 }, col1);
  const cuBlue = E('path', { d: 'M-278,-12 Q-229,-48 -180,-12 Q-229,12 -278,-12 Z', fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2 }, col1);
  const drop1 = E('path', { d: 'M-229,-92 Q-216,-74 -229,-66 Q-242,-74 -229,-92 Z', fill: '#38BDF8', stroke: '#BAE6FD', 'stroke-width': 2 }, col1);
  const cuState = T(col1, -229, 54, 'WHITE → BLUE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(col1, -229, 82, 'CuSO₄ + 5H₂O', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(col1, -229, 104, '→ CuSO₄·5H₂O', { size: 15.5, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(col1, -229, 134, 'Reversible on heat!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB });

  // Column 2: Cobalt(II) Chloride paper
  const col2 = G(bench);
  E('rect', { x: -107, y: -168, width: 214, height: 320, rx: 16, fill: 'rgba(131,24,67,0.24)', stroke: '#F472B6', 'stroke-width': 2.5 }, col2);
  T(col2, 0, -136, 'TEST 2: CoCl₂', { size: 19, weight: 800, anchor: 'middle', fill: '#F472B6' });
  T(col2, 0, -112, 'Indicator paper', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Paper strip (blue dry -> pink wet)
  E('rect', { x: -24, y: -84, width: 48, height: 112, rx: 6, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 2.5 }, col2);
  const coPink = E('rect', { x: -24, y: -28, width: 48, height: 56, rx: 5, fill: '#EC4899', stroke: '#FBCFE8', 'stroke-width': 2 }, col2);
  const drop2 = E('path', { d: 'M0,-102 Q10,-88 0,-82 Q-10,-88 0,-102 Z', fill: '#38BDF8' }, col2);
  T(col2, 0, 54, 'BLUE → PINK', { size: 18, weight: 800, anchor: 'middle', fill: '#FBCFE8' });
  T(col2, 0, 84, 'Dry: blue paper', { size: 15.5, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(col2, 0, 108, 'Wet: pink paper', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F9A8D4', font: FB });
  T(col2, 0, 134, 'Never swap colours!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Column 3: Physical Purity Test (Thermometer)
  const col3 = G(bench);
  E('rect', { x: 122, y: -168, width: 214, height: 320, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, col3);
  T(col3, 229, -136, 'PURITY TEST', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(col3, 229, -112, 'Physical (no reagent)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const thPur = thermometer(col3, 128, '#22C55E');
  tr(thPur, 178, 42);
  const bpRead = T(col3, 258, -42, '100 °C', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bpSub = T(col3, 258, -16, 'Pure BP', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const mpRead = T(col3, 258, 22, '0 °C MP', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const impNote = T(col3, 229, 86, 'Solutes RAISE BP (>100)', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const impNote2 = T(col3, 229, 110, '& LOWER MP (< 0 °C)!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(col3, 229, 136, 'Filtering ≠ purity test', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom bar inside bench
  const benchBanner = chip(bench, 'CHEMICAL TESTS = PRESENCE  ·  SHARP 0 °C / 100 °C = PURITY!', { size: 18, fill: '#0F172A', stroke: SCI11.gold, sw: 3, color: '#FFE45C' });
  tr(benchBanner, 0, 198);

  const presStamp = sci11Stamp(bench, 'PRESENCE ≠ PURITY!', '#EF4444');
  tr(presStamp, 0, -24, 0.72);

  // 2. Domestic Water Treatment Pipeline ('treat')
  const treatPanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, treatPanel);
  T(treatPanel, 0, -164, 'WATER TREATMENT → POTABLE WATER (BEYOND 4CH1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stage 1: Sand & Gravel Filtration
  const st1 = G(treatPanel);
  E('rect', { x: -326, y: -128, width: 294, height: 262, rx: 16, fill: 'rgba(120,53,15,0.34)', stroke: '#F5B731', 'stroke-width': 3 }, st1);
  T(st1, -179, -92, 'STAGE 1: FILTRATION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sand + gravel tank visual
  E('rect', { x: -245, y: -66, width: 132, height: 92, rx: 8, fill: 'rgba(56,189,248,0.18)', stroke: '#94A3B8', 'stroke-width': 3 }, st1);
  E('rect', { x: -242, y: -26, width: 126, height: 24, fill: '#D97706', opacity: 0.75 }, st1);
  E('rect', { x: -242, y: -2, width: 126, height: 25, fill: '#78716C', opacity: 0.85 }, st1);
  T(st1, -179, -8, 'Fine Sand & Gravel', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(st1, -179, 54, '✓ Removes suspended solids', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(st1, -179, 82, '✗ Does NOT kill bacteria!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(st1, -179, 110, '✗ Keeps dissolved salts', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const trArr = arrow(treatPanel, -24, 4, 24, 4, { color: '#2DD4BF', width: 6 });

  // Stage 2: Chlorination
  const st2 = G(treatPanel);
  E('rect', { x: 32, y: -128, width: 294, height: 262, rx: 16, fill: 'rgba(6,78,59,0.42)', stroke: '#2DD4BF', 'stroke-width': 3 }, st2);
  T(st2, 179, -92, 'STAGE 2: CHLORINATION', { size: 20, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  const clFlask = beaker(st2, 108, 96, { level: 0.65, liquid: '#38BDF8' });
  tr(clFlask, 179, -16);
  const clBub = bubbles(st2, 138, -56, 82, 72, { n: 8, r: 5, color: '#BEF264', speed: 0.45 });
  T(st2, 179, 54, '✓ Controlled Cl₂ dose added', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(st2, 179, 82, '✓ Kills bacteria & pathogens', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(st2, 179, 110, 'Powerful oxidising agent!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const potChip = chip(treatPanel, 'FILTRATION + CHLORINATION = SAFE POTABLE WATER!', { size: 18.5, fill: '#0F172A', stroke: '#56D69B', sw: 3, color: '#56D69B' });
  tr(potChip, 0, 170);

  // 3. Chlorine Dose Balance ('cldose')
  const doseComp = sci11Compare(d.fg,
    { title: 'TOO LITTLE CHLORINE', col: '#EF4444', body: 'Harmful **bacteria and pathogens** survive sterilisation.\n\nWater stays **unsafe** and can spread disease!' },
    { title: 'TOO MUCH CHLORINE', col: '#F59E0B', body: 'Unpleasant **taste and smell**, toxic excess, and **harmful by-products**.\n\nDose must be **carefully controlled**!' },
    { w: 720 });

  // 4. Why Not Distillation ('distill')
  const cDist = sci11Card(d.fg,
    '**WHY NOT DISTILLATION FOR CITY WATER?**\n• Distillation DOES produce very pure, bacteria-free water\n• **Problem:** Boiling huge volumes takes huge **energy** and money, so mainly dry places like the Gulf do it\n• **Winner:** **Filtration + Chlorination** is fast, practical, and affordable!',
    { w: 712, size: 23, tab: 'SCALE & ENERGY COST', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cocl2') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('prespur') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('impure') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('treat') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cldose') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('distill') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.shake(at('prespur') + 0.15, 7);

  d.pop(bench, at('cuso4') + 0.05, end('impure') + 0.25, 780, 382);
  d.pop(treatPanel, at('treat') + 0.05, end('treat') + 0.25, 780, 380);
  d.pop(doseComp, at('cldose') + 0.06, end('cldose') + 0.2, 785, 375);
  d.pop(cDist, at('distill') + 0.06, end('distill') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    // Showpiece bench animation across cuso4 -> cocl2 -> prespur -> impure
    if (t >= at('cuso4') - 0.05 && t <= end('impure') + 0.35) {
      const inCu = t < at('cocl2');
      const inCo = t >= at('cocl2') && t < at('prespur');
      const inPur = t >= at('prespur') && t < at('impure');
      const inImp = t >= at('impure');

      op(col1, inCu ? 1 : 0.45);
      op(col2, inCo ? 1 : (t >= at('cocl2') ? 0.45 : 0.25));
      op(col3, (inPur || inImp) ? 1 : 0.25);

      // CuSO4 white -> blue morph, then brief reverse flash on "heating reverses"
      const pBlue = P(t, mid('cuso4', 0.25), 1.4, easeOut);
      const pRev = inCu ? P(t, mid('cuso4', 0.78), 0.7, easeOut) : 0;
      const blueAmt = inCu ? clamp(pBlue - pRev * 0.7) : 1;
      op(cuBlue, blueAmt);
      op(cuWhite, 1 - blueAmt * 0.85);
      tr(drop1, 0, P(t, at('cuso4') + 0.3, 0.9, easeIn) * 42);
      op(drop1, inCu ? (1 - P(t, mid('cuso4', 0.45), 0.3, linear)) : 0);
      setText(cuState, pRev > 0.3 ? 'BLUE ⇌ WHITE (HEAT)' : 'WHITE → BLUE');

      // CoCl2 blue -> pink morph
      const pPink = P(t, mid('cocl2', 0.22), 1.2, easeOut);
      op(coPink, t >= at('cocl2') ? pPink : 0);
      tr(drop2, 0, P(t, at('cocl2') + 0.2, 0.8, easeIn) * 32);
      op(drop2, inCo ? (1 - P(t, mid('cocl2', 0.45), 0.3, linear)) : 0);

      // Thermometer: pure 100°C vs impure 102°C
      if (inImp) {
        const pImp = P(t, at('impure') + 0.2, 1.4, easeOut);
        thPur.set(lerp(0.68, 0.92, pImp));
        setText(bpRead, pImp > 0.4 ? '102 °C!' : '100 °C');
        bpRead.setAttribute('fill', pImp > 0.4 ? '#FF6B6B' : '#56D69B');
        setText(bpSub, pImp > 0.4 ? 'IMPURE BP ▲' : 'Pure BP');
        setText(mpRead, pImp > 0.4 ? '< 0 °C MP ▼' : '0 °C MP');
        op(impNote, pImp); op(impNote2, pImp);
      } else {
        thPur.set(0.68 * P(t, at('prespur') + 0.15, 0.9, easeOut));
        setText(bpRead, '100 °C');
        bpRead.setAttribute('fill', '#56D69B');
        setText(bpSub, 'Pure BP');
        setText(mpRead, '0 °C MP');
        op(impNote, 0.3); op(impNote2, 0.3);
      }

      // PRESENCE ≠ PURITY stamp flashes during prespur
      if (inPur) presStamp.set(P(t, at('prespur') + 0.12, 0.35, linear) * (1 - P(t, mid('prespur', 0.72), 0.3, linear)));
      else op(presStamp, 0);
    }

    // Treatment pipeline animation
    if (t >= at('treat') - 0.05 && t <= end('treat') + 0.35) {
      op(st1, P(t, at('treat') + 0.1, 0.4, easeOut));
      trArr.set(P(t, mid('treat', 0.42), 0.45, easeOut));
      op(st2, P(t, mid('treat', 0.48), 0.45, easeOut));
      clBub.upd(t);
      op(potChip, P(t, mid('treat', 0.75), 0.35, pop));
    }
  };
});
