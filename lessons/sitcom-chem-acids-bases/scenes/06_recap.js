/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Acids, Bases & Salts hooks + six Edexcel 4CH1 traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Ions:** Acid = **H⁺ donor** · Base = **H⁺ catcher** · **H⁺(aq) + OH⁻(aq) → H₂O(l)**', { w: 720, size: 19, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Strength ≠ Conc:** Strong = **100% split (→)** · Weak = **partial (⇌)**', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk3 = sci11Card(d.fg, '**3 Salt Routes:** **Excess Base** · **Titration (Na⁺, K⁺, NH₄⁺)** · **Precipitation (insoluble)**', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Titration Rig:** Burette **±0.05 cm³** · Pipette = **Solution** · Flask = **Distilled H₂O**', { w: 720, size: 19, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Adding **copper metal** to dilute H₂SO₄ to make copper(II) sulfate\n✓  Copper is **below hydrogen** (ZERO reaction!) — use **CuO** or **CuCO₃**!'],
    ['t2', 'TRAP 2', '✗  Using **universal indicator** in a titration or skipping dye-free repeat\n✓  Use **phenolphthalein** or **methyl orange**, then **repeat WITHOUT indicator**!'],
    ['t3', 'TRAP 3 · EXTENSION', '✗  Confusing **strong/weak** with **conc/dilute**, or treating pH linearly\n✓  Each pH drop = **×10 [H⁺]** (**pH 5 → 3 = 100×**, NOT 2×)!'],
    ['t4', 'TRAP 4 · OXIDES: EXTENSION', '✗  Writing **MgCl**, missing state symbols, or calling **CO** acidic\n✓  **MgCl₂** (Mg²⁺)! **CO, H₂O, NO** are **neutral**; **ZnO, Al₂O₃** are **amphoteric**!'],
    ['t5', 'TRAP 5', '✗  Boiling hydrated crystals to **dryness** or skipping precipitate washing\n✓  Stop at **crystallisation point**; **wash precipitates with distilled H₂O**!'],
    ['t6', 'TRAP 6', '✗  Swapping **lit splint** (H₂ pop) with **glowing splint** (O₂ relights)\n✓  And **Cl₂** turns damp blue litmus red **THEN BLEACHES IT WHITE** (unlike CO₂)!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 718, size: 22, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
