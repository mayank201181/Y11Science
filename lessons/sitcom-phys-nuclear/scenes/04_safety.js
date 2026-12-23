/* Scene 4: Irradiation, contamination, uses & safety.
   SHOWPIECE: Animated Irradiation vs Contamination Warning Bench ->
   Internal vs External Hazard & DNA Damage -> Medical Tracers vs Radiotherapy ->
   Industrial Uses Twin Rig (Americium-241 Smoke Detector + Beta Foil Thickness Gauge) ->
   Lab S1 4-Step Safety Shield. */
scene('safety', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('joule');

  // 1. SHOWPIECE: Animated Irradiation vs Contamination Warning Bench ('bench')
  const benchPanel = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, benchPanel);
  T(benchPanel, 0, -192, 'IRRADIATION vs CONTAMINATION — WARNING BENCH', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: IRRADIATION (green/safe after switching off)
  E('rect', { x: -334, y: -158, width: 320, height: 368, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, benchPanel);
  T(benchPanel, -174, -124, 'IRRADIATION', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(benchPanel, -174, -98, 'External radiation only', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // External gamma emitter lamp at top of left panel
  E('rect', { x: -214, y: -82, width: 80, height: 28, rx: 6, fill: '#6D28D9', stroke: '#C4B5FD', 'stroke-width': 2 }, benchPanel);
  T(benchPanel, -174, -63, 'γ SOURCE', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const irBeams = G(benchPanel);
  [-202, -174, -146].forEach(bx => {
    E('path', { d: `M${bx},-52 Q${bx + 7},-34 ${bx},-16 Q${bx - 7},2 ${bx},20`, fill: 'none', stroke: '#A78BFA', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, irBeams);
  });
  // Sealed surgical syringe on bench
  E('rect', { x: -244, y: 26, width: 112, height: 22, rx: 5, fill: '#E2E8F0', stroke: '#38BDF8', 'stroke-width': 2.5 }, benchPanel);
  E('rect', { x: -268, y: 31, width: 24, height: 12, rx: 3, fill: '#94A3B8' }, benchPanel);
  E('line', { x1: -132, y1: 37, x2: -102, y2: 37, stroke: '#CBD5E1', 'stroke-width': 3 }, benchPanel);
  T(benchPanel, -174, 72, 'Sealed syringe / strawberries', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -316, y: 90, width: 284, height: 102, rx: 12, fill: 'rgba(12,24,38,0.85)', stroke: '#56D69B', 'stroke-width': 2 }, benchPanel);
  T(benchPanel, -174, 118, '✓ Object NOT radioactive!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(benchPanel, -174, 146, 'Stops instantly when shielded', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(benchPanel, -174, 172, '(just like switching off a torch!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right half: CONTAMINATION (red danger!)
  const contHalf = G(benchPanel);
  E('rect', { x: 14, y: -158, width: 320, height: 368, rx: 16, fill: 'rgba(127,29,29,0.34)', stroke: '#EF4444', 'stroke-width': 3 }, contHalf);
  T(contHalf, 174, -124, 'CONTAMINATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(contHalf, 174, -98, 'Radioactive atoms ON / IN object', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Glove / object covered in glowing radioactive dust atoms around perimeter so label stays 100% crisp!
  E('rect', { x: 96, y: -38, width: 156, height: 92, rx: 18, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, contHalf);
  T(contHalf, 174, 14, 'BODY / OBJECT', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const dustDots = [[114, -24], [174, -30], [234, -24], [116, 40], [232, 40]].map(([dx, dy]) => {
    const g = G(contHalf); tr(g, dx, dy);
    E('circle', { r: 14, fill: glow('#EF4444'), opacity: 0.85 }, g);
    E('circle', { r: 6.5, fill: '#FFE45C', stroke: '#EF4444', 'stroke-width': 2 }, g);
    return g;
  });
  T(contHalf, 174, 72, 'Unstable nuclei stuck inside/on!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 32, y: 90, width: 284, height: 102, rx: 12, fill: 'rgba(12,24,38,0.85)', stroke: '#EF4444', 'stroke-width': 2 }, contHalf);
  T(contHalf, 174, 118, '✗ Keeps emitting radiation!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(contHalf, 174, 146, 'Irradiates from within until', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(contHalf, 174, 172, 'decayed away or excreted!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Internal vs External Hazard & DNA Damage ('hazard')
  const hazPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, hazPanel);
  T(hazPanel, 0, -168, 'DNA DAMAGE  ·  EXTERNAL vs INTERNAL HAZARD', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hazPanel, 0, -128, 'Ionising radiation damages DNA → mutations, cell death, cancer risk & sickness', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -328, y: -96, width: 312, height: 244, rx: 16, fill: 'rgba(139,92,246,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, hazPanel);
  T(hazPanel, -172, -56, 'OUTSIDE THE BODY', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(hazPanel, -172, -14, 'GAMMA (γ) IS WORST!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hazPanel, -172, 28, 'Penetrates deep into organs.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(hazPanel, -172, 66, 'Alpha is stopped safely by', { size: 16.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(hazPanel, -172, 92, 'the outer layer of dead skin!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  E('rect', { x: 16, y: -96, width: 312, height: 244, rx: 16, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, hazPanel);
  T(hazPanel, 172, -56, 'INSIDE THE BODY', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(hazPanel, 172, -14, 'ALPHA (α) IS MOST LETHAL!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hazPanel, 172, 28, 'Inhaled radon or swallowed dust:', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(hazPanel, 172, 66, 'INTENSELY ionising — dumps', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(hazPanel, 172, 92, 'ALL energy into local soft tissue!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(hazPanel, 0, 184, 'Always specify WHETHER the source is OUTSIDE or INSIDE the body!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Medical Applications Compare ('medical')
  const medComp = sci11Compare(d.fg,
    {
      title: 'MEDICAL TRACERS (Tc-99m)',
      col: SCI11.sky,
      body: '**GAMMA (γ) emitter** — escapes body to gamma camera & weakly ionising (**NEVER alpha!**)\n\n**SHORT half-life (~6 h)**: long enough to scan, decays quickly to **minimise patient dose!**',
    },
    {
      title: 'RADIOTHERAPY (CANCER)',
      col: SCI11.emerald,
      body: 'Focused external **gamma beams** **ROTATED** around the patient (or from many angles).\n\nBeams intersect on the **tumour** (high lethal dose) while sparing healthy tissue!',
    },
    { w: 728 }
  );

  // 4. Industrial Uses Twin Rig ('industry')
  const indPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, indPanel);
  T(indPanel, 0, -178, 'INDUSTRIAL USES — MATCH RADIATION & HALF-LIFE!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: Smoke Detector (Americium-241, Alpha + Long t½)
  E('rect', { x: -330, y: -146, width: 660, height: 158, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, indPanel);
  T(indPanel, -310, -114, '1. SMOKE DETECTOR — Americium-241 (ALPHA + LONG t½)', { size: 17.5, weight: 800, fill: '#FFE45C' });
  // Mini schematic on left
  E('rect', { x: -308, y: -92, width: 32, height: 52, rx: 6, fill: '#F59E0B' }, indPanel);
  T(indPanel, -292, -61, 'α', { size: 20, weight: 800, anchor: 'middle', fill: '#0C1826' });
  E('line', { x1: -272, y1: -66, x2: -210, y2: -66, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, indPanel);
  const smokeCloud = E('circle', { cx: -238, cy: -66, r: 16, fill: '#94A3B8', opacity: 0.75 }, indPanel);
  E('rect', { x: -206, y: -92, width: 22, height: 52, rx: 4, fill: '#38BDF8' }, indPanel);
  T(indPanel, -166, -72, '• Alpha strongly ionises air → tiny steady current', { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
  T(indPanel, -166, -44, '• Smoke absorbs α → current drops → ALARM!', { size: 15.5, weight: 700, fill: '#56D69B', font: FB });
  T(indPanel, -166, -16, '• Safe outside: plastic case & few cm air stop α!', { size: 15.5, weight: 700, fill: '#FFE45C', font: FB });

  // Bottom box: Foil Thickness Gauge (Beta + Long t½)
  const foilBox = G(indPanel);
  E('rect', { x: -330, y: 28, width: 660, height: 166, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, foilBox);
  T(foilBox, -310, 60, '2. ALUMINIUM FOIL GAUGE — BETA + LONG t½', { size: 17.5, weight: 800, fill: '#38BDF8' });
  // Mini roller schematic on left
  E('circle', { cx: -278, cy: 96, r: 16, fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 2.5 }, foilBox);
  E('circle', { cx: -278, cy: 146, r: 16, fill: '#64748B', stroke: '#E2E8F0', 'stroke-width': 2.5 }, foilBox);
  E('rect', { x: -308, y: 117, width: 122, height: 8, rx: 2, fill: '#CBD5E1' }, foilBox);
  T(foilBox, -216, 94, 'β⁻', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -216, y1: 100, x2: -216, y2: 148, stroke: '#34D399', 'stroke-width': 3.5, 'stroke-dasharray': '5 3' }, foilBox);
  E('rect', { x: -232, y: 152, width: 32, height: 18, rx: 4, fill: '#0F766E' }, foilBox);
  T(foilBox, -166, 98, '• α blocked 100%; γ passes unchanged', { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(foilBox, -166, 128, '• β⁻ partly absorbed → count tracks foil thickness', { size: 15.5, weight: 700, fill: '#56D69B', font: FB });
  T(foilBox, -166, 158, '• Thicker foil → lower count → rollers press harder!', { size: 15.5, weight: 700, fill: '#FFE45C', font: FB });

  // 5. Lab S1 Safety Precautions ('precautions')
  const safeSteps = sci11Steps(d.fg, 'LAB S1 & NUCLEAR WORKER SAFETY RULES', [
    ['Lead Box', 'Store sources in **lead-lined boxes** when unused'],
    ['Tongs', 'Use **long tongs**; point **away from people/eyes**'],
    ['Time & Dist.', '**Minimise time** & **maximise distance** (**I ∝ 1/d²**)'],
    ['Monitor', '**Film badges** log dose; **shielded** waste burial'],
  ], { w: 726, stroke: SCI11.accent });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 200, y: 490, s: 0.95, mood: 'neutral' } } })
    .shot(at('hazard') - 0.05, { set: 'stage', cast: { cell: { x: 200, y: 470, s: 0.98, mood: 'annoyed' } } })
    .shot(at('medical') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('industry') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('precautions') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(benchPanel, at('bench') + 0.05, end('bench') + 0.2, 780, 378);
  d.pop(hazPanel, at('hazard') + 0.05, end('hazard') + 0.2, 780, 375);
  d.pop(medComp, at('medical') + 0.05, end('medical') + 0.2, 780, 375);
  d.pop(indPanel, at('industry') + 0.05, end('industry') + 0.2, 780, 376);
  d.pop(safeSteps, at('precautions') + 0.05, end('precautions') + 0.3, 780, 376);

  return t => {
    d.upd(t);
    if (t >= at('bench') && t <= end('bench') + 0.3) {
      const f = clamp((t - at('bench')) / Math.max(1, end('bench') - at('bench')));
      // External gamma beams pulse then turn OFF cleanly!
      op(irBeams, f < 0.42 ? 0.45 + 0.55 * wave(t, 0.35) : clamp(1 - (f - 0.42) / 0.15));
      op(contHalf, P(t, mid('bench', 0.48), 0.4, pop));
      dustDots.forEach((dd, i) => {
        const sc = 0.88 + 0.22 * wave(t, 0.7, i * 0.2);
        dd.firstChild.setAttribute('transform', `scale(${sc.toFixed(3)})`);
      });
    }
    if (t >= at('industry') && t <= end('industry') + 0.3) {
      tr(smokeCloud, -238 + 8 * Math.sin(t * 2.5), -66, 0.9 + 0.12 * wave(t, 1.0));
      op(foilBox, P(t, mid('industry', 0.48), 0.4, pop));
    }
    if (t >= at('precautions') && t <= end('precautions') + 0.35) {
      const f = clamp((t - at('precautions')) / Math.max(1, end('precautions') - at('precautions')));
      safeSteps.step(1 + f * 4.2);
    }
  };
});
