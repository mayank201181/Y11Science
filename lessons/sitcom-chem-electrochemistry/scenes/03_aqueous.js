/* Scene 3: Aqueous selectivity & brine.
   SHOWPIECE 3A/3B: Aqueous Discharge Priority Traffic Light for Cathode (-) & Anode (+).
   SHOWPIECE 3C: Animated Chlor-Alkali Brine Tank (H2 + Cl2 + NaOH left in the tub).
   Plus Water Ionisation, Dilute vs Conc NaCl compare, Dilute H2SO4 2:1 volume tubes, Uses Board, and 3 Gas Tests. */
scene('aqueous', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Water Ionises — 4 Competing Ions ('water')
  const watG = G(d.fg);
  E('rect', { x: -355, y: -214, width: 710, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, watG);
  T(watG, 0, -170, 'AQUEOUS SOLUTION — WATER ADDS COMPETING IONS!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wEq = chip(watG, 'H₂O  ⇌  H⁺  +  OH⁻', { size: 28, fill: '#0C4A6E', stroke: '#38BDF8', sw: 3, color: '#FFFFFF' });
  tr(wEq, 0, -104);
  E('rect', { x: -326, y: -44, width: 314, height: 186, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.8 }, watG);
  T(watG, -169, -6, 'AT CATHODE (−)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(watG, -169, 44, 'Metal ion (M⁺)\nvs  H⁺  from water', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(watG, -169, 114, 'Only ONE discharges!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 12, y: -44, width: 314, height: 186, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.8 }, watG);
  T(watG, 169, -6, 'AT ANODE (+)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(watG, 169, 44, 'Non-metal ion (X⁻)\nvs  OH⁻  from water', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(watG, 169, 114, 'Selective discharge!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(watG, 0, 182, 'Always list ALL 4 ions present before predicting products!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. SHOWPIECE 3A: Cathode (-) Priority Traffic Light ('cath_rule')
  const catG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.good, 'stroke-width': 4 }, catG);
  T(catG, 0, -198, 'CATHODE (−) DISCHARGE PRIORITY TRAFFIC LIGHT', { size: 20.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Traffic-light housing on left (x -290..-210)
  E('rect', { x: -322, y: -152, width: 88, height: 298, rx: 24, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 3.5 }, catG);
  const cLightRed = E('circle', { cx: -278, cy: -86, r: 28, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 3 }, catG);
  const cLightAmb = E('circle', { cx: -278, cy: -3, r: 22, fill: '#F59E0B', opacity: 0.45 }, catG);
  const cLightGrn = E('circle', { cx: -278, cy: 84, r: 28, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 3 }, catG);

  // Top box: More reactive than H -> H2 gas
  E('rect', { x: -214, y: -158, width: 548, height: 128, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.8 }, catG);
  T(catG, -192, -122, 'ABOVE HYDROGEN:  K · Na · Ca · Mg · Al · Zn · Fe', { size: 17.5, weight: 800, fill: '#FCA5A5' });
  T(catG, -192, -88, 'Metal stays in solution as ion → HYDROGEN GAS forms!', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  T(catG, -192, -52, '2H⁺ + 2e⁻ → H₂   (NEVER K or Na metal in water!)', { size: 18.5, weight: 800, fill: '#FFE45C' });

  // Hydrogen divider line
  E('line', { x1: -214, y1: -3, x2: 334, y2: -3, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '10 6' }, catG);
  const hDiv = chip(catG, 'HYDROGEN (H) BENCHMARK', { size: 15, h: 30, fill: '#78350F', stroke: '#FFE45C', sw: 2, color: '#FFE45C' });
  tr(hDiv, 60, -3);

  // Bottom box: Less reactive than H -> Metal deposited
  E('rect', { x: -214, y: 24, width: 548, height: 122, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.8 }, catG);
  T(catG, -192, 60, 'BELOW HYDROGEN:  Cu²⁺ · Ag⁺ · Au', { size: 18.5, weight: 800, fill: '#86EFAC' });
  T(catG, -192, 92, 'Metal ion is discharged → METAL DEPOSITED on cathode!', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  T(catG, -192, 126, 'e.g.  Cu²⁺ + 2e⁻ → Cu   ·   Ag⁺ + e⁻ → Ag', { size: 18.5, weight: 800, fill: '#56D69B' });

  const noKStamp = sci11Stamp(catG, 'NO POTASSIUM IN WATER!', '#EF4444');
  tr(noKStamp, 0, 192, 0.44);

  // 3. SHOWPIECE 3B: Anode (+) Priority Traffic Light — Inert Electrodes ('an_rule')
  const anG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, anG);
  T(anG, 0, -198, 'ANODE (+) DISCHARGE PRIORITY TRAFFIC LIGHT (INERT)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  E('rect', { x: -322, y: -146, width: 88, height: 288, rx: 24, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 3.5 }, anG);
  const aLightGrn = E('circle', { cx: -278, cy: -74, r: 30, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 3 }, anG);
  const aLightAmb = E('circle', { cx: -278, cy: 70, r: 30, fill: '#F59E0B', stroke: '#FDE68A', 'stroke-width': 3 }, anG);

  E('rect', { x: -214, y: -146, width: 548, height: 134, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, anG);
  T(anG, -192, -108, 'PRIORITY 1:  CONCENTRATED HALIDE  (Cl⁻, Br⁻, I⁻)', { size: 18, weight: 800, fill: '#38BDF8' });
  T(anG, -192, -74, 'Halide discharges → HALOGEN EVOLVED!', { size: 18.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(anG, -192, -36, '2Cl⁻ → Cl₂ + 2e⁻    ·    2Br⁻ → Br₂ + 2e⁻', { size: 19, weight: 800, fill: '#FFE45C' });

  E('rect', { x: -214, y: 8, width: 548, height: 134, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.8 }, anG);
  T(anG, -192, 46, 'PRIORITY 2:  ALL OTHER CASES  (SO₄²⁻, NO₃⁻, DILUTE HALIDE)', { size: 16.5, weight: 800, fill: '#FDE68A' });
  T(anG, -192, 80, 'Hydroxide from water discharges → OXYGEN EVOLVED!', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  T(anG, -192, 118, '4OH⁻ → O₂ + 2H₂O + 4e⁻   (MEMORISE COLD!)', { size: 19, weight: 800, fill: '#56D69B' });

  const anNote = chip(anG, 'Active same-metal anode? Anode dissolves instead (M → Mⁿ⁺ + ne⁻)!', { size: 16.5, fill: '#312E81', stroke: '#A78BFA', sw: 2.5, color: '#FFFFFF' });
  tr(anNote, 0, 192);

  // 4. Dilute vs Concentrated NaCl(aq) ('conc')
  const concCmp = sci11Compare(d.fg,
    { title: 'DILUTE NaCl(aq) → O₂', col: SCI11.gold, body: '• **OH⁻** is easier to oxidise than Cl⁻\n• Low **[Cl⁻]** → OH⁻ wins at anode\n• **4OH⁻ → O₂ + 2H₂O + 4e⁻**\n• NEVER say solution "runs out" of halide!' },
    { title: 'CONCENTRATED NaCl(aq) → Cl₂', col: SCI11.sky, body: '• Huge number of **Cl⁻** ions crowd the anode surface\n• Outcompete OH⁻ by **preferential discharge**\n• **2Cl⁻ → Cl₂ + 2e⁻** (chlor-alkali!)' },
    { w: 720 });

  // 5. Dilute H2SO4 2:1 Volume Split ('acid')
  const acG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, acG);
  T(acG, 0, -184, 'DILUTE SULFURIC ACID (H₂SO₄) — 2 : 1 WATER DECOMPOSITION', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two gas collection tubes side by side
  const h2Tube = testTube(acG, 62, 224, { level: 0.34, liquid: '#38BDF8', opacity: 0.35 }); tr(h2Tube, -155, -18);
  const o2Tube = testTube(acG, 62, 224, { level: 0.67, liquid: '#38BDF8', opacity: 0.35 }); tr(o2Tube, 155, -18);
  T(acG, -155, -72, '2 VOL\nH₂', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(acG, 155, -94, '1 VOL\nO₂', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B5C' });
  const h2Bub = bubbles(acG, -172, -16, 34, 96, { n: 8, r: 5, speed: 0.55, color: '#56D69B', seed: 41 });
  const o2Bub = bubbles(acG, 138, 12, 34, 68, { n: 5, r: 5, speed: 0.4, color: '#FF6B5C', seed: 42 });

  T(acG, -155, 130, 'CATHODE (−)\n2H⁺ + 2e⁻ → H₂', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(acG, 155, 130, 'ANODE (+)\n4OH⁻ → O₂ + 2H₂O + 4e⁻', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FF6B5C' });
  T(acG, 0, -20, '2 : 1\nBY VOLUME', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(acG, 0, 198, 'Net result: H₂O splits into H₂ and O₂ · H₂SO₄ remains as electrolyte!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. SHOWPIECE 3C: Animated Chlor-Alkali Brine Tank ('brine')
  const brG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, brG);
  T(brG, 0, -198, 'CONCENTRATED BRINE NaCl(aq) — THE CHLOR-ALKALI TRIO', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const brBk = beaker(brG, 410, 196, { level: 0.80, liquid: '#6D28D9', opacity: 0.28, marks: false });
  tr(brBk, 0, -10);
  // Left Anode (+) & Right Cathode (-)
  E('rect', { x: -162, y: -116, width: 28, height: 174, rx: 5, fill: '#475569', stroke: '#38BDF8', 'stroke-width': 3 }, brG);
  T(brG, -148, -84, '+', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 134, y: -116, width: 28, height: 174, rx: 5, fill: '#475569', stroke: '#56D69B', 'stroke-width': 3 }, brG);
  T(brG, 148, -84, '−', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pale yellow-green Cl2 bubbles at anode; white H2 bubbles at cathode
  const clBub = bubbles(brG, -176, -152, 56, 150, { n: 9, r: 7.5, speed: 0.45, color: '#BEF264', fill: 'rgba(190,242,100,0.45)', seed: 51 });
  const brH2Bub = bubbles(brG, 120, -152, 56, 150, { n: 9, r: 7, speed: 0.5, color: '#F8FAFC', fill: 'rgba(248,250,252,0.35)', seed: 52 });

  T(brG, -264, -70, 'ANODE (+)\nCl₂ gas\n2Cl⁻→Cl₂+2e⁻', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BEF264' });
  T(brG, 264, -70, 'CATHODE (−)\nH₂ gas\n2H⁺+2e⁻→H₂', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Remaining Na+ & OH- glowing in tub
  const naohPill = chip(brG, 'LEFT IN TUB:  Na⁺ + OH⁻  →  NaOH(aq)  (Alkaline!)', { size: 17.5, fill: '#4C1D95', stroke: '#C4B5FD', sw: 2.5, color: '#FFE45C' });
  tr(naohPill, 0, 124);
  const trioPill = chip(brG, 'BRINE TRIO:  H₂  +  Cl₂  +  NaOH', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(trioPill, 0, 188);

  // 7. Chlor-Alkali Uses 3-Column Board ('uses')
  const useG = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, useG);
  T(useG, 0, -176, 'CHLOR-ALKALI PROCESS — 3 PRODUCTS & INDUSTRIAL USES', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    [-228, 'CHLORINE (Cl₂)', '#BEF264', '• Water treatment\n  (pools & drinking)\n• Making bleach\n• Making HCl\n• Making PVC plastic'],
    [0, 'HYDROGEN (H₂)', '#38BDF8', '• Making ammonia\n  (Haber process)\n• Making margarine\n  (hydrogenation)\n• Clean fuel'],
    [228, 'NaOH SOLUTION', '#C4B5FD', '• Soap & detergents\n• Purifying bauxite\n  (aluminium ore)\n• Making paper\n• Controlling pH'],
  ];
  cols.forEach(([cx, head, col, body]) => {
    E('rect', { x: cx - 106, y: -134, width: 212, height: 326, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, useG);
    T(useG, cx, -98, head, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(useG, cx - 92, -52, body, { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB, lh: 28 });
  });

  // 8. Three Lab Gas Tests ('tests')
  const tstG = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, tstG);
  T(tstG, 0, -176, 'LAB GAS TESTS AT THE ELECTRODES — OBSERVATIONS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tCols = [
    [-226, 'HYDROGEN (H₂)', '#56D69B', 'Colourless bubbles', 'Lit splint gives\nSQUEAKY POP!'],
    [0, 'OXYGEN (O₂)', '#FF6B5C', 'Colourless bubbles', 'RELIGHTS a\nglowing splint!'],
    [226, 'CHLORINE (Cl₂)', '#BEF264', 'Pale yellow-green\nchoking gas', 'BLEACHES damp\nlitmus WHITE\n(often red first)'],
  ];
  tCols.forEach(([cx, head, col, obs, res]) => {
    E('rect', { x: cx - 106, y: -134, width: 212, height: 326, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, tstG);
    T(tstG, cx, -98, head, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    const tt = testTube(tstG, 36, 98, { level: 0.25, liquid: col, opacity: 0.35 }); tr(tt, cx, -24);
    T(tstG, cx, 56, obs, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(tstG, cx, 118, res, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cathrule') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('anrule') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('conc') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('acid') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('brine') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('uses') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('tests') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(mid('cathrule', 0.62), 7);

  d.pop(watG, at('water') + 0.05, end('water') + 0.2, 780, 380);
  d.pop(catG, at('cathrule') + 0.05, end('cathrule') + 0.2, 780, 388);
  d.pop(anG, at('anrule') + 0.05, end('anrule') + 0.2, 780, 388);
  d.pop(concCmp, at('conc') + 0.06, end('conc') + 0.2, 785, 375);
  d.pop(acG, at('acid') + 0.05, end('acid') + 0.2, 780, 385);
  d.pop(brG, at('brine') + 0.05, end('brine') + 0.2, 780, 388);
  d.pop(useG, at('uses') + 0.05, end('uses') + 0.2, 780, 385);
  d.pop(tstG, at('tests') + 0.05, end('tests') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cathrule') && t <= end('cathrule') + 0.3) {
      const hi = t >= mid('cathrule', 0.45);
      attr(cLightGrn, 'opacity', hi ? 0.4 : 1);
      attr(cLightRed, 'opacity', hi ? 1 : 0.4);
      attr(cLightAmb, 'opacity', 0.35 + 0.25 * wave(t, 1.4));
      if (t >= mid('cathrule', 0.62)) noKStamp.set(P(t, mid('cathrule', 0.62), 0.35, linear));
      else op(noKStamp, 0);
    }
    if (t >= at('anrule') && t <= end('anrule') + 0.3) {
      const p2 = t >= mid('anrule', 0.5);
      attr(aLightGrn, 'opacity', p2 ? 0.38 : 1);
      attr(aLightAmb, 'opacity', p2 ? 1 : 0.38);
    }
    if (t >= at('acid') && t <= end('acid') + 0.3) {
      h2Bub.upd(t, 1);
      o2Bub.upd(t, 1);
    }
    if (t >= at('brine') && t <= end('brine') + 0.3) {
      clBub.upd(t, 1);
      brH2Bub.upd(t, 1);
      op(naohPill, P(t, mid('brine', 0.42), 0.3));
      op(trioPill, P(t, mid('brine', 0.56), 0.3));
    }
  };
});
