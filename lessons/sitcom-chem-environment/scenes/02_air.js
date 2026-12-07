/* Scene 2: Clean dry air & the 21% oxygen practical.
   SHOWPIECE 1: Clean Dry Air Composition Gauge (78% N2, 21% O2, 1% Ar, 0.04% CO2) + N≡N Triple Bond Card ->
   SHOWPIECE 2: Animated Dual Gas-Syringe Heated Copper-Turnings % O2 Rig (2Cu + O2 -> 2CuO, 100 -> 79 cm³,
   250 -> 52.5 O2 removed -> 197.5 cm³ left) -> Iron Wool & Phosphorus Alternatives -> 17% Pitfall Panel ->
   CO2 Fire Extinguisher & Fizzy Drinks Compare Card. */
scene('air', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE 1: Clean Dry Air Bar & Donut Gauge ('aircomp')
  const airPanel = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, airPanel);
  T(airPanel, 0, -176, 'COMPOSITION OF CLEAN DRY AIR (BY VOLUME)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(airPanel, 0, -148, 'Water vapour (1–4% in real air) removed first!', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Left: Clean SVG Donut ring centred at (-190, 12), r=86
  const donut = G(airPanel); tr(donut, -195, 16);
  const circ = 2 * Math.PI * 86;
  const segN = E('circle', { r: 86, fill: 'none', stroke: '#38BDF8', 'stroke-width': 34, 'stroke-dasharray': `${(0.78 * circ).toFixed(1)} ${circ.toFixed(1)}`, transform: 'rotate(-90)' }, donut);
  const segO = E('circle', { r: 86, fill: 'none', stroke: '#34D399', 'stroke-width': 34, 'stroke-dasharray': `${(0.21 * circ).toFixed(1)} ${circ.toFixed(1)}`, 'stroke-dashoffset': (-0.78 * circ).toFixed(1), transform: 'rotate(-90)' }, donut);
  const segA = E('circle', { r: 86, fill: 'none', stroke: '#A78BFA', 'stroke-width': 34, 'stroke-dasharray': `${(0.01 * circ).toFixed(1)} ${circ.toFixed(1)}`, 'stroke-dashoffset': (-0.99 * circ).toFixed(1), transform: 'rotate(-90)' }, donut);
  T(donut, 0, -4, 'CLEAN', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(donut, 0, 22, 'DRY AIR', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: 4 animated horizontal bars
  const gasBars = [
    ['Nitrogen (N₂)', '~78%', 0.78, '#38BDF8', 'Unreactive at room T'],
    ['Oxygen (O₂)', '~21%', 0.21, '#34D399', 'Combustion & respiration'],
    ['Argon (Ar) + noble', '~1%', 0.05, '#A78BFA', 'Completely inert'],
    ['Carbon dioxide (CO₂)', '~0.04%', 0.025, '#F5B731', 'NOT 0.4% or 4%!'],
  ].map(([name, pct, frac, col, note], i) => {
    const y = -94 + i * 74;
    const row = G(airPanel);
    T(row, -46, y, name, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(row, 322, y, pct, { size: 20, weight: 800, anchor: 'end', fill: col });
    const m = meter(row, { w: 368, h: 18, color: col });
    tr(m, -46, y + 10);
    T(row, -46, y + 48, note, { size: 15, weight: 700, fill: i === 3 ? '#FFE45C' : '#94A3B8', font: FB });
    return { row, m, frac };
  });

  // 2. N≡N Triple Bond Card ('n2bond')
  const cN2 = sci11Card(d.fg,
    '**WHY IS NITROGEN (N₂) SO UNREACTIVE?**\n• ✗ NEVER say: "Nitrogen is a noble gas!" (**Argon** is the noble gas!)\n• ✓ **N≡N** has a super-strong **triple covalent bond** (**~945 kJ/mol**)\n• Huge energy is needed to break it, so N₂ barely reacts at room temperature!',
    { w: 712, size: 23, tab: 'N≡N TRIPLE BOND', tabCol: '#0369A1', stroke: SCI11.sky, boldFill: '#FFE45C' });

  // 3. SHOWPIECE 2: Dual Gas-Syringe Heated Copper-Turnings Rig ('curig', 'cumath')
  const cuPanel = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, cuPanel);
  T(cuPanel, 0, -188, 'HEATED-COPPER % OXYGEN PRACTICAL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cuPanel, 0, -158, '2Cu(s)  +  O₂(g)  →  2CuO(s)   (pink copper → black copper(II) oxide)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Left syringe (barrel x: -292..-120, y: -112..-56)
  E('rect', { x: -292, y: -112, width: 172, height: 56, rx: 6, fill: 'rgba(200,230,250,0.08)', stroke: '#CFE7F5', 'stroke-width': 3 }, cuPanel);
  const gasL = E('rect', { x: -288, y: -108, width: 164, height: 48, fill: '#38BDF8', opacity: 0.35 }, cuPanel);
  const plungL = G(cuPanel);
  E('rect', { x: -292, y: -109, width: 14, height: 50, rx: 2, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, plungL);
  E('line', { x1: -292, y1: -84, x2: -326, y2: -84, stroke: '#E2E8F0', 'stroke-width': 6 }, plungL);
  E('line', { x1: -326, y1: -98, x2: -326, y2: -70, stroke: '#E2E8F0', 'stroke-width': 6, 'stroke-linecap': 'round' }, plungL);
  const volReadL = T(cuPanel, -206, -124, 'Start: 100 cm³ air', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Silica tube in centre (x: -120..120, y: -98..-70)
  E('rect', { x: -120, y: -98, width: 240, height: 28, rx: 4, fill: 'rgba(200,230,250,0.12)', stroke: '#CFE7F5', 'stroke-width': 3 }, cuPanel);
  const cuPink = E('rect', { x: -58, y: -94, width: 116, height: 20, rx: 4, fill: '#D97706', stroke: '#FBBF24', 'stroke-width': 2 }, cuPanel);
  const cuBlack = E('rect', { x: -58, y: -94, width: 96, height: 20, rx: 4, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2 }, cuPanel);
  T(cuPanel, 0, -110, 'Excess Cu turnings', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Bunsen burner beneath tube
  const bn = bunsen(cuPanel, 0.56);
  tr(bn, 0, 26);

  // Right syringe (barrel x: 120..292, y: -112..-56)
  E('rect', { x: 120, y: -112, width: 172, height: 56, rx: 6, fill: 'rgba(200,230,250,0.08)', stroke: '#CFE7F5', 'stroke-width': 3 }, cuPanel);
  const gasR = E('rect', { x: 124, y: -108, width: 130, height: 48, fill: '#34D399', opacity: 0.35 }, cuPanel);
  const plungR = G(cuPanel);
  E('rect', { x: 254, y: -109, width: 14, height: 50, rx: 2, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, plungR);
  E('line', { x1: 268, y1: -84, x2: 302, y2: -84, stroke: '#E2E8F0', 'stroke-width': 6 }, plungR);
  E('line', { x1: 302, y1: -98, x2: 302, y2: -70, stroke: '#E2E8F0', 'stroke-width': 6, 'stroke-linecap': 'round' }, plungR);
  const volReadR = T(cuPanel, 206, -124, 'End (cooled): 79 cm³', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Maths readout box at bottom of cuPanel
  const mathBox = G(cuPanel);
  E('rect', { x: -332, y: 46, width: 664, height: 164, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 3 }, mathBox);
  const mLine1 = T(mathBox, 0, 82, '% O₂ = ((100 − 79) ÷ 100) × 100  =  21%', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mLine2 = T(mathBox, 0, 122, 'Exam Drill (250 cm³ air):   21% × 250  =  52.5 cm³ O₂ removed', { size: 18, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  const mLine3 = T(mathBox, 0, 158, 'Remaining gas = 250 − 52.5  =  197.5 cm³ (≈ 198 cm³, mostly N₂!)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const mNote = T(mathBox, 0, 192, 'Copper reacts with O₂ ONLY — N₂, Ar & CO₂ stay untouched!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Alternative Practicals ('altprac')
  const altComp = sci11Compare(d.fg,
    { title: 'DAMP IRON WOOL', col: '#F59E0B', body: 'Wet iron wool rusts in a sealed tube inverted over water.\n\nO₂ is used up → water rises by **~one-fifth (~21%)**!' },
    { title: 'BURNING PHOSPHORUS', col: '#38BDF8', body: 'Phosphorus burns in a bell jar over water.\n\nO₂ consumed → water level rises by **~one-fifth (~21%)**!' },
    { w: 720 });

  // 5. 17% Pitfall Panel ('cooltrap')
  const trapSteps = sci11Steps(d.fg, 'WHY DID ROHAN GET 17% INSTEAD OF 21%?', [
    ['Reason 1', '**Insufficient copper** — pink Cu must remain!'],
    ['Reason 2', '**Not cooled** to room T — hot gas expands!'],
    ['Reason 3', 'Stopped heating too early (O₂ still left)'],
  ], { w: 724, stroke: '#EF4444' });

  // 6. CO2 Properties & Uses Compare Card ('co2uses')
  const co2Comp = sci11Compare(d.fg,
    { title: 'FIRE EXTINGUISHERS', col: '#FF6B6B', body: 'CO₂ is **denser than air** and **does not support combustion**.\n\nForms a heavy blanket excluding **oxygen**!' },
    { title: 'FIZZY DRINKS', col: '#38BDF8', body: 'CO₂ dissolves in water **under pressure**.\n\nReacts slightly to form weak **carbonic acid (H₂CO₃)** for tangy fizz!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('n2bond') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('curig') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cumath') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('altprac') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cooltrap') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('co2uses') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(airPanel, at('aircomp') + 0.05, end('aircomp') + 0.25, 780, 380);
  d.pop(cN2, at('n2bond') + 0.06, end('n2bond') + 0.2, 785, 375);
  d.pop(cuPanel, at('curig') + 0.05, end('cumath') + 0.25, 780, 382);
  d.pop(altComp, at('altprac') + 0.06, end('altprac') + 0.2, 780, 375);
  d.pop(trapSteps, at('cooltrap') + 0.05, end('cooltrap') + 0.2, 785, 375);
  d.pop(co2Comp, at('co2uses') + 0.06, end('co2uses') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('aircomp') - 0.05 && t <= end('aircomp') + 0.35) {
      gasBars.forEach(({ m, frac }, i) => {
        const p = P(t, at('aircomp') + 0.25 + i * 0.55, 0.9, easeOut);
        m.set(frac * p);
      });
      const pRing = P(t, at('aircomp') + 0.15, 1.5, easeOut);
      op(segN, pRing); op(segO, pRing); op(segA, pRing);
    }
    if (t >= at('curig') - 0.05 && t <= end('cumath') + 0.35) {
      bn.upd(t);
      const inMath = t >= at('cumath') - 0.05;
      bn.set(inMath ? 'off' : 'blue');
      // Plunger oscillates during curig, settles at 79 cm³ during cumath
      const osc = inMath ? 1 : wave(t - at('curig'), 2.2);
      const pOx = P(t, at('curig') + 0.6, 4.0, easeOut);
      const vol = lerp(100, 79, inMath ? 1 : pOx);
      const wL = inMath ? 0 : (1 - osc) * (vol / 100) * 164;
      const wR = inMath ? (79 / 100) * 164 : osc * (vol / 100) * 164;
      attr(gasL, 'x', -124 - wL); attr(gasL, 'width', Math.max(0, wL));
      tr(plungL, 164 - wL, 0);
      attr(gasR, 'width', Math.max(0, wR));
      tr(plungR, -130 + wR, 0);
      op(cuBlack, pOx); // leaves a small pink strip on right to prove excess Cu!
      setText(volReadL, inMath ? 'Start: 100 cm³ air' : `Pushing: ${Math.round(vol)} cm³`);
      setText(volReadR, inMath ? 'End (cooled): 79 cm³' : 'Heating Cu → CuO');
      op(mLine1, inMath ? P(t, at('cumath') + 0.1, 0.4, easeOut) : 0.35);
      op(mLine2, inMath ? P(t, mid('cumath', 0.42), 0.4, easeOut) : 0);
      op(mLine3, inMath ? P(t, mid('cumath', 0.68), 0.4, easeOut) : 0);
      op(mNote, inMath ? 1 : 0.85);
    }
    if (t >= at('cooltrap') && t <= end('cooltrap') + 0.3) {
      const f = clamp((t - at('cooltrap')) / Math.max(1, end('cooltrap') - at('cooltrap')));
      trapSteps.step(1 + f * 3.1);
    }
  };
});
