/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IGCSE memory hooks + six Edexcel 4BI1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**6–6–1–6:** 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light & chlorophyll)', { w: 720, size: 20, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk2 = sci11Card(d.fg, '**Leaf:** Waterproof top · Clear window · Solar palisade · Airy sponge', { w: 720, size: 19, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk3 = sci11Card(d.fg, '**Pondweed:** Bubbles vary — measure **cm³ in a syringe**!', { w: 720, size: 20, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });
  const hk4 = sci11Card(d.fg, '**Minerals:** **Nitrate = Tall Protein** · **Magnesium = Green Chlorophyll**!', { w: 720, size: 19, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying plants stop respiring in sunlight or only respire at night\n✓  Plants respire **24/7** — in bright light, photosynthesis outpaces respiration!'],
    ['t2', 'TRAP 2', '✗  Calling light/chlorophyll reactants, or saying chlorophyll makes energy\n✓  They are **conditions** · Chlorophyll **absorbs red & blue** & **reflects green**!'],
    ['t3', 'TRAP 3', '✗  Writing that the waxy cuticle "prevents all water loss"\n✓  It **REDUCES** evaporation · Stomata sit on the shaded, cooler **underside**!'],
    ['t4', 'TRAP 4', '✗  "Tired plant" plateau · Halving rate at 2× distance · Enzymes "killed"\n✓  **Another factor limiting** · **1/4 intensity (1/d²)** · Enzymes **DENATURE**!'],
    ['t5', 'TRAP 5', '✗  Skipping destarching, or heating ethanol directly over a Bunsen flame\n✓  **Destarch 24–48 h dark** · **Bunsen OFF + hot water bath** (flammable)!'],
    ['t6', 'TRAP 6', '✗  Swapping nitrate & magnesium, or saying roots absorb ions by osmosis\n✓  **NO₃⁻ → proteins** (stunted+yellow) · **Mg²⁺ → chlorophyll** · **Active transport**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 710, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
