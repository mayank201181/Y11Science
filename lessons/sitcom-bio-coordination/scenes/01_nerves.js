/* Scene 1: Nervous system, reflex arc & synapses.
   Showpiece 1: Animated 7-Step Reflex Arc tracing an electrical impulse from hot mug -> skin receptor ->
   sensory neurone -> relay neurone in spinal cord -> motor neurone -> biceps effector -> hand withdrawal.
   Showpiece 2: Zoomed Synapse Chemical-Diffusion Bridge stamping "NO ELECTRIC JUMP!". */
scene('nerves', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole');

  // 1. CNS & Sense organs card
  const cCns = sci11Card(d.fg,
    '**CNS** = **Brain + Spinal cord** · **PNS** = all other nerves\n**Sense organs (receptors):** Eyes (light) · Ears (sound/balance) · Nose & Tongue (chemicals) · Skin (touch, pressure, temp, pain)\n**Effectors:** muscles (contract) or glands (secrete)',
    { w: 720, size: 24, tab: 'NERVOUS SYSTEM', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. Bespoke 3-Neurone & Myelin Sheath Saltatory Conduction panel
  const neurPanel = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, neurPanel);
  T(neurPanel, 0, -184, 'THREE NEURONE TYPES & MYELIN SHEATH', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 3 pathway rows
  const nRows = [
    ['Sensory', '#38BDF8', -122, 'Receptor  →  CNS'],
    ['Relay', '#A78BFA', -68, 'Inside CNS (links sensory → motor)'],
    ['Motor', '#FB7185', -14, 'CNS  →  Effector (muscle / gland)'],
  ];
  nRows.forEach(([tag, col, y, desc]) => {
    E('rect', { x: -315, y: y - 22, width: 132, height: 40, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, neurPanel);
    T(neurPanel, -249, y + 6, tag, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(neurPanel, -162, y + 6, desc, { size: 21, weight: 700, fill: '#F8FAFC', font: FB });
  });
  // Myelinated axon diagram with saltatory conduction hop
  T(neurPanel, 0, 38, 'Myelinated axon — Saltatory Conduction (jumps between gaps)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Dendrites + cell body
  E('circle', { cx: -260, cy: 96, r: 24, fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 3.5 }, neurPanel);
  E('circle', { cx: -260, cy: 96, r: 8, fill: '#A78BFA' }, neurPanel);
  [[-284, 78, -304, 68], [-284, 96, -308, 96], [-284, 114, -304, 124]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, neurPanel);
  });
  // Axon line
  E('line', { x1: -236, y1: 96, x2: 290, y2: 96, stroke: '#38BDF8', 'stroke-width': 6 }, neurPanel);
  // 4 fatty myelin segments with gaps (nodes of Ranvier)
  [-210, -85, 40, 165].forEach(x => {
    E('rect', { x, y: 78, width: 104, height: 36, rx: 14, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 3 }, neurPanel);
  });
  const hopDot = E('circle', { r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, neurPanel);
  T(neurPanel, 0, 152, 'Myelin sheath (fatty insulator)  ·  1 m trip:', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(neurPanel, 0, 188, '**120 m/s** (myelinated) = **0.008 s**   vs   **1 m/s** (unmyelinated) = **1 s**', { size: 19, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Voluntary vs Involuntary comparison
  const cVol = sci11Compare(d.fg,
    { title: 'VOLUNTARY ACTION', col: SCI11.sky, body: '• Consciously decided by **brain**\n• More synapses & processing\n• Example: lifting a pen\n• Slower (**~250 ms**)' },
    { title: 'INVOLUNTARY / REFLEX', col: SCI11.emerald, body: '• **Automatic** — bypasses conscious brain\n• **Spinal cord** or brain stem (few synapses)\n• Protective (withdraw, blink)\n• Rapid (**~80 ms**)' },
    { w: 720 });

  // 4. SHOWPIECE 1: Animated 7-Step Reflex Arc diagram
  const arcPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, arcPanel);
  T(arcPanel, 0, -190, '7-STEP REFLEX ARC (S-R-S-R-M-E-R)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Spinal cord cross-section in upper centre
  E('ellipse', { cx: 0, cy: -86, rx: 108, ry: 60, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 4 }, arcPanel);
  E('path', { d: 'M-42,-112 Q-12,-96 0,-96 Q12,-96 42,-112 Q28,-86 42,-60 Q12,-76 0,-76 Q-12,-76 -42,-60 Q-28,-86 -42,-112 Z', fill: 'rgba(167,139,250,0.34)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, arcPanel);
  T(arcPanel, 0, -155, 'SPINAL CORD (CNS)', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(arcPanel, 0, -80, '4. Relay neurone', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Left: Hot mug (1) & Skin receptor (2)
  E('rect', { x: -322, y: 12, width: 88, height: 70, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 3 }, arcPanel);
  T(arcPanel, -278, 44, '1. Stimulus', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(arcPanel, -278, 66, 'Hot mug', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const mugHeat = heatWaves(arcPanel, { n: 2, h: 36, spacing: 16, width: 3.5, color: '#FF8A3D' }); tr(mugHeat, -278, 8);
  E('circle', { cx: -182, cy: 48, r: 36, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 3.5 }, arcPanel);
  T(arcPanel, -182, 44, '2. Skin', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(arcPanel, -182, 64, 'Receptor', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Right: Effector biceps (6) & Response (7)
  E('rect', { x: 136, y: 12, width: 102, height: 70, rx: 14, fill: 'rgba(251,113,133,0.22)', stroke: '#FB7185', 'stroke-width': 3.5 }, arcPanel);
  T(arcPanel, 187, 44, '6. Effector', { size: 16, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(arcPanel, 187, 66, 'Biceps', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 252, y: 12, width: 86, height: 70, rx: 12, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, arcPanel);
  T(arcPanel, 295, 44, '7. Pulls', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(arcPanel, 295, 66, 'away!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Sensory pathway (left up to spinal cord) & Motor pathway (spinal cord down to right)
  E('path', { d: 'M-182,12 Q-182,-86 -82,-86', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, arcPanel);
  T(arcPanel, -214, -74, '3. Sensory\nneurone', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 20 });
  E('path', { d: 'M82,-86 Q187,-86 187,12', fill: 'none', stroke: '#FB7185', 'stroke-width': 6, 'stroke-linecap': 'round' }, arcPanel);
  T(arcPanel, 218, -74, '5. Motor\nneurone', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185', lh: 20 });
  // Synapse markers inside spinal cord
  E('circle', { cx: -62, cy: -86, r: 7, fill: '#FFE45C' }, arcPanel);
  E('circle', { cx: 62, cy: -86, r: 7, fill: '#FFE45C' }, arcPanel);
  // Moving glowing electrical impulse dot along reflex arc
  const arcPulse = E('circle', { r: 11, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 3 }, arcPanel);
  // Bottom sequence strip
  E('rect', { x: -328, y: 114, width: 656, height: 84, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#334155', 'stroke-width': 2.5 }, arcPanel);
  T(arcPanel, 0, 148, 'Stimulus → Receptor → Sensory → Relay (spinal cord)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(arcPanel, 0, 180, '→ Motor → Effector (muscle contracts) → Response', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. SHOWPIECE 2: Zoomed Synapse Chemical-Diffusion Bridge + "NO ELECTRIC JUMP!" stamp
  const synPanel = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, synPanel);
  T(synPanel, 0, -190, 'ZOOMED SYNAPSE — CHEMICAL DIFFUSION BRIDGE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Pre-synaptic knob (left)
  E('path', { d: 'M-330,-84 L-138,-84 Q-82,-84 -78,-12 Q-82,60 -138,60 L-330,60 Z', fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 4.5 }, synPanel);
  T(synPanel, -212, -104, 'Pre-synaptic knob', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Vesicles inside pre-synaptic knob
  const ves1 = E('circle', { cx: -130, cy: -42, r: 16, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 3 }, synPanel);
  const ves2 = E('circle', { cx: -118, cy: 14, r: 16, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 3 }, synPanel);
  T(synPanel, -225, 84, '1. Electrical impulse\narrives → vesicles fuse', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 21 });
  // Synaptic cleft gap label
  T(synPanel, 0, -104, 'Synaptic cleft', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(synPanel, 0, 84, '2. Neurotransmitters\nDIFFUSE across gap', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 21 });
  // Post-synaptic membrane (right)
  E('path', { d: 'M330,-88 L138,-88 Q82,-88 78,-12 Q82,64 138,64 L330,64 Z', fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 4.5 }, synPanel);
  T(synPanel, 212, -104, 'Post-synaptic membrane', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Complementary receptors on post-synaptic edge
  [-52, -12, 28].forEach(y => {
    E('path', { d: `M78,${y - 11} L96,${y - 11} L88,${y} L96,${y + 11} L78,${y + 11}`, fill: 'rgba(255,228,92,0.2)', stroke: '#FFE45C', 'stroke-width': 3.5 }, synPanel);
  });
  T(synPanel, 218, 84, '3. Bind to receptors →\nNEW electrical impulse', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB, lh: 21 });
  // Arriving & exiting electric bolts
  const sBoltIn = bolt(synPanel, 0.45, '#FFE45C');
  const sBoltOut = bolt(synPanel, 0.45, '#56D69B');
  // Diffusing neurotransmitter particles
  const sNts = [];
  for (let i = 0; i < 9; i++) sNts.push(E('circle', { r: 6.5, fill: ball('#FFE45C', '#D97706') }, synPanel));
  // Red stamp inside panel
  const noJump = sci11Stamp(synPanel, 'NO ELECTRIC JUMP!', '#EF4444');
  tr(noJump, 0, 174, 0.72);

  // 6. One-way gate + drug action card
  const cOneWay = sci11Card(d.fg,
    '**WHY SYNAPSES ARE ONE-WAY ONLY:**\n• Neurotransmitters release ONLY from the **pre-synaptic knob**\n• Complementary receptors sit ONLY on the **post-synaptic membrane**\n• Painkiller blocking vesicle fusion → **no neurotransmitter released** → no impulse reaches brain!',
    { w: 710, size: 24, tab: 'ONE-WAY GATE', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('neurones') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('vol') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('arc') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('synapse') - 0.05, { set: 'stage', cast: { cell: { x: 205, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('oneway') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 445, s: 1.0, mood: 'smug' } } });

  d.pop(cCns, at('cns') + 0.05, end('cns') + 0.2, 775, 375);
  d.pop(neurPanel, at('neurones') + 0.05, end('neurones') + 0.2, 780, 385);
  d.pop(cVol, at('vol') + 0.06, end('vol') + 0.2, 780, 385);
  d.pop(arcPanel, at('arc') + 0.05, end('arc') + 0.2, 780, 385);
  d.pop(synPanel, at('synapse') + 0.05, end('synapse') + 0.2, 780, 385);
  d.pop(cOneWay, at('oneway') + 0.06, end('oneway') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    // Saltatory conduction hop animation
    if (t >= at('neurones') && t <= end('neurones') + 0.3) {
      const ph = (t * 1.1) % 1;
      const seg = Math.floor(ph * 4), f = (ph * 4) % 1;
      const nodes = [-224, -96, 30, 155, 282];
      const hx = lerp(nodes[seg], nodes[seg + 1], f);
      const hy = 96 - Math.sin(f * Math.PI) * 34;
      attr(hopDot, 'cx', hx); attr(hopDot, 'cy', hy);
    }
    // 7-Step Reflex Arc travelling impulse
    if (t >= at('arc') && t <= end('arc') + 0.3) {
      mugHeat.upd(t);
      const p = ((t - at('arc')) * 0.38) % 1;
      let px, py;
      if (p < 0.35) {
        const u = p / 0.35;
        px = (1 - u) * (1 - u) * (-182) + 2 * (1 - u) * u * (-182) + u * u * (-82);
        py = (1 - u) * (1 - u) * 12 + 2 * (1 - u) * u * (-86) + u * u * (-86);
      } else if (p < 0.65) {
        const u = (p - 0.35) / 0.30;
        px = lerp(-82, 82, u); py = -86;
      } else {
        const u = (p - 0.65) / 0.35;
        px = (1 - u) * (1 - u) * 82 + 2 * (1 - u) * u * 187 + u * u * 187;
        py = (1 - u) * (1 - u) * (-86) + 2 * (1 - u) * u * (-86) + u * u * 12;
      }
      attr(arcPulse, 'cx', px); attr(arcPulse, 'cy', py);
    }
    // Zoomed Synapse chemical diffusion bridge
    if (t >= at('synapse') && t <= end('synapse') + 0.3) {
      const pIn = (t * 0.85) % 1;
      tr(sBoltIn, lerp(-305, -165, pIn), -12, 0.45);
      tr(sBoltOut, lerp(145, 295, pIn), -12, 0.45);
      tr(ves1, Math.sin(t * 3) * 12, 0);
      tr(ves2, Math.cos(t * 3) * 12, 0);
      sNts.forEach((c, i) => {
        const u = (t * 0.65 + i / 9) % 1;
        attr(c, 'cx', lerp(-68, 72, u));
        attr(c, 'cy', ((i % 3) - 1) * 38 + Math.sin(t * 4.5 + i * 1.4) * 9);
      });
      noJump.set(P(t, mid('synapse', 0.62), 0.35, linear));
    }
  };
});
