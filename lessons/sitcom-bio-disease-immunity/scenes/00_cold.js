/* Scene 0: Cold open (no card). Lab S1: Rohan's sneeze + 4-claim flu cheat-sheet ->
   Dr Patel 0/4 red-pen stamp -> Cell's bespoke animated 3-Way Anti-Confusion Shield
   (Antigen / Antibody / Antibiotic) -> Mole's bacterial wall vs virus check ->
   Joule's primary vs secondary antibody curve teaser -> Episode 9 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 9: No Antibiotics for Your Flu'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  // Rohan's error-packed cheat sheet
  const cRohan = sci11Card(d.fg,
    '1. "Leftover penicillin cures my flu!"\n2. "Dead vaccines give passive immunity"\n3. "Phagocytes shoot antigens"\n4. "Bacteria mutate because they want to survive"',
    { w: 710, size: 25, tab: "ROHAN'S FLU NOTES", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  RED-PEN ALERT', '#EF4444');

  // Bespoke Visual: Antigen-Antibody-Antibiotic 3-Way Anti-Confusion Shield
  const shieldG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, shieldG);
  T(shieldG, 0, -172, '3-WAY ANTI-CONFUSION SHIELD', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });

  const cols = [
    { cx: -226, col: '#FB7185', bg: 'rgba(136,19,55,0.45)', title: 'ANTIGEN', sub: 'Foreign surface\nprotein tag ON\na pathogen' },
    { cx: 0,    col: '#56D69B', bg: 'rgba(20,83,45,0.45)',  title: 'ANTIBODY', sub: 'Y-shaped protein\nmade by YOUR\nlymphocytes' },
    { cx: 226,  col: '#F5B731', bg: 'rgba(120,53,15,0.45)', title: 'ANTIBIOTIC', sub: 'Drug that kills\nBACTERIA ONLY\n(never viruses!)' },
  ];
  const shieldCards = cols.map(({ cx, col, bg, title, sub }) => {
    const cg = G(shieldG);
    E('rect', { x: cx - 102, y: -136, width: 204, height: 316, rx: 16, fill: bg, stroke: col, 'stroke-width': 3.5 }, cg);
    T(cg, cx, -98, title, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(cg, cx, 78, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
    return cg;
  });

  // Icon 1: Pathogen with triangle antigen spikes
  const icAntigen = G(shieldG); tr(icAntigen, -226, -18);
  E('circle', { r: 34, fill: ball('#FB7185', '#9F1239'), stroke: '#FDA4AF', 'stroke-width': 2.5 }, icAntigen);
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6;
    const x1 = Math.cos(a) * 33, y1 = Math.sin(a) * 33;
    const x2 = Math.cos(a) * 50, y2 = Math.sin(a) * 50;
    E('line', { x1, y1, x2, y2, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, icAntigen);
    E('circle', { cx: x2, cy: y2, r: 5, fill: '#FFE45C' }, icAntigen);
  }

  // Icon 2: Y-shaped Antibody
  const icAntibody = G(shieldG); tr(icAntibody, 0, -18);
  E('path', { d: 'M0,42 L0,2 L-30,-32 M0,2 L30,-32', fill: 'none', stroke: '#56D69B', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, icAntibody);
  E('path', { d: 'M-40,-24 L-30,-34 L-20,-24 M20,-24 L30,-34 L40,-24', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, icAntibody);

  // Icon 3: Antibiotic capsule
  const icAbx = G(shieldG); tr(icAbx, 226, -18, 1, -28);
  E('rect', { x: -42, y: -18, width: 42, height: 36, rx: 18, fill: '#F5B731', stroke: '#FEF3C7', 'stroke-width': 2.5 }, icAbx);
  E('rect', { x: -4, y: -18, width: 46, height: 36, rx: 18, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2.5 }, icAbx);
  E('line', { x1: 0, y1: -18, x2: 0, y2: 18, stroke: '#0F172A', 'stroke-width': 3 }, icAbx);

  // Mole's Bacteria vs Virus target card
  const moleCmp = sci11Compare(d.fg,
    { title: 'BACTERIA (Target!)', body: 'Living prokaryotic cells\nHas a **cell wall** & **ribosomes**\nPenicillin breaks wall → **BURSTS!**', col: SCI11.emerald },
    { title: 'VIRUS (Influenza)', body: 'Non-cellular particle\n**NO cell wall · NO ribosomes**\nPenicillin does **ZERO!**', col: SCI11.bad },
    { w: 720 });

  // Joule's mini antibody curve teaser
  const jGraph = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, jGraph);
  T(jGraph, 0, -150, 'PRIMARY vs SECONDARY ANTIBODY CURVE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -260, y1: 110, x2: 290, y2: 110, stroke: '#94A3B8', 'stroke-width': 3 }, jGraph);
  E('line', { x1: -260, y1: 110, x2: -260, y2: -115, stroke: '#94A3B8', 'stroke-width': 3 }, jGraph);
  T(jGraph, 15, 148, 'Time after antigen exposure', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const jCurve = E('path', {
    d: 'M-255,106 L-195,106 Q-150,95 -125,48 Q-100,26 -75,55 Q-45,95 -5,102 L18,102 Q36,80 56,-45 Q74,-104 94,-88 Q125,-65 170,-18 Q215,28 275,62',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, jGraph);
  T(jGraph, -110, 12, '1st: Slow & low', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const jBadge = chip(jGraph, '2nd: MEMORY-CELL TURBO!', { size: 20, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#BBF7D0' });
  tr(jBadge, 160, -96);

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1020, y: 500, s: 0.86, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 235, y: 420, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 420, s: 0.98, mood: 'happy' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 420, s: 0.98, mood: 'happy' } } })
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
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 360);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(shieldG, at('cell1') + 0.06, end('cell1') + 0.2, 785, 380);
  d.pop(moleCmp, at('mole1') + 0.08, end('mole1') + 0.2, 785, 380);
  d.pop(jGraph, at('joule1') + 0.08, end('joule1') + 0.25, 785, 380);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('mole1')) {
      const f = clamp((t - at('cell1')) / Math.max(0.5, end('cell1') - at('cell1')));
      op(shieldCards[0], P(f, 0.12, 0.18, pop));
      op(shieldCards[1], P(f, 0.40, 0.18, pop));
      op(shieldCards[2], P(f, 0.68, 0.18, pop));
      tr(icAntigen, -226, -18, 1, (t * 24) % 360);
      tr(icAntibody, 0, -18 + Math.sin(t * 4) * 5);
      tr(icAbx, 226, -18, 1, -28 + Math.sin(t * 3.5) * 8);
    }
    if (t >= at('joule1') && t < at('title')) {
      const p = P(t, at('joule1') + 0.2, Math.max(1.0, (end('joule1') - at('joule1')) * 0.72), ease);
      attr(jCurve, 'stroke-dashoffset', (1 - p).toFixed(4));
      op(jBadge, P(p, 0.68, 0.25, pop));
    }
  };
});
