/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Energy Is Never Used Up!',
      words: [
        ['Joule', 'SI unit of energy and work done; one joule equals one newton-metre'],
        ['Conservation of energy', 'energy cannot be created or destroyed, only transferred between stores'],
        ['Matte black surface', 'best emitter and best absorber of infrared radiation, cooling hot drinks fastest'],
        ['Chemical store', 'energy stored in chemical bonds of food, fuels and batteries']
      ],
      qs: [
        { q: 'Why does a hot drink cool faster in a matte-black mug than in a shiny silver mug?', o: ['Matte black destroys thermal energy inside the drink', 'Matte black is the best emitter of infrared radiation', 'Matte black stops all conduction through the lid', 'Shiny silver absorbs more heat from the room air'], a: 1, e: 'Matte black surfaces have high emissivity and emit infrared radiation fastest, whereas shiny silver is the worst emitter.' },
        { q: 'A 500 W heater runs for 4 minutes. Why is 500 × 4 = 2,000 J wrong?', o: ['Power must be divided by time, not multiplied', 'Watts must be divided by 60 first', 'Time must be converted to seconds: 4 × 60 = 240 s', 'Energy is measured in watts rather than joules'], a: 2, e: 'SI unit of time is seconds (s), so E = P × t = 500 × 240 = 120,000 J.' }
      ]
    },
    stores: {
      title: 'Stores, pathways, efficiency & Sankey',
      words: [
        ['Eight energy stores', 'kinetic, GPE, chemical, elastic, nuclear, internal thermal, electrostatic and magnetic'],
        ['Four transfer pathways', 'mechanical work, electrical working, heating and radiation, never called stores'],
        ['Dissipation', 'wasted energy spreading into the thermal store of the surroundings'],
        ['Efficiency', 'useful output divided by total input times 100%, always 100% or less'],
        ['Sankey diagram', 'flow chart whose arrow widths are proportional to energy amounts']
      ],
      qs: [
        { q: 'Which of these is an energy transfer pathway rather than an energy store?', o: ['Elastic strain energy', 'Electrical working', 'Electrostatic energy', 'Nuclear energy'], a: 1, e: 'Electrical working is a transfer pathway (charge flowing through voltage), never an energy store.' },
        { q: 'A motor takes in 5,000 J of electrical energy and transfers 4,000 J usefully to GPE. What is its efficiency and wasted energy?', o: ['80% efficient, 1,000 J dissipated as heat', '125% efficient, 1,000 J destroyed', '20% efficient, 4,000 J dissipated as heat', '80% efficient, 1,000 J destroyed'], a: 0, e: 'Efficiency = (4,000 ÷ 5,000) × 100% = 80%, and the remaining 1,000 J is dissipated as thermal energy, never destroyed.' }
      ]
    },
    thermal: {
      title: 'Conduction, convection & radiation',
      words: [
        ['Conduction', 'vibrating solid particles and free electrons in metals passing thermal energy along'],
        ['Convection current', 'heated fluid becomes less dense and rises while cooler denser fluid sinks'],
        ['Infrared radiation', 'electromagnetic wave transfer needing no particles, working across a vacuum'],
        ['Vacuum flask walls', 'vacuum stops conduction and convection; silvered walls reflect infrared radiation'],
        ['Loft fibreglass and foil', 'trapped air reduces conduction and convection; shiny foil reflects infrared radiation']
      ],
      qs: [
        { q: 'Which thermal transfer mechanism is the ONLY one that can travel across a vacuum?', o: ['Conduction by lattice vibration', 'Convection currents', 'Infrared radiation', 'Free-electron conduction'], a: 2, e: 'Infrared radiation is an electromagnetic wave and needs no particles, so it travels through the vacuum of space.' },
        { q: 'Why does the Edexcel mark scheme reject "water particles expand and heat rises"?', o: ['Water cannot carry convection currents', 'Individual molecules never expand; bulk heated fluid becomes less dense and rises', 'Particles shrink when heated and float upward', 'Only solid particles can expand when heated'], a: 1, e: 'Heated molecules move faster and further apart so the bulk fluid expands, becomes less dense, and warm fluid rises.' }
      ]
    },
    gpeke: {
      title: 'GPE, kinetic energy & free fall',
      words: [
        ['Gravitational potential energy', 'energy stored by height: mass times gravitational field strength times height'],
        ['Kinetic energy', 'energy of motion: half times mass times speed squared, only v squared'],
        ['Free-fall conservation', 'GPE lost equals KE gained with no friction, so mass cancels'],
        ['Free-fall speed formula', 'speed equals square root of two times g times height']
      ],
      qs: [
        { q: 'A 3 kg ball rolls at 4 m/s. What is its kinetic energy?', o: ['6 J', '24 J', '36 J', '48 J'], a: 1, e: 'Ek = ½mv² = ½ × 3 × 4² = ½ × 3 × 16 = 24 J — square only v, and keep the ½.' },
        { q: 'A 2 kg ball drops from rest through 5 m with no air resistance (g = 10 N/kg). What is its speed just before landing?', o: ['5 m/s', '10 m/s', '50 m/s', '100 m/s'], a: 1, e: 'Mass cancels in mgh = ½mv², giving v = √(2gh) = √(2 × 10 × 5) = √100 = 10 m/s.' }
      ]
    },
    workpower: {
      title: 'Work done, power & efficiency maths',
      words: [
        ['Work done', 'force times distance moved in the direction of the force, in joules'],
        ['Perpendicular force rule', 'force at 90 degrees to motion does zero mechanical work'],
        ['Power', 'rate of energy transfer: work or energy divided by time, in watts'],
        ['Watt', 'SI unit of power; one watt equals one joule per second'],
        ['Reverse efficiency rule', 'total input equals useful output divided by decimal efficiency']
      ],
      qs: [
        { q: 'A 500 W crane motor runs for 8 s to lift a 150 kg crate by 2.0 m (g = 10 N/kg). What is its efficiency?', o: ['60%', '75%', '80%', '133%'], a: 1, e: 'Useful GPE = 150 × 10 × 2.0 = 3,000 J; input E = 500 × 8 = 4,000 J; efficiency = (3,000 ÷ 4,000) × 100% = 75%.' },
        { q: 'A 60% efficient pump delivers 30 kW of useful power. What electrical power input does it draw?', o: ['18 kW', '30 kW', '50 kW', '90 kW'], a: 2, e: 'Total input = useful ÷ efficiency = 30 ÷ 0.60 = 50 kW — total input must always exceed useful output.' }
      ]
    },
    resources: {
      title: 'Renewable vs non-renewable resources',
      words: [
        ['Non-renewable resource', 'finite fuel like coal, oil, gas or uranium that cannot replenish quickly'],
        ['Thermal power station chain', 'fuel heats boiler to make steam spinning a turbine and generator'],
        ['Nuclear fission', 'splitting uranium-235 nuclei to release heat without combustion or CO₂'],
        ['Tidal energy origin', 'driven by Moon gravity and Earth rotation, not the Sun'],
        ['Multi-stage efficiency', 'multiply stage efficiencies as decimals; CHP reuses waste heat to reach 70–80%']
      ],
      qs: [
        { q: 'Which renewable energy resource does NOT ultimately trace its energy back to the Sun?', o: ['Wind turbines', 'Hydroelectric power', 'Biofuel', 'Tidal power'], a: 3, e: 'Tidal energy comes from the gravitational pull of the Moon and Earth rotation, not solar radiation.' },
        { q: 'An electricity supply has power station efficiency 40%, transformer 98%, and cables 97%. What is its overall efficiency?', o: ['About 38%', 'About 78%', 'About 97%', 'About 235%'], a: 0, e: 'Multiply stage efficiencies as decimals: 0.40 × 0.98 × 0.97 ≈ 0.38 = 38%, always less than every single stage.' }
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
