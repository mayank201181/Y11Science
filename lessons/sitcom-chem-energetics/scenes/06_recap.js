/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Energetics memory hooks + six Edexcel 4CH1 traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Signs:** EXO exits → T rises, **−ΔH**  ·  ENDO enters → T falls, **+ΔH**', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**BENDO / MEXO:** Breaking = ENDO · Making = EXO · **ΔH = broken − made**', { w: 720, size: 19, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk3 = sci11Card(d.fg, '**Profiles:** **Ea = Reactants → Peak** · Catalyst lowers Ea, **ΔH unchanged**!', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Pipeline:** **q = mcΔT** (m = water!) → **÷ 1,000** → **÷ n** → **Sign (−/+)**', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Linking a temperature DROP (21 °C → 14 °C) to a negative ΔH (−28)\n✓  Temp RISE = **−ΔH (exo)**  ·  Temp DROP = **+28 kJ mol⁻¹ (endo)**!'],
    ['t2', 'TRAP 2', '✗  Measuring Ea from zero (200), double-headed arrows, or catalyst changing ΔH\n✓  **Ea = Peak − Reactants** (**200 − 80 = 120**); catalyst lowers Ea, **ΔH fixed**!'],
    ['t3', 'TRAP 3', '✗  Saying bond breaking releases heat, or doing made − broken\n✓  **Bond breaking is ALWAYS endothermic**; always use **Σ(broken) − Σ(made)**!'],
    ['t4', 'TRAP 4', '✗  Forgetting equation coefficients when counting bonds\n✓  **2NH₃ = 6 × N–H** (not 3)  ·  **2H₂O = 4 × O–H**  ·  **CO₂ = 2 × C=O**!'],
    ['t5', 'TRAP 5', '✗  Using fuel mass (1.0 g) or only one volume in q = mcΔT\n✓  Always use **water mass (100 g)** or **combined volume (50 + 50 = 100 g)**!'],
    ['t6', 'TRAP 6', '✗  Skipping ÷ 1,000, dropping the sign, or saying heat loss makes |ΔH| bigger\n✓  Convert **J → kJ**, add **−/+**, and remember heat loss & soot make **|ΔH| SMALLER**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 715, size: 22.5, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
