/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Current Is Never Used Up!',
      words: [
        ['Volt', 'one joule of energy transferred per coulomb of charge passed'],
        ['Delocalised electrons', 'free electrons carrying electric current through metallic conductors'],
        ['Fixed nuclear protons', 'positive particles locked in nuclei, never transferred by rubbing'],
        ['Residual current device', 'safety switch cutting mains power in milliseconds on thirty milliamp leaks']
      ],
      qs: [
        { q: 'Which particles move when metals carry current or insulators are charged by rubbing?', o: ['Protons only', 'Electrons only', 'Neutrons only', 'Both protons and neutrons'], a: 1, e: 'Only electrons transfer or drift freely; protons stay locked inside atomic nuclei.' },
        { q: 'Why does Dr Patel warn Rohan about his frayed metal toaster without an earth wire?', o: ['Its plastic casing might melt slowly', 'A live wire touching the metal case can electrocute anyone touching it', 'The neutral wire carries 230 V alternating voltage', 'The toaster would destroy current inside the plug'], a: 1, e: 'Without an earth wire and live-wire fuse, a metal case touched by a frayed live wire stays at lethal 230 V.' }
      ]
    },
    charge: {
      title: 'Charge, current, voltage & static',
      words: [
        ['Electric current', 'rate of flow of charge: charge divided by time, in amperes'],
        ['Coulomb', 'SI unit of charge; charge carried by one ampere in one second'],
        ['Potential difference', 'energy transferred from the circuit per coulomb by a component'],
        ['Ammeter and voltmeter', 'ammeter wired in series, voltmeter wired in parallel across a component'],
        ['Static induction', 'charged object shifts the electrons in neutral paper, so the near side is oppositely charged and attracted']
      ],
      qs: [
        { q: 'How must an ammeter and a voltmeter be connected to measure a lamp in a circuit?', o: ['Both in series with the lamp', 'Both in parallel with the lamp', 'Ammeter in series and voltmeter in parallel across the lamp', 'Ammeter in parallel and voltmeter in series with the lamp'], a: 2, e: 'An ammeter (low resistance) goes in series so the same current passes through it; a voltmeter (high resistance) goes in parallel across the component.' },
        { q: 'A current of 2 A flows through a lamp for 5 minutes and transfers 3,600 J of energy. What is the p.d. across the lamp?', o: ['0.36 V', '6 V', '360 V', '600 V'], a: 1, e: 'First convert time: 5 × 60 = 300 s, so Q = 2 × 300 = 600 C; then V = E ÷ Q = 3,600 ÷ 600 = 6 V.' }
      ]
    },
    ivgraphs: {
      title: "Ohm's law, I–V graphs & sensors",
      words: [
        ['Ohmic conductor', 'fixed resistor with straight I-V line through origin at constant temperature'],
        ['Filament lamp curve', 'flattening S-curve because hotter ions vibrate more and raise resistance'],
        ['Diode', 'one-way component conducting only in forward bias above zero point six volts'],
        ['LDR', 'light-dependent resistor whose resistance drops in bright light and rises in darkness'],
        ['NTC thermistor', 'heat-sensitive resistor whose resistance drops when hot and rises when cold'],
        ['Potential divider', 'two series resistors sharing supply voltage in proportion to resistance']
      ],
      qs: [
        { q: 'Why does the I–V characteristic graph of a filament lamp curve and flatten at higher voltages?', o: ['Because mains electricity is alternating current', 'Higher current heats the filament so vibrating ions cause more electron collisions and higher resistance', 'Electrons run out before reaching the far end of the filament', 'Resistance drops to zero once the tungsten glows white hot'], a: 1, e: 'Higher current heats the tungsten filament, positive metal ions vibrate more vigorously, electrons collide more frequently, and resistance increases.' },
        { q: 'An NTC thermistor (2,000 Ω cold, 500 Ω warm) is in series with a 1,000 Ω fixed resistor across 6 V. What is V across the fixed resistor when warm?', o: ['1 V', '2 V', '4 V', '6 V'], a: 2, e: 'V_out = V_s × R₂ ÷ (R₁ + R₂) = 6 × 1,000 ÷ (500 + 1,000) = 6,000 ÷ 1,500 = 4 V, which rises to trigger a fan.' }
      ]
    },
    circuits: {
      title: 'Series vs parallel circuits',
      words: [
        ['Series circuit rules', 'same current everywhere, voltages add, total resistance equals sum of resistances'],
        ['Parallel circuit rules', 'same voltage across branches, currents add, combined resistance below smallest branch'],
        ['Parallel resistance drop', 'adding a parallel branch opens an extra path and lowers total resistance'],
        ['Domestic parallel wiring', 'every room gets full mains voltage and independent switches']
      ],
      qs: [
        { q: 'What happens to total resistance and battery current when you add an extra lamp in parallel?', o: ['Total resistance increases and battery current decreases', 'Total resistance decreases and battery current increases', 'Both total resistance and battery current stay identical', 'Total resistance decreases and battery current drops to zero'], a: 1, e: 'Adding a parallel branch creates an extra current path, lowering total resistance so supply current increases.' },
        { q: 'A 6 Ω resistor and a 3 Ω resistor are wired in parallel across a 12 V battery. What is the total current from the battery?', o: ['1.3 A', '2 A', '4 A', '6 A'], a: 3, e: 'Each branch receives the full 12 V: I₁ = 12 ÷ 6 = 2 A and I₂ = 12 ÷ 3 = 4 A, so I_total = 2 + 4 = 6 A (R_T = 2 Ω).' }
      ]
    },
    power: {
      title: 'Electrical power, energy & bills',
      words: [
        ['Electrical power', 'rate of energy transfer: current times voltage, in watts'],
        ['Power with resistance', 'current squared times resistance, or voltage squared divided by resistance'],
        ['Electrical energy', 'current times voltage times time in seconds, measured in joules'],
        ['Kilowatt-hour', 'commercial energy unit of one kilowatt for one hour, three point six megajoules']
      ],
      qs: [
        { q: 'Which energy value equals 1 kilowatt-hour (1 kWh)?', o: ['1,000 J', '3,600 J', '360,000 J', '3,600,000 J'], a: 3, e: '1 kWh = 1,000 W × 3,600 s = 3,600,000 J (3.6 MJ).' },
        { q: 'A 4 Ω resistor carries a steady current of 3 A. What electrical power is dissipated in it?', o: ['12 W', '16 W', '36 W', '48 W'], a: 2, e: 'Use P = I² × R = 3² × 4 = 9 × 4 = 36 W.' }
      ]
    },
    safety: {
      title: 'Mains electricity, plugs & safety',
      words: [
        ['d.c. and a.c.', 'direct current flows one way; alternating current reverses at fifty hertz'],
        ['Three-pin plug colours', 'live is brown, neutral is blue, earth is green and yellow'],
        ['Live-wire fuse', 'thin wire in live line that melts on excess current, isolating 230 V'],
        ['Earth plus fuse chain', 'live touches metal case, earth surge blows live fuse, making appliance safe'],
        ['Double insulation', 'two insulating layers and plastic case removing the need for an earth wire'],
        ['Circuit breaker and RCD', 'breaker resets after overcurrent; RCD trips in milliseconds on thirty milliamp leaks']
      ],
      qs: [
        { q: 'Why must both the fuse and the switch be wired in the LIVE wire rather than the neutral wire?', o: ['The neutral wire carries zero current during normal use', 'So breaking the circuit completely isolates the appliance from lethal 230 V', 'Fuses cannot melt in blue-insulated copper wire', 'The earth wire only connects to the neutral pin'], a: 1, e: 'If a fuse blew in the neutral wire, the appliance would remain connected to the 230 V live supply and could still shock a user.' },
        { q: 'A 1,200 W kettle runs on 230 V mains. Which standard fuse (3 A, 5 A, or 13 A) should be fitted?', o: ['3 A fuse', '5 A fuse', '13 A fuse', 'No fuse is needed if it has an earth wire'], a: 2, e: 'Normal current I = P ÷ V = 1,200 ÷ 230 ≈ 5.2 A, which is too much for a 5 A fuse — pick 13 A, just above 5.2 A.' }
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
