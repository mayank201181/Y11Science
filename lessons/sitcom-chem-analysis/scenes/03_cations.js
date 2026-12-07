/* Scene 3: Flame tests & NaOH cation precipitates.
   Wire cleaning in conc. HCl -> SHOWPIECE 1: 5-Flame-Colour Bunsen Lineup (Li+ red, Na+ yellow, K+ lilac,
   Ca2+ orange-red, Cu2+ blue-green) -> SHOWPIECE 2: NaOH(aq) Precipitate Test-Tube Rack (Cu2+ blue,
   Fe2+ green -> air brown top, Fe3+ red-brown, NH4+ warm -> damp red litmus blue) -> White-Precipitate
   Tie-Breaker (Ca2+ vs Al3+ vs Zn2+ in excess NaOH & excess NH3 + Cu2+ deep blue solution). */
scene('cations', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole');

  // 1. Wire Cleaning Panel ('wireclean')
  const wirePanel = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, wirePanel);
  T(wirePanel, 0, -166, 'FLAME TEST PREP: CLEAN THE WIRE FIRST!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hclBk = beaker(wirePanel, 114, 134, { level: 0.58, liquid: '#38BDF8' }); tr(hclBk, -212, 22);
  T(wirePanel, -212, 118, 'Conc. HCl', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const cleanBun = bunsen(wirePanel, 1.05); tr(cleanBun, -36, 108);
  // Platinum/nichrome wire loop
  const wireLoop = G(wirePanel);
  E('line', { x1: -128, y1: -26, x2: -42, y2: -62, stroke: '#E2E8F0', 'stroke-width': 4 }, wireLoop);
  E('circle', { cx: -38, cy: -64, r: 8, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, wireLoop);
  E('rect', { x: 46, y: -124, width: 284, height: 274, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, wirePanel);
  T(wirePanel, 188, -86, '3-STEP TECHNIQUE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wirePanel, 188, -46, '1. Dip Pt / nichrome wire', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(wirePanel, 188, -22, 'in concentrated HCl', { size: 16, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(wirePanel, 188, 16, '2. Heat in hot BLUE flame', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(wirePanel, 188, 40, 'until NO colour shows', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(wirePanel, 188, 84, 'Removes trace Na⁺', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FACC15' });
  T(wirePanel, 188, 110, '(yellow masks others!)', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. SHOWPIECE 1: 5-Flame-Colour Bunsen Lineup ('flames')
  const flameBench = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, flameBench);
  T(flameBench, 0, -194, 'FIVE IGCSE FLAME-TEST COLOURS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const FLAMES = [
    { ion: 'Li⁺', col: '#EF4444', core: '#FCA5A5', name: 'RED', sub: '(Crimson)' },
    { ion: 'Na⁺', col: '#FACC15', core: '#FEF08A', name: 'YELLOW', sub: '(Persistent)' },
    { ion: 'K⁺',  col: '#C084FC', core: '#F3E8FF', name: 'LILAC', sub: '(Pale purple)' },
    { ion: 'Ca²⁺', col: '#F97316', core: '#FDBA74', name: 'ORANGE-RED', sub: '(Brick-red)' },
    { ion: 'Cu²⁺', col: '#14B8A6', core: '#99F6E4', name: 'BLUE-GREEN', sub: '(Never green!)' },
  ];
  const flameEls = FLAMES.map((f, i) => {
    const cx = -272 + i * 136;
    const fg = G(flameBench); tr(fg, cx, 10);
    // Burner barrel
    E('rect', { x: -32, y: 76, width: 64, height: 14, rx: 5, fill: '#64748B', stroke: '#94A3B8', 'stroke-width': 2 }, fg);
    E('rect', { x: -10, y: 12, width: 20, height: 66, rx: 3, fill: '#94A3B8', stroke: '#CBD5E1', 'stroke-width': 2 }, fg);
    // Animated flame group
    const fl = G(fg); tr(fl, 0, 12);
    E('ellipse', { cx: 0, cy: -64, rx: 48, ry: 74, fill: glow(f.col), opacity: 0.72 }, fl);
    E('path', { d: 'M0,0 C-30,-28 -26,-90 0,-136 C26,-90 30,-28 0,0 Z', fill: f.col, stroke: f.core, 'stroke-width': 2 }, fl);
    E('path', { d: 'M0,-4 C-14,-20 -12,-54 0,-84 C12,-54 14,-20 0,-4 Z', fill: f.core }, fl);
    // Ion badge & colour label
    E('rect', { x: -56, y: 102, width: 112, height: 96, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: f.col, 'stroke-width': 2.5 }, fg);
    T(fg, 0, 134, f.ion, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(fg, 0, 160, f.name, { size: 15.5, weight: 800, anchor: 'middle', fill: f.col });
    T(fg, 0, 182, f.sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { fg, fl, i };
  });

  // 3. SHOWPIECE 2: NaOH(aq) Precipitate Test-Tube Rack ('naohcol', 'nh4test')
  const rack = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, rack);
  T(rack, 0, -206, 'AQUEOUS NaOH(aq) CATION TESTS — PRECIPITATES & NH₄⁺', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Wooden/slate test-tube rack bar
  E('rect', { x: -322, y: 92, width: 644, height: 14, rx: 6, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, rack);

  const TUBES = [
    { x: -246, ion: 'Cu²⁺', col: '#2563EB', ppt: 'BLUE ppt', form: 'Cu(OH)₂', note: 'Insol. excess' },
    { x: -82,  ion: 'Fe²⁺', col: '#16A34A', ppt: 'GREEN ppt', form: 'Fe(OH)₂', note: 'Air → brown top' },
    { x: 82,   ion: 'Fe³⁺', col: '#B45309', ppt: 'RED-BROWN', form: 'Fe(OH)₃', note: 'Insol. excess' },
  ];
  const tubeObjs = TUBES.map(tb => {
    const tg = G(rack); tr(tg, tb.x, -4);
    const tt = testTube(tg, 58, 178, { level: 0.52, liquid: 'rgba(203,213,225,0.22)' });
    // Precipitate cloud settling at bottom of tube
    const ppt = E('path', { d: 'M-25,34 Q0,22 25,34 L25,58 A27,27 0 0 1 -25,58 Z', fill: tb.col, stroke: '#FFFFFF', 'stroke-width': 1.5, opacity: 0.92 }, tg);
    // Air-oxidation brown crust only for Fe2+
    const crust = tb.ion === 'Fe²⁺'
      ? E('rect', { x: -24, y: 27, width: 48, height: 11, rx: 4, fill: '#9A3412' }, tg)
      : null;
    E('rect', { x: -68, y: 112, width: 136, height: 116, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: tb.col, 'stroke-width': 2.5 }, tg);
    T(tg, 0, 142, tb.ion, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tg, 0, 168, tb.ppt, { size: 15.5, weight: 800, anchor: 'middle', fill: tb.col === '#B45309' ? '#FDBA74' : (tb.col === '#2563EB' ? '#60A5FA' : '#4ADE80') });
    T(tg, 0, 192, tb.form, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(tg, 0, 214, tb.note, { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    return { tg, tt, ppt, crust };
  });

  // Tube 4: NH4+ + WARM NaOH -> NH3 gas -> DAMP red litmus turns BLUE!
  const nh4G = G(rack); tr(nh4G, 246, -4);
  testTube(nh4G, 58, 178, { level: 0.45, liquid: 'rgba(203,213,225,0.28)' });
  const nh4Heat = heatWaves(nh4G, { n: 2, h: 24, spacing: 18, color: '#FB923C', width: 3.5 }); tr(nh4Heat, 0, 108);
  const nh4Bub = bubbles(nh4G, -18, -88, 36, 86, { n: 6, r: 4.5, color: '#BAE6FD', speed: 0.65 });
  // Damp red litmus strip held above mouth turning BLUE!
  E('rect', { x: -16, y: -144, width: 32, height: 48, rx: 4, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, nh4G);
  const litBlue = E('rect', { x: -16, y: -120, width: 32, height: 24, rx: 3, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2 }, nh4G);
  T(nh4G, 0, -154, 'DAMP LITMUS!', { size: 12.5, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  E('rect', { x: -68, y: 112, width: 136, height: 116, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, nh4G);
  T(nh4G, 0, 142, 'NH₄⁺', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(nh4G, 0, 168, 'NO ppt · WARM!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nh4G, 0, 192, 'NH₃ gas evolved', { size: 14.5, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(nh4G, 0, 214, 'Damp red → BLUE', { size: 14, weight: 800, anchor: 'middle', fill: '#60A5FA', font: FB });

  // 4. White-Precipitate Tie-Breaker & Excess NH3 ('whiteppt', 'nh3tie')
  const tiePanel = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, tiePanel);
  T(tiePanel, 0, -192, 'SPLITTING WHITE PRECIPITATES: EXCESS NaOH vs EXCESS NH₃', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column headers
  const hdrs = [[-254, 'ION'], [-110, 'NaOH(aq)'], [64, 'EXCESS NaOH'], [246, 'EXCESS NH₃(aq)']];
  hdrs.forEach(([x, txt]) => T(tiePanel, x, -142, txt, { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' }));
  E('line', { x1: -330, y1: -126, x2: 330, y2: -126, stroke: '#334155', 'stroke-width': 2.5 }, tiePanel);

  const ROWS = [
    { y: -80,  ion: 'Ca²⁺', na: 'White ppt', exNa: 'INSOLUBLE', exNaCol: '#FF6B6B', exNh: 'No ppt', exNhCol: '#94A3B8', bg: 'rgba(255,255,255,0.04)' },
    { y: 2,    ion: 'Al³⁺', na: 'White ppt', exNa: 'DISSOLVES', exNaCol: '#56D69B', exNh: 'INSOLUBLE', exNhCol: '#FF6B6B', bg: 'rgba(167,139,250,0.12)' },
    { y: 84,   ion: 'Zn²⁺', na: 'White ppt', exNa: 'DISSOLVES', exNaCol: '#56D69B', exNh: 'DISSOLVES!', exNhCol: '#56D69B', bg: 'rgba(20,83,45,0.22)' },
    { y: 166,  ion: 'Cu²⁺', na: 'Blue ppt',  exNa: 'Insoluble', exNaCol: '#94A3B8', exNh: 'DEEP BLUE soln!', exNhCol: '#38BDF8', bg: 'rgba(30,58,138,0.34)' },
  ];
  const rowEls = ROWS.map(rw => {
    const rg = G(tiePanel);
    E('rect', { x: -332, y: rw.y - 32, width: 664, height: 66, rx: 12, fill: rw.bg, stroke: '#334155', 'stroke-width': 2 }, rg);
    T(rg, -254, rw.y + 8, rw.ion, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -110, rw.y + 8, rw.na, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(rg, 64, rw.y + 8, rw.exNa, { size: 17.5, weight: 800, anchor: 'middle', fill: rw.exNaCol });
    T(rg, 246, rw.y + 8, rw.exNh, { size: 17.5, weight: 800, anchor: 'middle', fill: rw.exNhCol });
    return rg;
  });

  d.shot(0, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('flames') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('naohcol') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('nh4test') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('whiteppt') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('nh3tie') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(wirePanel, at('wireclean') + 0.05, end('wireclean') + 0.2, 780, 380);
  d.pop(flameBench, at('flames') + 0.05, end('flames') + 0.25, 780, 382);
  d.pop(rack, at('naohcol') + 0.05, end('nh4test') + 0.25, 780, 382);
  d.pop(tiePanel, at('whiteppt') + 0.05, end('nh3tie') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('wireclean') - 0.05 && t <= end('wireclean') + 0.3) {
      cleanBun.upd(t);
      tr(wireLoop, Math.sin(t * 2.4) * 8, Math.cos(t * 2.4) * 4);
    }

    if (t >= at('flames') - 0.05 && t <= end('flames') + 0.35) {
      flameEls.forEach(({ fg, fl, i }) => {
        const pOn = P(t, mid('flames', 0.04 + i * 0.14), 0.42, pop);
        op(fg, clamp(pOn * 2));
        const sc = 0.95 + 0.08 * Math.sin(t * 11 + i * 1.7);
        tr(fl, 0, 12, sc);
      });
    }

    if (t >= at('naohcol') - 0.05 && t <= end('nh4test') + 0.35) {
      const inNh4 = t >= at('nh4test') - 0.05;
      tubeObjs.forEach(({ tg, ppt, crust }, idx) => {
        op(tg, inNh4 ? 0.42 : P(t, mid('naohcol', 0.1 + idx * 0.2), 0.45, easeOut));
        op(ppt, P(t, mid('naohcol', 0.16 + idx * 0.2), 0.55, easeOut));
        if (crust) op(crust, P(t, mid('naohcol', 0.52), 0.6, easeOut));
      });
      op(nh4G, inNh4 ? 1 : 0.28);
      if (inNh4) {
        nh4Heat.upd(t);
        nh4Bub.upd(t);
        op(litBlue, P(t, mid('nh4test', 0.48), 0.85, easeOut));
      } else {
        op(litBlue, 0);
      }
    }

    if (t >= at('whiteppt') - 0.05 && t <= end('nh3tie') + 0.35) {
      const inNh3 = t >= at('nh3tie') - 0.05;
      op(rowEls[0], P(t, at('whiteppt') + 0.15, 0.4, easeOut));
      op(rowEls[1], P(t, mid('whiteppt', 0.38), 0.4, easeOut));
      op(rowEls[2], P(t, mid('whiteppt', 0.55), 0.4, easeOut));
      op(rowEls[3], inNh3 ? P(t, mid('nh3tie', 0.48), 0.45, pop) : 0.18);
    }
  };
});
