/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Absolute Zero Excuses',
      words: [
        ['Kelvin scale', 'absolute temperature scale starting at minus 273 degrees Celsius'],
        ['Gas pressure', 'force per unit area from gas molecules colliding with walls'],
        ['Evaporative cooling', 'fastest molecules escape liquid surface, lowering average kinetic energy'],
        ['Free delocalised electrons', 'mobile electrons carrying thermal energy rapidly through metals']
      ],
      qs: [
        { q: 'Why does heating a gas from 20 °C to 40 °C NOT double its average kinetic energy?', o: ['Kinetic energy is proportional to Kelvin temperature, so 293 K to 313 K is only +7%', 'Gas molecules stop moving above 40 °C', 'Celsius degrees are twice as large as Kelvin degrees', 'Average kinetic energy only depends on container volume'], a: 0, e: 'Average kinetic energy scales with Kelvin (T = °C + 273); 293 K to 313 K is barely a 7% increase.' },
        { q: 'What is the specific heat capacity of water that helps stabilise living cells and coastal climates?', o: ['273 J/(kg K)', '800 J/(kg K)', '4,200 J/(kg K)', '101,000 J/(kg K)'], a: 2, e: 'Water has a very high specific heat capacity of 4,200 J/(kg K), so it warms and cools slowly.' }
      ]
    },
    particles: {
      title: 'Kinetic model, density & fluid pressure',
      words: [
        ['Brownian motion', 'random jittery motion of visible specks bombarded by invisible molecules'],
        ['Thermal expansion', 'wider particle vibrations increase average separation, never atom size'],
        ['Bimetallic strip', 'two bonded metals expanding unequally so the strip bends on heating'],
        ['Density', 'mass divided by volume, with 1 g/cm³ equal to 1,000 kg/m³'],
        ['Solid pressure', 'force divided by contact area, measured in pascals'],
        ['Hydrostatic pressure', 'liquid pressure equals depth times density times g, independent of shape']
      ],
      qs: [
        { q: 'Which statement correctly describes the particles in a liquid according to the kinetic model?', o: ['Widely spaced and moving rapidly in straight lines', 'Closely packed in a regular fixed lattice', 'Still close together, randomly arranged, and sliding past each other', 'Expanding in individual atom diameter whenever heated'], a: 2, e: 'Liquid particles remain closely packed like solids, only arranged randomly so they can slide past each other.' },
        { q: 'A diver descends 15 m in seawater (ρ = 1,030 kg/m³, g = 10 N/kg) where atmospheric pressure is 101,000 Pa. What is the total pressure on the diver?', o: ['154,500 Pa', '255,500 Pa', '101,000 Pa', '53,500 Pa'], a: 1, e: 'Water pressure hρg = 15 × 1,030 × 10 = 154,500 Pa; adding 101,000 Pa atmospheric pressure gives 255,500 Pa.' }
      ]
    },
    kelvin: {
      title: 'Temperature, Kelvin & absolute zero',
      words: [
        ['Temperature', 'measure of the average kinetic energy of particles in a substance'],
        ['Internal energy', 'total kinetic energy plus potential energy of all particles combined'],
        ['Thermometric property', 'physical property that varies steadily and reproducibly with temperature'],
        ['Fixed points', 'ice point at 0 degrees Celsius and steam point at 100 degrees Celsius'],
        ['Absolute zero', 'zero Kelvin or minus 273 degrees Celsius, minimum kinetic energy and zero pressure']
      ],
      qs: [
        { q: 'How can a large swimming pool of cool water have more internal energy than a small cup of boiling water?', o: ['Cool water has a higher average kinetic energy per molecule', 'Internal energy is a total across all particles, and the pool has vastly more particles', 'Boiling water has zero potential energy between its particles', 'Temperature and internal energy are identical quantities'], a: 1, e: 'Temperature is an average per particle, while internal energy is the total KE + PE across all particles.' },
        { q: 'Starting from 20 °C (293 K), what Celsius temperature truly doubles the average kinetic energy of gas molecules?', o: ['40 °C', '273 °C', '586 °C', '313 °C'], a: 3, e: 'Double 293 K is 586 K; subtracting 273 converts 586 K back to 313 °C.' }
      ]
    },
    gaslaws: {
      title: "Gas pressure, Boyle's & Pressure laws",
      words: [
        ['Gas wall collisions', 'molecules hit container walls, changing momentum to exert force over area'],
        ["Boyle's law", 'at constant temperature, pressure times volume is constant: p₁V₁ equals p₂V₂'],
        ["Boyle's law particle rule", 'constant temperature keeps average speed the same; smaller volume increases collision frequency'],
        ['Pressure law', 'at constant volume, pressure is directly proportional to Kelvin temperature'],
        ['Constant-volume heating', 'faster molecules hit container walls both more frequently and harder']
      ],
      qs: [
        { q: 'A gas is compressed slowly at constant temperature to one third of its original volume. Why does its pressure triple?', o: ['Molecules keep the same average speed and hit the walls three times as often', 'Molecules move three times faster and double in mass', 'The gravitational weight of the gas triples', 'The Kelvin temperature drops to absolute zero'], a: 0, e: 'At constant temperature, average molecular speed stays unchanged; smaller volume raises wall collision frequency.' },
        { q: 'A rigid sealed can of gas at 1.0 × 10⁵ Pa is heated from 27 °C to 327 °C. What is the new pressure?', o: ['1.2 × 10⁵ Pa', '12.1 × 10⁵ Pa', '2.0 × 10⁵ Pa', '0.5 × 10⁵ Pa'], a: 2, e: 'Convert to Kelvin first: 300 K to 600 K doubles Kelvin temperature, so pressure doubles to 2.0 × 10⁵ Pa.' }
      ]
    },
    shc: {
      title: 'Specific heat capacity & state changes',
      words: [
        ['Specific heat capacity', 'energy needed to raise the temperature of 1 kg of a substance by 1 degree Celsius'],
        ['SHC formula', 'delta Q equals mass times specific heat capacity times temperature change'],
        ['Lagging insulation', 'insulating wrap around a heated metal block reducing thermal energy loss'],
        ['Heating curve plateau', 'flat constant-temperature section where energy breaks bonds, raising potential energy'],
        ['Evaporation', 'fastest molecules escape liquid surface at any temperature, cooling remaining liquid']
      ],
      qs: [
        { q: 'Why does the temperature of pure ice stay flat at 0 °C while it is melting despite steady heating?', o: ['All the heater energy is lost to the room', 'The specific heat capacity of ice becomes infinite', 'The supplied energy breaks lattice bonds, increasing potential energy rather than kinetic energy', 'Molecules stop vibrating while melting takes place'], a: 2, e: 'During a change of state, supplied energy raises particle potential energy to break bonds while average KE stays constant.' },
        { q: 'How much thermal energy raises 0.25 kg of water (c = 4,200 J/(kg K)) from 20 °C to 100 °C?', o: ['105,000 J', '84,000 J', '21,000 J', '42,000 J'], a: 1, e: 'Subtract first: ΔT = 100 − 20 = 80 °C, then ΔQ = 0.25 × 4,200 × 80 = 84,000 J.' }
      ]
    },
    transfer: {
      title: 'Conduction, convection & radiation',
      words: [
        ['Thermal conduction', 'energy passed particle-to-particle and in metals rapidly by free delocalised electrons'],
        ['Trapped air', 'poor conductor that also stops convection currents in wool or loft insulation'],
        ['Thermal convection', 'bulk fluid flow where heated less-dense fluid rises and cooler denser fluid sinks'],
        ['Thermal radiation', 'infrared electromagnetic waves transferring heat with no medium, even through vacuum'],
        ['Vacuum flask', 'vacuum stops conduction and convection; silvered walls reduce infrared radiation']
      ],
      qs: [
        { q: 'Why are metals like copper much better thermal conductors than non-metals like wood?', o: ['Metals contain free delocalised electrons that carry kinetic energy rapidly through the lattice', 'Metals allow fast convection currents inside the solid bar', 'Wood particles cannot vibrate when heated', 'Metals have a higher specific heat capacity than water'], a: 0, e: 'Metals have free (delocalised) electrons that move rapidly through the lattice transferring kinetic energy.' },
        { q: 'Which design feature of a vacuum (Thermos) flask specifically reduces thermal energy transfer by infrared radiation?', o: ['The vacuum between the double glass walls', 'The trapped air pockets in the outer case', 'The plastic stopper in the neck', 'The shiny silvered inner surfaces of the walls'], a: 3, e: 'Infrared radiation travels through a vacuum; shiny silvered walls are poor emitters and good reflectors.' }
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
