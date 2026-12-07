/* Scene 3: 4 acid reactions & neutralisation.
   Salt definition + Acid-to-Anion Naming Chart -> SHOWPIECE: 4 Acid Reaction Equation Doors
   (Door 1 Metal + H2, Copper-Below-H Red Gatekeeper, Door 2 Base/Alkali + Water,
   Glowing Universal Neutralisation Ionic Equation Banner H+ + OH- -> H2O cancelling spectator ions,
   Door 3 Carbonate + H2O + CO2, Door 4 Ammonia -> Ammonium Salt ONLY) -> 4-Door Summary Strip. */
scene('reactions', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Salt Definition + 4 Acid-to-Anion Naming Steps ('saltdef')
  const saltSteps = sci11Steps(d.fg, 'SALT = ACID H⁺ REPLACED BY METAL OR NH₄⁺', [
    ['HCl', 'Hydrochloric acid  →  **chloride**  (e.g. NaCl, MgCl₂)'],
    ['H₂SO₄', 'Sulfuric acid  →  **sulfate**  (e.g. CuSO₄, ZnSO₄)'],
    ['HNO₃', 'Nitric acid  →  **nitrate**  (e.g. KNO₃, NH₄NO₃)'],
    ['H₃PO₄', 'Phosphoric acid  →  **phosphate**'],
  ], { w: 724, stroke: SCI11.accent });

  // 2. SHOWPIECE Door 1: Acid + Reactive Metal -> Salt + Hydrogen ('door1')
  const d1Panel = G(d.fg);
  E('rect', { x: -358, y: -220, width: 716, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, d1Panel);
  T(d1Panel, 0, -176, 'DOOR 1: ACID + REACTIVE METAL → SALT + HYDROGEN', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const ttH2 = testTube(d1Panel, 58, 174, { level: 0.65, liquid: '#38BDF8', opacity: 0.38 }); tr(ttH2, -262, -6);
  const bubH2 = bubbles(d1Panel, -282, -64, 40, 122, { n: 12, r: 5, speed: 0.8, seed: 19 });
  E('rect', { x: -278, y: 54, width: 32, height: 10, rx: 3, fill: '#E2E8F0' }, d1Panel);
  T(d1Panel, -262, 118, 'Lit splint →', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(d1Panel, -262, 144, 'SQUEAKY POP!', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  E('rect', { x: -190, y: -132, width: 518, height: 108, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 3 }, d1Panel);
  T(d1Panel, 69, -90, 'Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(d1Panel, 69, -50, 'Mg²⁺ needs TWO Cl⁻  →  MgCl₂ (NEVER MgCl!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -190, y: 2, width: 518, height: 98, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, d1Panel);
  T(d1Panel, 69, 44, 'Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(d1Panel, 69, 80, 'Zinc + sulfuric acid → zinc sulfate + hydrogen', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const d1Chip = chip(d1Panel, 'INCLUDE STATE SYMBOLS: (s) · (aq) · (g)!', { size: 17.5, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(d1Chip, 69, 152);

  // 3. Copper-Below-Hydrogen Gatekeeper ('cutrap')
  const cuPanel = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, cuPanel);
  T(cuPanel, 0, -162, 'REACTIVITY SERIES GATEKEEPER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rItems = [
    [-250, 'Mg', '#56D69B', 'Reacts fast ✓'],
    [-125, 'Zn', '#56D69B', 'Reacts ✓'],
    [0, 'Fe', '#56D69B', 'Reacts ✓'],
    [125, '(H)', '#FFE45C', 'BORDER'],
    [250, 'Cu', '#EF4444', 'BELOW H ✗'],
  ];
  rItems.forEach(([cx, sym, col, note]) => {
    E('rect', { x: cx - 54, y: -118, width: 108, height: 96, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, cuPanel);
    T(cuPanel, cx, -68, sym, { size: 28, weight: 800, anchor: 'middle', fill: col });
    T(cuPanel, cx, -36, note, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  const cuStmp = sci11Stamp(cuPanel, 'Cu + DILUTE ACID = ZERO REACTION!', '#EF4444');
  tr(cuStmp, 0, 44, 0.65);
  const cuFix = chip(cuPanel, '✓ Make CuSO₄ from CuO or CuCO₃ instead!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(cuFix, 0, 146);

  // 4. SHOWPIECE Door 2: Acid + Base/Alkali -> Salt + Water ('door2')
  const d2Steps = sci11Steps(d.fg, 'DOOR 2: ACID + BASE / ALKALI → SALT + WATER', [
    ['Alkali', 'NaOH(aq) + HCl(aq) → **NaCl(aq) + H₂O(l)**'],
    ['Metal Oxide', 'CuO(s) + H₂SO₄(aq) → **CuSO₄(aq) + H₂O(l)**'],
    ['Antacid', 'Mg(OH)₂ + 2HCl → **MgCl₂ + 2H₂O** (raises pH!)'],
  ], { w: 726, stroke: '#2DD4BF' });

  // 5. SHOWPIECE Glowing Universal Neutralisation Ionic Banner ('ionic')
  const ionBanner = G(d.fg);
  E('rect', { x: -358, y: -210, width: 716, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ionBanner);
  T(ionBanner, 0, -162, 'UNIVERSAL NEUTRALISATION IONIC EQUATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Positioned ion tokens so spectator strike-through bars hit Na+(aq) and Cl-(aq) with pixel precision!
  const tokY = -112;
  [
    [-264, 'Na⁺(aq)', '#94A3B8'],
    [-204, '+', '#CBD5E1'],
    [-146, 'OH⁻(aq)', '#38BDF8'],
    [-86, '+', '#CBD5E1'],
    [-34, 'H⁺(aq)', '#FF6B6B'],
    [18, '+', '#CBD5E1'],
    [72, 'Cl⁻(aq)', '#94A3B8'],
    [126, '→', '#FFE45C'],
    [180, 'Na⁺(aq)', '#94A3B8'],
    [232, '+', '#CBD5E1'],
    [276, 'Cl⁻(aq)', '#94A3B8'],
  ].forEach(([tx, str, col]) => T(ionBanner, tx, tokY, str, { size: 17, weight: 800, anchor: 'middle', fill: col, font: FB }));
  T(ionBanner, 0, -82, '+  H₂O(l)   (spectator ions Na⁺ and Cl⁻ cancel out!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const stNaL = strike(ionBanner, -298, tokY - 6, -230, '#EF4444');
  const stClL = strike(ionBanner, 40, tokY - 6, 104, '#EF4444');
  const stNaR = strike(ionBanner, 146, tokY - 6, 214, '#EF4444');
  const stClR = strike(ionBanner, 244, tokY - 6, 308, '#EF4444');

  const eqGlow = E('ellipse', { cx: 0, cy: 52, rx: 300, ry: 72, fill: glow('#2DD4BF'), opacity: 0.45 }, ionBanner);
  E('rect', { x: -310, y: -12, width: 620, height: 124, rx: 20, fill: 'rgba(15,118,110,0.42)', stroke: '#2DD4BF', 'stroke-width': 4 }, ionBanner);
  T(ionBanner, 0, 62, 'H⁺(aq)  +  OH⁻(aq)  →  H₂O(l)', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ionBanner, 0, 162, 'Same ionic equation for EVERY strong acid + strong alkali!', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. SHOWPIECE Door 3: Acid + Carbonate -> Salt + Water + CO2 ('door3')
  const d3Panel = G(d.fg);
  E('rect', { x: -358, y: -220, width: 716, height: 440, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F5B731', 'stroke-width': 4 }, d3Panel);
  T(d3Panel, 0, -176, 'DOOR 3: ACID + CARBONATE → SALT + WATER + CO₂', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -136, width: 472, height: 98, rx: 15, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, d3Panel);
  T(d3Panel, -92, -96, 'CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(d3Panel, -92, -60, 'Marble chips fizzing — Ca²⁺ gives CaCl₂!', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: -328, y: -16, width: 472, height: 98, rx: 15, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, d3Panel);
  T(d3Panel, -92, 24, 'Na₂CO₃(s) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + CO₂(g)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(d3Panel, -92, 60, 'Forms WATER (H₂O) + CO₂ — NEVER hydrogen gas!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Limewater test tube turning milky!
  const ttLime = testTube(d3Panel, 58, 174, { level: 0.65, liquid: '#E2E8F0', opacity: 0.85 }); tr(ttLime, 246, -24);
  const bubCO2 = bubbles(d3Panel, 226, -78, 40, 118, { n: 10, r: 4.5, speed: 0.55, seed: 61 });
  T(d3Panel, 246, 98, 'Limewater Ca(OH)₂', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(d3Panel, 246, 124, 'TURNS MILKY!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const d3Chip = chip(d3Panel, 'CO₂ + Ca(OH)₂(aq) → CaCO₃(s) + H₂O(l)', { size: 17.5, fill: '#422006', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(d3Chip, -92, 146);

  // 7. SHOWPIECE Door 4: Acid + Ammonia -> Ammonium Salt ONLY ('door4')
  const d4Steps = sci11Steps(d.fg, 'DOOR 4: ACID + AMMONIA → AMMONIUM SALT ONLY!', [
    ['+ HCl', 'NH₃(aq) + HCl(aq) → **NH₄Cl(aq)**  (no water!)'],
    ['+ H₂SO₄', '2NH₃(aq) + H₂SO₄(aq) → **(NH₄)₂SO₄(aq)**  (fertiliser)'],
    ['+ HNO₃', 'NH₃(aq) + HNO₃(aq) → **NH₄NO₃(aq)**  (fertiliser)'],
  ], { w: 726, stroke: SCI11.emerald });

  // 8. 4-Door Summary Strip ('naming')
  const doors4 = G(d.fg);
  E('rect', { x: -358, y: -210, width: 716, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, doors4);
  T(doors4, 0, -166, 'ALL 4 ACID REACTION DOORS AT A GLANCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    [-252, 'DOOR 1', 'METAL', 'Salt\n+ H₂', '#38BDF8', 'Above H only!'],
    [-84, 'DOOR 2', 'BASE / ALKALI', 'Salt\n+ H₂O', '#2DD4BF', 'H⁺ + OH⁻ → H₂O'],
    [84, 'DOOR 3', 'CARBONATE', 'Salt + H₂O\n+ CO₂', '#F5B731', 'Milky limewater'],
    [252, 'DOOR 4', 'AMMONIA', 'Ammonium\nSalt ONLY', '#22C55E', 'No H₂O / gas!'],
  ].forEach(([cx, dnum, inp, out, col, foot]) => {
    E('rect', { x: cx - 76, y: -126, width: 152, height: 242, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, doors4);
    T(doors4, cx, -94, dnum, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(doors4, cx, -58, inp, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('line', { x1: cx - 54, y1: -36, x2: cx + 54, y2: -36, stroke: col, 'stroke-width': 2, opacity: 0.6 }, doors4);
    T(doors4, cx, 4, out, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 27 });
    T(doors4, cx, 92, foot, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const stChip = chip(doors4, 'ALWAYS CHECK BALANCING & STATE SYMBOLS (s) (l) (g) (aq)!', { size: 18, fill: '#1E293B', stroke: SCI11.gold, sw: 2.5, color: '#FFFFFF' });
  tr(stChip, 0, 158);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('door1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cutrap') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('door2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('ionic') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('door3') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('door4') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('naming') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.shake(mid('cutrap', 0.42), 8);

  d.pop(saltSteps, at('saltdef') + 0.05, end('saltdef') + 0.2, 780, 378);
  d.pop(d1Panel, at('door1') + 0.05, end('door1') + 0.2, 780, 380);
  d.pop(cuPanel, at('cutrap') + 0.05, end('cutrap') + 0.2, 785, 375);
  d.pop(d2Steps, at('door2') + 0.05, end('door2') + 0.2, 780, 375);
  d.pop(ionBanner, at('ionic') + 0.05, end('ionic') + 0.2, 780, 378);
  d.pop(d3Panel, at('door3') + 0.05, end('door3') + 0.2, 780, 380);
  d.pop(d4Steps, at('door4') + 0.05, end('door4') + 0.2, 785, 375);
  d.pop(doors4, at('naming') + 0.05, end('naming') + 0.3, 780, 378);

  return t => {
    d.upd(t);
    if (t >= at('saltdef') && t <= end('saltdef') + 0.3) {
      const f = clamp((t - at('saltdef')) / Math.max(1, end('saltdef') - at('saltdef')));
      saltSteps.step(1 + f * 4.2);
    }
    if (t >= at('door1') && t <= end('door1') + 0.3) bubH2.upd(t, 1);
    if (t >= at('cutrap') && t <= end('cutrap') + 0.3) {
      cuStmp.set(P(t, mid('cutrap', 0.42), 0.35, linear));
      op(cuFix, P(t, mid('cutrap', 0.65), 0.35, pop));
    }
    if (t >= at('door2') && t <= end('door2') + 0.3) {
      const f = clamp((t - at('door2')) / Math.max(1, end('door2') - at('door2')));
      d2Steps.step(1 + f * 3.2);
    }
    if (t >= at('ionic') && t <= end('ionic') + 0.3) {
      const sp = P(t, at('ionic') + 0.25, 0.55, easeOut);
      stNaL.set(sp); stClL.set(sp); stNaR.set(sp); stClR.set(sp);
      tr(eqGlow, 0, 52, 0.94 + 0.08 * wave(t, 1.3));
    }
    if (t >= at('door3') && t <= end('door3') + 0.3) {
      bubCO2.upd(t, 1);
      const milk = P(t, mid('door3', 0.5), 1.4, easeOut);
      ttLime.set(0.65, milk > 0.3 ? '#F8FAFC' : '#BAE6FD');
    }
    if (t >= at('door4') && t <= end('door4') + 0.3) {
      const f = clamp((t - at('door4')) / Math.max(1, end('door4') - at('door4')));
      d4Steps.step(1 + f * 3.2);
    }
  };
});
