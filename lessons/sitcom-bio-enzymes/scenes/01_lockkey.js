/* Scene 1: Catalysts & the lock-and-key model. Definitions, animated Activation Energy Barrier Lowering graph,
   Metabolic roles & -ase naming rule, Liver Catalase (2H2O2 -> 2H2O + O2) bubbling beaker, Active Site 3D zoom,
   SHOWPIECE Animated Lock-and-Key Active Site Cycle (Enzyme + Substrate -> E-S Complex -> Products + Free Enzyme),
   Amylase Specificity test (Starch vs Protein), and Lock-and-Key vs Induced-Fit comparison. */
scene('lockkey', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Biological Catalyst definition card
  const cCat = sci11Card(d.fg,
    '**CATALYST:** speeds up a chemical reaction **without being used up**.\n**ENZYME:** a **protein molecule** made by living cells acting as a **biological catalyst**.\n• Reused **thousands of times per second** — tiny amounts catalyse huge reactions!',
    { w: 720, size: 25, tab: 'DEFINITIONS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Bespoke Activation Energy Lowering Profile
  const gAct = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gAct);
  T(gAct, 0, -178, 'ENZYMES LOWER ACTIVATION ENERGY (Ea)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -280, y1: 120, x2: 295, y2: 120, stroke: '#94A3B8', 'stroke-width': 3 }, gAct);
  E('line', { x1: -280, y1: 120, x2: -280, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, gAct);
  T(gAct, 8, 152, 'Progress of reaction →', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gAct, -306, -5, 'Energy', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Reactants & Products shelves
  E('line', { x1: -275, y1: 42, x2: -165, y2: 42, stroke: '#38BDF8', 'stroke-width': 4 }, gAct);
  T(gAct, -220, 68, 'Reactants', { size: 18, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  E('line', { x1: 155, y1: 88, x2: 280, y2: 88, stroke: '#56D69B', 'stroke-width': 4 }, gAct);
  T(gAct, 220, 110, 'Products', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // High uncatalysed barrier (rose dashed)
  const pHi = E('path', { d: 'M-165,42 C-90,42 -60,-128 0,-128 C60,-128 95,88 155,88', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-dasharray': '10 6' }, gAct);
  T(gAct, 0, -138, 'Uncatalysed (High Ea)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Low enzyme barrier (emerald solid)
  const pLo = E('path', { d: 'M-165,42 C-90,42 -55,-34 0,-34 C55,-34 95,88 155,88', fill: 'none', stroke: '#56D69B', 'stroke-width': 5.5, pathLength: 1, 'stroke-dasharray': '1 1' }, gAct);
  T(gAct, 128, -56, 'With Enzyme\n(Lower Ea!)', { size: 19, weight: 800, anchor: 'start', fill: '#56D69B', lh: 22 });
  // Downward Ea-lowering arrow
  const eaArr = arrow(gAct, 0, -120, 0, -40, { color: '#FFE45C', width: 5, head: 13 });
  T(gAct, 0, 194, 'Orienting & straining bonds lowers Ea — **NEVER "supplies energy"**!', { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Metabolic roles & -ase rule
  const sMeta = sci11Steps(d.fg, 'METABOLIC ROLES & THE "-ASE" NAMING RULE', [
    ['AMYLASE', 'Digests **starch → maltose** (carbohydrase)'],
    ['PROTEASE', 'Digests **proteins → amino acids**'],
    ['LIPASE', 'Digests **lipids → fatty acids + glycerol**'],
    ['ALL LIFE', 'Drives **respiration, photosynthesis & DNA**'],
  ], { w: 730, stroke: SCI11.emerald });

  // 4. Bespoke Liver Catalase Beaker Rig (2H2O2 -> 2H2O + O2)
  const gLiv = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, gLiv);
  T(gLiv, 0, -172, 'CATALASE IN RAW LIVER: REUSED UNCHANGED!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bk = beaker(gLiv, 175, 200, { level: 0.62, liquid: '#38BDF8', opacity: 0.55 });
  tr(bk, -185, 20);
  // Raw liver disc at bottom of beaker
  E('rect', { x: -215, y: 80, width: 60, height: 28, rx: 10, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 2.5 }, gLiv);
  T(gLiv, -185, 99, 'liver', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const o2Bub = bubbles(gLiv, -255, -80, 140, 155, { n: 16, r: 8, speed: 0.6, color: '#FFE45C', seed: 9 });
  T(gLiv, -185, -104, 'O₂ gas fizzes fast!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Equation & explanation on right
  const eqChip = chip(gLiv, '2H₂O₂  →  2H₂O  +  O₂', { size: 28, w: 380, fill: '#1E1B4B', stroke: '#A78BFA', sw: 3, color: '#FFFFFF' });
  tr(eqChip, 130, -68);
  T(gLiv, 130, -8, 'Add fresh H₂O₂ → **fizzes again!**', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C' });
  T(gLiv, 130, 38, 'Catalase is **NOT consumed**.\nIt is regenerated unchanged\nafter every single reaction!', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB, lh: 29 });
  const reuseBadge = chip(gLiv, '✓  REUSED OVER & OVER', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(reuseBadge, 130, 152);

  // 5. Active Site 3D Zoom
  const gSite = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gSite);
  T(gSite, 0, -168, 'ACTIVE SITE & SUBSTRATE — PRECISE 3D SHAPE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Large enzyme protein blob with carved pocket
  E('path', { d: 'M-240,-60 Q-240,-125 -165,-125 L-25,-125 Q35,-125 35,-65 L35,-36 L-32,-20 L-32,20 L35,36 L35,65 Q35,125 -25,125 L-165,125 Q-240,125 -240,60 Z', fill: '#0F766E', stroke: '#2DD4BF', 'stroke-width': 5 }, gSite);
  // Amino acid beads lining the active site pocket
  [[-16, -24], [-34, -10], [-34, 10], [-16, 24], [8, 30], [8, -30]].forEach(([bx, by]) => {
    E('circle', { cx: bx, cy: by, r: 8, fill: '#FFE45C', stroke: '#0C1826', 'stroke-width': 2 }, gSite);
  });
  T(gSite, -138, 6, 'Enzyme\n(folded protein)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 26 });
  // Substrate hovering to the right with complementary protrusion
  const subFloat = G(gSite);
  E('path', { d: 'M-36,-18 L12,-34 L62,-34 Q78,-34 78,-16 L78,16 Q78,34 62,34 L12,34 L-36,18 Z', fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linejoin': 'round' }, subFloat);
  T(subFloat, 28, 7, 'Substrate', { size: 20, weight: 800, anchor: 'middle', fill: '#0C1826' });
  // Callouts
  T(gSite, -12, -92, 'Active site pocket', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gSite, 0, 168, 'Active site shape is formed by **folded amino acid side chains**!', { size: 20, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 6. SHOWPIECE: Animated Lock-and-Key Active Site Cycle
  const gLock = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gLock);
  T(gLock, 0, -184, 'LOCK-AND-KEY MODEL (EMIL FISCHER, 1894)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Stage indicator pills along top
  const st1 = chip(gLock, '1. Bind', { size: 18, w: 150, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' }); tr(st1, -210, -132);
  const st2 = chip(gLock, '2. E–S Complex', { size: 18, w: 190, fill: '#451A03', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' }); tr(st2, 0, -132);
  const st3 = chip(gLock, '3. Products + Free Enzyme', { size: 18, w: 250, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' }); tr(st3, 215, -132);

  // Enzyme at center-left with glowing complex halo
  const enzHalo = E('ellipse', { cx: -40, cy: 12, rx: 145, ry: 115, fill: glow('#FFE45C') }, gLock);
  const enzBody = G(gLock); tr(enzBody, -40, 12);
  E('path', { d: 'M-115,-64 Q-115,-98 -68,-98 L45,-98 Q92,-98 92,-52 L92,-30 L26,0 L92,30 L92,52 Q92,98 45,98 L-68,98 Q-115,98 -115,64 Z', fill: '#0F766E', stroke: '#2DD4BF', 'stroke-width': 5 }, enzBody);
  T(enzBody, -32, -2, 'Enzyme', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(enzBody, -32, 24, '(Lock)', { size: 18, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  // Whole substrate (Key) sliding in
  const subKey = G(gLock);
  E('path', { d: 'M-34,0 L30,-29 L96,-29 L96,29 L30,29 Z', fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linejoin': 'round' }, subKey);
  E('line', { x1: 30, y1: -26, x2: 30, y2: 26, stroke: '#92400E', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, subKey);
  T(subKey, 56, 7, 'Key', { size: 19, weight: 800, anchor: 'middle', fill: '#0C1826' });

  // Two released Products (rose + violet) flying apart in phase 3
  const prodA = G(gLock);
  E('path', { d: 'M-24,-2 L36,-28 L36,-2 Z', fill: '#F06A8A', stroke: '#FECDD3', 'stroke-width': 3, 'stroke-linejoin': 'round' }, prodA);
  T(prodA, 16, -34, 'Product 1', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF', font: FB });
  const prodB = G(gLock);
  E('path', { d: 'M-24,2 L36,2 L36,28 Z', fill: '#A78BFA', stroke: '#DDD6FE', 'stroke-width': 3, 'stroke-linejoin': 'round' }, prodB);
  T(prodB, 16, 48, 'Product 2', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });

  const lockCaption = T(gLock, 0, 148, 'Enzyme + Substrate → **E–S Complex** → Products + **Free Enzyme**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gLock, 0, 188, 'Substrate has a **COMPLEMENTARY** shape — NEVER "same" or "identical"!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // 7. Specificity Test (Amylase vs Starch & Protein)
  const gSpec = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, gSpec);
  T(gSpec, 0, -172, 'ENZYME SPECIFICITY — ONE ENZYME, ONE SUBSTRATE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top row: Amylase + Starch (fits!)
  E('rect', { x: -325, y: -135, width: 650, height: 120, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, gSpec);
  E('path', { d: 'M-295,-112 L-190,-112 L-190,-95 L-225,-75 L-190,-55 L-190,-38 L-295,-38 Z', fill: '#0F766E', stroke: '#2DD4BF', 'stroke-width': 3 }, gSpec);
  T(gSpec, -252, -70, 'Amylase', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const starchG = G(gSpec);
  E('path', { d: 'M-18,0 L16,-19 L62,-19 L62,19 L16,19 Z', fill: '#F5B731', stroke: '#FFE45C', 'stroke-width': 2.5 }, starchG);
  T(starchG, 36, 6, 'Starch', { size: 16, weight: 800, anchor: 'middle', fill: '#0C1826' });
  tr(tick(gSpec, 15), 275, -75);
  T(gSpec, 76, -80, '**Complementary!**\nForms E–S complex', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 25 });

  // Bottom row: Amylase + Protein (bounces off!)
  E('rect', { x: -325, y: 5, width: 650, height: 120, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, gSpec);
  E('path', { d: 'M-295,28 L-190,28 L-190,45 L-225,65 L-190,85 L-190,102 L-295,102 Z', fill: '#0F766E', stroke: '#2DD4BF', 'stroke-width': 3 }, gSpec);
  T(gSpec, -252, 70, 'Amylase', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const protG = G(gSpec);
  E('rect', { x: -24, y: -24, width: 88, height: 48, rx: 8, fill: '#F06A8A', stroke: '#FECDD3', 'stroke-width': 2.5 }, protG);
  T(protG, 20, 6, 'Protein', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  tr(cross(gSpec, 13), 275, 65);
  T(gSpec, 76, 60, '**Not complementary!**\nCannot bind — no reaction', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 25 });
  T(gSpec, 0, 174, '✗ NEVER write that an enzyme **"chooses"** or **"recognises"** its substrate!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FF6B6B', font: FB });

  // 8. Lock-and-Key vs Induced-Fit comparison
  const cInd = sci11Compare(d.fg,
    { title: 'LOCK-AND-KEY (1894)', col: '#38BDF8', body: 'Emil Fischer (**IGCSE core**):\n• Active site treated as **rigid**.\n• Substrate fits **complementary** pocket like key in lock.' },
    { title: 'INDUCED-FIT (1958)', col: '#56D69B', body: 'Koshland (**extended**):\n• Active site **flexes slightly** to mould around substrate.\n• Still **complementary & specific**!' },
    { w: 730 });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('act') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('meta') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 480, s: 0.96, mood: 'happy' } } })
    .shot(at('liver') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('site') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('lock') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('spec') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('induce') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 480, s: 0.96, mood: 'smug' } } });

  d.pop(cCat, at('cat') + 0.06, end('cat') + 0.2, 780, 365);
  d.pop(gAct, at('act') + 0.05, end('act') + 0.2, 780, 385);
  d.pop(sMeta, at('meta') + 0.05, end('meta') + 0.2, 780, 385);
  d.pop(gLiv, at('liver') + 0.05, end('liver') + 0.2, 780, 385);
  d.pop(gSite, at('site') + 0.05, end('site') + 0.2, 780, 385);
  d.pop(gLock, at('lock') + 0.05, end('lock') + 0.2, 780, 385);
  d.pop(gSpec, at('spec') + 0.05, end('spec') + 0.2, 785, 385);
  d.pop(cInd, at('induce') + 0.06, end('induce') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('act') && t <= end('act') + 0.3) {
      const p = P(t, mid('act', 0.2), 1.2, easeOut);
      pLo.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      eaArr.set(P(t, mid('act', 0.45), 0.7, easeOut));
    }
    if (t >= at('meta') && t <= end('meta') + 0.3) {
      const f = clamp((t - at('meta')) / Math.max(0.1, end('meta') - at('meta')));
      sMeta.step(1 + f * 3.6);
    }
    if (t >= at('liver') && t <= end('liver') + 0.3) {
      o2Bub.upd(t, S.reduce ? 0.3 : 1);
    }
    if (t >= at('site') && t <= end('site') + 0.3) {
      const bob = S.reduce ? 0 : Math.sin(t * 3) * 8;
      tr(subFloat, 130 + bob, 0);
    }
    if (t >= at('lock') && t <= end('lock') + 0.3) {
      const f = clamp((t - at('lock')) / Math.max(0.1, end('lock') - at('lock')));
      // 0..0.38 slide substrate in; 0.38..0.64 E-S complex glow; 0.64..1.0 products split & float off
      if (f < 0.64) {
        op(subKey, 1); op(prodA, 0); op(prodB, 0);
        const dock = ease(clamp(f / 0.36));
        tr(subKey, lerp(155, 22, dock), 12);
        const glowOn = f >= 0.34 ? 0.55 + 0.35 * wave(t, 0.8) : 0;
        op(enzHalo, glowOn);
      } else {
        op(subKey, 0); op(prodA, 1); op(prodB, 1); op(enzHalo, 0);
        const sep = easeOut(clamp((f - 0.64) / 0.32));
        tr(prodA, lerp(28, 175, sep), lerp(12, -52, sep), 1, lerp(0, -14, sep));
        tr(prodB, lerp(28, 175, sep), lerp(12, 68, sep), 1, lerp(0, 14, sep));
      }
      op(st1, f < 0.38 ? 1 : 0.45);
      op(st2, f >= 0.34 && f < 0.68 ? 1 : 0.45);
      op(st3, f >= 0.64 ? 1 : 0.45);
    }
    if (t >= at('spec') && t <= end('spec') + 0.3) {
      const d1 = S.reduce ? 0.8 : wave(t, 2.0);
      tr(starchG, lerp(-145, -205, d1), -75);
      const b2 = S.reduce ? 16 : Math.abs(Math.sin(t * 3.8)) * 30;
      tr(protG, -148 + b2, 65);
    }
  };
});
