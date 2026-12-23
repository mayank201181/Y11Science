/* Scene 4: Star colours, absolute magnitude & the Hertzsprung-Russell (HR) diagram.
   1. Showpiece: Blue-Hot to Red-Cool Star Thermometer (smashing the Bathroom-Tap Colour Trap:
      Blue -> Blue-white (Rigel) -> White -> Yellow-white -> Yellow (Sun ~5,800 K) -> Orange -> Red (~3,000 K Betelgeuse)).
   2. Apparent Brightness vs Absolute Magnitude compare card (10 parsecs / ~32.6 ly, more negative = brighter!).
   3. Showpiece: Animated Hertzsprung-Russell (HR) Diagram (flashing BACKWARDS X-axis trap HOT-left to COOL-right,
      lighting up diagonal Main Sequence + pulsing Sun, top-right Red Giants/Supergiants, bottom-left White Dwarfs!). */
scene('hr', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule');

  // 1. SHOWPIECE: Blue-Hot to Red-Cool Star Thermometer
  const gCol = G(d.fg);
  E('rect', { x: -358, y: -225, width: 716, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gCol);
  T(gCol, 0, -182, 'STAR COLOUR vs SURFACE TEMPERATURE · NOT PLUMBING!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Crossed-out bathroom tap myth chip
  const tapMyth = chip(gCol, '✗ BATHROOM TAP MYTH: "Red = Hot, Blue = Cold"', { size: 17, w: 495, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FCA5A5' });
  tr(tapMyth, 0, -132);

  // Colour spectrum bar from Blue (hottest, left) to Red (coolest, right)
  const thermGrad = linGrad('#3B82F6', '#EF4444', false);
  E('rect', { x: -322, y: -88, width: 644, height: 22, rx: 11, fill: thermGrad, stroke: '#E2E8F0', 'stroke-width': 2 }, gCol);
  T(gCol, -318, -98, '← HOTTEST (Shorter λ)', { size: 15.5, weight: 800, fill: '#60A5FA' });
  T(gCol, 318, -98, 'COOLEST (Longer λ) →', { size: 15.5, weight: 800, anchor: 'end', fill: '#FB7185' });

  // 7 star orbs along temperature ladder
  const starSpecs = [
    ['Blue', '30,000 K', -276, '#3B82F6', '#1D4ED8', ''],
    ['Blue-\nwhite', 'Rigel', -184, '#93C5FD', '#2563EB', 'HOT!'],
    ['White', '10,000 K', -92, '#F8FAFC', '#94A3B8', ''],
    ['Yellow-\nwhite', '7,000 K', 0, '#FEF9C3', '#CA8A04', ''],
    ['Yellow', 'Sun 5800K', 92, '#FDE047', '#D97706', 'SUN'],
    ['Orange', '4,500 K', 184, '#FB923C', '#C2410C', ''],
    ['Red', '3,000 K', 276, '#F87171', '#991B1B', 'Betelgeuse'],
  ];
  const starOrbs = starSpecs.map(([nm, temp, sx, col, dk, tag]) => {
    const halo = E('circle', { cx: sx, cy: 2, r: 34, fill: glow(col), opacity: 0.65 }, gCol);
    E('circle', { cx: sx, cy: 2, r: 21, fill: ball(col, dk), stroke: '#FFFFFF', 'stroke-width': 1.5 }, gCol);
    T(gCol, sx, 46, nm, { size: 14.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', lh: 16 });
    T(gCol, sx, 84, temp, { size: 13.5, weight: 700, anchor: 'middle', fill: col, font: FB });
    if (tag) T(gCol, sx, -42, tag, { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { halo, sx };
  });

  const orderPill = chip(gCol, 'HOT → COOL:  Blue · Blue-white · White · Yellow · Orange · Red', { size: 17.5, w: 644, fill: '#0C4A6E', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(orderPill, 0, 156);

  // 2. Apparent Brightness vs Absolute Magnitude Compare
  const cMag = sci11Compare(d.fg,
    { title: 'APPARENT BRIGHTNESS', body: '• How bright a star **looks from Earth**\n• Depends strongly on **distance**\n• A close dim torch beats a far lighthouse!\n• Does NOT tell you true power output', col: '#F59E0B' },
    { title: 'ABSOLUTE MAGNITUDE', body: '• Brightness at a **STANDARD distance**\n  (**10 parsecs** ≈ **32.6 light-years**)\n• Measures true **LUMINOSITY** (power)\n• **MORE NEGATIVE = BRIGHTER** (**−5** beats **+10**)!', col: '#56D69B' },
    { w: 725 });

  // 3. SHOWPIECE: Animated Hertzsprung-Russell (HR) Diagram (hrintro + hrseq + hrgiants + hrdwarfs)
  const gHR = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gHR);
  T(gHR, 0, -190, 'THE HERTZSPRUNG–RUSSELL (HR) DIAGRAM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot frame: x from -248 to +320, y from -152 to +118
  E('rect', { x: -248, y: -152, width: 568, height: 270, rx: 10, fill: '#071022', stroke: '#334155', 'stroke-width': 2 }, gHR);
  // Axes
  E('line', { x1: -248, y1: -152, x2: -248, y2: 118, stroke: '#E2E8F0', 'stroke-width': 3.5 }, gHR);
  E('line', { x1: -248, y1: 118, x2: 320, y2: 118, stroke: '#E2E8F0', 'stroke-width': 3.5 }, gHR);

  // Y-axis labels (Luminosity ↑ / Abs Mag −10 top to +15 bottom)
  T(gHR, -262, -134, '−10', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(gHR, -262, -14, '0', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(gHR, -262, 112, '+15', { size: 15, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  const yLbl = T(gHR, -312, -18, 'Luminosity ↑ (Abs Mag)', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  yLbl.setAttribute('transform', 'rotate(-90 -312 -18)');

  // Backwards X-axis alert highlight!
  const xTrapBox = E('rect', { x: -248, y: 128, width: 568, height: 42, rx: 10, fill: '#7F1D1D', stroke: '#FFE45C', 'stroke-width': 2.5 }, gHR);
  T(gHR, -236, 155, '← HOT (30,000 K · Blue)', { size: 14.5, weight: 800, fill: '#93C5FD' });
  T(gHR, 36, 155, 'BACKWARDS TEMP!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gHR, 308, 155, '(3,000 K · Red) COOL →', { size: 14.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Region 1: Diagonal Main Sequence band + pulsing Sun
  const msG = G(gHR);
  E('path', { d: 'M -212 -124 Q 18 -18 265 92', fill: 'none', stroke: '#38BDF8', 'stroke-width': 28, 'stroke-opacity': 0.30, 'stroke-linecap': 'round' }, msG);
  // Star dots along Main Sequence
  const msDots = [[-208, -120, '#60A5FA', 9], [-145, -88, '#93C5FD', 8], [-65, -48, '#F8FAFC', 7], [24, -10, '#FDE047', 9], [125, 36, '#FB923C', 6], [235, 82, '#F87171', 5.5]];
  msDots.forEach(([mx, my, col, mr]) => E('circle', { cx: mx, cy: my, r: mr, fill: col }, msG));
  const sunRing = E('circle', { cx: 24, cy: -10, r: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, msG);
  T(msG, 10, -76, 'MAIN SEQUENCE (~90%)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(msG, 24, 24, 'SUN (Yellow)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Region 2: Top-Right Red Supergiants & Red Giants
  const giantG = G(gHR);
  E('ellipse', { cx: 196, cy: -116, rx: 102, ry: 26, fill: 'rgba(251,113,133,0.28)', stroke: '#FB7185', 'stroke-width': 3 }, giantG);
  T(giantG, 196, -110, 'RED SUPERGIANTS', { size: 16, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  E('ellipse', { cx: 204, cy: -52, rx: 90, ry: 26, fill: 'rgba(251,191,36,0.22)', stroke: '#F59E0B', 'stroke-width': 3 }, giantG);
  T(giantG, 204, -46, 'RED GIANTS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(giantG, 196, -8, 'Cool + HUGE radius = Bright!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Region 3: Bottom-Left White Dwarfs
  const dwarfG = G(gHR);
  E('ellipse', { cx: -124, cy: 74, rx: 98, ry: 28, fill: 'rgba(226,232,240,0.22)', stroke: '#E2E8F0', 'stroke-width': 3 }, dwarfG);
  T(dwarfG, -124, 70, 'WHITE DWARFS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dwarfG, -124, 92, 'Hot + TINY core = Dim!', { size: 14, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Bottom insight strip
  T(gHR, 0, 202, 'Luminosity depends on BOTH **Surface Temperature** AND **Surface Area (size)**!', { size: 18, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('mag') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('hrintro') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('hrseq') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hrgiants') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('hrdwarfs') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(gCol, at('colour') + 0.05, end('colour') + 0.2, 780, 385);
  d.pop(cMag, at('mag') + 0.06, end('mag') + 0.2, 780, 380);
  d.pop(gHR, at('hrintro') + 0.05, end('hrdwarfs') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('colour') && t <= end('colour') + 0.3) {
      starOrbs.forEach(({ halo }, i) => {
        halo.style.opacity = (0.45 + 0.35 * wave(t, 1.5, i * 0.14)).toFixed(3);
      });
    }
    if (t >= at('hrintro') && t <= end('hrdwarfs') + 0.3) {
      xTrapBox.style.opacity = (0.75 + 0.25 * Math.sin(t * 6)).toFixed(3);
      op(msG, t < at('hrseq') - 0.05 ? 0.12 : 0.12 + 0.88 * P(t, at('hrseq') - 0.05, 0.4, pop));
      op(giantG, t < at('hrgiants') - 0.05 ? 0.12 : 0.12 + 0.88 * P(t, at('hrgiants') - 0.05, 0.4, pop));
      op(dwarfG, t < at('hrdwarfs') - 0.05 ? 0.12 : 0.12 + 0.88 * P(t, at('hrdwarfs') - 0.05, 0.4, pop));
      attr(sunRing, 'r', 14 + 3 * Math.sin(t * 5));
    }
  };
});
