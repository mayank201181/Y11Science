/* Scene 4: Greenhouse effect, carbon cycle & climate.
   Natural vs Enhanced Contrast -> SHOWPIECE: Animated Greenhouse Short-Wave Solar vs Long-Wave IR Bounce Diagram
   with vibrating CO2 & CH4 molecules & slamming NOT THE OZONE LAYER! stamp -> Why N2/O2/Ar ≠ GHGs + Venus Analogy ->
   CO2 & CH4 Sources (Deforestation Double Blow) -> Animated Carbon Cycle Balance Loop -> Climate Impacts & Strategies. */
scene('greenhouse', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Natural vs Enhanced Contrast ('natural')
  const natComp = sci11Compare(d.fg,
    { title: 'WITHOUT GREENHOUSE GASES', col: '#38BDF8', body: 'Earth average surface temp:\n\n**−18 °C** (frozen planet!)\n\nThe **natural** greenhouse effect is essential for life!' },
    { title: 'NATURAL vs ENHANCED (4BI1)', col: '#F59E0B', body: 'Natural GHGs keep Earth at **+15 °C**.\n\nHuman emissions raise CO₂ & CH₄ → **enhanced greenhouse effect** → climate change!' },
    { w: 720 });

  // 2. SHOWPIECE: Short-Wave Solar vs Long-Wave IR Bounce Diagram + NOT THE OZONE LAYER! ('irmech', 'ozonetrap')
  const ghPanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: '#08111F', stroke: SCI11.gold, 'stroke-width': 4 }, ghPanel);
  T(ghPanel, 0, -196, 'GREENHOUSE EFFECT: SHORT SOLAR IN → LONG IR TRAPPED', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Space band, Atmosphere layer, Earth surface
  E('rect', { x: -336, y: -172, width: 672, height: 112, rx: 10, fill: '#0B172A' }, ghPanel);
  E('rect', { x: -336, y: -60, width: 672, height: 112, fill: 'rgba(30,64,175,0.34)', stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '8 6' }, ghPanel);
  T(ghPanel, -318, -36, 'ATMOSPHERE (CO₂ & CH₄)', { size: 15, weight: 800, fill: '#93C5FD' });
  E('rect', { x: -336, y: 52, width: 672, height: 94, rx: 10, fill: linGrad('#15803D', '#064E3B', true), stroke: '#56D69B', 'stroke-width': 2.5 }, ghPanel);
  T(ghPanel, 0, 108, "EARTH'S WARM SURFACE", { size: 20, weight: 800, anchor: 'middle', fill: '#D1FAE5' });

  // Sun top-right
  const sn = sun(ghPanel, 30);
  tr(sn, 266, -118);

  // Incoming short-wavelength solar ray (gold solid arrow straight through atmosphere to Earth)
  const solArr = arrow(ghPanel, 224, -96, 118, 50, { color: '#FBBF24', width: 6 });
  T(ghPanel, 260, -14, '1. Short-wave Solar', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ghPanel, 260, 8, '(visible / UV in)', { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Vibrating GHG molecules in atmosphere
  const ghMols = [
    [-218, -12, 'CO₂'],
    [-76, -16, 'CH₄'],
    [48, -22, 'CO₂'],
  ].map(([mx, my, lbl]) => {
    const mg = G(ghPanel); tr(mg, mx, my);
    E('ellipse', { rx: 30, ry: 18, fill: '#10B981', stroke: '#A7F3D0', 'stroke-width': 2.5 }, mg);
    T(mg, 0, 6, lbl, { size: 16.5, weight: 800, anchor: 'middle', fill: '#06281E' });
    return { mg, mx, my };
  });

  // Outgoing long-wave IR arrow from Earth up to GHG molecule
  const irUp = arrow(ghPanel, -34, 52, -70, 4, { color: '#FB7185', width: 6 });
  T(ghPanel, -26, 36, '2. Long-wave IR out', { size: 14.5, weight: 800, fill: '#FDA4AF' });

  // Re-radiated IR arrows back down to Earth & in all directions
  const irBack1 = arrow(ghPanel, -92, 2, -138, 52, { color: '#EF4444', width: 6 });
  const irBack2 = arrow(ghPanel, -202, 8, -172, 52, { color: '#EF4444', width: 5 });
  const irSpace = arrow(ghPanel, -76, -36, -104, -104, { color: '#FB7185', width: 4 });
  T(ghPanel, -258, 34, '3. IR re-radiated', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const ghBanner = chip(ghPanel, 'ABSORB & RE-RADIATE IR  (NEVER JUST "LIKE A BLANKET"!)', { size: 17.5, fill: '#0F172A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(ghBanner, 0, 190);

  // Ozone trap stamp + note
  const ozStamp = sci11Stamp(ghPanel, 'NOT THE OZONE LAYER!', '#EF4444');
  tr(ozStamp, 0, -28, 0.72);
  const ozChip = chip(ghPanel, 'CFCs damaged ozone (UV)  ≠  CO₂ & CH₄ trapping outgoing IR!', { size: 17, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(ozChip, 0, 190);

  // 3. Why N2/O2/Ar ≠ GHGs + Venus Analogy ('ghgmols')
  const molComp = sci11Compare(d.fg,
    { title: 'WHY N₂, O₂ & Ar ≠ GHGs', col: '#94A3B8', body: 'Symmetrical diatomic (**N₂, O₂**) & monatomic (**Ar**) lack IR-active bond vibrations.\n\n**CO₂** & **CH₄** bonds vibrate at **IR** frequencies → absorb & re-radiate IR!' },
    { title: 'VENUS EXTREME PROOF', col: '#F59E0B', body: 'Venus atmosphere = **~96% CO₂**.\n\nSurface = **~465 °C** — hotter than Mercury despite being farther from the Sun!' },
    { w: 720 });

  // 4. CO2 & CH4 Sources ('ghgsrc')
  const srcComp = sci11Compare(d.fg,
    { title: 'CARBON DIOXIDE (CO₂)', col: '#38BDF8', body: '• Fossil-fuel **combustion** & **cement**\n• **Deforestation** (DOUBLE blow!): burning trees adds CO₂ AND fewer trees = **less photosynthesis**!' },
    { title: 'METHANE (CH₄)', col: '#56D69B', body: '• **Cattle** digestion (enteric fermentation)\n• Flooded **rice paddies**\n• Organic waste in **landfill** sites & gas leaks!' },
    { w: 720 });

  // 5. Animated Carbon Cycle Balance Loop ('ccycle')
  const ccPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, ccPanel);
  T(ccPanel, 0, -178, 'THE CARBON CYCLE (4BI1) — SINKS vs SOURCES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: Atmospheric CO2
  E('rect', { x: -165, y: -148, width: 330, height: 56, rx: 14, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, ccPanel);
  T(ccPanel, 0, -112, 'ATMOSPHERIC CO₂ (~0.04%)', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Left (REMOVES CO2)
  const ccRem = G(ccPanel);
  E('rect', { x: -330, y: -44, width: 306, height: 228, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, ccRem);
  T(ccRem, -177, -10, 'REMOVES CO₂ (SINKS)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ccRem, -177, 26, '1. Photosynthesis:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ccRem, -177, 54, '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ccRem, -177, 94, '2. Dissolving in oceans', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(ccRem, -177, 134, '(Cannot take up all extra CO₂)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const arrDown = arrow(ccPanel, -120, -90, -175, -46, { color: '#56D69B', width: 6 });

  // Right (ADDS CO2)
  const ccAdd = G(ccPanel);
  E('rect', { x: 24, y: -44, width: 306, height: 228, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 3 }, ccAdd);
  T(ccAdd, 177, -10, 'ADDS CO₂ (SOURCES)', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(ccAdd, 177, 26, '• Respiration (plants/animals)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ccAdd, 177, 56, '• Combustion of fossil fuels', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ccAdd, 177, 86, '• Microbial decomposition', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ccAdd, 177, 118, '• Thermal decomposition:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(ccAdd, 177, 146, 'CaCO₃ → CaO + CO₂', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  const arrUp = arrow(ccPanel, 175, -46, 120, -90, { color: '#FF6B6B', width: 6 });

  // 6. Climate Impacts & Strategies ('climate')
  const climSteps = sci11Steps(d.fg, 'CUTTING EMISSIONS (CLIMATE STRATEGIES)', [
    ['Renewables', 'Solar, wind, hydro — **no combustion, no CO₂**'],
    ['CCS', '**Carbon capture & storage** traps power-station CO₂'],
    ['Carbon Sinks', '**Reforestation** removes CO₂ by photosynthesis'],
    ['Cut CH₄', 'Livestock diet tweaks & **landfill gas capture**'],
  ], { w: 726, stroke: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('irmech') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ozonetrap') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('ghgmols') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('ghgsrc') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('ccycle') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('climate') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(at('ozonetrap') + 0.12, 9);

  d.pop(natComp, at('natural') + 0.06, end('natural') + 0.2, 780, 375);
  d.pop(ghPanel, at('irmech') + 0.05, end('ozonetrap') + 0.25, 780, 382);
  d.pop(molComp, at('ghgmols') + 0.06, end('ghgmols') + 0.2, 785, 375);
  d.pop(srcComp, at('ghgsrc') + 0.06, end('ghgsrc') + 0.2, 785, 375);
  d.pop(ccPanel, at('ccycle') + 0.05, end('ccycle') + 0.25, 780, 382);
  d.pop(climSteps, at('climate') + 0.05, end('climate') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('irmech') - 0.05 && t <= end('ozonetrap') + 0.35) {
      sn.upd(t);
      const inOz = t >= at('ozonetrap') - 0.05;
      solArr.set(P(t, at('irmech') + 0.2, 1.0, easeOut));
      irUp.set(P(t, mid('irmech', 0.36), 0.9, easeOut));
      irBack1.set(P(t, mid('irmech', 0.62), 0.9, easeOut));
      irBack2.set(P(t, mid('irmech', 0.68), 0.9, easeOut));
      irSpace.set(P(t, mid('irmech', 0.65), 0.9, easeOut));
      ghMols.forEach(({ mg, mx, my }, i) => {
        const vib = t >= mid('irmech', 0.52) ? Math.sin(t * 18 + i * 2) * 3.5 : 0;
        tr(mg, mx + vib, my + Math.cos(t * 15 + i) * (vib ? 2 : 0));
      });
      op(ghBanner, inOz ? 0 : 1);
      op(ozChip, inOz ? 1 : 0);
      if (inOz) ozStamp.set(P(t, at('ozonetrap') + 0.12, 0.36, linear));
      else op(ozStamp, 0);
    }
    if (t >= at('ccycle') - 0.05 && t <= end('ccycle') + 0.35) {
      arrDown.set(P(t, at('ccycle') + 0.2, 0.6, easeOut));
      op(ccRem, P(t, at('ccycle') + 0.15, 0.5, easeOut));
      arrUp.set(P(t, mid('ccycle', 0.45), 0.6, easeOut));
      op(ccAdd, P(t, mid('ccycle', 0.42), 0.5, easeOut));
    }
    if (t >= at('climate') && t <= end('climate') + 0.3) {
      const f = clamp((t - at('climate')) / Math.max(1, end('climate') - at('climate')));
      climSteps.step(1 + f * 4.1);
    }
  };
});
