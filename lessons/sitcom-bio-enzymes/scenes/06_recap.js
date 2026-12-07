/* Scene 6: Save yourself some marks (4 high-yield Enzymes memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 30, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**Lock & Key:** Complementary active site → E–S complex → products + **unchanged enzyme**', { w: 720, size: 22, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**Temp Curve:** KE collisions up → **Optimum peak** → Active site warps (**denatured**)', { w: 720, size: 22, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Practicals:** **Buffer** fixes pH · **Water bath** fixes temp · Orange-brown = starch gone', { w: 720, size: 22, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**3 Graphs:** Temp & pH = bell curves · Substrate = rises then **plateaus** (never falls!)', { w: 720, size: 22, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying high temperature "kills" the enzyme\n✓  Proteins are not alive! Write **DENATURED** — **active site changes shape**!'],
    ['t2', 'TRAP 2', '✗  Saying substrate has the "same" shape or the enzyme "chooses" it\n✓  Substrate has a **COMPLEMENTARY shape** to the active site!'],
    ['t3', 'TRAP 3', '✗  Claiming cold/freezing denatures enzymes, or enzymes are "used up"\n✓  Cold slows collisions **reversibly** · Catalysts are **regenerated unchanged**!'],
    ['t4', 'TRAP 4', '✗  Claiming every enzyme peaks at 37 °C and pH 7\n✓  Thermophiles peak **> 70 °C** · **Pepsin = pH 2** · **Trypsin = pH 8**!'],
    ['t5', 'TRAP 5', '✗  Blaming denaturation for every flat plateau\n✓  High substrate = **SATURATED** · Flat O₂-vs-time = **substrate ran out**!'],
    ['t6', 'TRAP 6', '✗  Confusing time taken with rate, or saying iodine reacts with amylase\n✓  Iodine detects **STARCH** · **Rate ∝ 1 ÷ time** (shorter time = faster)!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 25, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 165);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 294);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 423);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 775, 552);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
