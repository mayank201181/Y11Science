/* Scene 3: Digestive enzymes, hydrolysis, bile emulsification & neutralisation, and the 37 C
   bile + lipase phenolphthalein practical.
   Bespoke showpieces: Enzyme Assembly-Line Breakdown Table, Flashing BILE IS NOT AN ENZYME!
   Animated Emulsification Droplet Splitter, and Side-by-Side 37 C Test-Tube Experiment. */
scene('enzymes', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Hydrolysis Molecular Scissors ('hydro')
  const hydroPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, hydroPanel);
  T(hydroPanel, 0, -168, 'CHEMICAL DIGESTION = HYDROLYSIS (+ H₂O)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hydroPanel, 0, -130, 'Enzymes add water to break bonds: **Large insoluble → Small soluble**', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  const hLeft = G(hydroPanel), hRight = G(hydroPanel);
  [-110, -44].forEach(x => { const m = molGlucose(hLeft, 28); tr(m, x, 0); });
  E('line', { x1: -82, y1: 0, x2: -72, y2: 0, stroke: '#FFE45C', 'stroke-width': 6 }, hLeft);
  [44, 110].forEach(x => { const m = molGlucose(hRight, 28); tr(m, x, 0); });
  E('line', { x1: 72, y1: 0, x2: 82, y2: 0, stroke: '#FFE45C', 'stroke-width': 6 }, hRight);
  const midBond = E('line', { x1: -16, y1: 0, x2: 16, y2: 0, stroke: '#FF6B6B', 'stroke-width': 7 }, hydroPanel);
  const h2o = molH2O(hydroPanel, 18, { letter: true });
  T(hydroPanel, 0, 128, '**Hydro-** (water) + **-lysis** (splitting) — opposite of condensation!', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece 1: Enzyme Assembly-Line Breakdown Table ('starch', 'prot', 'lip')
  const enzPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, enzPanel);
  T(enzPanel, 0, -192, 'ENZYME ASSEMBLY LINE — SUBSTRATES & PRODUCTS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rowsData = [
    { y: -116, col: '#F5B731', sub: 'STARCH', enz: 'Amylase (mouth/pancreas)\n→ Maltase (gut wall)', prod: 'MALTOSE\n→ GLUCOSE', site: 'pH 7 / 7–8' },
    { y: 12,   col: '#A78BFA', sub: 'PROTEIN', enz: 'Pepsin (stomach pH 2)\nTrypsin (duodenum pH 7–8)', prod: 'PEPTIDES\n→ AMINO ACIDS', site: 'pH 2 / 7–8' },
    { y: 140,  col: '#56D69B', sub: 'FAT (LIPID)', enz: 'Lipase\n(pancreas → small intestine)', prod: 'FATTY ACIDS\n+ GLYCEROL!', site: 'pH 7–8' },
  ];
  const enzRows = rowsData.map(r => {
    const g = G(enzPanel); tr(g, 0, r.y);
    E('rect', { x: -332, y: -52, width: 664, height: 106, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: r.col, 'stroke-width': 3 }, g);
    // Substrate box
    E('rect', { x: -316, y: -34, width: 132, height: 68, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: r.col, 'stroke-width': 2 }, g);
    T(g, -250, 8, r.sub, { size: 19, weight: 800, anchor: 'middle', fill: r.col });
    // Enzyme arrow & label
    arrow(g, -178, 12, 74, 12, { color: '#FFE45C', width: 4.5, head: 14 });
    T(g, -52, -22, r.enz, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 19 });
    T(g, -52, 38, r.site, { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    // Product box
    E('rect', { x: 84, y: -36, width: 232, height: 74, rx: 10, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2 }, g);
    T(g, 200, -4, r.prod, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 23 });
    return g;
  });

  // 3. Denaturation Alert Card ('denat')
  const denatPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, denatPanel);
  T(denatPanel, 0, -168, 'WHY STARCH DIGESTION STOPS IN THE STOMACH', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Normal amylase at pH 7; Right: Denatured amylase at pH 2
  E('rect', { x: -324, y: -124, width: 292, height: 220, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, denatPanel);
  T(denatPanel, -178, -90, 'MOUTH (pH ≈ 7)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M-230,20 A54,54 0 1,1 -126,20 L-156,20 L-178,-8 L-200,20 Z', fill: '#22C55E', stroke: '#ECFDF5', 'stroke-width': 3 }, denatPanel);
  T(denatPanel, -178, 68, 'Active site fits starch ✓', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  arrow(denatPanel, -24, -14, 24, -14, { color: '#EF4444', width: 5, head: 14 });
  E('rect', { x: 32, y: -124, width: 292, height: 220, rx: 16, fill: 'rgba(239,68,68,0.15)', stroke: '#EF4444', 'stroke-width': 2.5 }, denatPanel);
  T(denatPanel, 178, -90, 'STOMACH (HCl · pH ≈ 2)', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const warpEnz = E('path', { d: 'M126,20 C122,-42 238,-48 230,20 Q200,5 178,24 Q152,4 126,20 Z', fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 3 }, denatPanel);
  T(denatPanel, 178, 68, 'Active site WARPED ✗', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });
  const denChip = chip(denatPanel, 'DENATURED (shape changed) — NEVER say "KILLED"!', { size: 20, fill: '#991B1B', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(denChip, 0, 154);

  // 4. Showpiece 2: Flashing BILE IS NOT AN ENZYME! + Origin + Emulsification Splitter + Neutralisation
  const bilePanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, bilePanel);
  const bFlash = E('rect', { x: -324, y: -214, width: 648, height: 54, rx: 12, fill: '#991B1B', stroke: '#FFE45C', 'stroke-width': 3.5 }, bilePanel);
  T(bilePanel, 0, -178, 'BILE IS NOT AN ENZYME!', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });

  // Sub-layer A: Origin relay ('bile1')
  const bileOrigG = G(bilePanel);
  const origNodes = [
    [-228, 'LIVER', 'PRODUCES\nbile continuously', '#F59E0B'],
    [0,    'GALL BLADDER', 'STORES &\nconcentrates bile', '#56D69B'],
    [228,  'DUODENUM', 'Released via\nbile duct', '#38BDF8'],
  ];
  origNodes.forEach(([cx, hd, bd, col]) => {
    E('rect', { x: cx - 94, y: -96, width: 188, height: 176, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3.5 }, bileOrigG);
    T(bileOrigG, cx, -52, hd, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(bileOrigG, cx, 4, bd, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
  });
  arrow(bileOrigG, -130, -8, -98, -8, { color: '#FFE45C', width: 5, head: 14 });
  arrow(bileOrigG, 98, -8, 130, -8, { color: '#FFE45C', width: 5, head: 14 });
  T(bileOrigG, 0, 140, 'Exam trap: Gall bladder STORES bile — the **LIVER** makes it!', { size: 20, weight: 800, anchor: 'middle', fill: '#FECACA', boldFill: '#FFE45C', font: FB });

  // Sub-layer B: Animated Emulsification Droplet Splitter ('emul')
  const bileEmulG = G(bilePanel);
  T(bileEmulG, 0, -124, 'JOB 1: PHYSICAL EMULSIFICATION (LIKE DISH SOAP!)', { size: 21, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  const bigFat = E('circle', { cx: -210, cy: -8, r: 72, fill: ball('#F59E0B', '#B45309'), stroke: '#FDE68A', 'stroke-width': 4 }, bileEmulG);
  T(bileEmulG, -210, -12, 'LARGE FAT', { size: 17, weight: 800, anchor: 'middle', fill: '#451A03' });
  T(bileEmulG, -210, 12, 'GLOBULE', { size: 17, weight: 800, anchor: 'middle', fill: '#451A03' });
  T(bileEmulG, -210, 92, 'Small surface area', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  arrow(bileEmulG, -122, -8, -28, -8, { color: '#2DD4BF', width: 6, head: 18 });
  T(bileEmulG, -75, -32, '+ Bile salts', { size: 17, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  // 16 tiny droplets + circling lipase enzyme wedges
  const splitDots = [];
  const rr2 = rng(31);
  for (let i = 0; i < 16; i++) {
    const col = i % 4, row = Math.floor(i / 4);
    const tx = 36 + col * 68 + (rr2() - 0.5) * 10;
    const ty = -84 + row * 48 + (rr2() - 0.5) * 8;
    const dg = G(bileEmulG);
    E('circle', { r: 16, fill: 'none', stroke: '#2DD4BF', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, dg);
    E('circle', { r: 11, fill: ball('#F59E0B', '#B45309') }, dg);
    splitDots.push({ dg, tx, ty, ph: rr2() * TAU });
  }
  T(bileEmulG, 140, 108, 'HUGE surface area → Faster LIPASE!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const zeroChip = chip(bileEmulG, 'PHYSICAL CHANGE ONLY — ZERO CHEMICAL BONDS BROKEN BY BILE!', { size: 16, fill: '#0F766E', stroke: '#2DD4BF', sw: 2.5, color: '#FFFFFF' });
  tr(zeroChip, 0, 174);

  // Sub-layer C: Neutralisation ('neut')
  const bileNeutG = G(bilePanel);
  T(bileNeutG, 0, -120, 'JOB 2: NEUTRALISATION OF ACIDIC CHYME', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -316, y: -76, width: 176, height: 146, rx: 16, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 3 }, bileNeutG);
  T(bileNeutG, -228, -32, 'Stomach Chyme', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bileNeutG, -228, 16, 'pH ≈ 2', { size: 32, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(bileNeutG, -228, 48, '(Acidic HCl)', { size: 16, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  T(bileNeutG, -108, 6, '+', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -76, y: -76, width: 176, height: 146, rx: 16, fill: 'rgba(45,212,191,0.18)', stroke: '#2DD4BF', 'stroke-width': 3 }, bileNeutG);
  T(bileNeutG, 12, -32, 'Alkaline Bile', { size: 18, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(bileNeutG, 12, 8, '+ Pancreatic', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(bileNeutG, 12, 42, 'NaHCO₃', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(bileNeutG, 108, -2, 146, -2, { color: '#FFE45C', width: 5, head: 14 });
  E('rect', { x: 152, y: -76, width: 168, height: 146, rx: 16, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, bileNeutG);
  T(bileNeutG, 236, -32, 'Duodenum', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bileNeutG, 236, 16, 'pH 7–8', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bileNeutG, 236, 48, 'Optimum pH!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(bileNeutG, 0, 142, 'Without bile, duodenum stays too acidic → pancreatic enzymes slow down!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Showpiece 3: 37 C Water Bath Bile + Lipase Experiment ('exp')
  const expPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, expPanel);
  T(expPanel, 0, -190, 'PRACTICAL: EFFECT OF BILE ON LIPASE (37 °C)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Water bath tank
  E('rect', { x: -290, y: -12, width: 580, height: 148, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 3 }, expPanel);
  T(expPanel, 0, 120, '37 °C Water Bath (body temperature — controlled variable)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Tube A (with Bile) vs Tube B (with Water CONTROL)
  const tubeA = testTube(expPanel, 56, 178, { level: 0.72, liquid: '#EC4899' }); tr(tubeA, -145, -18);
  const tubeB = testTube(expPanel, 56, 178, { level: 0.72, liquid: '#EC4899' }); tr(tubeB, 145, -18);
  T(expPanel, -145, -138, 'TUBE A (+ BILE)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(expPanel, 145, -138, 'TUBE B (+ WATER · CONTROL!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const statA = T(expPanel, -145, 92, 'Pink → Colourless FAST!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const statB = T(expPanel, 145, 92, 'Stays pink longer', { size: 17, weight: 800, anchor: 'middle', fill: '#F9A8D4', font: FB });
  T(expPanel, 0, 170, 'Milk + lipase + Na₂CO₃ + **phenolphthalein** (pink in alkali → colourless in acid)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(expPanel, 0, 202, 'Lipase makes acidic **fatty acids** → pH falls faster in Tube A (more surface area!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('starch') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('denat') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('prot') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('lip') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('bile1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('emul') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('neut') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('exp') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(hydroPanel, at('hydro') + 0.05, end('hydro') + 0.2, 780, 380);
  // Show enzyme table for starch, hide for denat, then show a clean second instance (or keep single window via manual op!)
  // Remember: avoid double d.pop on same element -> manage enzPanel smoothly across starch & prot..lip!
  d.pop(denatPanel, at('denat') + 0.05, end('denat') + 0.2, 785, 380);
  d.pop(bilePanel, at('bile1') + 0.05, end('neut') + 0.2, 780, 385);
  d.pop(expPanel, at('exp') + 0.05, end('exp') + 0.3, 780, 385);
  op(enzPanel, 0);

  return t => {
    d.upd(t);
    // Hydrolysis water-splitting animation
    if (t >= at('hydro') && t <= end('hydro') + 0.3) {
      const sp = P(t, mid('hydro', 0.35), 0.9);
      tr(hLeft, -sp * 42, 0);
      tr(hRight, sp * 42, 0);
      op(midBond, 1 - sp);
      tr(h2o, 0, lerp(-86, 0, P(t, at('hydro') + 0.2, 0.7)));
    }
    // Enzyme table visibility & row spotlight (starch, then prot & lip)
    const onStarch = t >= at('starch') - 0.02 && t <= end('starch') + 0.22;
    const onProtLip = t >= at('prot') - 0.02 && t <= end('lip') + 0.22;
    if (onStarch) {
      sci11Out(enzPanel, t, at('starch') + 0.05, end('starch') + 0.2, 780, 385);
      enzRows.forEach((r, i) => op(r, i === 0 ? 1 : 0.32));
    } else if (onProtLip) {
      sci11Out(enzPanel, t, at('prot') + 0.05, end('lip') + 0.2, 780, 385);
      const onLip = t >= at('lip') - 0.05;
      enzRows.forEach((r, i) => op(r, (onLip ? i === 2 : i === 1) ? 1 : 0.32));
    } else {
      op(enzPanel, 0);
    }
    // Denaturation subtle wobble
    if (t >= at('denat') && t <= end('denat') + 0.3) {
      tr(warpEnz, Math.sin(t * 7) * 3, 0);
    }
    // Flashing BILE IS NOT AN ENZYME panel across bile1, emul, neut
    if (t >= at('bile1') && t <= end('neut') + 0.3) {
      const fl = wave(t, 0.7);
      attr(bFlash, 'fill', fl > 0.5 ? '#DC2626' : '#991B1B');
      const isEmul = t >= at('emul') - 0.05 && t < at('neut') - 0.05;
      const isNeut = t >= at('neut') - 0.05;
      op(bileOrigG, (!isEmul && !isNeut) ? 1 : 0);
      op(bileEmulG, isEmul ? 1 : 0);
      op(bileNeutG, isNeut ? 1 : 0);
      if (isEmul) {
        const sp = P(t, at('emul') + 0.35, 1.3, pop);
        tr(bigFat, 0, Math.sin(t * 3) * 3);
        splitDots.forEach(({ dg, tx, ty, ph }) => {
          const x = lerp(-150, tx, clamp(sp));
          const y = lerp(-8, ty, clamp(sp));
          tr(dg, x + Math.cos(t * 3 + ph) * 3, y + Math.sin(t * 3.2 + ph) * 3);
        });
      }
    }
    // 37 C test-tube phenolphthalein colour fade
    if (t >= at('exp') && t <= end('exp') + 0.3) {
      const f = P(t, mid('exp', 0.35), 2.5);
      // Tube A fades pink -> colourless rapidly
      const rA = Math.round(lerp(236, 226, f)), gA = Math.round(lerp(72, 232, f)), bA = Math.round(lerp(153, 240, f));
      tubeA.set(0.72, `rgb(${rA},${gA},${bA})`);
      // Tube B stays pink (barely fades)
      const fB = f * 0.18;
      const rB = Math.round(lerp(236, 226, fB)), gB = Math.round(lerp(72, 232, fB)), bB = Math.round(lerp(153, 240, fB));
      tubeB.set(0.72, `rgb(${rB},${gB},${bB})`);
      op(statA, P(t, mid('exp', 0.5), 0.4));
      op(statB, P(t, mid('exp', 0.5), 0.4));
    }
  };
});
