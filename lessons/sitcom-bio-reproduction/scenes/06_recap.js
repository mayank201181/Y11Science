/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BI1 Reproduction traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Clones vs Insurance:** Asexual = fast clones · Sexual = variation', { w: 720, size: 20, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**Plant Fert:** Pollen Tube → Male Nucleus → **Ovule=Seed, Ovary=Fruit**', { w: 720, size: 18, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**W-O-W Seeds:** Water · Oxygen · Warmth (**NO light** needed!)', { w: 720, size: 20, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Hormone Glands:** Acronyms **FSH/LH = Pituitary** · Full names **= Ovary**', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying pollination = fertilisation, or whole pollen fertilises egg\n✓  **Male nucleus** travels down **pollen tube** to fuse in **ovule**!'],
    ['t2', 'TRAP 2', '✗  Listing insect/wind flower traits without explaining WHY\n✓  Link **feature → function** (feathery stigma = **large SA** for wind)!'],
    ['t3', 'TRAP 3', '✗  Claiming buried seeds need sunlight for germination\n✓  Germination needs ONLY **W-O-W** — **cotyledon** food fuels growth!'],
    ['t4', 'TRAP 4', '✗  Fertilisation in uterus, or zygote dividing by meiosis\n✓  **Fertilisation = oviduct** (**23+23=46**) · **Mitosis** · **Implant = uterus**!'],
    ['t5', 'TRAP 5', '✗  Swapping oestrogen & progesterone, or ovary making FSH/LH\n✓  **Oestrogen builds** · **Progesterone maintains** · **FSH/LH = pituitary**!'],
    ['t6', 'TRAP 6', '✗  Writing that mother\'s blood flows directly into the fetus\n✓  Blood supplies **NEVER mix** — exchange crosses thin **villi** walls!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
