/* Scene 6: Save yourself some marks (4 high-yield IGCSE memory hooks + 6 rapid confessional Edexcel 4PH1 traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Electricity memory hooks + six Edexcel 4PH1 traps',
    { w: 720, size: 28, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Core Laws:** 1 V = 1 J/C (**E = QV**) · **Q = It** · **V = IR** · **P = IV** — Current NEVER used up!', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Sensors:** **Hotter → Thermistor R ↓ → I ↑ → V_fixed ↑** (opposite to filament lamp!)', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk3 = sci11Card(d.fg, '**Safety:** **Live hits Metal → Earth Surge → Fuse Melts → Safe!** (Plastic = NO earth!)', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Static:** **ONLY electrons move** — like spreads mist, opposite hugs the frame!', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying positive protons rub off a woollen cloth onto a rod\n✓  **ONLY electrons transfer** by friction — protons stay locked in atomic nuclei!'],
    ['t2', 'TRAP 2', '✗  Claiming the first bulb uses up current, or wiring meters backwards\n✓  Current is **identical everywhere in series** — **Ammeter SERIES**, **Voltmeter PARALLEL**!'],
    ['t3', 'TRAP 3', '✗  Blaming a filament lamp I–V curve on alternating current\n✓  Higher current heats filament → **ions vibrate more** → more collisions → **R INCREASES**!'],
    ['t4', 'TRAP 4', '✗  Thinking a parallel branch raises total R, or dividing supply V by one series R\n✓  Parallel paths **LOWER total R**; in series, **add R₁ + R₂ first** before V ÷ R!'],
    ['t5', 'TRAP 5', '✗  Fitting a 5 A fuse on a 1,200 W kettle (5.2 A!), or putting a fuse in neutral\n✓  Fit **13 A in the LIVE wire**; double-insulated plastic appliances need **NO earth wire**!'],
    ['t6', 'TRAP 6', '✗  Leaving minutes in Q = It or E = Pt, or forgetting W → kW on electricity bills\n✓  Use **seconds** for coulombs and joules, and **kW × hours** for **kWh** bills (beyond 4PH1)!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 718, size: 21, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'mole', cast: { mole: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'joule', cast: { joule: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 240, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 240, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 295);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 775, 415);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 535);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
