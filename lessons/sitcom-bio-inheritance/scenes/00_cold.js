/* Scene 0: Cold open (no card). Lab S1: Rohan's three classic IGCSE Genetics blunders ->
   Dr Patel red-pen stamp -> Cell's DNA/mRNA nucleotide check -> Mole's 50:50 sperm coin check ->
   Joule's NO INTENTIONAL MUTATIONS stamp -> LAB NOTES LIVE Episode 13 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 13: No Intentional Mutations'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4BI1 Biology', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "A gene is a chromosome made of amino acids"\n2. "Three sons = 87.5% chance of a girl next"\n3. "Bacteria sense antibiotics and choose to mutate!"',
    { w: 700, size: 25, tab: "ROHAN'S REVISION SHEET", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 3  GENETICS RED ALERT', '#EF4444');

  // Bespoke animated DNA -> mRNA photocopy card for Cell
  const dnaG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.emerald, 'stroke-width': 4 }, dnaG);
  T(dnaG, 0, -126, 'DNA IS NUCLEOTIDES — NEVER AMINO ACIDS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Nucleus box (left) -> arrow -> Ribosome box (right)
  E('rect', { x: -305, y: -88, width: 245, height: 156, rx: 16, fill: 'rgba(139,92,246,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, dnaG);
  T(dnaG, -182, -52, 'NUCLEUS', { size: 21, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const hx1 = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, dnaG);
  const hx2 = E('path', { d: '', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, dnaG);
  T(dnaG, -182, 46, 'DNA → mRNA', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mrnaDot = chip(dnaG, 'mRNA', { size: 19, fill: '#B45309', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  arrow(dnaG, -52, -10, 52, -10, { color: '#FFE45C', width: 5, head: 16 });
  E('rect', { x: 60, y: -88, width: 245, height: 156, rx: 16, fill: 'rgba(20,184,166,0.16)', stroke: '#2DD4BF', 'stroke-width': 3 }, dnaG);
  T(dnaG, 182, -52, 'RIBOSOME', { size: 21, weight: 800, anchor: 'middle', fill: '#99F6E4' });
  E('ellipse', { cx: 182, cy: -8, rx: 64, ry: 28, fill: 'rgba(45,212,191,0.32)', stroke: '#2DD4BF', 'stroke-width': 3 }, dnaG);
  T(dnaG, 182, 0, 'Translation', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dnaG, 182, 46, 'Polypeptide Protein', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dnaG, 0, 122, 'A **gene** is a length of DNA coding for a **specific protein**.', { size: 22, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Bespoke animated 50:50 XX x XY card for Mole
  const moleG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, moleG);
  T(moleG, 0, -126, 'SPERM DO NOT CHECK FAMILY PHOTO ALBUMS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const xOrb = G(moleG);
  E('circle', { r: 58, fill: ball('#F06A8A', '#9D174D'), stroke: '#FBCFE8', 'stroke-width': 4 }, xOrb);
  T(xOrb, 0, 10, '50% X', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const yOrb = G(moleG);
  E('circle', { r: 58, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 4 }, yOrb);
  T(yOrb, 0, 10, '50% Y', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(moleG, 0, 4, 'vs', { size: 28, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(moleG, 0, 106, 'Every pregnancy is an **INDEPENDENT 50% event**!', { size: 24, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
  T(moleG, 0, 144, 'Three sons in a row? Baby four is STILL 50% girl, 50% boy!', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bespoke animated NO INTENTIONAL MUTATIONS card for Joule
  const jouleG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, jouleG);
  T(jouleG, 0, -126, 'NATURAL SELECTION RULE ZERO', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: 0, cy: -14, r: 78, fill: 'rgba(15,44,58,0.85)', stroke: '#38BDF8', 'stroke-width': 4 }, jouleG);
  [[-30, -32, '#22C55E'], [22, -26, '#22C55E'], [-18, 16, '#22C55E'], [28, 18, '#F5B731'], [0, -6, '#22C55E']].forEach(([bx, by, col]) => {
    E('ellipse', { cx: bx, cy: by, rx: 14, ry: 7, fill: col, stroke: SC_INK, 'stroke-width': 2 }, jouleG);
  });
  const noMutStamp = sci11Stamp(jouleG, 'NO INTENTIONAL MUTATIONS!', '#EF4444');
  tr(noMutStamp, 0, -12, 0.72);
  T(jouleG, 0, 118, 'Mutations are **RANDOM** — selection only filters **existing** variation!', { size: 21, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.02, mood: 'annoyed' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.0, mood: 'annoyed' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'smug' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.4);
  d.lower('cell', at('cell1') + 0.1, 2.7);
  d.lower('mole', at('mole1') + 0.1, 2.7);
  d.lower('joule', at('joule1') + 0.1, 2.7);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('joule1') + 0.25, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(dnaG, at('cell1') + 0.06, end('cell1') + 0.2, 785, 345);
  d.pop(moleG, at('mole1') + 0.06, end('mole1') + 0.2, 785, 345);
  d.pop(jouleG, at('joule1') + 0.06, end('joule1') + 0.25, 785, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('cell1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('cell1') && t < at('mole1')) {
      let d1 = '', d2 = '';
      for (let i = 0; i <= 18; i++) {
        const x = -275 + i * 10.3;
        const y1 = -8 + Math.sin(i * 0.55 + t * 3.2) * 18;
        const y2 = -8 - Math.sin(i * 0.55 + t * 3.2) * 18;
        d1 += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y1.toFixed(1);
        d2 += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y2.toFixed(1);
      }
      attr(hx1, 'd', d1); attr(hx2, 'd', d2);
      const mp = (t * 0.65) % 1;
      tr(mrnaDot, lerp(-50, 48, mp), -46 + Math.sin(t * 5) * 4, 0.9);
    }
    if (t >= at('mole1') && t < at('joule1')) {
      tr(xOrb, -135, -10 + Math.sin(t * 3.4) * 8);
      tr(yOrb, 135, -10 - Math.sin(t * 3.4) * 8);
    }
    if (t >= at('joule1') && t < at('title')) {
      noMutStamp.set(P(t, at('joule1') + 0.2, 0.38, linear));
    }
  };
});
