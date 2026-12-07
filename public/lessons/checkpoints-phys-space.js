/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Our Sun Never Goes Supernova!',
      words: [
        ['Sun fate', 'Sun-mass stars become red giants then white dwarfs, never supernovae or black holes'],
        ['Star colour temperature', 'blue-white stars are the hottest and red stars are the coolest'],
        ['Supernova heavy elements', 'massive stars and supernovae forge and scatter carbon, iron and gold into space'],
        ['Main-sequence star', 'stable star fusing hydrogen into helium in its core, like our Sun']
      ],
      qs: [
        { q: "Which statement about our Sun's future life cycle is scientifically correct?", o: ['It will explode as a supernova and collapse into a black hole', 'It will expand to a red giant and end as a white dwarf', 'It will cool immediately into a neutron star', 'It will burn helium forever without ever changing'], a: 1, e: 'Sun-mass stars become red giants, shed a planetary nebula, and leave a white dwarf — never a supernova.' },
        { q: "Where did the iron atoms in human haemoglobin and Earth's rocks originally form?", o: ['During the first second of the Big Bang', 'Inside planets by chemical accretion', 'Inside earlier massive stars and supernova explosions before our Solar System formed', 'Inside the core of our current Sun'], a: 2, e: 'The Big Bang produced mainly hydrogen and helium; heavier elements like carbon, iron and gold are forged in massive stars and supernovae.' }
      ]
    },
    solar: {
      title: 'The Solar System & comet orbits',
      words: [
        ['Nebula', 'rotating cloud of gas and dust in space where stars and planets form'],
        ['Accretion', 'gradual gathering of gas and dust under gravity to form planets and moons'],
        ['Comet orbit', 'highly elliptical stretched oval orbit with the Sun at one focus, not centre'],
        ['Perihelion and aphelion', 'comet moves fastest closest to the Sun and slowest farthest away'],
        ['Comet tail', 'gas and dust pushed by solar wind, always pointing away from the Sun']
      ],
      qs: [
        { q: "In which direction does a comet's tail always point as it orbits the Sun?", o: ['Directly behind the comet along its path', 'Directly ahead of the comet at all times', 'Straight toward the Sun due to gravity', 'Always away from the Sun, whichever way the comet is travelling'], a: 3, e: 'Radiation pressure and the solar wind push gas and dust radially outward from the Sun.' },
        { q: 'As a comet dives closer toward the Sun on its elliptical orbit, what happens to its energy and speed?', o: ['Gravitational potential energy converts to kinetic energy, so it speeds up to maximum speed at perihelion', 'Kinetic energy converts to gravitational potential energy, so it slows down near the Sun', 'Its speed stays constant throughout the entire ellipse', 'Both kinetic energy and gravitational potential energy drop to zero'], a: 0, e: 'Stronger gravity closer to the Sun does work on the comet, transferring GPE to KE for maximum speed at perihelion.' }
      ]
    },
    orbits: {
      title: 'Orbits, gravity & v = 2πr ÷ T',
      words: [
        ['Centripetal force', 'inward resultant force toward orbit centre provided by gravitational attraction'],
        ['Orbital speed equation', 'v equals two pi r divided by T, with metres and seconds'],
        ['Orbital radius', 'distance in metres measured from the central body centre, never altitude alone'],
        ['Outer orbit trend', 'larger orbital radius means weaker gravity, slower orbital speed and longer period'],
        ['Geostationary orbit', 'equatorial orbit with twenty-four-hour period staying above one fixed spot on Earth']
      ],
      qs: [
        { q: 'What provides the centripetal force that keeps planets, moons and artificial satellites in orbit?', o: ['Solar wind pushing outward', 'Electrostatic attraction between atmospheres', 'Gravitational attraction directed toward the centre of the orbit', 'Magnetic fields from planetary cores'], a: 2, e: 'Gravitational attraction acts inward toward the centre, continuously curving velocity into an orbit.' },
        { q: "A geostationary satellite orbits at radius 4.23 × 10⁷ m from Earth's centre with period 24 hours (8.64 × 10⁴ s). What is its orbital speed?", o: ['1.02 × 10³ m/s', '3.08 × 10³ m/s', '1.11 × 10⁷ m/s', '3.00 × 10⁴ m/s'], a: 1, e: 'v = 2πr ÷ T = (2π × 4.23 × 10⁷) ÷ (8.64 × 10⁴) = 3.08 × 10³ m/s (≈ 3.1 × 10³ m/s).' }
      ]
    },
    stars: {
      title: 'The Sun & the life cycle of stars',
      words: [
        ['Nuclear fusion', 'joining light hydrogen nuclei into helium in the core, releasing energy'],
        ['Main-sequence equilibrium', 'inward gravitational collapse exactly balances outward radiation and hot-gas pressure'],
        ['Protostar', 'hot contracting gas cloud formed from a nebula before nuclear fusion begins'],
        ['White dwarf', 'tiny hot dense remnant core left after a Sun-like red giant sheds layers'],
        ['Supernova', 'violent explosion ending a massive red supergiant and dispersing heavy elements into space'],
        ['Neutron star or black hole', 'ultra-dense core remnants left after a massive star explodes as a supernova']
      ],
      qs: [
        { q: 'Why does a main-sequence star like the Sun stay stable for billions of years?', o: ['Inward gravitational collapse is balanced by outward radiation and hot-gas pressure from core fusion', 'Nuclear fission splits uranium atoms at a steady rate', 'There is no gravity inside the plasma core', 'Its outer layers are frozen solid'], a: 0, e: 'Main-sequence equilibrium holds while inward gravity equals outward thermal and radiation pressure.' },
        { q: 'Which sequence correctly traces the life cycle of a star MUCH more massive than our Sun?', o: ['Nebula → Protostar → Main sequence → Red giant → White dwarf', 'Nebula → Main sequence → Protostar → White dwarf → Black hole', 'Protostar → Nebula → Red giant → Supernova → White dwarf', 'Nebula → Protostar → Main sequence → Red supergiant → Supernova → Neutron star or black hole'], a: 3, e: 'Massive stars form red supergiants, explode in a supernova, and leave either a neutron star or a black hole.' }
      ]
    },
    hr: {
      title: 'Star colours, magnitude & HR diagram',
      words: [
        ['Star colour order', 'hottest to coolest: blue, blue-white, white, yellow-white, yellow, orange, red'],
        ['Absolute magnitude', 'brightness at ten parsecs measuring true luminosity; more negative means brighter'],
        ['HR diagram axes', 'luminosity up on y-axis; temperature runs backwards hot-left to cool-right on x-axis'],
        ['Red giants on HR', 'top-right region: cool red surface yet very luminous due to huge radius'],
        ['White dwarfs on HR', 'bottom-left region: scorching hot surface yet dim due to tiny Earth-sized radius']
      ],
      qs: [
        { q: 'Which star colour sequence runs strictly from HOTTEST to COOLEST surface temperature?', o: ['Red → Orange → Yellow → White → Blue', 'Blue → Blue-white → White → Yellow → Orange → Red', 'Yellow → Blue → White → Red → Orange', 'White → Red → Blue → Yellow → Orange'], a: 1, e: 'Hotter stars emit shorter-wavelength light: blue-white (~25,000–30,000 K) down to cool red (~3,000 K).' },
        { q: 'Why do White Dwarfs sit in the bottom-left corner of the Hertzsprung–Russell diagram?', o: ['They are cool red stars with huge radii', 'They are the brightest stars on the main sequence', 'They have very high surface temperature (left) but tiny surface area, giving very low luminosity (bottom)', 'The x-axis runs from coolest on the left to hottest on the right'], a: 2, e: 'The HR x-axis runs hot-left to cool-right; white dwarfs are scorching hot (left) yet tiny and dim (bottom).' }
      ]
    },
    bigbang: {
      title: 'Galaxies, redshift & the Big Bang',
      words: [
        ['Galaxy', 'collection of billions of stars held together by gravity, like our Milky Way'],
        ['Light-year', 'distance light travels in one year, roughly 9.46 × 10¹⁵ m, never time'],
        ['Cosmological redshift', 'shift of galaxy spectral lines to longer wavelengths showing galaxies move away'],
        ['Redshift equation', 'delta lambda divided by reference lambda naught equals recession speed over c'],
        ['CMBR', 'uniform microwaves from all directions, stretched cooled remnant of hot early Universe'],
        ['Big Bang evidence', 'galactic redshift proves expansion and CMBR proves the hot dense early Universe']
      ],
      qs: [
        { q: 'Which piece of Big Bang evidence was predicted before discovery and CANNOT be explained by the Steady State model?', o: ['Circular orbits of planets around the Sun', 'Blueshift of nearby stars', 'The asteroid belt between Mars and Jupiter', 'Cosmic Microwave Background Radiation (CMBR) arriving uniformly from all directions'], a: 3, e: 'Steady State has no hot, dense origin, so only the Big Bang theory predicts and explains CMBR.' },
        { q: "A laboratory spectral line at λ₀ = 400 nm is observed in a galaxy at λ = 420 nm (c = 3.0 × 10⁸ m/s). What is the galaxy's recession speed?", o: ['1.5 × 10⁷ m/s', '1.43 × 10⁷ m/s', '6.0 × 10⁶ m/s', '1.5 × 10⁸ m/s'], a: 0, e: 'Δλ ÷ λ₀ = (420 − 400) ÷ 400 = 20 ÷ 400 = 0.05; v = 0.05 × 3.0 × 10⁸ = 1.5 × 10⁷ m/s.' }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
