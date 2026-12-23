/* Scene 2: Bespoke Zoomed Alveolus-Capillary Gas Diffusion Bridge + Fick's Law,
   Inspired vs Expired Air Bar Chart + Mirror Test, Dual Limewater Control Flasks,
   and Vacuum-Flask Germinating Peas Practical (34 C vs 20 C boiled + disinfectant). */
scene('alveoli', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE: Zoomed Alveolus-Capillary Gas Diffusion Bridge ('adapt1' + 'adapt2' + 'fick')
  const alvG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, alvG);
  const alvTitle = T(alvG, 0, -196, 'ALVEOLUS–CAPILLARY GAS DIFFUSION BRIDGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Alveolus air space
  E('ellipse', { cx: -165, cy: -22, rx: 148, ry: 122, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 5 }, alvG);
  // Thin moist lining inside alveolus
  const moistRing = E('ellipse', { cx: -165, cy: -22, rx: 138, ry: 112, fill: 'none', stroke: '#7DD3FC', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, alvG);
  T(alvG, -196, -88, 'ALVEOLUS', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(alvG, -196, -64, 'High O₂ · Low CO₂', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(alvG, -228, 62, 'Moist film', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // 1-cell-thick wall barrier ticks in center
  E('rect', { x: -24, y: -110, width: 12, height: 176, rx: 5, fill: '#0E7490', stroke: '#7DD3FC', 'stroke-width': 1.5 }, alvG);
  E('rect', { x: -6, y: -110, width: 12, height: 176, rx: 5, fill: '#9F1239', stroke: '#FDA4AF', 'stroke-width': 1.5 }, alvG);
  E('rect', { x: -94, y: -158, width: 174, height: 28, rx: 8, fill: 'rgba(12,24,38,0.95)', stroke: '#F5B731', 'stroke-width': 2 }, alvG);
  T(alvG, -7, -139, '1–2 µm (2 cells thick)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Pulmonary capillary tube + animated RBCs
  E('path', { d: 'M14,-138 L14,96 Q14,116 42,116 L248,116 Q284,116 284,82 L284,-138', fill: 'rgba(159,18,57,0.34)', stroke: '#FB7185', 'stroke-width': 5 }, alvG);
  T(alvG, 150, -102, 'PULMONARY CAPILLARY', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(alvG, 150, -78, 'Continuous blood flow → steep gradient', { size: 14, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  const rbcs = [];
  for (let i = 0; i < 4; i++) {
    const c = E('ellipse', { cx: 148, cy: -40 + i * 44, rx: 28, ry: 14, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 2 }, alvG);
    rbcs.push({ c, ph: i / 4 });
  }
  // Animated O2 (moving right) & CO2 (moving left) diffusing across membrane
  const o2Dots = [0, 0.5].map(ph => ({ el: molO2(alvG, 11), ph }));
  const co2Dots = [0.25, 0.75].map(ph => ({ el: molCO2(alvG, 9), ph }));
  arrow(alvG, -76, -34, 68, -34, { color: '#56D69B', width: 4.5, head: 12 });
  T(alvG, -6, -46, 'O₂', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(alvG, 68, 28, -76, 28, { color: '#F5B731', width: 4.5, head: 12 });
  T(alvG, -6, 54, 'CO₂', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom dynamic callout strip (adapts for adapt1, adapt2, fick)
  const alvFootBox = E('rect', { x: -332, y: 128, width: 664, height: 88, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, alvG);
  const alvF1 = T(alvG, 0, 158, '', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const alvF2 = T(alvG, 0, 188, '', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. Inspired vs Expired Air Composition Bars + Mirror Mist ('aircomp' + 'warmwet')
  const compG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, compG);
  const compTitle = T(compG, 0, -194, 'INSPIRED vs EXPIRED AIR COMPOSITION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Legend
  E('rect', { x: -210, y: -162, width: 18, height: 18, rx: 4, fill: '#38BDF8' }, compG);
  T(compG, -184, -147, 'Inspired (Inhaled)', { size: 17, weight: 700, fill: '#BAE6FD', font: FB });
  E('rect', { x: 24, y: -162, width: 18, height: 18, rx: 4, fill: '#F5B731' }, compG);
  T(compG, 50, -147, 'Expired (Exhaled)', { size: 17, weight: 700, fill: '#FEF3C7', font: FB });

  // 3 Gas columns
  const gases = [
    { cx: -222, name: 'OXYGEN (O₂)', inP: 21, outP: 16, inH: 76, outH: 58, inL: '21%', outL: '16%', note: 'Absorbed into blood' },
    { cx: 0,    name: 'CO₂ (×100!)', inP: 0.04, outP: 4, inH: 6, outH: 48, inL: '0.04%', outL: '4%', note: '100× rise from cells' },
    { cx: 222,  name: 'NITROGEN (N₂)', inP: 78, outP: 78, inH: 112, outH: 112, inL: '78%', outL: '78%', note: 'Inert — unchanged!' },
  ];
  const compBars = gases.map(({ cx, name, inH, outH, inL, outL, note }) => {
    const base = 54;
    E('rect', { x: cx - 96, y: -124, width: 192, height: 222, rx: 14, fill: 'rgba(30,41,59,0.75)', stroke: 'rgba(148,163,184,0.35)', 'stroke-width': 2 }, compG);
    T(compG, cx, -96, name, { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
    const b1 = E('rect', { x: cx - 54, y: base - inH, width: 42, height: inH, rx: 6, fill: '#38BDF8' }, compG);
    const b2 = E('rect', { x: cx + 12, y: base - outH, width: 42, height: outH, rx: 6, fill: '#F5B731' }, compG);
    T(compG, cx - 33, base - inH - 8, inL, { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
    T(compG, cx + 33, base - outH - 8, outL, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(compG, cx, 82, note, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { b1, b2, base, inH, outH };
  });

  // Bottom Warm & Saturated Water Vapour mirror box
  const mirBox = E('rect', { x: -326, y: 112, width: 652, height: 102, rx: 14, fill: 'rgba(14,116,144,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, compG);
  const mirT1 = T(compG, 0, 148, 'Also check Temperature & Water Vapour!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mirT2 = T(compG, 0, 180, 'Expired air is warmer (~37 °C) & saturated — mists cold mirror with H₂O (NEVER CO₂!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Dual Limewater Flask Practical ('lime')
  const limeG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, limeG);
  T(limeG, 0, -194, 'LIMEWATER TEST FOR CO₂ — FAIR-TEST CONTROL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const flIn = flask(limeG, 0.95, { level: 0.56, liquid: '#7DD3FC', opacity: 0.55 }); tr(flIn, -172, -6);
  const flOut = flask(limeG, 0.95, { level: 0.56, liquid: '#F8FAFC', opacity: 0.9 }); tr(flOut, 172, -6);
  // Straws into both flasks
  E('line', { x1: -172, y1: -136, x2: -172, y2: 52, stroke: '#CBD5E1', 'stroke-width': 5 }, limeG);
  E('line', { x1: 172, y1: -136, x2: 172, y2: 52, stroke: '#CBD5E1', 'stroke-width': 5 }, limeG);
  const bubIn = bubbles(limeG, -206, -12, 68, 72, { n: 6, r: 5, speed: 0.45, seed: 3 });
  const bubOut = bubbles(limeG, 138, -12, 68, 72, { n: 10, r: 6, speed: 0.65, seed: 9 });
  T(limeG, -172, -148, 'INSPIRED AIR (CONTROL)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(limeG, -172, 108, '0.04% CO₂ → Stays clear', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(limeG, 172, -148, 'EXHALED AIR (TEST)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(limeG, 172, 108, '4% CO₂ → Turns MILKY WHITE!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -332, y: 132, width: 664, height: 82, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, limeG);
  T(limeG, 0, 164, 'Ca(OH)₂ (aq)  +  CO₂ (g)  →  **CaCO₃ (s)**  +  H₂O (l)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(limeG, 0, 194, 'Insoluble calcium carbonate precipitate makes limewater cloudy!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // 4. Vacuum-Flask Germinating Peas Practical ('peas')
  const peaG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, peaG);
  T(peaG, 0, -194, 'VACUUM-FLASK GERMINATING PEAS PRACTICAL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Flask A (Live peas -> 34 C)
  E('rect', { x: -322, y: -146, width: 304, height: 266, rx: 16, fill: 'rgba(20,83,45,0.3)', stroke: '#56D69B', 'stroke-width': 3 }, peaG);
  T(peaG, -170, -112, 'FLASK A: LIVE PEAS', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const thA = thermometer(peaG, 146, '#EF4444'); tr(thA, -242, 74);
  const hwA = heatWaves(peaG, { n: 3, h: 42, spacing: 18 }); tr(hwA, -124, 18);
  // Green pea dots
  for (let i = 0; i < 8; i++) E('circle', { cx: -162 + (i % 4) * 26, cy: 36 + Math.floor(i / 4) * 24, r: 10, fill: ball('#4ADE80', '#15803D') }, peaG);
  T(peaG, -124, -76, '34 °C!', { size: 30, weight: 800, anchor: 'middle', fill: '#FF8A3D' });
  T(peaG, -170, 102, 'Aerobic exothermic heat', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Flask B (Boiled + Disinfectant -> 20 C)
  E('rect', { x: 18, y: -146, width: 304, height: 266, rx: 16, fill: 'rgba(30,41,59,0.85)', stroke: '#38BDF8', 'stroke-width': 3 }, peaG);
  T(peaG, 170, -112, 'FLASK B: BOILED CONTROL', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const thB = thermometer(peaG, 146, '#38BDF8'); tr(thB, 98, 74);
  for (let i = 0; i < 8; i++) E('circle', { cx: 178 + (i % 4) * 26, cy: 36 + Math.floor(i / 4) * 24, r: 10, fill: '#94A3B8', stroke: '#475569', 'stroke-width': 1.5 }, peaG);
  T(peaG, 214, -66, '20 °C', { size: 30, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(peaG, 170, 102, 'Boiled + Disinfectant', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -322, y: 136, width: 644, height: 78, rx: 14, fill: 'rgba(120,53,15,0.45)', stroke: '#F5B731', 'stroke-width': 2.5 }, peaG);
  T(peaG, 0, 166, 'WHY DISINFECTANT? Kills bacteria & fungi on dead peas!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(peaG, 0, 196, 'Otherwise microbes respire & release heat · Vacuum flask insulates!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  d.shot(0, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fick') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('aircomp') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'happy' } } })
    .shot(at('warmwet') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('lime') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.95, mood: 'smug' } } })
    .shot(at('peas') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(alvG, at('adapt1') + 0.05, end('fick') + 0.2, 785, 385);
  d.pop(compG, at('aircomp') + 0.05, end('warmwet') + 0.2, 785, 385);
  d.pop(limeG, at('lime') + 0.05, end('lime') + 0.2, 785, 385);
  d.pop(peaG, at('peas') + 0.05, end('peas') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('adapt1') && t <= end('fick') + 0.3) {
      // Animate RBCs flowing smoothly down capillary (clear below header)
      rbcs.forEach(({ c, ph }) => {
        const f = (t * 0.26 + ph) % 1;
        attr(c, 'cy', -46 + f * 136);
      });
      // Animate O2 crossing left->right and CO2 right->left
      o2Dots.forEach(({ el, ph }) => {
        const f = (t * 0.42 + ph) % 1;
        tr(el, lerp(-96, 86, f), -34 + Math.sin(f * TAU) * 5);
        op(el, Math.sin(f * Math.PI));
      });
      co2Dots.forEach(({ el, ph }) => {
        const f = (t * 0.42 + ph) % 1;
        tr(el, lerp(86, -96, f), 28 + Math.sin(f * TAU) * 5);
        op(el, Math.sin(f * Math.PI));
      });
      attr(moistRing, 'opacity', (0.55 + 0.4 * wave(t, 2.0)).toFixed(3));
      const onA2 = t >= at('adapt2') - 0.05 && t < at('fick') - 0.05;
      const onFick = t >= at('fick') - 0.05;
      if (onFick) {
        setText(alvTitle, "FICK'S LAW OF DIFFUSION AT THE ALVEOLUS");
        attr(alvFootBox, 'stroke', '#F5B731');
        setText(alvF1, 'Rate ∝ (Surface Area × Concentration Difference) ÷ Distance');
        setText(alvF2, 'Huge area (70 m²) + steep gradient + tiny distance (1–2 µm) = rapid exchange!');
      } else if (onA2) {
        setText(alvTitle, 'ALVEOLUS ADAPTATIONS — MOISTURE, BLOOD & VENTILATION');
        attr(alvFootBox, 'stroke', '#56D69B');
        setText(alvF1, '3. Moist film dissolves gases · 4. Dense capillaries · 5. Ventilation');
        setText(alvF2, 'Constant blood flow & breathing maintain steep O₂ and CO₂ gradients!');
      } else {
        setText(alvTitle, 'ALVEOLUS–CAPILLARY GAS DIFFUSION BRIDGE');
        attr(alvFootBox, 'stroke', '#38BDF8');
        setText(alvF1, '1. 300–500M alveoli ≈ 70 m² (badminton court!)');
        setText(alvF2, '2. Alveolar & capillary walls each 1 cell thick → 1–2 µm distance!');
      }
    }
    if (t >= at('aircomp') && t <= end('warmwet') + 0.3) {
      const p = P(t, at('aircomp') + 0.2, 1.1, ease);
      compBars.forEach(({ b1, b2, base, inH, outH }) => {
        const h1 = inH * p, h2 = outH * p;
        attr(b1, 'y', (base - h1).toFixed(1)); attr(b1, 'height', h1.toFixed(1));
        attr(b2, 'y', (base - h2).toFixed(1)); attr(b2, 'height', h2.toFixed(1));
      });
      const onW = t >= at('warmwet') - 0.05;
      attr(mirBox, 'stroke', onW ? '#FFE45C' : '#38BDF8');
      setText(compTitle, onW ? 'EXPIRED AIR: WARMER (~37 °C) & MORE WATER VAPOUR' : 'INSPIRED vs EXPIRED AIR COMPOSITION');
      setText(mirT1, onW ? 'COLD MIRROR TEST: MIST = CONDENSED WATER VAPOUR!' : 'Compare O₂ (↓), CO₂ (↑ 100×), and N₂ (unchanged at 78%)');
      setText(mirT2, onW ? 'Air warms to ~37 °C & saturates over moist lungs — NEVER call mist CO₂!' : 'Next: check expired air temperature and water vapour saturation');
    }
    if (t >= at('lime') && t <= end('lime') + 0.3) {
      bubIn.upd(t, 0.8);
      bubOut.upd(t, 1.0);
      const cloud = P(t, at('lime') + 0.5, 2.2, ease);
      flOut.set(0.56, cloud > 0.35 ? '#F1F5F9' : '#BAE6FD');
      attr(flOut.liquid, 'opacity', (0.55 + 0.42 * cloud).toFixed(3));
    }
    if (t >= at('peas') && t <= end('peas') + 0.35) {
      const p = P(t, at('peas') + 0.3, 2.0, ease);
      thA.set(0.35 + 0.55 * p);
      thB.set(0.35);
      hwA.upd(t);
    }
  };
});
