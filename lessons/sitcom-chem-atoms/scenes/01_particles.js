/* Scene 1: Inside the atom & nuclear symbols. Bespoke animated Oxygen-16 Bohr Atom Blueprint,
   Sub-atomic Particle Properties Table (Proton, Neutron, Electron), Neutral Charge Balance Meter,
   A / Z / (A - Z) Formula Triangle + Nuclear Symbol Decoder, and worked counts for K-39 and O-16. */
scene('particles', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule'); d.who('cell');

  // 1. Animated Oxygen-16 Atom Blueprint ('atom')
  const atomPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, atomPanel);
  T(atomPanel, 0, -184, 'INSIDE THE ATOM — NUCLEUS & ELECTRON SHELLS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cxA = -95, cyA = 4;
  E('circle', { cx: cxA, cy: cyA, r: 124, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, atomPanel);
  E('circle', { cx: cxA, cy: cyA, r: 74, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, atomPanel);
  const nucHalo = E('circle', { cx: cxA, cy: cyA, r: 52, fill: glow('#F5B731') }, atomPanel);
  E('circle', { cx: cxA, cy: cyA, r: 34, fill: '#1E3A5F', stroke: '#F5B731', 'stroke-width': 3.5 }, atomPanel);
  E('circle', { cx: cxA - 11, cy: cyA - 6, r: 11, fill: '#FB7185' }, atomPanel);
  T(atomPanel, cxA - 11, cyA - 2, 'p⁺', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('circle', { cx: cxA + 11, cy: cyA + 8, r: 11, fill: '#A78BFA' }, atomPanel);
  T(atomPanel, cxA + 11, cyA + 12, 'n⁰', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Orbiting electrons (2 inner, 6 outer)
  const eInner = [], eOuter = [];
  for (let i = 0; i < 2; i++) eInner.push(E('circle', { r: 8.5, fill: '#34D399', stroke: '#0F172A', 'stroke-width': 2 }, atomPanel));
  for (let i = 0; i < 6; i++) eOuter.push(E('circle', { r: 8.5, fill: '#34D399', stroke: '#0F172A', 'stroke-width': 2 }, atomPanel));
  // Leader labels on the right
  labelLine(atomPanel, 108, -88, cxA + 22, cyA - 18, 'Tiny, dense nucleus', { size: 20, fill: '#FFE45C', line: '#F5B731', anchor: 'start' });
  labelLine(atomPanel, 108, -22, cxA + 96, cyA - 74, 'Electron shells', { size: 20, fill: '#38BDF8', line: '#38BDF8', anchor: 'start' });
  T(atomPanel, 108, 6, '(energy levels)', { size: 18, weight: 700, fill: '#94A3B8', font: FB });
  labelLine(atomPanel, 108, 68, cxA + 74, cyA + 12, 'Fast-moving e⁻', { size: 20, fill: '#56D69B', line: '#34D399', anchor: 'start' });
  T(atomPanel, 0, 192, 'Protons & neutrons live in the nucleus · Electrons orbit in shells', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. Sub-atomic Particle Properties Table ('pn' + 'elec')
  const tblPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, tblPanel);
  T(tblPanel, 0, -184, 'SUB-ATOMIC PARTICLES — MASS, CHARGE & LOCATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Table header
  E('rect', { x: -325, y: -152, width: 650, height: 46, rx: 10, fill: '#1E3A5F' }, tblPanel);
  [['Particle', -230], ['Rel. Charge', -55], ['Rel. Mass', 110], ['Location', 252]].forEach(([h, x]) => {
    T(tblPanel, x, -122, h, { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  });
  const rowsData = [
    ['Proton (p⁺)', '+1', '1', 'Nucleus', '#FB7185', '#56D69B', -76],
    ['Neutron (n⁰)', '0', '1', 'Nucleus', '#A78BFA', '#FFE45C', 0],
    ['Electron (e⁻)', '−1', '1/1836 ≈ 0', 'Shells', '#34D399', '#FF6B6B', 76],
  ];
  const tblRows = rowsData.map(([name, chg, mass, loc, col, chgCol, y]) => {
    const r = G(tblPanel);
    E('rect', { x: -325, y: y - 28, width: 650, height: 64, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -298, cy: y + 4, r: 12, fill: col }, r);
    T(r, -276, y + 11, name, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, -55, y + 11, chg, { size: 24, weight: 800, anchor: 'middle', fill: chgCol });
    T(r, 110, y + 11, mass, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, 252, y + 11, loc, { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return r;
  });
  const elecWarn = chip(tblPanel, 'TRAP ALERT: −1 IS CHARGE · MASS IS NEGLIGIBLE (≈ 0)!', { size: 19, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFE45C' });
  tr(elecWarn, 0, 174);
  const nucNote = T(tblPanel, 0, 178, 'Nucleons = particles inside the nucleus (protons + neutrons)', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. Neutral Atom Charge Cancellation Card ('neut')
  const neutPanel = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, neutPanel);
  T(neutPanel, 0, -134, 'WHY A NEUTRAL ATOM HAS ZERO OVERALL CHARGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -305, y: -88, width: 250, height: 118, rx: 16, fill: 'rgba(251,113,133,0.16)', stroke: '#FB7185', 'stroke-width': 3 }, neutPanel);
  T(neutPanel, -180, -40, 'PROTONS (+1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(neutPanel, -180, 4, '+8 charge', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(neutPanel, 0, -20, '+', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 55, y: -88, width: 250, height: 118, rx: 16, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 3 }, neutPanel);
  T(neutPanel, 180, -40, 'ELECTRONS (−1)', { size: 22, weight: 800, anchor: 'middle', fill: '#34D399' });
  T(neutPanel, 180, 4, '−8 charge', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const eqBar = chip(neutPanel, 'PROTONS = ELECTRONS  →  NET CHARGE = 0', { size: 23, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(eqBar, 0, 96);

  // 4. Z vs A Definitions + Formula Triangle & Nuclear Symbol ('az' + 'tri')
  const azPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, azPanel);
  T(azPanel, 0, -184, 'ATOMIC NUMBER (Z) vs MASS NUMBER (A)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Big Nuclear Symbol ᴬ_Z X
  E('rect', { x: -322, y: -140, width: 270, height: 245, rx: 18, fill: 'rgba(30,58,95,0.65)', stroke: '#38BDF8', 'stroke-width': 3 }, azPanel);
  T(azPanel, -242, -52, 'A', { size: 58, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(azPanel, -242, 42, 'Z', { size: 58, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(azPanel, -150, 22, 'X', { size: 122, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(azPanel, -187, 86, 'Nuclear symbol', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Right top: Z & A definitions (shown on 'az')
  const azDefs = G(azPanel);
  E('rect', { x: -24, y: -140, width: 348, height: 112, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2.5 }, azDefs);
  T(azDefs, 150, -104, 'Z = Proton (Atomic) Number', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(azDefs, 150, -68, 'Counts protons · Uniquely\nidentifies the element!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });
  E('rect', { x: -24, y: -8, width: 348, height: 112, rx: 14, fill: 'rgba(180,83,9,0.35)', stroke: '#F5B731', 'stroke-width': 2.5 }, azDefs);
  T(azDefs, 150, 28, 'A = Nucleon (Mass) Number', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(azDefs, 150, 64, 'Total protons + neutrons\n(electrons ≈ 0 mass)', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 25 });
  // Right alternate: Formula Triangle (shown on 'tri')
  const triG = G(azPanel);
  E('polygon', { points: '150,-142 308,98 -8,98', fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 4, 'stroke-linejoin': 'round' }, triG);
  E('line', { x1: 66, y1: -12, x2: 234, y2: -12, stroke: '#F5B731', 'stroke-width': 3.5 }, triG);
  E('line', { x1: 150, y1: -12, x2: 150, y2: 98, stroke: '#F5B731', 'stroke-width': 3.5 }, triG);
  T(triG, 150, -34, 'A', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(triG, 84, 62, 'Z', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(triG, 218, 58, 'A − Z', { size: 32, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const azFoot = T(azPanel, 0, 160, '', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const azFoot2 = T(azPanel, 0, 194, '', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Worked Examples: K-39 ('k39') & O-16 ('o16')
  const kCard = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, kCard);
  T(kCard, 0, -162, 'WORKED EXAMPLE 1 — NEUTRAL POTASSIUM', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -120, width: 205, height: 225, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3 }, kCard);
  T(kCard, -258, -50, '39', { size: 44, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kCard, -258, 34, '19', { size: 44, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kCard, -172, 16, 'K', { size: 106, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(kCard, -212, 82, 'Potassium atom', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const kRows = [
    ['Protons', '= Z = 19', '#FB7185', -82],
    ['Electrons', '= Z = 19 (neutral)', '#34D399', -6],
    ['Neutrons', '= 39 − 19 = 20', '#A78BFA', 70],
  ];
  const kRowEls = kRows.map(([lbl, val, col, y]) => {
    const r = G(kCard);
    E('rect', { x: -86, y: y - 28, width: 405, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -64, y + 10, lbl, { size: 22, weight: 800, fill: col });
    T(r, 70, y + 10, val, { size: 23, weight: 800, fill: '#FFFFFF' });
    return r;
  });
  T(kCard, 0, 166, 'Always deduce Z first, then subtract: Neutrons = A − Z', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const oCard = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, oCard);
  T(oCard, 0, -162, 'WORKED EXAMPLE 2 — OXYGEN NUCLIDE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -120, width: 205, height: 225, rx: 16, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 3 }, oCard);
  T(oCard, -258, -50, '16', { size: 44, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(oCard, -258, 34, '8', { size: 44, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(oCard, -172, 16, 'O', { size: 106, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(oCard, -212, 82, 'Oxygen-16', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  [
    ['Protons', '= 8', '#FB7185', -82],
    ['Neutrons', '= 16 − 8 = 8', '#A78BFA', -6],
    ['Electrons', '= 8  (shells: 2,6)', '#34D399', 70],
  ].forEach(([lbl, val, col, y]) => {
    E('rect', { x: -86, y: y - 28, width: 405, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, oCard);
    T(oCard, -64, y + 10, lbl, { size: 22, weight: 800, fill: col });
    T(oCard, 70, y + 10, val, { size: 23, weight: 800, fill: '#FFFFFF' });
  });
  T(oCard, 0, 166, '**Nuclide:** a specific atomic species defined by its A and Z', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pn') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('elec') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('neut') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('az') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tri') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('k39') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('o16') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(atomPanel, at('atom') + 0.05, end('atom') + 0.2, 780, 385);
  d.pop(tblPanel, at('pn') + 0.05, end('elec') + 0.2, 780, 385);
  d.pop(neutPanel, at('neut') + 0.06, end('neut') + 0.2, 785, 375);
  d.pop(azPanel, at('az') + 0.05, end('tri') + 0.2, 780, 385);
  d.pop(kCard, at('k39') + 0.06, end('k39') + 0.2, 780, 385);
  d.pop(oCard, at('o16') + 0.06, end('o16') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Animate orbiting Oxygen-16 Bohr model
    if (t >= at('atom') && t <= end('atom') + 0.3) {
      const spd = S.reduce ? 0.2 : 1.1;
      tr(nucHalo, 0, 0, 0.92 + 0.1 * wave(t, 1.5));
      eInner.forEach((el, i) => {
        const a = t * spd * 1.4 + i * Math.PI;
        attr(el, 'cx', cxA + Math.cos(a) * 74);
        attr(el, 'cy', cyA + Math.sin(a) * 74);
      });
      eOuter.forEach((el, i) => {
        const a = -t * spd * 0.8 + i * TAU / 6;
        attr(el, 'cx', cxA + Math.cos(a) * 124);
        attr(el, 'cy', cyA + Math.sin(a) * 124);
      });
    }
    // Highlight rows in particle table
    if (t >= at('pn') && t <= end('elec') + 0.3) {
      const onElec = t >= at('elec') - 0.05;
      op(tblRows[0], onElec ? 0.4 : P(t, at('pn') + 0.1, 0.35));
      op(tblRows[1], onElec ? 0.4 : P(t, mid('pn', 0.45), 0.35));
      op(tblRows[2], onElec ? 1 : 0.18);
      op(elecWarn, onElec ? P(t, mid('elec', 0.35), 0.35) : 0);
      op(nucNote, onElec ? 0 : 1);
    }
    // Switch Z/A definitions to Triangle on 'tri'
    if (t >= at('az') && t <= end('tri') + 0.3) {
      const onTri = t >= at('tri') - 0.05;
      op(azDefs, onTri ? 0 : 1);
      op(triG, onTri ? P(t, at('tri') + 0.1, 0.4) : 0);
      setText(azFoot, onTri ? 'Neutrons = A − Z   (Mass number minus Atomic number)' : 'Proton number Z alone defines the element!');
      setText(azFoot2, onTri ? 'Edexcel Periodic Table: Ar sits ABOVE the symbol, Z sits BELOW' : 'Electrons are excluded from A because 1/1836 is negligible');
    }
    // Step K-39 counts
    if (t >= at('k39') && t <= end('k39') + 0.3) {
      op(kRowEls[0], P(t, at('k39') + 0.1, 0.3));
      op(kRowEls[1], P(t, mid('k39', 0.32), 0.3));
      op(kRowEls[2], P(t, mid('k39', 0.62), 0.3));
    }
  };
});
