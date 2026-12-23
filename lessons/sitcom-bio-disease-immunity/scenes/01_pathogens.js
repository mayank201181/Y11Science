/* Scene 1: Pathogens, transmission & control. Bespoke 4-Group Pathogen Line-Up
   (Bacteria, Viruses, Fungi, Protoctists) + Direct vs Indirect Transmission & Vector Board
   (Anopheles mosquito vector vs Plasmodium pathogen) + 4-Pillar Disease Control Shield. */
scene('pathogens', S => {
  const { at, end } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. Definition card
  const cDef = sci11Card(d.fg,
    '**Pathogen:** a **disease-causing organism** or agent (NEVER write "a pathogen is a disease"!).\n**Transmissible (communicable) disease:** passed from one host to another — unlike inherited or deficiency illnesses (e.g. scurvy).',
    { w: 720, size: 25, tab: 'KEY DEFINITIONS', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Bespoke 4-Group Pathogen Line-Up Panel (groups1 + groups2)
  const grpPanel = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, grpPanel);
  T(grpPanel, 0, -194, 'THE FOUR MAIN PATHOGEN GROUPS (EDEXCEL 4BI1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeTile = (x, y, col, title, desc) => {
    const tg = G(grpPanel); tr(tg, x, y);
    E('rect', { x: -162, y: -92, width: 324, height: 184, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, -144, -56, title, { size: 22, weight: 800, fill: col });
    T(tg, -144, -22, desc, { size: 17.5, weight: 700, fill: '#F8FAFC', font: FB, lh: 24 });
    return tg;
  };
  const tBact = makeTile(-170, -68, '#56D69B', '1. BACTERIA', 'Prokaryotes (no nucleus)\nRelease toxins / damage cells\nSalmonella · TB · Cholera');
  const tVir  = makeTile( 170, -68, '#FB7185', '2. VIRUSES',  'Non-cellular protein coat\nHijack host cells to replicate\nInfluenza · HIV');
  const tFung = makeTile(-170, 128, '#F5B731', '3. FUNGI',    'Eukaryotes (have nucleus)\nMostly skin infections\nAthlete\'s foot · Ringworm');
  const tProt = makeTile( 170, 128, '#A78BFA', '4. PROTOCTISTS', 'Single-celled eukaryotes\nPlasmodium inside RBCs\nCauses Malaria');

  // Mini animated micrographs on right corner of each tile
  // Bacterium rod + animated flagellum
  const icBact = G(tBact); tr(icBact, 108, -56);
  E('rect', { x: -24, y: -11, width: 42, height: 22, rx: 11, fill: '#15803D', stroke: '#56D69B', 'stroke-width': 2.5 }, icBact);
  const bFlag = E('path', { d: '', fill: 'none', stroke: '#BBF7D0', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, icBact);
  // Virus spiky sphere
  const icVir = G(tVir); tr(icVir, 114, -56);
  E('circle', { r: 16, fill: '#9F1239', stroke: '#FB7185', 'stroke-width': 2.5 }, icVir);
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8;
    E('line', { x1: Math.cos(a) * 16, y1: Math.sin(a) * 16, x2: Math.cos(a) * 24, y2: Math.sin(a) * 24, stroke: '#FDA4AF', 'stroke-width': 2.5 }, icVir);
  }
  // Fungus branching hyphae + spores
  const icFung = G(tFung); tr(icFung, 114, -52);
  E('path', { d: 'M-14,16 L0,-8 L14,16 M0,-8 L0,-20', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, icFung);
  E('circle', { cx: 0, cy: -22, r: 7, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 2 }, icFung);
  // Protoctist Plasmodium beside red blood cell
  const icProt = G(tProt); tr(icProt, 114, -54);
  E('circle', { cx: -6, cy: 2, r: 17, fill: 'rgba(239,68,68,0.35)', stroke: '#EF4444', 'stroke-width': 2.5 }, icProt);
  E('ellipse', { cx: -4, cy: 2, rx: 8, ry: 5, fill: '#A78BFA', stroke: '#DDD6FE', 'stroke-width': 2 }, icProt);

  // 3. Bespoke Transmission Routes & Vector Spotlight Board (direct + indirect + vector)
  const trPanel = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, trPanel);
  T(trPanel, 0, -194, 'TRANSMISSION ROUTES — DIRECT vs INDIRECT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dirBox = G(trPanel);
  E('rect', { x: -336, y: -162, width: 324, height: 244, rx: 16, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 3 }, dirBox);
  T(dirBox, -174, -126, 'DIRECT TRANSMISSION', { size: 21, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(dirBox, -318, -86, '• **Contact:** skin (ringworm);\n   blood into body (HIV)\n• **Droplets:** coughs & sneezes\n   (influenza, COVID-19, TB)\n• **Sexual:** bodily fluids\n   (HIV, gonorrhoea)', { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 25 });

  const indBox = G(trPanel);
  E('rect', { x: 12, y: -162, width: 324, height: 244, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 3 }, indBox);
  T(indBox, 174, -126, 'INDIRECT TRANSMISSION', { size: 21, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  T(indBox, 30, -86, '• **Food & water:** Salmonella\n   (poultry), cholera (sewage)\n• **Fomites:** contaminated\n   surfaces & objects\n• **Vectors:** living carriers\n   (Anopheles mosquito)', { size: 17.5, weight: 700, fill: '#F8FAFC', boldFill: '#DDD6FE', font: FB, lh: 25 });

  // Bottom Pathogen vs Vector spotlight banner (active on 'vector')
  const vecBox = G(trPanel);
  E('rect', { x: -336, y: 102, width: 672, height: 112, rx: 16, fill: 'rgba(15,118,110,0.38)', stroke: '#2DD4BF', 'stroke-width': 3.5 }, vecBox);
  T(vecBox, 0, 136, 'DISTINGUISH PATHOGEN FROM VECTOR!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vecBox, 0, 168, '**Anopheles mosquito** = **VECTOR** (living carrier, unharmed)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(vecBox, 0, 196, '**Plasmodium** sporozoites (injected in saliva) = **PATHOGEN**', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FB7185', font: FB });

  // 4. Bespoke 4-Pillar Disease Control Board (control1 + control2)
  const ctrlPanel = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, ctrlPanel);
  T(ctrlPanel, 0, -194, 'CONTROLLING DISEASE — BREAK THE CHAIN', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cPillar = (x, y, col, head, txt) => {
    const pg = G(ctrlPanel); tr(pg, x, y);
    E('rect', { x: -162, y: -80, width: 324, height: 160, rx: 15, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, pg);
    T(pg, -144, -44, head, { size: 20, weight: 800, fill: col });
    T(pg, -144, -12, txt, { size: 17, weight: 700, fill: '#F8FAFC', font: FB, lh: 24 });
    return pg;
  };
  const cp1 = cPillar(-170, -74, '#38BDF8', '1. HYGIENE', 'Soap destroys lipid viruses &\nremoves bacteria · Cover coughs\nSterilise medical equipment');
  const cp2 = cPillar( 170, -74, '#2DD4BF', '2. SANITATION & WATER', 'Sewage treatment + filtration\n& chlorination stop faecal-oral\ncholera & typhoid');
  const cp3 = cPillar(-170, 102, '#F5B731', '3. FOOD SAFETY', 'Cook poultry thoroughly · Fridge\nSeparate raw & cooked foods\nPasteurise milk');
  const cp4 = cPillar( 170, 102, '#A78BFA', '4. VECTOR CONTROL', 'Insecticide-treated bed nets\nIndoor spraying · Drain standing\nwater (malaria, dengue, Zika)');
  const cpFoot = T(ctrlPanel, 0, 212, 'Combining multiple measures breaks the chain far better than one alone!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('groups1') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('groups2') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('direct') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('indirect') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('vector') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('control1') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('control2') - 0.05, { conf: 'rohan', cast: { rohan: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 775, 365);
  d.pop(grpPanel, at('groups1') + 0.05, end('groups2') + 0.2, 785, 385);
  d.pop(trPanel, at('direct') + 0.05, end('vector') + 0.2, 785, 385);
  d.pop(ctrlPanel, at('control1') + 0.05, end('control2') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('groups1') && t <= end('groups2') + 0.3) {
      const on2 = t >= at('groups2') - 0.05;
      op(tBact, on2 ? 0.42 : 1);
      op(tVir,  on2 ? 0.42 : 1);
      op(tFung, on2 ? 1 : 0.32);
      op(tProt, on2 ? 1 : 0.32);
      // Animate bacterium flagellum + virus spin
      let fd = 'M18,0 ';
      for (let x = 4; x <= 32; x += 4) fd += `L${(18 + x).toFixed(1)},${(Math.sin(x * 0.32 - t * 10) * 6).toFixed(1)} `;
      attr(bFlag, 'd', fd);
      tr(icVir, 114, -56, 1, (t * 25) % 360);
    }
    if (t >= at('direct') && t <= end('vector') + 0.3) {
      const onInd = t >= at('indirect') - 0.05 && t < at('vector') - 0.05;
      const onVec = t >= at('vector') - 0.05;
      op(dirBox, (onInd || onVec) ? 0.45 : 1);
      op(indBox, onInd ? 1 : (onVec ? 0.65 : 0.35));
      op(vecBox, onVec ? P(t, at('vector'), 0.35, pop) : 0.15);
    }
    if (t >= at('control1') && t <= end('control2') + 0.35) {
      const on2 = t >= at('control2') - 0.05;
      op(cp1, on2 ? 0.48 : 1);
      op(cp2, on2 ? 0.48 : 1);
      op(cp3, on2 ? 1 : 0.28);
      op(cp4, on2 ? 1 : 0.28);
      op(cpFoot, on2 ? 1 : 0.25);
    }
  };
});
