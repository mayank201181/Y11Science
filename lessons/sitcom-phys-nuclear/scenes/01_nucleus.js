/* Scene 1: Nuclear model, nuclides & isotopes.
   Plum-Pudding Model -> SHOWPIECE: Animated Rutherford / Geiger-Marsden Gold-Foil Scattering Rig ->
   Coulomb Back-Scatter & "Never Electrons!" Strike -> 10,000x Scale & Subatomic Particle Table ->
   Animated Nuclide Notation A/Z Decoder (U-238, U-235, C-14, He-4) -> Isotope Twins Compare. */
scene('nucleus', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. Plum-pudding model ('plum')
  const plumPanel = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, plumPanel);
  T(plumPanel, 0, -162, 'PRE-1911: J. J. THOMSON PLUM-PUDDING MODEL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Diffuse positive sphere
  const blob = G(plumPanel); tr(blob, -150, 16);
  E('circle', { cx: 0, cy: 0, r: 96, fill: 'rgba(251,113,133,0.32)', stroke: '#FB7185', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, blob);
  T(blob, 0, -56, '+  diffuse  +', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(blob, 0, 68, '+  positive  +', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  [[-42, -16], [42, -18], [0, 8], [-38, 36], [40, 32], [2, -32]].forEach(([ex, ey]) => {
    E('circle', { cx: ex, cy: ey, r: 12, fill: '#38BDF8', stroke: '#0C1826', 'stroke-width': 2 }, blob);
    T(blob, ex, ey + 5, '−', { size: 18, weight: 800, anchor: 'middle', fill: '#0C1826' });
  });
  // Right summary points
  E('rect', { x: -16, y: -92, width: 344, height: 220, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, plumPanel);
  T(plumPanel, 156, -54, 'WHAT IT PREDICTED:', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(plumPanel, 6, -12, '• Diffuse positive charge spread', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
  T(plumPanel, 22, 16, 'evenly through the whole atom', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
  T(plumPanel, 6, 54, '• Electrons studded like plums', { size: 18, weight: 700, fill: '#F8FAFC', font: FB });
  T(plumPanel, 6, 92, '• Passing alphas should show', { size: 18, weight: 700, fill: '#FFE45C', font: FB });
  T(plumPanel, 22, 118, 'ONLY TINY DEFLECTIONS!', { size: 18.5, weight: 800, fill: '#FFE45C' });

  // 2. SHOWPIECE: Animated Rutherford Gold-Foil Scattering Rig ('ruth')
  const ruthPanel = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, ruthPanel);
  T(ruthPanel, 0, -190, 'GEIGER–MARSDEN (RUTHERFORD) GOLD-FOIL SCATTERING', { size: 20, weight: 800, anchor: 'middle', fill: '#2DD4BF' });

  // Rotating zinc-sulfide detector arc
  E('path', { d: 'M-150,-116 A168,148 0 1,1 -150,116', fill: 'none', stroke: '#34D399', 'stroke-width': 7, 'stroke-dasharray': '12 7', opacity: 0.75 }, ruthPanel);
  T(ruthPanel, 232, -138, 'Zinc-sulfide', { size: 15, weight: 800, anchor: 'middle', fill: '#34D399' });
  T(ruthPanel, 232, -118, 'flash screen', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Alpha source box on left
  E('rect', { x: -332, y: -36, width: 92, height: 72, rx: 12, fill: '#5B21B6', stroke: '#C4B5FD', 'stroke-width': 3 }, ruthPanel);
  T(ruthPanel, -286, -4, 'α (+2)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ruthPanel, -286, 20, 'Source', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Thin gold foil vertical strip
  E('rect', { x: -10, y: -124, width: 16, height: 248, rx: 4, fill: '#F5B731', opacity: 0.65, stroke: '#FDE68A', 'stroke-width': 2 }, ruthPanel);
  T(ruthPanel, -2, -138, 'Thin Gold Foil', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tiny dense positive central nucleus
  const nucHalo = E('circle', { cx: -2, cy: 0, r: 30, fill: glow('#FB7185'), opacity: 0.8 }, ruthPanel);
  E('circle', { cx: -2, cy: 0, r: 12, fill: ball('#EF4444', '#991B1B'), stroke: '#FFFFFF', 'stroke-width': 2 }, ruthPanel);
  T(ruthPanel, -2, 5, '+', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Static guide paths: 4 straight through, 1 large deflection (>90°), 1 back-scatter (~180°)
  [-88, -50, 50, 88].forEach(py => {
    E('line', { x1: -236, y1: py, x2: 205, y2: py, stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '7 5', opacity: 0.7 }, ruthPanel);
  });
  const bigDefl = E('path', { d: 'M-236,-10 L-22,-8 Q-12,-10 -24,-34 L-112,-128', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5 }, ruthPanel);
  const backPath = E('path', { d: 'M-236,8 L-28,6 Q-14,0 -28,-6 L-214,-20', fill: 'none', stroke: '#FB7185', 'stroke-width': 4 }, ruthPanel);

  // Moving alpha particles (animated dots!)
  const straightDots = [-88, -50, 50, 88].map(py => ({
    y: py,
    el: E('circle', { cx: -236, cy: py, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, ruthPanel),
  }));
  const deflDot = E('circle', { cx: -236, cy: -10, r: 8, fill: '#FFE45C', stroke: '#0C1826', 'stroke-width': 2 }, ruthPanel);
  const backDot = E('circle', { cx: -236, cy: 8, r: 8, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 2 }, ruthPanel);

  // Two observation callouts at bottom
  E('rect', { x: -332, y: 138, width: 320, height: 76, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ruthPanel);
  T(ruthPanel, -172, 166, 'MOST GO STRAIGHT THROUGH', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ruthPanel, -172, 194, '→ Atom is mostly EMPTY SPACE!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const backBox = G(ruthPanel);
  E('rect', { x: 12, y: 138, width: 320, height: 76, rx: 12, fill: 'rgba(251,113,133,0.16)', stroke: '#FB7185', 'stroke-width': 2.5 }, backBox);
  T(backBox, 172, 166, '~1 IN 8,000 BOUNCE BACK (>90°–180°)', { size: 14, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(backBox, 172, 194, '→ TINY, DENSE, POSITIVE NUCLEUS!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Why back-scatter happens + "Never Electrons!" Strike ('whyback')
  const whyPanel = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, whyPanel);
  T(whyPanel, 0, -148, 'WHY ALPHAS BOUNCE BACK — COULOMB REPULSION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -102, width: 304, height: 184, rx: 16, fill: 'rgba(127,29,29,0.52)', stroke: '#EF4444', 'stroke-width': 3 }, whyPanel);
  T(whyPanel, -174, -62, '✗ EXAM TRAP', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(whyPanel, -174, -14, '"Electrons repel', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(whyPanel, -174, 18, 'alpha particles!"', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(whyPanel, -174, 56, 'Too light & wrong sign!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const whyStrike = strike(whyPanel, -296, 2, -52, '#EF4444');

  E('rect', { x: 22, y: -102, width: 304, height: 184, rx: 16, fill: 'rgba(20,83,45,0.68)', stroke: '#56D69B', 'stroke-width': 3.5 }, whyPanel);
  T(whyPanel, 174, -62, '✓ MARK-SCHEME TRUTH', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(whyPanel, 174, -16, 'Positive α (+2) repelled by', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(whyPanel, 174, 14, 'TINY POSITIVE NUCLEUS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(whyPanel, 174, 48, 'via strong electrostatic', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(whyPanel, 174, 72, '(Coulomb) force at close range!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const whyChip = chip(whyPanel, 'ALMOST ALL MASS + ALL POSITIVE CHARGE IN NUCLEUS!', { size: 18, fill: '#0F2433', stroke: SCI11.gold, sw: 2.5, color: '#FFE45C' });
  tr(whyChip, 0, 134);

  // 4. 10,000x Scale & Subatomic Particle Table ('scale')
  const scalePanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, scalePanel);
  T(scalePanel, 0, -176, 'NUCLEAR SCALE (10,000× SMALLER) & PARTICLES', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Scale banner
  E('rect', { x: -328, y: -146, width: 656, height: 68, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, scalePanel);
  T(scalePanel, -162, -104, 'Nucleus ≈ 10⁻¹⁴ m', { size: 22, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(scalePanel, 0, -104, 'vs', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(scalePanel, 162, -104, 'Atom ≈ 10⁻¹⁰ m', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Subatomic table
  const cols = [-235, -60, 95, 245];
  T(scalePanel, cols[0], -42, 'PARTICLE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scalePanel, cols[1], -42, 'CHARGE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scalePanel, cols[2], -42, 'REL. MASS', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scalePanel, cols[3], -42, 'LOCATION', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pRows = [
    ['Proton', '+1', '1', 'Inside nucleus', '#FB7185'],
    ['Neutron', '0 (neutral)', '1', 'Inside nucleus', '#94A3B8'],
    ['Electron', '−1', '~1 / 2000', 'Orbits OUTSIDE', '#38BDF8'],
  ].map(([nm, chg, ms, loc, col], i) => {
    const r = G(scalePanel); tr(r, 0, 8 + i * 62);
    E('rect', { x: -328, y: -24, width: 656, height: 50, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, cols[0], 7, nm, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(r, cols[1], 7, chg, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, cols[2], 7, ms, { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(r, cols[3], 7, loc, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return r;
  });
  T(scalePanel, 0, 198, 'NEVER place electrons inside the nucleus — neutrons have ZERO charge!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5. Animated Nuclide Notation A/Z Decoder ('nuclide')
  const nucPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, nucPanel);
  T(nucPanel, 0, -176, 'NUCLIDE NOTATION  ᴬᴢX   &   NEUTRONS  N = A − Z', { size: 21, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Big A/Z X symbol on left
  E('rect', { x: -328, y: -136, width: 220, height: 220, rx: 18, fill: 'rgba(139,92,246,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, nucPanel);
  T(nucPanel, -264, -56, 'A', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nucPanel, -264, 40, 'Z', { size: 54, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(nucPanel, -178, 12, 'X', { size: 96, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(nucPanel, -218, 114, 'A = protons + neutrons', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nucPanel, -218, 138, 'Z = protons (element)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(nucPanel, -218, 166, 'N = A − Z', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Four worked examples on right
  const exRows = [
    ['²³⁸₉₂U', '92 p  ·  238 − 92 = 146 n', '#F5B731'],
    ['²³⁵₉₂U', '92 p  ·  235 − 92 = 143 n', '#FB7185'],
    ['¹⁴₆C', '6 p   ·   14 − 6 = 8 n', '#38BDF8'],
    ['⁴₂He', '2 p   ·   4 − 2 = 2 n  (alpha!)', '#56D69B'],
  ].map(([sym, calc, col], i) => {
    const r = G(nucPanel); tr(r, 118, -104 + i * 76);
    E('rect', { x: -206, y: -28, width: 412, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -186, 8, sym, { size: 23, weight: 800, fill: col });
    T(r, -78, 8, calc, { size: 18.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 6. Isotope Twins Compare ('isotopes')
  const isoComp = sci11Compare(d.fg,
    {
      title: 'SAME IN ISOTOPES',
      col: SCI11.good,
      body: '**Same element & same Z** (proton number)\n\nSame electron arrangement → **IDENTICAL chemical properties**!\n\nExamples: **¹²₆C & ¹⁴₆C** (both Z=6); **²³⁵₉₂U & ²³⁸₉₂U** (both Z=92)',
    },
    {
      title: 'DIFFERENT IN ISOTOPES',
      col: SCI11.gold,
      body: '**Different neutron numbers (N)** → **different nucleon number A**!\n\n**Different nuclear mass & stability**: ¹²₆C (6n) is stable, ¹⁴₆C (8n) is radioactive!',
    },
    { w: 726 }
  );

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ruth') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 470, s: 0.98, mood: 'happy' } } })
    .shot(at('whyback') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('nuclide') - 0.05, { set: 'stage', cast: { mole: { x: 200, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('isotopes') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(plumPanel, at('plum') + 0.06, end('plum') + 0.2, 780, 368);
  d.pop(ruthPanel, at('ruth') + 0.05, end('ruth') + 0.2, 780, 378);
  d.pop(whyPanel, at('whyback') + 0.05, end('whyback') + 0.2, 780, 375);
  d.pop(scalePanel, at('scale') + 0.05, end('scale') + 0.2, 780, 375);
  d.pop(nucPanel, at('nuclide') + 0.05, end('nuclide') + 0.2, 780, 375);
  d.pop(isoComp, at('isotopes') + 0.06, end('isotopes') + 0.3, 782, 375);

  return t => {
    d.upd(t);
    if (t >= at('ruth') && t <= end('ruth') + 0.3) {
      tr(nucHalo, -2, 0, 0.9 + 0.16 * wave(t, 0.9));
      // Animate straight-through alpha particles
      straightDots.forEach((sd, i) => {
        const p = (t * 0.75 + i * 0.24) % 1;
        attr(sd.el, 'cx', lerp(-236, 205, p));
      });
      // Animate large deflection (>90°) alpha
      const pd = (t * 0.55) % 1;
      if (pd < 0.5) {
        attr(deflDot, 'cx', lerp(-236, -18, pd * 2));
        attr(deflDot, 'cy', lerp(-10, -10, pd * 2));
      } else {
        const q = (pd - 0.5) * 2;
        attr(deflDot, 'cx', lerp(-18, -112, q));
        attr(deflDot, 'cy', lerp(-10, -128, q));
      }
      // Animate 180° back-scattered alpha
      const pb = (t * 0.48 + 0.3) % 1;
      if (pb < 0.5) {
        attr(backDot, 'cx', lerp(-236, -20, pb * 2));
        attr(backDot, 'cy', 8);
      } else {
        const q = (pb - 0.5) * 2;
        attr(backDot, 'cx', lerp(-20, -214, q));
        attr(backDot, 'cy', lerp(2, -20, q));
      }
      op(bigDefl, P(t, mid('ruth', 0.38), 0.35, linear));
      op(backPath, P(t, mid('ruth', 0.48), 0.35, linear));
      op(backBox, P(t, mid('ruth', 0.55), 0.35, pop));
    }
    if (t >= at('whyback') && t <= end('whyback') + 0.3) {
      whyStrike.set(P(t, mid('whyback', 0.48), 0.45, easeOut));
    }
    if (t >= at('scale') && t <= end('scale') + 0.3) {
      const f = clamp((t - at('scale')) / Math.max(1, end('scale') - at('scale')));
      pRows.forEach((r, i) => op(r, clamp((f * 4.5) - i)));
    }
    if (t >= at('nuclide') && t <= end('nuclide') + 0.3) {
      const f = clamp((t - at('nuclide')) / Math.max(1, end('nuclide') - at('nuclide')));
      exRows.forEach((r, i) => op(r, clamp((f * 5.2) - i)));
    }
  };
});
