/* Scene 3: The Sun & the life cycle of stars.
   1. Showpiece: Solar Nuclear Fusion & Equilibrium Core (4 ¹H -> ⁴He + energy, inward gravity
      arrows balanced against outward radiation & hot-gas pressure arrows!).
   2. Shared Star Birth (Nebula -> gravitational collapse GPE->KE -> Protostar (no fusion) -> Main Sequence).
   3. Showpiece: Forked Stellar Evolution Flowchart (Initial Mass Fork: Sun-like -> Red Giant ->
      Planetary Nebula -> White Dwarf + slamming stamp OUR SUN NEVER GOES SUPERNOVA!;
      Massive -> Red Supergiant -> animated Supernova explosion -> Neutron Star / Black Hole!).
   4. Heavy Element Factory card (carbon, iron, gold forged in massive stars & supernovae). */
scene('stars', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('stage', sci11StageBg(d.bg));
  d.add('room', sci11Room(d.bg));
  d.who('dr_patel'); d.who('mole'); d.who('joule');

  // 1. SHOWPIECE: Solar Nuclear Fusion & Main-Sequence Equilibrium Core
  const gFus = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, gFus);
  T(gFus, 0, -180, 'THE SUN · NUCLEAR FUSION & MAIN-SEQUENCE EQUILIBRIUM', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -152, width: 656, height: 244, rx: 14, fill: '#081222', stroke: '#F59E0B', 'stroke-width': 2.5 }, gFus);
  // Glowing Sun ball in centre of diagram
  const sunGlow = E('circle', { cx: 0, cy: -30, r: 96, fill: glow('#F59E0B', '#FEF08A'), opacity: 0.75 }, gFus);
  E('circle', { cx: 0, cy: -30, r: 62, fill: ball('#FFE066', '#EA580C'), stroke: '#FEF08A', 'stroke-width': 3 }, gFus);
  T(gFus, 0, -34, 'CORE ~15M °C', { size: 15, weight: 800, anchor: 'middle', fill: '#7C2D12' });
  T(gFus, 0, -14, '4 ¹H → ⁴He', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Left & Right opposing force arrows (Gravity IN vs Radiation Pressure OUT)
  const gravInL = arrow(gFus, -230, -30, -78, -30, { color: '#38BDF8', width: 7, head: 18 });
  const gravInR = arrow(gFus, 230, -30, 78, -30, { color: '#38BDF8', width: 7, head: 18 });
  const radOutL = arrow(gFus, -74, -68, -210, -68, { color: '#FF8A3D', width: 6, head: 16 });
  const radOutR = arrow(gFus, 74, -68, 210, -68, { color: '#FF8A3D', width: 6, head: 16 });
  T(gFus, -165, -114, 'Outward radiation\n& gas pressure', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74', lh: 18 });
  T(gFus, 165, -114, 'Outward radiation\n& gas pressure', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74', lh: 18 });
  T(gFus, -165, 14, 'Inward gravity', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gFus, 165, 14, 'Inward gravity', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const eqPill = chip(gFus, 'EQUILIBRIUM:  INWARD GRAVITY  =  OUTWARD PRESSURE', { size: 18, w: 618, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(eqPill, 0, 128);
  T(gFus, 0, 182, 'Fusion converts tiny mass loss into huge energy (**E = mc²**) · Stable ~4.6B yr!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Shared Birth Card (Nebula -> Protostar -> Main Sequence)
  const sBirth = sci11Steps(d.fg, 'SHARED STAR BIRTH · ALL STARS START HERE', [
    ['1. NEBULA', 'Cloud of gas & dust contracts under **gravity**'],
    ['2. PROTOSTAR', 'Falling gas (**GPE → KE**) heats up — **NO fusion yet!**'],
    ['3. IGNITION', 'Core hits high temp & pressure → **H fusion starts**'],
    ['4. MAIN SEQ.', 'Long **stable phase** (gravity = outward pressure)'],
  ], { w: 725, stroke: SCI11.sky });

  // 3. SHOWPIECE: Forked Stellar Evolution Flowchart (fork + sunpath + masspath)
  const gFork = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, gFork);
  T(gFork, 0, -190, 'STELLAR LIFE CYCLE · TWO PATHS BY INITIAL MASS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const box = (par, cx, cy, w, h, col, l1, l2) => {
    const b = G(par); tr(b, cx, cy);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, b);
    if (l2) {
      T(b, 0, -6, l1, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
      T(b, 0, 16, l2, { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
    } else {
      T(b, 0, 6, l1, { size: 17, weight: 800, anchor: 'middle', fill: col });
    }
    return b;
  };

  // Shared left chain: Nebula -> Protostar -> Main Sequence
  box(gFork, -280, -4, 118, 56, '#C4B5FD', 'Nebula', '');
  arrow(gFork, -221, -4, -195, -4, { color: '#94A3B8', width: 3.5, head: 11 });
  box(gFork, -135, -4, 118, 56, '#FFE45C', 'Protostar', '');
  arrow(gFork, -76, -4, -50, -4, { color: '#94A3B8', width: 3.5, head: 11 });
  box(gFork, 14, -4, 124, 62, '#56D69B', 'Main', 'Sequence');

  // Fork split label cleanly clear of arrows
  T(gFork, 76, -68, 'MASSIVE', { size: 14, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(gFork, 76, 68, 'SUN-LIKE', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Upper Branch: Massive Star
  const massG = G(gFork);
  arrow(massG, 76, -18, 128, -94, { color: '#FF6B6B', width: 4, head: 12 });
  box(massG, 186, -108, 116, 62, '#FB7185', 'Red', 'Supergiant');
  arrow(massG, 244, -108, 266, -108, { color: '#FF6B6B', width: 3.5, head: 10 });
  // Animated Supernova starburst behind box
  const novaBurst = spark(massG, 36, { color: '#FFE45C', seed: 9 });
  tr(novaBurst, 304, -108);
  box(massG, 304, -108, 86, 56, '#FFE45C', 'Super-', 'nova');
  arrow(massG, 304, -80, 304, -42, { color: '#FFE45C', width: 3.5, head: 10 });
  box(massG, 266, -16, 152, 52, '#A78BFA', 'Neutron Star', 'or Black Hole');

  // Lower Branch: Sun-like Star
  const sunG = G(gFork);
  arrow(sunG, 76, 14, 128, 84, { color: '#38BDF8', width: 4, head: 12 });
  box(sunG, 182, 92, 108, 58, '#FDBA74', 'Red', 'Giant');
  arrow(sunG, 236, 92, 258, 92, { color: '#38BDF8', width: 3.5, head: 10 });
  box(sunG, 302, 92, 90, 62, '#E2E8F0', 'White', 'Dwarf');
  T(sunG, 240, 146, 'Sheds Planetary Nebula\n→ cools to Black Dwarf', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 18 });

  // Slamming Stamp: OUR SUN NEVER GOES SUPERNOVA!
  const noNovaStamp = sci11Stamp(gFork, 'SUN NEVER GOES SUPERNOVA!', '#EF4444');
  tr(noNovaStamp, -104, 168, 0.54);

  // 4. Heavy Elements Factory Card (Mole)
  const cHeavy = sci11Card(d.fg,
    '**WHERE DO HEAVY ELEMENTS COME FROM?**\n• **Big Bang** produced mainly **hydrogen & helium**\n• Fusion in massive stars forges **carbon & iron**; **supernovae** make **gold**\n• Supernovae scatter heavy elements into **new nebulae** → build planets like **Earth**!',
    { w: 710, size: 23, tab: 'SUPERNOVA FACTORY', tabCol: '#6D28D9', stroke: SCI11.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('birth') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fork') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'smug' } } })
    .shot(at('sunpath') - 0.05, { set: 'stage', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('masspath') - 0.05, { set: 'stage', cast: { joule: { x: 205, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('heavy') - 0.05, { conf: 'mole', cast: { mole: { x: 235, y: 435, s: 1.0, mood: 'smug' } } });

  d.shake(at('sunpath') + 0.55, 8);
  d.pop(gFus, at('fusion') + 0.05, end('fusion') + 0.2, 780, 385);
  d.pop(sBirth, at('birth') + 0.05, end('birth') + 0.2, 780, 385);
  d.pop(gFork, at('fork') + 0.05, end('masspath') + 0.3, 780, 385);
  d.pop(cHeavy, at('heavy') + 0.06, end('heavy') + 0.2, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('fusion') && t <= end('fusion') + 0.3) {
      const pulse = 1 + 0.08 * Math.sin(t * 4.5);
      tr(sunGlow, 0, -30, pulse);
      const pArr = 0.65 + 0.35 * wave(t, 1.4);
      gravInL.set(pArr); gravInR.set(pArr);
      radOutL.set(pArr); radOutR.set(pArr);
    }
    if (t >= at('birth') && t <= end('birth') + 0.3) {
      const f = clamp((t - at('birth')) / Math.max(0.1, end('birth') - at('birth')));
      sBirth.step(1 + f * 3.6);
    }
    if (t >= at('fork') && t <= end('masspath') + 0.3) {
      const showSun = P(t, at('sunpath') - 0.05, 0.35, linear);
      const showMass = P(t, at('masspath') - 0.05, 0.35, linear);
      op(sunG, t < at('sunpath') - 0.1 ? 0.35 : 0.35 + 0.65 * showSun);
      op(massG, t < at('masspath') - 0.1 ? 0.35 : 0.35 + 0.65 * showMass);
      if (t >= at('sunpath') + 0.5 && t < at('masspath')) {
        noNovaStamp.set(P(t, at('sunpath') + 0.5, 0.35, linear));
      } else if (t >= at('masspath')) {
        op(noNovaStamp, 0.32);
      } else {
        op(noNovaStamp, 0);
      }
      novaBurst.upd(t);
    }
  };
});
