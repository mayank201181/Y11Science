/* Scene 6: Save yourself some marks (4 high-yield Thermal Physics memory hooks + 6 rapid
   confessional Edexcel 4PH1 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Thermal Physics memory hooks + six Edexcel 4PH1 traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Kelvin Lock:** T(K) = °C + 273 · 0 K = −273 °C (NEVER °C in gas ratios!)', { w: 720, size: 18, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk2 = sci11Card(d.fg, "**Gas Chain:** Boyle's = same speed, oftener · Pressure law = oftener AND harder", { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Fluid & SHC:** Dry pebble first · Total P = P_atm + hρg · ΔQ = m c ΔT', { w: 720, size: 18.5, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk4 = sci11Card(d.fg, '**Transfer Trio:** Metals = free electrons · Fluids = less dense rises · Vacuum = IR', { w: 720, size: 17.5, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Claiming 20 °C → 40 °C doubles molecule kinetic energy\n✓  **293 K → 313 K** is barely **+7%** — ALWAYS convert to **Kelvin (+273)**!'],
    ['t2', 'TRAP 2', '✗  Saying sharp knives increase hand force, or dropping P_atm underwater\n✓  Same **F**, tiny **A** multiplies **P = F ÷ A** · Total P = **P_atm + hρg**!'],
    ['t3', 'TRAP 3', '✗  Saying liquid particles are "far apart" or heated atoms "swell"\n✓  Liquids stay **close together** · Expansion raises **average separation**!'],
    ['t4', 'TRAP 4', "✗  Claiming molecules move faster when squashed in Boyle's law\n✓  Constant T keeps **same average speed** — smaller V raises **collision rate**!"],
    ['t5', 'TRAP 5', '✗  Plugging final T instead of ΔT, or omitting free electrons in metals\n✓  Subtract **ΔT = T₂ − T₁** · Metals conduct fast via **free delocalised electrons**!'],
    ['t6', 'TRAP 6', '✗  Writing "the vacuum stops radiation" or "warm air is lighter"\n✓  **Silvered walls** cut radiation · Warm fluid rises because it is **less dense**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 25, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { joule: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.66), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
