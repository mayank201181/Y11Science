/* Scene 5: EM uses, hazards & ionising shield.
   1. Radio & Microwaves Console (animated water-molecule heating + NON-IONISING · NOT RADIOACTIVE stamp!).
   2. Infrared & Visible Light side-by-side card (sci11Compare: uses + skin burns / retina hazards).
   3. Bespoke Animated Ionising Radiation DNA & Energy Punch Visual (UV, X-rays, Gamma knocking electrons
      off atoms -> DNA damage / mutations / cancer!).
   4. UV Uses, Hazards & Precautions card (sterilisation, banknotes, sunburn/skin cancer/cataracts -> sunscreen).
   5. Bespoke X-rays & Gamma Shield Console (bone imaging, radiotherapy, sterilising + Lead Apron, Shield Screen,
      Film-Badge Dosimeter).
   6. Complete EM Hazards Split Summary Card (Non-ionising heating vs Ionising DNA damage). */
scene('emuses', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  // 1. Radio & Microwaves Console (radiomicro)
  const gRM = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, gRM);
  T(gRM, 0, -178, 'NON-IONISING EM · RADIO WAVES & MICROWAVES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Radio
  E('rect', { x: -328, y: -144, width: 314, height: 226, rx: 14, fill: 'rgba(148,163,184,0.1)', stroke: '#94A3B8', 'stroke-width': 2.5 }, gRM);
  T(gRM, -171, -108, 'RADIO WAVES', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(gRM, -171, -64, '• Radio & TV broadcasting\n• Wi-Fi & communications\n• MRI scanners', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 28 });
  const radSafe = chip(gRM, 'Hazard: None at normal levels', { size: 16, w: 282, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#A7F3D0' });
  tr(radSafe, -171, 46);

  // Right box: Microwaves + animated wiggling water molecules
  E('rect', { x: 14, y: -144, width: 314, height: 226, rx: 14, fill: 'rgba(59,130,246,0.12)', stroke: '#60A5FA', 'stroke-width': 2.5 }, gRM);
  T(gRM, 171, -108, 'MICROWAVES', { size: 22, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(gRM, 171, -72, 'Ovens · Satellites · Mobiles', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  // 3 tiny H2O molecules jiggling as microwaves heat them
  const h2os = [
    { g: molH2O(gRM, 11), x: 96, y: -22, ph: 0 },
    { g: molH2O(gRM, 11), x: 171, y: -18, ph: 2.1 },
    { g: molH2O(gRM, 11), x: 246, y: -22, ph: 4.2 },
  ];
  T(gRM, 171, 20, 'Water & fat absorb energy → HEAT!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const micHaz = chip(gRM, 'Hazard: Internal tissue heating', { size: 15.5, w: 284, fill: '#7C2D12', stroke: '#F97316', sw: 2, color: '#FED7AA' });
  tr(micHaz, 171, 52);

  // Debunk stamp at bottom
  const notNuc = chip(gRM, 'ZERO RADIOACTIVITY! MICROWAVES ARE NON-IONISING!', { size: 18.5, w: 636, fill: '#7F1D1D', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(notNuc, 0, 148);

  // 2. Infrared & Visible Light Compare Card (irvis)
  const cmpIRV = sci11Compare(d.fg,
    { title: 'INFRARED (IR)', col: '#F97316',
      body: '• **TV remotes** (line-of-sight; won\'t pass walls)\n• Thermal imaging, optical fibres, grills/heaters\n• Hazard: **SKIN BURNS** (heating — NOT ionising!)' },
    { title: 'VISIBLE LIGHT', col: SCI11.emerald,
      body: '• **Human vision** & photography\n• **Optical fibres** (endoscopes & broadband)\n• Hazard: very bright light can **damage the retina**!' },
    { w: 725 });

  // 3. Bespoke Animated Ionising Radiation DNA & Energy Shield Visual (iondef)
  const gIon = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, gIon);
  T(gIon, 0, -180, 'IONISING DANGER ZONE · UV, X-RAYS & GAMMA!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Stage box: incoming high-energy photon wave -> knocks electron off atom -> hits DNA helix
  E('rect', { x: -328, y: -146, width: 656, height: 226, rx: 14, fill: '#1A0B14', stroke: '#F43F5E', 'stroke-width': 2.5 }, gIon);
  // High-frequency photon wave coming from left
  const ionWave = sineWave(gIon, { w: 220, amp: 24, wl: 34, color: '#F43F5E', width: 4 });
  tr(ionWave, -310, -34);
  T(gIon, -200, -86, 'High-f EM wave\n(High energy!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FDA4AF', lh: 20 });

  // Atom in middle getting ionised
  E('circle', { cx: -32, cy: -34, r: 16, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, gIon);
  T(gIon, -32, -28, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: -32, cy: -34, r: 44, fill: 'none', stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, gIon);
  const knockE = E('circle', { cx: 12, cy: -34, r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, gIon);
  T(gIon, -32, 34, 'Electron knocked off!\n(IONISATION)', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 19 });

  // DNA double helix on right (x = 150..290)
  const dnaG = G(gIon); tr(dnaG, 212, -34);
  const dnaA = [], dnaB = [];
  for (let k = 0; k <= 12; k++) {
    const yy = -84 + k * 14;
    const xx = Math.sin(k * 0.65) * 34;
    dnaA.push([xx, yy]); dnaB.push([-xx, yy]);
    if (k % 2 === 1) E('line', { x1: -xx, y1: yy, x2: xx, y2: yy, stroke: k === 7 ? '#EF4444' : '#56D69B', 'stroke-width': 3.5 }, dnaG);
  }
  E('path', { d: openPath(dnaA), fill: 'none', stroke: '#A78BFA', 'stroke-width': 4.5 }, dnaG);
  E('path', { d: openPath(dnaB), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5 }, dnaG);
  const dnaFlash = E('circle', { cx: 212, cy: -22, r: 26, fill: glow('#EF4444') }, gIon);
  T(gIon, 212, 68, 'DNA MUTATION / CANCER', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Bottom punch bar
  E('rect', { x: -328, y: 98, width: 656, height: 102, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#FFE45C', 'stroke-width': 2.5 }, gIon);
  T(gIon, 0, 134, '**Higher frequency (f)** → **Greater energy per wave** → **More ionising!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gIon, 0, 174, 'ONLY **Ultraviolet (UV)**, **X-rays**, and **Gamma rays** are ionising!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });

  // 4. Ultraviolet (UV) Card (uv)
  const cUV = sci11Card(d.fg,
    '**ULTRAVIOLET (UV) · USES, HAZARDS & PRECAUTIONS**\n• **Uses:** sterilisation, fluorescence, detecting forged banknotes, sun lamps\n• **Hazards:** damages surface cells → **sunburn**, **skin cancer**, and **eye damage** (**cataracts / snow blindness**)\n• **Precautions:** apply **sunscreen** & wear **UV-absorbing sunglasses**!',
    { w: 720, size: 22.5, tab: 'UV RADIATION', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  // 5. Bespoke X-rays & Gamma Shield Console (xgamma)
  const gShield = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gShield);
  T(gShield, 0, -180, 'X-RAYS & GAMMA RAYS · USES & RADIATION SHIELD', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top two cards: X-rays & Gamma
  E('rect', { x: -328, y: -146, width: 314, height: 184, rx: 14, fill: 'rgba(14,116,144,0.22)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gShield);
  T(gShield, -171, -112, 'X-RAYS', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gShield, -171, -74, '• **Medical bone imaging**\n  (absorbed by dense bone)\n• **Airport security** scanning\n• Hazard: **DNA damage / cancer**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 25 });

  E('rect', { x: 14, y: -146, width: 314, height: 184, rx: 14, fill: 'rgba(190,24,93,0.22)', stroke: '#F472B6', 'stroke-width': 2.5 }, gShield);
  T(gShield, 171, -112, 'GAMMA RAYS', { size: 22, weight: 800, anchor: 'middle', fill: '#F472B6' });
  T(gShield, 171, -74, '• **Radiotherapy** (kill cancer)\n• **Sterilising** medical kit\n• **Tracing tumours**\n• Hazard: **high doses LETHAL!**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB, lh: 25 });

  // Bottom Safety Shield Banner with Lead Barrier animation
  E('rect', { x: -328, y: 56, width: 656, height: 146, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#56D69B', 'stroke-width': 3 }, gShield);
  T(gShield, 0, 88, 'MANDATORY RADIATION PRECAUTIONS (EDEXCEL 3.13)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Animated rays hitting a thick Lead Shield wall
  const shRay1 = E('line', { x1: -302, y1: 122, x2: -178, y2: 122, stroke: '#F472B6', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, gShield);
  const shRay2 = E('line', { x1: -302, y1: 158, x2: -178, y2: 158, stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, gShield);
  E('rect', { x: -178, y: 104, width: 26, height: 78, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 3 }, gShield);
  T(gShield, -165, 195, 'LEAD', { size: 13, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const shSpark = E('circle', { cx: -178, cy: 140, r: 10, fill: '#FFE45C' }, gShield);
  // Three precaution chips on right of barrier
  const p1 = chip(gShield, 'Lead aprons & shielding', { size: 15, w: 214, fill: '#1E293B', stroke: '#FFE45C', sw: 2, color: '#FFE45C' });
  const p2 = chip(gShield, 'Stand behind lead screen', { size: 15, w: 222, fill: '#1E293B', stroke: '#38BDF8', sw: 2, color: '#BAE6FD' });
  const p3 = chip(gShield, 'Film-badge dosimeters (track dose!)', { size: 16, w: 340, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(p1, -26, 126);
  tr(p2, 204, 126);
  tr(p3, 94, 174);

  // 6. Clean Exam Hazard Split Summary Card (matrix)
  const sMat = sci11Steps(d.fg, 'EXAM HAZARD SPLIT · NON-IONISING vs IONISING', [
    ['RADIO', 'Broadcasting / Wi-Fi / MRI  →  **No normal hazard**'],
    ['MICRO · IR', 'Microwaves: **internal heating**  ·  IR: **skin burns**'],
    ['VISIBLE', 'Vision / photo / fibres  →  **Retina damage** (intense)'],
    ['UV · X · γ', '**IONISING!** Damages **DNA** → cancer / lethal'],
  ], { w: 725, stroke: SCI11.rose });

  d.shot(0, { set: 'room', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('irvis') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('iondef') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'shock' } } })
    .shot(at('uv') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('xgamma') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('matrix') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(gRM, at('radiomicro') + 0.05, end('radiomicro') + 0.2, 780, 385);
  d.pop(cmpIRV, at('irvis') + 0.06, end('irvis') + 0.2, 780, 380);
  d.pop(gIon, at('iondef') + 0.05, end('iondef') + 0.2, 780, 385);
  d.pop(cUV, at('uv') + 0.06, end('uv') + 0.2, 780, 380);
  d.pop(gShield, at('xgamma') + 0.05, end('xgamma') + 0.2, 780, 385);
  d.pop(sMat, at('matrix') + 0.05, end('matrix') + 0.2, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('radiomicro') && t <= end('radiomicro') + 0.3) {
      h2os.forEach(({ g, x, y, ph }) => {
        tr(g, x + Math.sin(t * 14 + ph) * 6, y + Math.cos(t * 12 + ph) * 5, 1, Math.sin(t * 10 + ph) * 24);
      });
    }
    if (t >= at('iondef') && t <= end('iondef') + 0.3) {
      ionWave.set({ phase: t * 2.4 });
      const cyc = ((t - at('iondef')) * 0.75) % 1;
      attr(knockE, 'cx', lerp(12, 138, easeOut(cyc)));
      attr(knockE, 'cy', lerp(-34, -84, easeOut(cyc)));
      op(dnaFlash, 0.35 + 0.65 * Math.abs(Math.sin(t * 7)));
    }
    if (t >= at('xgamma') && t <= end('xgamma') + 0.3) {
      const off = -(t * 45) % 26;
      shRay1.setAttribute('stroke-dashoffset', off.toFixed(1));
      shRay2.setAttribute('stroke-dashoffset', off.toFixed(1));
      attr(shSpark, 'r', 7 + 4 * Math.abs(Math.sin(t * 9)));
    }
    if (t >= at('matrix') && t <= end('matrix') + 0.3) {
      const f = clamp((t - at('matrix')) / Math.max(0.1, end('matrix') - at('matrix')));
      sMat.step(1 + f * 3.6);
    }
  };
});
