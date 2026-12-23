/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4CH1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Proton number · Period = Shells · Group = Outer e⁻**', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**Same weaker pull:** Group I loses (↑) · Group VII gains (↓)', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Cl₂ gas → Br₂ liq → I₂/At₂ solid** · **No Water = No H⁺**', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Transition 4-Pack (+ Examples):** MP · Ions · Colour · Catalysts', { w: 720, size: 19, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying hydrogen gas makes Group I + water alkaline\n✓  Hydrogen bubbles off · **OH⁻(aq)** ions turn indicator **purple (pH 13–14)**!'],
    ['t2', 'TRAP 2', '✗  Explaining reactivity trends by just saying "the atom is bigger"\n✓  State **more shells**, **greater distance**, AND **more shielding** → **weaker attraction**!'],
    ['t3', 'TRAP 3', '✗  Predicting Br₂ displaces Cl⁻ or reacts with KBr\n✓  Only a **more reactive halogen** displaces a less reactive halogen (**Cl₂ > Br₂ > I₂**)!'],
    ['t4', 'TRAP 4', '✗  Claiming SO₂ makes alkaline rain, or calling Al₂O₃ neutral\n✓  Metal oxides = **basic** · **Al₂O₃** = **amphoteric** · Non-metal oxides (**SO₂**) = **acidic**!'],
    ['t5', 'TRAP 5', '✗  Saying boiling iodine breaks covalent bonds, or noble gases have zero e⁻\n✓  Boiling overcomes **intermolecular forces** · Noble gases have **full outer shells**!'],
    ['t6', 'TRAP 6 · EXTENSION', '✗  Listing transition properties without named examples, or giving Zn colour\n✓  Always pair each property with an **example** · **Zinc** is white (**Zn²⁺ only**)!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 715, size: 23, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.04, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 300);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 425);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 550);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
