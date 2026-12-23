/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Stoichiometry memory hooks + six Edexcel 4CH1 traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Mole Hub:** m ÷ M  ·  × 6.02×10²³  ·  × 24 dm³  ·  c × V (dm³)', { w: 720, size: 20, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk2 = sci11Card(d.fg, '**3-Step Bridge:** Mass → Moles (÷ Mr) → Ratio → Mass (× Mr)', { w: 720, size: 20, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk3 = sci11Card(d.fg, '**MgO Crucible:** Peek for O₂ · shut for smoke · heat to **constant mass**!', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Hydrated Salt:** Mass lost = H₂O → **÷ 18** → ratio to anhydrous salt!', { w: 720, size: 20, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Forgetting ÷ 1,000 from cm³ to dm³ in n = c × V\n✓  25 cm³ ÷ 1,000 = **0.025 dm³** → **0.005 mol**, never 5.0 mol!'],
    ['t2', 'TRAP 2', '✗  Multiplying Mr by the balancing coefficient (Mr(2H₂O) = 36) or editing subscripts\n✓  Mr is for **ONE formula unit only** (**Mr(H₂O) = 18**)!'],
    ['t3', 'TRAP 3', '✗  Picking the limiting reactant by smaller gram mass\n✓  Convert to moles and divide **moles ÷ coefficient** — **smallest wins**!'],
    ['t4', 'TRAP 4', '✗  Dividing by Mr(O₂) = 32 in empirical formulae, or missing the 2nd N in NH₄NO₃\n✓  Use **Ar(O) = 16**  ·  NH₄NO₃ has **2 N atoms** (**28 ÷ 80 = 35.0%**)!'],
    ['t5', 'TRAP 5', '✗  Using a 1 : 1 ratio for diprotic H₂SO₄ + 2NaOH, or averaging the rough titre\n✓  Use **1 : 2** ratio and average ONLY **concordant titres** within **0.20 cm³**!'],
    ['t6', 'TRAP 6', '✗  Flipping % yield upside down to get over 100%\n✓  **% yield = (actual ÷ theoretical) × 100%** — over 100% means a wet or impure product!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 23, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
