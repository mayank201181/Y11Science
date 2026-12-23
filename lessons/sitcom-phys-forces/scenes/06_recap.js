/* Scene 6: Save yourself some marks (4 high-yield mechanics hooks + 6 rapid confessional IGCSE examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('cell'); d.who('mole'); d.who('joule');

  const banner = sci11Card(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour mechanics memory hooks + six Edexcel 4PH1 examiner traps',
    { w: 720, size: 29, stroke: SCI11.gold, boldFill: '#FFE45C' });

  const hk1 = sci11Card(d.fg, '**N1–2–3 & g = 10 N/kg:** 0 resultant = steady v · F = ma · W = mg', { w: 720, size: 20, icon: 'tick', stroke: SCI11.sky, boldFill: '#38BDF8' });
  const hk2 = sci11Card(d.fg, '**Stopping v vs v²:** 2× speed → 2× thinking · **4× braking** (F×d = ½mv²)', { w: 720, size: 19, icon: 'tick', stroke: SCI11.emerald, boldFill: '#56D69B' });
  const hk3 = sci11Card(d.fg, '**Hooke, Moments & Pressure:** x = new − orig · M = F×d⊥ · p = F÷A · p = ρgh', { w: 720, size: 18, icon: 'tick', stroke: SCI11.violet, boldFill: '#C4B5FD' });
  const hk4 = sci11Card(d.fg, '**Momentum Safety:** p = mv · F = Δp÷t → **Same Δp, Longer t, Lower F!**', { w: 720, size: 19.5, icon: 'tick', stroke: SCI11.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying steady motion needs force, or pairing gravity with normal force\n✓  Zero resultant keeps **constant velocity** · **N3L** = same type on **2 different bodies**!'],
    ['t2', 'TRAP 2', '✗  Swapping mass & weight, or saying speed affects only braking distance\n✓  **Mass (kg)** constant · **Weight W = mg (N)** · Speed raises **BOTH** (×2 & ×4)!'],
    ['t3', 'TRAP 3', '✗  Dividing by total spring length, or merging limit of proportionality & elastic limit\n✓  **x = new − original** (in m!) · Limit of prop = curves · Elastic limit = permanent stretch!'],
    ['t4', 'TRAP 4', '✗  Forgetting perpendicular distance, writing N/m, or missing an existing weight\n✓  **M = F × d⊥ (N m)** · Sum **ALL** existing CW and ACW moments!'],
    ['t5', 'TRAP 5', '✗  Claiming steady circular motion has zero resultant force (beyond 4PH1)\n✓  Direction changes → inward **centripetal force** · Lose grip → straight **tangent**!'],
    ['t6', 'TRAP 6', '✗  Writing that crumple zones, airbags or seatbelts "absorb momentum"\n✓  **SAME Δp**, **LONGER collision time Δt** → smaller rate of Δp / **smaller force F**!'],
  ].map(([id, tab, text]) => [id, sci11Card(d.fg, text, { w: 715, size: 24, tab, tabCol: '#C62828', stroke: SCI11.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { rohan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_patel', cast: { dr_patel: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'mole', cast: { mole: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'rohan', cast: { rohan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'cell', cast: { cell: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'joule', cast: { joule: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
