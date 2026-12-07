/* Scene 0: Cold open (no card). Lab S1: Rohan grabs a hot mug and unleashes 4 classic mark-scheme
   disasters -> Dr Patel red-pen alert -> Cell's bespoke animated Synapse Cliff & Neurotransmitter Ferry
   preview -> Joule's myelin speed & cable warning -> Mole's hormone/ADH/auxin preview ->
   LAB NOTES LIVE Episode 11 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 11: Electricity Never Jumps the Gap'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Electricity jumped straight across my synapse!"\n2. "Suspensory ligaments contracted to focus!"\n3. "Capillaries crawled closer to my skin!"\n4. "Sunlight destroys auxin in that plant!"',
    { w: 700, size: 25, tab: "ROHAN'S 10-SECOND DISASTER", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  RED-PEN ALERT', '#EF4444');

  // Bespoke animated Synapse Cliff preview panel for Cell
  const synPrev = G(d.fg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, synPrev);
  T(synPrev, 0, -138, 'SYNAPTIC CLIFF — CHEMICAL DIFFUSION ONLY!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Pre-synaptic knob (left) & post-synaptic membrane (right)
  E('path', { d: 'M-305,-42 L-115,-42 Q-70,-42 -68,0 Q-70,42 -115,42 L-305,42 Z', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 4 }, synPrev);
  T(synPrev, -195, -55, 'Pre-synaptic knob', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('path', { d: 'M305,-48 L115,-48 Q70,-48 68,0 Q70,48 115,48 L305,48 Z', fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 4 }, synPrev);
  T(synPrev, 195, -58, 'Post-synaptic neurone', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Electric bolt arriving and blocked at gap
  const preBolt = bolt(synPrev, 0.52, '#FFE45C');
  const stopX = cross(synPrev, 16, '#FF6B6B'); tr(stopX, 0, -54);
  T(synPrev, 0, -82, 'NO ELECTRIC JUMP', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  // Receptors on post-synaptic edge
  [-24, 0, 24].forEach(y => E('path', { d: `M68,${y - 8} L82,${y - 8} L76,${y} L82,${y + 8} L68,${y + 8}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, synPrev));
  // Diffusing neurotransmitter dots
  const nts = [];
  for (let i = 0; i < 6; i++) nts.push(E('circle', { r: 7, fill: ball('#F5B731', '#B45309') }, synPrev));
  T(synPrev, 0, 92, 'Electrical impulse along neurone → **Chemical neurotransmitters diffuse**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(synPrev, 0, 128, 'across synaptic cleft → bind to receptors → **new electrical impulse**', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  const cJoule = sci11Card(d.fg,
    '**SPEED & MECHANICS CHECK:**\n• Myelinated axon: up to **120 m/s** vs **1 m/s** unmyelinated\n• Suspensory ligaments are **non-muscular cables** — they NEVER contract!',
    { w: 700, size: 26, tab: 'PHYSICS & FORCE', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cMole = sci11Card(d.fg,
    '**CHEMICAL MESSENGERS PREVIEW:**\n• **Insulin** stores glucose as **glycogen** · **Glucagon** raises glucose\n• Pituitary **ADH** → **collecting duct** · **Auxin** → shaded **elongation**',
    { w: 700, size: 25, tab: 'HORMONE CHECK', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.02, mood: 'annoyed' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.7);
  d.lower('cell', at('cell1') + 0.1, 2.8);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 355);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(synPrev, at('cell1') + 0.06, end('cell1') + 0.2, 785, 360);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.2, 785, 355);
  d.pop(cMole, at('mole1') + 0.08, end('mole1') + 0.25, 785, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('joule1')) {
      const ph = (t * 0.9) % 1;
      tr(preBolt, lerp(-270, -108, ph), 0, 0.52);
      nts.forEach((c, i) => {
        const p = (t * 0.75 + i / 6) % 1;
        attr(c, 'cx', lerp(-56, 62, p));
        attr(c, 'cy', ((i % 3) - 1) * 24 + Math.sin(t * 5 + i) * 6);
      });
    }
  };
});
