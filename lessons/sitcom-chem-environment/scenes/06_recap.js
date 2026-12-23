/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4CH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Environmental Chemistry hooks + six common traps (trap 5 is 4BI1, not 4CH1)',
    { w: 720, size: 27, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Water:** CuSO₄ white→blue, CoCl₂ blue→pink = presence · **0 °C / 100 °C** = purity', { w: 720, size: 19, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Air:** **78% N₂ · 21% O₂ · 1% Ar · 0.04% CO₂** · **Excess Cu + Cool = 21%**', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk3 = sci11Card(d.fg, '**Pollutants:** CO = limited O₂ · SO₂ = fuel S · NOₓ = hot air · **2CO+2NO→2CO₂+N₂**', { w: 720, size: 18.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Climate/Algae/Rust:** **IR ≠ ozone** · algae → **O₂ crash** · **Zn = barrier + sacrificial**', { w: 720, size: 18.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying CuSO₄/CoCl₂ proves purity, swapping colours, or filtering to test purity\n✓  **CuSO₄** white→blue & **CoCl₂** blue→pink = presence; **0 °C / 100 °C** = purity!'],
    ['t2', 'TRAP 2', '✗  Getting 17% O₂, quoting CO₂ as 0.4%/4%, or calling N₂ a noble gas\n✓  **Excess pink Cu + cool to room T = 21%** · **CO₂ = 0.04%** · **N≡N** triple bond!'],
    ['t3', 'TRAP 3', '✗  Blaming petrol nitrogen for NOₓ, or saying catalytic converters cut CO₂\n✓  **NOₓ** forms from **air N₂ + O₂** at high heat; converters run **2CO + 2NO → 2CO₂ + N₂**!'],
    ['t4', 'TRAP 4', '✗  Blaming global warming on the ozone hole, or writing only "like a blanket"\n✓  **Short solar in → long IR out → CO₂ & CH₄ absorb & re-radiate IR** (**≠ ozone**)!'],
    ['t5', 'TRAP 5', '✗  Saying nitrates directly poison fish during eutrophication\n✓  Algae block light → plants die → **aerobic bacteria use dissolved O₂** → fish **suffocate**!'],
    ['t6', 'TRAP 6', '✗  Calling galvanising barrier-only, or using copper for sacrificial protection\n✓  **Zinc** is **more reactive than iron** → galvanising gives **barrier AND sacrificial** shield!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 718, size: 22, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
