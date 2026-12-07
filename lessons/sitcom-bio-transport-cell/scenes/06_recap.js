/* Scene 6: Save yourself some marks (3 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 30, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Water Slide vs ATP Escalator:** Osmosis = water down WP (0 ATP) · Active = uphill + carrier + ATP', { w: 720, size: 22, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**Inflated Vacuoles vs Cellulose Walls:** Turgid plant stems stay crisp · Animal cells burst or crenate', { w: 720, size: 22, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Bigger SA:V + Shorter Trek = Faster Diffusion:** 1 cm cube (6:1, 0.5 cm) beats 3 cm (2:1, 1.5 cm)', { w: 720, size: 22, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying osmosis moves glucose/salt, or omitting "water" & "PPM"\n✓  Osmosis moves **WATER MOLECULES ONLY** across a **partially permeable membrane**!'],
    ['t2', 'TRAP 2', '✗  Writing "salt attracts water" or thinking −700 kPa > −350 kPa\n✓  Water moves from **HIGHER (less negative) to LOWER water potential**!'],
    ['t3', 'TRAP 3', '✗  Dropping the word "net", or saying particles freeze at equilibrium\n✓  **Net** movement hits zero at equilibrium; **random motion NEVER stops**!'],
    ['t4', 'TRAP 4', '✗  Saying active transport "makes energy" or moves downhill\n✓  Active transport pumps **AGAINST** the gradient using **ATP released by respiration**!'],
    ['t5', 'TRAP 5', '✗  Forgetting to blot potato cores, dividing by final mass, or dropping −\n✓  **Blot dry** · Divide by **INITIAL mass** · ALWAYS keep the **minus sign** on loss!'],
    ['t6', 'TRAP 6', '✗  Naming a diffusion factor without direction, or skipping diffusion distance\n✓  State **BOTH factor + direction** · Small agar cube = **bigger SA:V + shorter trek**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 25, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 215);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 775, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
