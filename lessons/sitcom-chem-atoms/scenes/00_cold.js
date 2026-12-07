/* Scene 0: Cold open (no card). Lab S1: Rohan's 4-error flashcard -> Dr Patel red-pen alert ->
   Mole locks the Nucleus Vault (PROTONS NEVER MOVE!) -> Mole's Isotope Twin Scale preview ->
   Joule's 2,8,8 VIP shell cap -> Cell's Carbon-14 note -> LAB NOTES LIVE Episode 16 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = sci11Director(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(12,24,38,0.92)', stroke: o.stroke || SCI11.accent, sw: 3, color: '#FFFFFF' }); };

  d.add('room', sci11Room(d.bg));
  d.add('title', sci11Title(d.bg, 'Episode 16: Protons Never Move'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const cLoc = pill('Lab S1 · Singapore · Edexcel 4CH1 Chemistry', { stroke: SCI11.accent });

  const cRohan = sci11Card(d.fg,
    '1. "Isotopes have different protons"\n2. "Cl Ar = 35.5 from half a neutron"\n3. "Potassium is 2,8,9"\n4. "Mg²⁺ adds two protons!"',
    { w: 690, size: 25, tab: "ROHAN'S FLASHCARD", tabCol: '#0284C7', stroke: SCI11.sky, boldFill: '#FFE45C' });

  const stmp = sci11Stamp(d.fg, '0 / 4  RED-PEN ALERT', '#EF4444');

  // Bespoke animated Nucleus Vault preview for Mole (mole1)
  const vaultG = G(d.fg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, vaultG);
  T(vaultG, 0, -126, 'THE NUCLEUS VAULT — LOCKED SHUT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Vault door circle + locking bolts
  E('circle', { cx: -145, cy: 12, r: 92, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 8 }, vaultG);
  E('circle', { cx: -145, cy: 12, r: 72, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 3 }, vaultG);
  const wheelG = G(vaultG); tr(wheelG, -145, 12);
  E('circle', { r: 34, fill: 'none', stroke: '#F5B731', 'stroke-width': 6 }, wheelG);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    E('line', { x1: 0, y1: 0, x2: Math.cos(a) * 34, y2: Math.sin(a) * 34, stroke: '#F5B731', 'stroke-width': 5, 'stroke-linecap': 'round' }, wheelG);
  }
  E('circle', { r: 10, fill: '#FFE45C' }, wheelG);
  // Right-side warning box
  E('rect', { x: -16, y: -72, width: 325, height: 168, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, vaultG);
  T(vaultG, 146, -24, '6p⁺ = CARBON', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vaultG, 146, 18, '↓  +1 proton?', { size: 22, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(vaultG, 146, 60, '7p⁺ = NITROGEN!', { size: 28, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const vStamp = sci11Stamp(vaultG, 'PROTONS NEVER MOVE!', '#EF4444');
  tr(vStamp, 0, 124, 0.56);

  const cMole2 = sci11Card(d.fg,
    '**ZERO HALF-NEUTRONS!**\n• Isotopes = **same protons**, **different neutrons**\n• Chlorine: **75% ³⁵Cl** + **25% ³⁷Cl** → weighted mean **Ar = 35.5**',
    { w: 695, size: 25, tab: 'ISOTOPE TWIN SCALE', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  const cJoule = sci11Card(d.fg,
    '**FIRST 20 ELEMENTS — SHELL MAXIMA: 2, 8, 8, 2**\n• Shell 3 caps at **8** — NEVER write **2,8,9**!\n• Potassium (Z = 19) = **2,8,8,1** (Group 1, Period 4)',
    { w: 695, size: 25, tab: 'VIP SHELL CAP', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const cCell = sci11Card(d.fg,
    '**RADIOACTIVE ¹⁴C vs STABLE ¹²C**\n• Both have **6 protons** & **6 electrons (2,4)**\n• **Identical chemical properties** — chemistry runs on **electrons**!',
    { w: 695, size: 25, tab: 'SAME CHEMISTRY', tabCol: '#15803D', stroke: SCI11.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('rohan1') - 0.05, { set: 'room', cast: { rohan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('patel1') - 0.05, { set: 'room', cast: { dr_patel: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, rohan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('mole1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mole2') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 420, s: 1.0, mood: 'smug' } } })
    .shot(at('joule1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 420, s: 1.0, mood: 'annoyed' } } })
    .shot(at('cell1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 420, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      rohan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_patel: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      cell: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      mole: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      joule: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('rohan', at('rohan1') + 0.1, 2.7);
  d.lower('dr_patel', at('patel1') + 0.1, 2.6);
  d.lower('mole', at('mole1') + 0.1, 2.8);
  d.lower('joule', at('joule1') + 0.1, 2.6);
  d.lower('cell', at('cell1') + 0.1, 2.6);
  d.shake(at('patel1') + 0.1, 9);
  d.shake(at('mole1') + 0.35, 7);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cRohan, at('rohan1') + 0.08, end('rohan1') + 0.2, 775, 345);
  d.pop(stmp, at('patel1') + 0.12, end('patel1') + 0.25, 615, 290);
  d.pop(vaultG, at('mole1') + 0.06, end('mole1') + 0.2, 785, 345);
  d.pop(cMole2, at('mole2') + 0.08, end('mole2') + 0.2, 785, 345);
  d.pop(cJoule, at('joule1') + 0.08, end('joule1') + 0.2, 785, 345);
  d.pop(cCell, at('cell1') + 0.08, end('cell1') + 0.25, 785, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('patel1') && t < at('mole1')) stmp.set(P(t, at('patel1') + 0.12, 0.35, linear));
    if (t >= at('mole1') && t < at('mole2')) {
      const spin = lerp(0, 180, easeOut(clamp((t - at('mole1')) / 0.9)));
      tr(wheelG, -145, 12, 1, spin);
      vStamp.set(P(t, at('mole1') + 0.35, 0.35, linear));
    }
  };
});
