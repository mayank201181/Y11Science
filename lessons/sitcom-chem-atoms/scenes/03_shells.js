/* Scene 3: Electron shells & Periodic Table links.
   SHOWPIECE: Animated Nucleus + Orbiting Electron-Shell Bohr Diagram stepping live through
   C (2,4) -> Na (2,8,1) -> Cl (2,8,7) -> Ar (2,8,8) -> rejecting K (2,8,9) with red VIP Shell Bouncer ->
   K (2,8,8,1) -> Ca (2,8,8,2), plus live Period = Shells / Group = Outer Electrons badges and Sulphur (2,8,6). */
scene('shells', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. Shell maxima intro card ('caps')
  const cCaps = sci11Card(d.fg,
    '**ELECTRONIC CONFIGURATION — FIRST 20 ELEMENTS**\n• Shells fill from the **inside outward**, written with commas\n• Shell 1: max **2**  ·  Shell 2: max **8**  ·  Shell 3: max **8**  ·  Shell 4: **2** (up to Ca-20)',
    { w: 710, size: 25, tab: '2, 8, 8, 2 MAXIMA', tabCol: '#0F766E', stroke: SCI11.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated Orbiting Bohr Shell Panel ('bohr1', 'bohr2', 'ktrap', 'ca20')
  const bohrPanel = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.sky, 'stroke-width': 4 }, bohrPanel);
  const bHead = T(bohrPanel, 0, -188, 'LIVE BOHR SHELLS — FILLING INSIDE OUT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bx = -125, by = -4;
  const radii = [44, 78, 112, 146];
  const rings = radii.map((r, idx) => E('circle', {
    cx: bx, cy: by, r, fill: 'none',
    stroke: idx === 3 ? '#F5B731' : '#38BDF8', 'stroke-width': 2.8,
    'stroke-dasharray': idx === 3 ? '8 5' : undefined,
  }, bohrPanel));
  E('circle', { cx: bx, cy: by, r: 24, fill: '#1E3A5F', stroke: '#F5B731', 'stroke-width': 3 }, bohrPanel);
  const nucSym = T(bohrPanel, bx, by + 9, 'Na', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pre-build 20 orbiting electron dots (2 + 8 + 9 + 2 max = 21 pool, so we can flash the illegal 9th on ktrap!)
  const shellPools = [2, 8, 9, 2].map((cap, sIdx) => {
    const arr = [];
    for (let i = 0; i < cap; i++) {
      arr.push(E('circle', {
        r: 7.5, fill: '#34D399', stroke: '#0F172A', 'stroke-width': 1.8,
      }, bohrPanel));
    }
    return arr;
  });

  // Right-side telemetry panel inside Bohr card
  E('rect', { x: 56, y: -146, width: 274, height: 294, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#334155', 'stroke-width': 2.5 }, bohrPanel);
  const elName = T(bohrPanel, 193, -104, 'Sodium (Z = 11)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const cfgBig = T(bohrPanel, 193, -48, '2, 8, 1', { size: 44, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const perBox = E('rect', { x: 76, y: -18, width: 234, height: 48, rx: 10, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2 }, bohrPanel);
  const perTxt = T(bohrPanel, 193, 13, 'Period 3  (3 shells)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  const grpBox = E('rect', { x: 76, y: 44, width: 234, height: 48, rx: 10, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 2 }, bohrPanel);
  const grpTxt = T(bohrPanel, 193, 75, 'Group 1  (1 outer e⁻)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const capTxt = T(bohrPanel, 193, 128, 'Caps: 2 · 8 · 8 · 2', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Red VIP Bouncer alert stamp over Bohr diagram for 'ktrap'
  const kStamp = sci11Stamp(bohrPanel, '2,8,9 BLOCKED! MAX 8', '#EF4444');
  tr(kStamp, 0, 178, 0.56);
  const bFoot = T(bohrPanel, 0, 196, '', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Periodic Table Link & Same-Group Reactivity ('link' + 'sim')
  const ptPanel = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, ptPanel);
  T(ptPanel, 0, -178, 'PERIODIC TABLE DECODER — SHELLS vs OUTER ELECTRONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two huge rule tiles
  E('rect', { x: -322, y: -140, width: 308, height: 145, rx: 16, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 3 }, ptPanel);
  T(ptPanel, -168, -96, 'PERIOD NUMBER', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ptPanel, -168, -56, '= Number of\noccupied shells', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 30 });
  E('rect', { x: 14, y: -140, width: 308, height: 145, rx: 16, fill: 'rgba(86,214,155,0.15)', stroke: '#56D69B', 'stroke-width': 3 }, ptPanel);
  T(ptPanel, 168, -96, 'GROUP NUMBER (1–7)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ptPanel, 168, -56, '= Outer-shell\n(valence) electrons', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 30 });
  // Bottom same-group comparison bar (revealed on 'sim')
  const simBox = G(ptPanel);
  E('rect', { x: -322, y: 28, width: 644, height: 162, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3 }, simBox);
  T(simBox, 0, 68, 'SAME GROUP  =  SIMILAR CHEMICAL PROPERTIES!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(simBox, -160, 114, 'Na (Z=11):  2, 8, **1**', { size: 23, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B' });
  T(simBox, 160, 114, 'K (Z=19):  2, 8, 8, **1**', { size: 23, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B' });
  T(simBox, 0, 160, 'Both carry 1 valence electron → both lose 1e⁻ to form 1+ ions!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 4. Mystery Atom Decode: 2,8,6 -> Sulphur ('sulphur')
  const sCard = sci11Steps(d.fg, 'DECODE CONFIGURATION  2, 8, 6  (EXAM CLASSIC)', [
    ['SHELLS', '3 occupied shells  →  **Period 3**'],
    ['OUTER e⁻', 'Last digit is 6 (NOT first!)  →  **Group 6**'],
    ['SUM = Z', '2 + 8 + 6 = **16 protons**'],
    ['ELEMENT', '**Sulphur (S)**  ·  gains 2e⁻ → **S²⁻**!'],
  ], { w: 710, stroke: SCI11.emerald });

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bohr1') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('bohr2') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('ktrap') - 0.05, { set: 'stage', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('ca20') - 0.05, { set: 'stage', cast: { mole: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('link') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sim') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('sulphur') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.shake(at('ktrap') + 0.55, 8);
  d.pop(cCaps, at('caps') + 0.06, end('caps') + 0.2, 780, 365);
  d.pop(bohrPanel, at('bohr1') + 0.05, end('ca20') + 0.2, 780, 385);
  d.pop(ptPanel, at('link') + 0.05, end('sim') + 0.2, 780, 385);
  d.pop(sCard, at('sulphur') + 0.06, end('sulphur') + 0.3, 785, 385);

  const CONFIGS = {
    C:  { sym: 'C',  name: 'Carbon (Z = 6)',     cfg: '2, 4',       per: 'Period 2  (2 shells)', grp: 'Group 4  (4 outer e⁻)', counts: [2, 4, 0, 0], foot: 'Shell 1 takes 2, remaining 4 fill Shell 2' },
    Na: { sym: 'Na', name: 'Sodium (Z = 11)',    cfg: '2, 8, 1',    per: 'Period 3  (3 shells)', grp: 'Group 1  (1 outer e⁻)', counts: [2, 8, 1, 0], foot: 'Inner shells 2 & 8 full → 1 valence electron in Shell 3' },
    Cl: { sym: 'Cl', name: 'Chlorine (Z = 17)',  cfg: '2, 8, 7',    per: 'Period 3  (3 shells)', grp: 'Group 7  (7 outer e⁻)', counts: [2, 8, 7, 0], foot: '7 outer electrons — just 1 short of a full shell!' },
    Ar: { sym: 'Ar', name: 'Argon (Z = 18)',     cfg: '2, 8, 8',    per: 'Period 3  (3 shells)', grp: 'Group 0  (Full shell!)', counts: [2, 8, 8, 0], foot: 'Full outer shell (noble gas) · NEVER write 2,8,8,0!' },
    Kbad: { sym: 'K?', name: 'Potassium (Z = 19)', cfg: '2, 8, 9 ✗', per: 'ILLEGAL SHELL 3!',     grp: 'Max 8 for Z ≤ 20!',     counts: [2, 8, 9, 0], foot: '' },
    K:  { sym: 'K',  name: 'Potassium (Z = 19)', cfg: '2, 8, 8, 1', per: 'Period 4  (4 shells)', grp: 'Group 1  (1 outer e⁻)', counts: [2, 8, 8, 1], foot: '19th electron opens Shell 4 → Group 1, Period 4!' },
    Ca: { sym: 'Ca', name: 'Calcium (Z = 20)',   cfg: '2, 8, 8, 2', per: 'Period 4  (4 shells)', grp: 'Group 2  (2 outer e⁻)', counts: [2, 8, 8, 2], foot: '20th electron completes 2,8,8,2 → Group 2, Period 4!' },
  };

  return t => {
    d.upd(t);
    if (t >= at('bohr1') && t <= end('ca20') + 0.3) {
      let key = 'C';
      if (t >= mid('bohr1', 0.55) && t < at('bohr2')) key = 'Na';
      else if (t >= at('bohr2') && t < mid('bohr2', 0.45)) key = 'Cl';
      else if (t >= mid('bohr2', 0.45) && t < at('ktrap')) key = 'Ar';
      else if (t >= at('ktrap') && t < at('ca20')) key = 'Kbad';
      else if (t >= at('ca20') && t < mid('ca20', 0.58)) key = 'K';
      else if (t >= mid('ca20', 0.58)) key = 'Ca';

      const st = CONFIGS[key];
      const bad = key === 'Kbad';
      setText(nucSym, st.sym);
      setText(elName, st.name);
      setText(cfgBig, st.cfg);
      attr(cfgBig, 'fill', bad ? '#FF6B6B' : '#FFE45C');
      setText(perTxt, st.per);
      setText(grpTxt, st.grp);
      setText(bFoot, st.foot);
      setText(bHead, bad ? 'VIP SHELL BOUNCER ALERT — SHELL 3 CAPS AT 8!' : 'LIVE BOHR SHELLS — FILLING INSIDE OUT');
      op(kStamp, bad ? 1 : 0);
      if (bad) kStamp.set(P(t, at('ktrap') + 0.5, 0.35, linear));

      const spd = S.reduce ? 0.15 : 0.9;
      let outerIdx = 0;
      st.counts.forEach((n, sIdx) => { if (n > 0) outerIdx = sIdx; });

      st.counts.forEach((n, sIdx) => {
        op(rings[sIdx], n > 0 ? 1 : 0.18);
        attr(rings[sIdx], 'stroke', bad && sIdx === 2 ? '#EF4444' : (sIdx === outerIdx ? '#FFE45C' : '#38BDF8'));
        const r = radii[sIdx];
        const dir = sIdx % 2 === 0 ? 1 : -1;
        shellPools[sIdx].forEach((dot, i) => {
          const vis = i < n;
          op(dot, vis ? 1 : 0);
          if (!vis) return;
          const a = -Math.PI / 2 + i * TAU / n + t * spd * dir * (1.15 - sIdx * 0.2);
          attr(dot, 'cx', bx + Math.cos(a) * r);
          attr(dot, 'cy', by + Math.sin(a) * r);
          attr(dot, 'fill', bad && sIdx === 2 && i === 8 ? '#EF4444' : (sIdx === outerIdx ? '#FFE45C' : '#34D399'));
        });
      });
    }
    if (t >= at('link') && t <= end('sim') + 0.3) {
      op(simBox, t >= at('sim') - 0.05 ? P(t, at('sim') + 0.08, 0.4) : 0);
    }
    if (t >= at('sulphur')) {
      const f = clamp((t - at('sulphur')) / Math.max(1, end('sulphur') - at('sulphur')));
      sCard.step(1 + f * 4.8);
    }
  };
});
