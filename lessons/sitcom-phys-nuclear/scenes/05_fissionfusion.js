/* Scene 5: Nuclear fission, reactors & star fusion.
   Animated U-235 Fission & Chain Reaction -> SHOWPIECE #1: Animated Nuclear Reactor Core
   (Graphite Moderator Speed Bump slowing neutrons vs Boron Control Rods Sponge absorbing neutrons + red stamp) ->
   Coolant -> Steam -> Turbine -> Generator & Concrete Shield ->
   SHOWPIECE #2: Solar Core Nuclear Fusion Clash (Deuterium + Tritium -> He-4 + n) ->
   High Temperature (>10^7 K) & Pressure Electrostatic Repulsion -> Fission vs Fusion & E = mc^2. */
scene('fissionfusion', S => {
  const { at, end, mid } = S;
  const d = sci11Director(S);

  d.add('room', sci11Room(d.bg));
  d.add('stage', sci11StageBg(d.bg));
  d.who('rohan'); d.who('dr_patel'); d.who('joule'); d.who('mole');

  // 1. U-235 Fission & Chain Reaction ('fission')
  const fisPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, fisPanel);
  T(fisPanel, 0, -178, 'NUCLEAR FISSION OF URANIUM-235 & CHAIN REACTION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Slow neutron approaching U-235 -> splitting into Ba-141 + Kr-92 + 3 fast neutrons!
  const nIn = E('circle', { cx: -288, cy: -54, r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, fisPanel);
  T(fisPanel, -288, -76, 'slow ¹₀n', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const uNuc = G(fisPanel); tr(uNuc, -148, -54);
  E('circle', { r: 44, fill: ball('#F59E0B', '#B45309'), stroke: '#FFE45C', 'stroke-width': 3 }, uNuc);
  T(uNuc, 0, 6, '²³⁵₉₂U', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const fisBurst = spark(fisPanel, 30, { color: '#FFE45C', seed: 1 });
  tr(fisBurst, -42, -54);

  const baNuc = G(fisPanel); tr(baNuc, 92, -104);
  E('circle', { r: 30, fill: ball('#34D399', '#15803D'), stroke: '#A7F3D0', 'stroke-width': 2.5 }, baNuc);
  T(baNuc, 0, 5, '¹⁴¹₅₆Ba', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const krNuc = G(fisPanel); tr(krNuc, 92, -4);
  E('circle', { r: 26, fill: ball('#A78BFA', '#6D28D9'), stroke: '#DDD6FE', 'stroke-width': 2.5 }, krNuc);
  T(krNuc, 0, 5, '⁹²₃₆Kr', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const nOuts = [-116, -54, 8].map(ny => {
    const g = G(fisPanel); tr(g, 232, ny);
    E('circle', { r: 9, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 2 }, g);
    T(g, 42, 5, 'fast ¹₀n', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    return g;
  });

  // Exact balanced equation bar
  E('rect', { x: -328, y: 54, width: 656, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fisPanel);
  T(fisPanel, 0, 88, '²³⁵₉₂U  +  ¹₀n   →   ¹⁴¹₅₆Ba  +  ⁹²₃₆Kr  +  3 ¹₀n  +  Energy', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fisPanel, 0, 120, 'A: 235 + 1 = 141 + 92 + 3 = 236 ✓    ·    Z: 92 + 0 = 56 + 36 = 92 ✓', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(fisPanel, 0, 178, 'Chain reaction: CONTROLLED (~1 continuing n) in reactor · UNCONTROLLED in bomb!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. SHOWPIECE #1: Animated Nuclear Reactor Core (Graphite Moderator vs Boron Control Rods) ('reactor')
  const corePanel = G(d.fg);
  E('rect', { x: -358, y: -234, width: 716, height: 468, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.accent, 'stroke-width': 4 }, corePanel);
  T(corePanel, 0, -192, 'NUCLEAR REACTOR CORE — MODERATOR vs CONTROL RODS', { size: 20, weight: 800, anchor: 'middle', fill: '#2DD4BF' });

  // Reactor vessel box
  E('rect', { x: -318, y: -156, width: 636, height: 236, rx: 16, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 6 }, corePanel);

  // Fuel rods (amber)
  [-228, 228].forEach(fx => {
    E('rect', { x: fx - 24, y: -124, width: 48, height: 176, rx: 8, fill: '#D97706', stroke: '#FFE45C', 'stroke-width': 2.5 }, corePanel);
    T(corePanel, fx, -30, 'U-235', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(corePanel, fx, -10, 'FUEL', { size: 13, weight: 800, anchor: 'middle', fill: '#FFF7C2' });
  });

  // Left interior block: GRAPHITE MODERATOR (Speed Bump!)
  E('rect', { x: -158, y: -124, width: 136, height: 176, rx: 10, fill: '#334155', stroke: '#38BDF8', 'stroke-width': 3 }, corePanel);
  T(corePanel, -90, -96, 'MODERATOR', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(corePanel, -90, -74, '(Graphite / H₂O)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(corePanel, -90, 20, 'SPEED BUMP', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(corePanel, -90, 40, 'SLOWS neutrons!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Animated neutron crossing moderator: fast red -> slow cyan!
  const modN = E('circle', { cx: -200, cy: -22, r: 9, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, corePanel);
  const modLbl = T(corePanel, -90, -52, 'FAST → SLOW', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right interior: descending BORON CONTROL RODS (Sponge!)
  const ctrlRod = G(corePanel);
  E('rect', { x: 46, y: -156, width: 112, height: 162, rx: 8, fill: '#1E293B', stroke: '#EF4444', 'stroke-width': 3.5 }, ctrlRod);
  T(ctrlRod, 102, -96, 'CONTROL', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(ctrlRod, 102, -74, 'RODS', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(ctrlRod, 102, -52, '(Boron/Cd)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(ctrlRod, 102, -16, 'SPONGE', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ctrlRod, 102, 2, 'ABSORBS n!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Animated neutron getting absorbed into boron rod!
  const absN = E('circle', { cx: 188, cy: -34, r: 8.5, fill: '#FFE45C', stroke: '#EF4444', 'stroke-width': 2 }, corePanel);

  // Stamp across bottom of corePanel (clean breathing room below reactor vessel)
  const coreStamp = sci11Stamp(corePanel, 'MODERATOR SLOWS!  RODS ABSORB!', '#EF4444');
  tr(coreStamp, 0, 158, 0.64);

  // 3. Coolant -> Steam -> Turbine -> Generator & Shielding ('station')
  const stPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.violet, 'stroke-width': 4 }, stPanel);
  T(stPanel, 0, -168, 'REACTOR HEAT TO ELECTRICITY + BIOLOGICAL SHIELD', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const chainBox = (x, y, t1, t2, col) => {
    const g = G(stPanel); tr(g, x, y);
    E('rect', { x: -74, y: -44, width: 148, height: 88, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -8, t1, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 18, t2, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  chainBox(-242, -52, 'Coolant', 'carries core heat', '#FF8A3D');
  const stA1 = arrow(stPanel, -164, -52, -104, -52, { color: '#FFE45C', width: 4 });
  chainBox(-24, -52, 'Boiler Steam', 'water boils', '#38BDF8');
  const stA2 = arrow(stPanel, 54, -52, 114, -52, { color: '#FFE45C', width: 4 });
  chainBox(200, -52, 'Turbine & Gen.', 'electricity!', '#56D69B');

  E('rect', { x: -328, y: 42, width: 656, height: 126, rx: 16, fill: 'rgba(100,116,139,0.22)', stroke: '#94A3B8', 'stroke-width': 3.5 }, stPanel);
  T(stPanel, 0, 82, 'THICK CONCRETE BIOLOGICAL SHIELD', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stPanel, 0, 118, 'Surrounds the reactor vessel to ABSORB escaping gamma rays', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(stPanel, 0, 146, 'and stray neutrons — keeping workers & environment safe!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. SHOWPIECE #2: Solar Core Nuclear Fusion Clash ('fusion')
  const fusPanel = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, fusPanel);
  T(fusPanel, 0, -178, 'SOLAR CORE NUCLEAR FUSION — JOINING LIGHT NUCLEI', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Glowing solar core backdrop
  const sunHalo = E('circle', { cx: 0, cy: -42, r: 118, fill: glow('#F59E0B'), opacity: 0.7 }, fusPanel);
  // Deuterium (left) and Tritium (right) rushing inward!
  const deut = G(fusPanel); tr(deut, -180, -42);
  E('circle', { r: 30, fill: ball('#38BDF8', '#0284C7'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, deut);
  T(deut, 0, 6, '²₁H', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const trit = G(fusPanel); tr(trit, 180, -42);
  E('circle', { r: 32, fill: ball('#FB7185', '#BE123C'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, trit);
  T(trit, 0, 6, '³₁H', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Fused product (He-4 + neutron + energy spark!)
  const fusSpark = spark(fusPanel, 42, { color: '#FFE45C', seed: 2 });
  tr(fusSpark, 0, -42);
  const heProd = G(fusPanel); tr(heProd, -26, -42);
  E('circle', { r: 34, fill: ball('#F5B731', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 3 }, heProd);
  T(heProd, 0, 7, '⁴₂He', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const nProd = G(fusPanel); tr(nProd, 96, -42);
  E('circle', { r: 14, fill: '#94A3B8', stroke: '#FFFFFF', 'stroke-width': 2 }, nProd);
  T(nProd, 0, 5, '¹₀n', { size: 13, weight: 800, anchor: 'middle', fill: '#0C1826' });

  // Balanced fusion equation bar
  E('rect', { x: -328, y: 74, width: 656, height: 108, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F59E0B', 'stroke-width': 2.5 }, fusPanel);
  T(fusPanel, 0, 110, '²₁H  +  ³₁H   →   ⁴₂He  +  ¹₀n  +  HUGE ENERGY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fusPanel, 0, 144, 'Deuterium + Tritium → Helium-4 + neutron', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(fusPanel, 0, 168, 'A: 2 + 3 = 4 + 1 = 5 ✓    ·    Z: 1 + 1 = 2 + 0 = 2 ✓', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Why Fusion Needs Extreme Temperature & Pressure ('conditions')
  const condCard = sci11Card(d.fg,
    '**WHY FUSION NEEDS > 10⁷ K & HIGH PRESSURE:**\n• Two positively charged hydrogen nuclei feel strong **electrostatic repulsion**!\n• **Extreme temperature (> 10⁷ K)** gives huge **kinetic energy** to overcome repulsion and get close enough to fuse.\n• **High pressure / density** increases collision frequency — hard to contain hot plasma on Earth!',
    { w: 716, size: 22.5, tab: 'MILLION-DEGREE SLAM!', tabCol: '#B45309', stroke: SCI11.gold, boldFill: '#FFE45C' });

  // 6. Fission vs Fusion Compare + E = mc² ('emc2')
  const emcPanel = G(d.fg);
  E('rect', { x: -358, y: -214, width: 716, height: 428, rx: 22, fill: 'rgba(12,24,38,0.96)', stroke: SCI11.gold, 'stroke-width': 4 }, emcPanel);
  T(emcPanel, 0, -168, 'FISSION vs FUSION — BOTH OBEY  E = mc²!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -124, width: 312, height: 176, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, emcPanel);
  T(emcPanel, -172, -88, 'NUCLEAR FISSION', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(emcPanel, -172, -46, 'SPLITS a heavy nucleus (²³⁵U)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(emcPanel, -172, -16, 'Triggered by slow neutron', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(emcPanel, -172, 16, 'Power stations (radioactive waste)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 16, y: -124, width: 312, height: 176, rx: 16, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, emcPanel);
  T(emcPanel, 172, -88, 'NUCLEAR FUSION', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(emcPanel, 172, -46, 'JOINS light nuclei (H → He)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(emcPanel, 172, -16, 'Needs > 10⁷ K & high pressure', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(emcPanel, 172, 16, 'Powers the Sun & stars!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -328, y: 74, width: 656, height: 108, rx: 16, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 3 }, emcPanel);
  T(emcPanel, 0, 114, 'WHY BOTH RELEASE HUGE ENERGY:   E = m c²', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(emcPanel, 0, 152, 'Products have slightly LESS TOTAL MASS — lost mass converts to kinetic energy!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { joule: { x: 200, y: 470, s: 0.98, mood: 'happy' } } })
    .shot(at('reactor') - 0.05, { set: 'stage', cast: { dr_patel: { x: 200, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('station') - 0.05, { set: 'stage', cast: { mole: { x: 200, y: 475, s: 0.98, mood: 'happy' } } })
    .shot(at('fusion') - 0.05, { set: 'stage', cast: { joule: { x: 200, y: 470, s: 0.98, mood: 'smug' } } })
    .shot(at('conditions') - 0.05, { set: 'room', cast: { dr_patel: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('emc2') - 0.05, { conf: 'joule', cast: { joule: { x: 235, y: 435, s: 1.0, mood: 'smug' } } });

  d.shake(at('reactor') + 0.5, 7);

  d.pop(fisPanel, at('fission') + 0.05, end('fission') + 0.2, 780, 376);
  d.pop(corePanel, at('reactor') + 0.05, end('reactor') + 0.2, 780, 378);
  d.pop(stPanel, at('station') + 0.05, end('station') + 0.2, 780, 375);
  d.pop(fusPanel, at('fusion') + 0.05, end('fusion') + 0.2, 780, 376);
  d.pop(condCard, at('conditions') + 0.05, end('conditions') + 0.2, 780, 372);
  d.pop(emcPanel, at('emc2') + 0.05, end('emc2') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('fission') && t <= end('fission') + 0.3) {
      const cyc = ((t - at('fission')) % 3.2) / 3.2;
      if (cyc < 0.35) {
        const p = cyc / 0.35;
        attr(nIn, 'cx', lerp(-288, -182, p));
        op(nIn, 1); op(fisBurst, 0); op(baNuc, 0.35); op(krNuc, 0.35);
        nOuts.forEach(n => op(n, 0.25));
      } else {
        const p = (cyc - 0.35) / 0.65;
        op(nIn, 0);
        op(fisBurst, clamp(1 - p * 1.4));
        fisBurst.upd(t);
        op(baNuc, 1); op(krNuc, 1);
        tr(baNuc, lerp(-42, 92, easeOut(p)), lerp(-54, -104, easeOut(p)));
        tr(krNuc, lerp(-42, 92, easeOut(p)), lerp(-54, -4, easeOut(p)));
        nOuts.forEach((n, i) => {
          op(n, 1);
          tr(n, lerp(-12, 232, easeOut(p)), lerp(-54, [-116, -54, 8][i], easeOut(p)));
        });
      }
    }
    if (t >= at('reactor') && t <= end('reactor') + 0.3) {
      // Neutron zips fast red into graphite moderator, slows down and turns cyan!
      const pm = (t * 0.45) % 1;
      const mx = pm < 0.35 ? lerp(-202, -158, pm / 0.35) : lerp(-158, -18, (pm - 0.35) / 0.65);
      attr(modN, 'cx', mx);
      attr(modN, 'fill', pm < 0.35 ? '#EF4444' : '#38BDF8');
      op(modLbl, 0.75 + 0.25 * wave(t, 0.9));
      // Boron control rod slides smoothly downward!
      const rodDrop = P(t, mid('reactor', 0.42), 0.9, easeOut);
      tr(ctrlRod, 0, lerp(-36, 18, rodDrop));
      // Neutron approaches boron rod and gets absorbed (fades to 0)
      const pa = (t * 0.65) % 1;
      attr(absN, 'cx', lerp(200, 118, Math.min(1, pa * 1.4)));
      op(absN, pa < 0.65 ? 1 : clamp(1 - (pa - 0.65) / 0.2));
      coreStamp.set(P(t, mid('reactor', 0.62), 0.35, linear));
    }
    if (t >= at('station') && t <= end('station') + 0.3) {
      stA1.set(P(t, at('station') + 0.25, 0.6, easeOut));
      stA2.set(P(t, at('station') + 0.95, 0.6, easeOut));
    }
    if (t >= at('fusion') && t <= end('fusion') + 0.3) {
      tr(sunHalo, 0, -42, 0.92 + 0.12 * wave(t, 1.1));
      const cyc = ((t - at('fusion')) % 3.0) / 3.0;
      if (cyc < 0.45) {
        const p = ease(cyc / 0.45);
        tr(deut, lerp(-180, -18, p), -42);
        tr(trit, lerp(180, 18, p), -42);
        op(deut, 1); op(trit, 1); op(fusSpark, 0); op(heProd, 0); op(nProd, 0);
      } else {
        const p = (cyc - 0.45) / 0.55;
        op(deut, 0); op(trit, 0);
        op(fusSpark, clamp(1 - p * 1.3));
        fusSpark.upd(t);
        op(heProd, 1); op(nProd, 1);
        tr(heProd, lerp(0, -34, easeOut(p)), -42);
        tr(nProd, lerp(0, 112, easeOut(p)), -42);
      }
    }
  };
});
