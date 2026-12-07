/* Scene 5: Using a light microscope safely. Bespoke animated Light Microscope diagram, temporary slide
   & stains (iodine / methylene blue), angled coverslip lowering avoiding air bubbles, Rohan cracking a
   slide on ×40 coarse focus (camera shake + stamp), safe focusing checklist, high-power fine-focus-only,
   and biological drawing rules. */
scene('microscope', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Bespoke Light Microscope Diagram ('parts')
  const gScope = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gScope);
  T(gScope, 0, -184, 'LIGHT MICROSCOPE — KEY PARTS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Base + curved arm
  E('rect', { x: -240, y: 150, width: 250, height: 28, rx: 10, fill: '#334155', stroke: '#38BDF8', 'stroke-width': 3.5 }, gScope);
  E('path', { d: 'M-195,155 Q-250,45 -185,-95', fill: 'none', stroke: '#94A3B8', 'stroke-width': 20, 'stroke-linecap': 'round' }, gScope);
  E('path', { d: 'M-195,155 Q-250,45 -185,-95', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-linecap': 'round' }, gScope);
  // Eyepiece + body tube
  E('rect', { x: -195, y: -152, width: 42, height: 44, rx: 6, fill: '#4C1D95', stroke: '#A78BFA', 'stroke-width': 3 }, gScope);
  E('rect', { x: -187, y: -108, width: 26, height: 64, fill: '#1E293B', stroke: '#38BDF8', 'stroke-width': 2.5 }, gScope);
  // Rotating objective turret + lenses
  E('ellipse', { cx: -174, cy: -38, rx: 38, ry: 12, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, gScope);
  E('rect', { x: -186, y: -32, width: 12, height: 32, rx: 3, fill: '#56D69B' }, gScope);
  E('rect', { x: -168, y: -32, width: 12, height: 22, rx: 3, fill: '#34D399' }, gScope);
  // Stage + slide + clips
  E('rect', { x: -232, y: 26, width: 152, height: 14, rx: 4, fill: '#475569', stroke: '#38BDF8', 'stroke-width': 2.5 }, gScope);
  E('rect', { x: -210, y: 18, width: 106, height: 8, rx: 2, fill: 'rgba(186,230,253,0.75)', stroke: '#FFFFFF', 'stroke-width': 1.5 }, gScope);
  // Light source
  const lampGlow = E('circle', { cx: -160, cy: 112, r: 40, fill: glow('#FFE45C'), opacity: 0.65 }, gScope);
  E('circle', { cx: -160, cy: 112, r: 16, fill: '#FFE45C', stroke: '#F59E0B', 'stroke-width': 3 }, gScope);
  // Coarse & fine focus knobs
  E('circle', { cx: -222, cy: 74, r: 21, fill: '#1E293B', stroke: '#F5B731', 'stroke-width': 4 }, gScope);
  E('circle', { cx: -222, cy: 74, r: 10, fill: '#FFE45C' }, gScope);
  // Right-side clean label callouts
  const scLabels = [
    labelLine(gScope, 35, -124, -150, -130, 'Eyepiece lens (×10)', { size: 22, fill: '#C4B5FD', line: '#A78BFA', anchor: 'start' }),
    labelLine(gScope, 35, -52, -136, -34, 'Objectives (×4, ×10, ×40)', { size: 22, fill: '#56D69B', line: '#56D69B', anchor: 'start' }),
    labelLine(gScope, 35, 22, -78, 30, 'Stage + slide + clips', { size: 22, fill: '#38BDF8', line: '#38BDF8', anchor: 'start' }),
    labelLine(gScope, 35, 92, -142, 112, 'Light source / mirror', { size: 22, fill: '#FFE45C', line: '#F5B731', anchor: 'start' }),
    labelLine(gScope, 35, 160, -200, 78, 'Coarse & fine focus', { size: 22, fill: '#FB923C', line: '#FB923C', anchor: 'start' }),
  ];

  // 2. Temporary Slide & Stain Card ('slide')
  const cSlide = sci11Card(d.fg,
    '**PREPARING A TEMPORARY SLIDE:**\n1. Place a **thin single layer** (onion epidermis / cheek cells) on clean glass.\n2. Add a drop of **stain** to add **CONTRAST** so the nucleus becomes visible:\n    • **Iodine** → plant cells    ·    **Methylene blue** → animal cells',
    { w: 720, size: 25, tab: 'SLIDE + STAIN', tabCol: '#0F766E', stroke: SCI11.emerald, boldFill: '#FFE45C' });

  // 3. Bespoke Angled Coverslip Lowering Animation ('cover')
  const gCover = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gCover);
  T(gCover, 0, -168, 'LOWERING THE COVERSLIP AT AN ANGLE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Glass slide
  E('rect', { x: -260, y: 42, width: 520, height: 22, rx: 4, fill: 'rgba(186,230,253,0.28)', stroke: '#BAE6FD', 'stroke-width': 3 }, gCover);
  // Specimen + stain drop
  E('ellipse', { cx: -20, cy: 36, rx: 68, ry: 10, fill: 'rgba(245,183,49,0.55)', stroke: '#F5B731', 'stroke-width': 2 }, gCover);
  // Animated angled coverslip pivoting from (-115, 42)
  const slipG = G(gCover); tr(slipG, -115, 42);
  E('rect', { x: 0, y: -8, width: 215, height: 8, rx: 2, fill: 'rgba(224,242,254,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5 }, slipG);
  // Mounted needle tip holding right edge
  E('line', { x1: 215, y1: -4, x2: 295, y2: -76, stroke: '#CBD5E1', 'stroke-width': 5, 'stroke-linecap': 'round' }, slipG);
  // Escaping air bubbles
  const airB1 = E('circle', { cx: 40, cy: 20, r: 9, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5 }, gCover);
  const airB2 = E('circle', { cx: 80, cy: 14, r: 7, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5 }, gCover);
  T(gCover, 0, 128, 'Lower **gently at an angle** using a mounted needle', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gCover, 0, 168, 'Pushes air out smoothly → **prevents trapped air bubbles!**', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  // 4. Rohan's Cracked Slide comedy panel ('crack')
  const gCrack = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, gCrack);
  E('rect', { x: -240, y: -24, width: 480, height: 48, rx: 6, fill: 'rgba(186,230,253,0.22)', stroke: '#BAE6FD', 'stroke-width': 3 }, gCrack);
  const crackZig = E('path', { d: 'M-15,-42 L8,-14 L-12,8 L18,32 M-6,-18 L-58,12 M10,-4 L62,-20', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, gCrack);
  const crkStamp = sci11Stamp(gCrack, 'CRACK! SLIDE SMASHED', '#EF4444');
  tr(crkStamp, 0, -98);
  T(gCrack, 0, 96, '✗ Started on **×40** high power instead of **×4** low power', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(gCrack, 0, 136, '✗ Cranked **coarse focus UP** while looking down eyepiece!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 5. Safe Focusing Checklist ('focus')
  const sFocus = sci11Steps(d.fg, 'SAFE FOCUSING METHOD (ZERO CRACKED SLIDES!)', [
    ['STEP 1', 'Start on **lowest-power objective (×4)** — widest field of view'],
    ['STEP 2', 'Watch **FROM THE SIDE** while racking lens & slide close'],
    ['STEP 3', 'Look down eyepiece & move stage **APART** with coarse focus'],
  ], { w: 730, stroke: SCI11.emerald });

  // 6. High Power = Fine Focus Only ('fine')
  const cFine = sci11Card(d.fg,
    '**HIGH-POWER SAFETY RULE:**\nOnce the specimen is centred and focused on low power:\n• Rotate to a higher-power objective (×10 or ×40).\n• Touch **ONLY the fine focus knob** — NEVER coarse focus!',
    { w: 710, size: 26, tab: 'FINE FOCUS ONLY', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  // 7. Biological Drawing Rules ('draw')
  const cDraw = sci11Card(d.fg,
    '**BIOLOGICAL DRAWING CHECKLIST:**\n• Sharp pencil · **Clear unbroken lines** · **NO shading / sketching**\n• Draw **what you actually see**, filling most of the space\n• Add **title**, **total magnification**, and **ruled labels that never cross**',
    { w: 720, size: 25, tab: 'DRAWING MARKS', tabCol: '#0284C7', stroke: SCI11.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('slide') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('cover') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('crack') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('focus') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('fine') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('draw') - 0.05, { set: 'room', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } });

  d.shake(mid('crack', 0.62), 14);

  d.pop(gScope, at('parts') + 0.05, end('parts') + 0.2, 780, 385);
  d.pop(cSlide, at('slide') + 0.06, end('slide') + 0.2, 780, 375);
  d.pop(gCover, at('cover') + 0.05, end('cover') + 0.2, 780, 385);
  d.pop(gCrack, at('crack') + 0.06, end('crack') + 0.2, 780, 385);
  d.pop(sFocus, at('focus') + 0.05, end('focus') + 0.2, 780, 380);
  d.pop(cFine, at('fine') + 0.06, end('fine') + 0.2, 785, 375);
  d.pop(cDraw, at('draw') + 0.06, end('draw') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('parts') && t <= end('parts') + 0.3) {
      const f = clamp((t - at('parts')) / Math.max(0.1, end('parts') - at('parts')));
      scLabels.forEach((lbl, i) => lbl.set(clamp(f * 5.6 - i)));
      op(lampGlow, 0.45 + 0.35 * wave(t, 1.4));
    }
    if (t >= at('cover') && t <= end('cover') + 0.3) {
      const p = P(t, at('cover') + 0.3, Math.max(0.8, end('cover') - at('cover') - 0.8), ease);
      tr(slipG, -115, 42, 1, lerp(-42, -3, p));
      attr(airB1, 'cx', lerp(40, 190, p)); attr(airB1, 'cy', lerp(20, -28, p));
      attr(airB2, 'cx', lerp(80, 230, p)); attr(airB2, 'cy', lerp(14, -46, p));
      op(airB1, 1 - p * 0.8); op(airB2, 1 - p * 0.8);
    }
    if (t >= at('crack') && t <= end('crack') + 0.3) {
      const cp = P(t, mid('crack', 0.6), 0.35, linear);
      op(crackZig, cp);
      crkStamp.set(cp);
    }
    if (t >= at('focus') && t <= end('focus') + 0.3) {
      const f = clamp((t - at('focus')) / Math.max(0.1, end('focus') - at('focus')));
      sFocus.step(1 + f * 2.8);
    }
  };
});
