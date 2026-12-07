/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional
   Edexcel 4BI1 Human Nutrition examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BI1 Human Nutrition traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Dish-Soap Bile:** Liver makes · Gall bladder stores · Emulsify + Neutralise', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**Starch Relay:** Amylase → Maltose · Maltase → Glucose', { w: 720, size: 20, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Villi Fick Trio:** Microvilli (SA) · 1-cell wall · Capillaries & Lacteal', { w: 720, size: 18.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Calorimetry:** E (J/g) = (m_water × 4.2 × ΔT) ÷ m_food', { w: 720, size: 20, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling bile an enzyme made in the gall bladder\n✓  Made in **LIVER** · **NOT an enzyme** · Physically **emulsifies** + neutralises!'],
    ['t2', 'TRAP 2', '✗  Saying cellulose dietary fibre is digested for glucose\n✓  Humans have **ZERO cellulase** · Fibre adds bulk for **peristalsis**!'],
    ['t3', 'TRAP 3', '✗  Calling the removal of faeces "excretion"\n✓  Faeces are **EGESTED** (undigested food) · **Excretion** = urea & CO₂!'],
    ['t4', 'TRAP 4', '✗  Amylase → glucose directly, or forgetting glycerol from lipase\n✓  Amylase → **maltose** (maltase → glucose) · Lipase → **fatty acids + glycerol**!'],
    ['t5', 'TRAP 5', '✗  Glucose entering the lacteal, or liver storing "starch"\n✓  Glucose & AA → **capillaries → liver (glycogen)** · Fats → **lacteal**!'],
    ['t6', 'TRAP 6', '✗  Forgetting ÷ m_food, citing 1 loss, or skipping water control tube\n✓  Always **÷ mass of food**, quote **heat loss + soot**, and include a **control**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 716, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 295);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 415);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 535);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
