/* Scene 5: Elements, compounds & mixtures.
   Animated 3-panel Element / Compound / Mixture Particle Picture Comparator (plus O2 & S8 molecule trap!),
   SHOWPIECE Iron + Sulphur Magnet Test using kit.js magnet() and bunsen() (before heating = MIXTURE pulled by magnet;
   after Bunsen heating = FeS COMPOUND ignores magnet!), and 2-question classification flowchart. */
scene('matter', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Intro banner ('intro')
  const cIntro = sci11Card(d.fg,
    '**THREE CLASSES OF MATTER:**\n**Elements** · **Compounds** · **Mixtures**\nEvery substance in chemistry fits cleanly into one of these three categories!',
    { w: 710, size: 27, tab: 'CLASSIFYING MATTER', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Three-Panel Particle Comparator ('elem', 'mol', 'comp', 'mix')
  const partPanel = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, partPanel);
  const pTitle = T(partPanel, 0, -186, 'PARTICLE PICTURES — ELEMENT · COMPOUND · MIXTURE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel A: ELEMENT
  const colE = G(partPanel);
  E('rect', { x: -332, y: -152, width: 208, height: 242, rx: 14, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, colE);
  T(colE, -228, -120, 'ELEMENT', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Single atoms (He/Fe) + diatomic O2 molecule pair (same colour!)
  [[-284, -74], [-212, -82], [-276, -24]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 12, fill: '#34D399', stroke: '#0F172A', 'stroke-width': 2 }, colE));
  // O2 molecule of SAME element (highlighted on 'mol')
  const o2Grp = G(colE);
  E('line', { x1: -214, y1: -10, x2: -180, y2: -10, stroke: '#FFE45C', 'stroke-width': 5 }, o2Grp);
  E('circle', { cx: -214, cy: -10, r: 13, fill: '#34D399', stroke: '#FFE45C', 'stroke-width': 2.5 }, o2Grp);
  E('circle', { cx: -180, cy: -10, r: 13, fill: '#34D399', stroke: '#FFE45C', 'stroke-width': 2.5 }, o2Grp);
  T(o2Grp, -197, 22, 'O₂ = Element!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(colE, -228, 66, 'Only ONE type\nof atom (same Z)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });

  // Panel B: COMPOUND
  const colC = G(partPanel);
  E('rect', { x: -104, y: -152, width: 208, height: 242, rx: 14, fill: 'rgba(109,40,217,0.25)', stroke: '#A78BFA', 'stroke-width': 3 }, colC);
  T(colC, 0, -120, 'COMPOUND', { size: 21, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  [[-42, -64], [32, -26], [-26, 14]].forEach(([x, y]) => {
    E('line', { x1: x - 14, y1: y, x2: x + 16, y2: y, stroke: '#CBD5E1', 'stroke-width': 5 }, colC);
    E('circle', { cx: x - 14, cy: y, r: 13, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, colC);
    E('circle', { cx: x + 16, cy: y, r: 10, fill: '#FB7185', stroke: '#0F172A', 'stroke-width': 2 }, colC);
  });
  T(colC, 0, 66, '2+ elements BONDED\nin a FIXED ratio', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });

  // Panel C: MIXTURE
  const colM = G(partPanel);
  E('rect', { x: 124, y: -152, width: 208, height: 242, rx: 14, fill: 'rgba(180,83,9,0.25)', stroke: '#F5B731', 'stroke-width': 3 }, colM);
  T(colM, 228, -120, 'MIXTURE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: 174, cy: -74, r: 12, fill: '#34D399', stroke: '#0F172A', 'stroke-width': 2 }, colM);
  E('circle', { cx: 266, cy: -66, r: 11, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 2 }, colM);
  E('line', { x1: 184, y1: -18, x2: 214, y2: -18, stroke: '#CBD5E1', 'stroke-width': 5 }, colM);
  E('circle', { cx: 184, cy: -18, r: 12, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, colM);
  E('circle', { cx: 214, cy: -18, r: 10, fill: '#FB7185', stroke: '#0F172A', 'stroke-width': 2 }, colM);
  E('circle', { cx: 282, cy: -6, r: 11, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 2 }, colM);
  E('circle', { cx: 176, cy: 20, r: 12, fill: '#34D399', stroke: '#0F172A', 'stroke-width': 2 }, colM);
  T(colM, 228, 66, 'NOT bonded · Any\nratio · Physical sep.', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });

  // Dynamic detail bar below the 3 particle panels
  E('rect', { x: -332, y: 112, width: 664, height: 96, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#475569', 'stroke-width': 2.5 }, partPanel);
  const pDesc1 = T(partPanel, 0, 148, '', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pDesc2 = T(partPanel, 0, 184, '', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. SHOWPIECE: Iron + Sulphur Magnet Test ('fesm1' + 'fesm2')
  const labPanel = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, labPanel);
  const labHead = T(labPanel, 0, -186, 'CLASSIC LAB TEST — IRON FILINGS + SULPHUR POWDER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: BEFORE HEATING (MIXTURE)
  const beforeG = G(labPanel);
  E('rect', { x: -332, y: -148, width: 316, height: 300, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 3 }, beforeG);
  T(beforeG, -174, -112, 'BEFORE HEATING: MIXTURE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Dish
  E('path', { d: 'M-276,48 Q-174,84 -72,48 L-86,74 Q-174,102 -262,74 Z', fill: '#94A3B8', stroke: '#CBD5E1', 'stroke-width': 2.5 }, beforeG);
  // Yellow sulphur powder dots staying in dish
  [[-232, 54], [-198, 62], [-162, 58], [-128, 60], [-146, 48], [-214, 48]].forEach(([x, y]) => {
    E('circle', { cx: x, cy: y, r: 6.5, fill: '#FDE047' }, beforeG);
  });
  // Animated grey iron filings lifting toward magnet!
  const ironPts = [[-222, 52], [-186, 56], [-150, 52], [-116, 54], [-172, 46]];
  const ironDots = ironPts.map(([x, y]) => E('rect', { x: x - 5, y: y - 3, width: 10, height: 6, rx: 2, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 1.2 }, beforeG));
  const mag1 = magnet(beforeG, 110, 32); tr(mag1, -174, -46, 0.9, 0);
  T(beforeG, -174, 122, 'Magnet pulls iron out!\n(No bonds · Physical sep.)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB, lh: 22 });

  // Right half: AFTER HEATING (COMPOUND FeS)
  const afterG = G(labPanel);
  E('rect', { x: 16, y: -148, width: 316, height: 300, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 3 }, afterG);
  T(afterG, 174, -112, 'AFTER HEATING: COMPOUND', { size: 18.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const burner = bunsen(afterG, 0.45); tr(burner, 174, 102);
  // Grey solid FeS lump in dish above flame
  E('path', { d: 'M86,6 Q174,38 262,6 L250,26 Q174,50 98,26 Z', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, afterG);
  E('ellipse', { cx: 174, cy: 4, rx: 50, ry: 16, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2.5 }, afterG);
  T(afterG, 174, 10, 'FeS', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  const mag2 = magnet(afterG, 104, 30); tr(mag2, 174, -64, 0.9, 0);
  const noPull = T(afterG, 174, -24, '✗ ZERO MAGNETIC PULL!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(afterG, 174, 134, 'Iron(II) sulphide · New properties!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const labFoot = T(labPanel, 0, 194, '', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 4. Two-Question Classification Flowchart ('flow')
  const flowPanel = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, flowPanel);
  T(flowPanel, 0, -168, 'TWO-QUESTION CLASSIFICATION HACK', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Q1 box
  E('rect', { x: -240, y: -136, width: 480, height: 64, rx: 14, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, flowPanel);
  T(flowPanel, 0, -96, 'Q1: More than ONE type of atom?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(flowPanel, -150, -70, -215, -6, { color: '#56D69B', width: 4, head: 13 });
  T(flowPanel, -222, -40, 'NO', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const elBox = chip(flowPanel, 'ELEMENT  (Fe, He, O₂, S₈)', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(elBox, -210, 22);

  arrow(flowPanel, 120, -70, 145, -18, { color: '#FFE45C', width: 4, head: 13 });
  T(flowPanel, 174, -40, 'YES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Q2 box
  E('rect', { x: -26, y: -14, width: 344, height: 64, rx: 14, fill: '#1E3A5F', stroke: '#F5B731', 'stroke-width': 3 }, flowPanel);
  T(flowPanel, 146, 26, 'Q2: Chemically bonded (fixed ratio)?', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(flowPanel, 56, 52, -32, 114, { color: '#A78BFA', width: 4, head: 13 });
  T(flowPanel, -14, 90, 'YES', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const cmpChip = chip(flowPanel, 'COMPOUND  (H₂O, NaCl)', { size: 17, fill: '#4C1D95', stroke: '#A78BFA', sw: 3, color: '#FFFFFF' });
  tr(cmpChip, -72, 146);

  arrow(flowPanel, 212, 52, 212, 114, { color: '#F5B731', width: 4, head: 13 });
  T(flowPanel, 246, 90, 'NO', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mixChip = chip(flowPanel, 'MIXTURE  (Air, Alloys)', { size: 17, fill: '#78350F', stroke: '#F5B731', sw: 3, color: '#FFFFFF' });
  tr(mixChip, 200, 146);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('elem') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('mol') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('comp') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('mix') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fesm1') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('fesm2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('flow') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cIntro, at('intro') + 0.06, end('intro') + 0.2, 780, 365);
  d.pop(partPanel, at('elem') + 0.05, end('mix') + 0.2, 780, 385);
  d.pop(labPanel, at('fesm1') + 0.05, end('fesm2') + 0.2, 780, 385);
  d.pop(flowPanel, at('flow') + 0.06, end('flow') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    // Highlight Element / Molecule / Compound / Mixture
    if (t >= at('elem') && t <= end('mix') + 0.3) {
      const onMol = t >= at('mol') - 0.05 && t < at('comp') - 0.05;
      const onComp = t >= at('comp') - 0.05 && t < at('mix') - 0.05;
      const onMix = t >= at('mix') - 0.05;
      op(colE, onComp || onMix ? 0.35 : 1);
      op(colC, onComp ? 1 : 0.35);
      op(colM, onMix ? 1 : 0.35);
      op(o2Grp, onMol ? 1 : 0.45);
      if (onMix) {
        setText(pDesc1, 'MIXTURE: NOT bonded · Variable ratio · Original properties kept');
        setText(pDesc2, 'Physical sep. (filtration, distillation, crystallisation) · Air, sea water, alloys');
      } else if (onComp) {
        setText(pDesc1, 'COMPOUND: Chemically bonded in FIXED ratio · Brand-new properties');
        setText(pDesc2, 'H₂O (liquid from 2 gases) · NaCl (safe salt) · Separate ONLY by chemical reaction!');
      } else if (onMol) {
        setText(pDesc1, 'MOLECULE TRAP: O₂ and S₈ are STILL ELEMENTS!');
        setText(pDesc2, 'Molecule = 2+ bonded atoms · One type of atom → Element (NOT a compound!)');
      } else {
        setText(pDesc1, 'ELEMENT: Only ONE type of atom (same proton number Z)');
        setText(pDesc2, 'Cannot be broken down simpler chemically · e.g. Fe, Na, He');
      }
    }
    // Animate Iron + Sulphur Magnet Test
    if (t >= at('fesm1') && t <= end('fesm2') + 0.3) {
      const onAfter = t >= at('fesm2') - 0.05;
      op(beforeG, onAfter ? 0.45 : 1);
      op(afterG, onAfter ? 1 : 0.22);
      // Lift iron specks up to magnet in beforeG
      const lift = onAfter ? 1 : ease(clamp((t - mid('fesm1', 0.3)) / 1.4));
      ironDots.forEach((dot, i) => {
        const [x0, y0] = ironPts[i];
        const tx = -205 + i * 16, ty = -26;
        attr(dot, 'x', lerp(x0, tx, lift) - 5);
        attr(dot, 'y', lerp(y0, ty, lift) - 3);
      });
      burner.set(onAfter ? 'blue' : 'off');
      burner.upd(t);
      if (onAfter) {
        const sway = Math.sin(t * 4) * 18;
        tr(mag2, 174 + sway, -64, 0.9, 0);
        op(noPull, P(t, mid('fesm2', 0.45), 0.3));
        setText(labFoot, 'Chemical reaction forms FeS → Fixed ratio & new non-magnetic properties!');
      } else {
        setText(labFoot, 'Mixture: iron keeps its magnetism → separated physically with a magnet!');
      }
    }
  };
});
