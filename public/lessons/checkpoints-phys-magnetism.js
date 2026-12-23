/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'The DC Transformer',
      words: [
        ['Transformer AC rule', 'requires alternating current to create changing flux in the soft-iron core'],
        ['Magnetic materials', 'only iron, steel, nickel and cobalt are magnetic; copper and aluminium are not'],
        ["Fleming's Left-Hand Rule", 'left hand gives motor-effect force direction using Field, Current and Motion'],
        ['Electromagnetic induction', 'voltage is induced when a conductor cuts field lines or the field through a coil changes']
      ],
      qs: [
        { q: 'Why does wiring a 12 V DC car battery to a step-up transformer produce zero continuous output voltage?', o: ['DC melts the copper windings immediately', 'Steady DC creates a constant magnetic field with no changing flux', 'Soft iron blocks all direct current from entering the core', 'Transformers only step down voltage, never up'], a: 1, e: 'A transformer relies on a continuously changing magnetic flux, which only alternating current (AC) produces.' },
        { q: 'A student tests four metal coins with a bar magnet. Which metal will be strongly attracted?', o: ['Copper', 'Aluminium', 'Nickel', 'Brass'], a: 2, e: 'Only iron, steel, nickel and cobalt are magnetic materials; copper, aluminium and brass are non-magnetic.' }
      ]
    },
    fields: {
      title: 'Magnets, fields & hard vs soft',
      words: [
        ['Magnetic field lines', 'run North to South outside a magnet, never cross, and crowd where strongest'],
        ['Uniform field', 'parallel, evenly spaced field lines formed between two facing unlike poles'],
        ['Neutral point', 'spot between two like poles where opposing fields cancel to zero'],
        ['Magnetic domains', 'aligned atomic regions; cutting a magnet yields two complete N–S magnets'],
        ['Soft iron vs hard steel', 'soft iron magnetises and demagnetises easily; hard steel retains permanent magnetism'],
        ['Demagnetising', 'jumbling domains by heating strongly, hammering, or withdrawing from an AC solenoid']
      ],
      qs: [
        { q: 'Why is soft iron chosen for electromagnet and transformer cores instead of hard steel?', o: ['Soft iron cannot be magnetised by an electric current', 'Soft iron magnetises strongly and demagnetises easily when current stops', 'Soft iron keeps its magnetism permanently after switching off', 'Hard steel is non-magnetic like copper and aluminium'], a: 1, e: 'Electromagnets and transformers need switchable or reversing magnetism; magnetically soft iron demagnetises easily.' },
        { q: 'You have two identical-looking steel bars: each may or may not be a magnet. Which observation proves both bars are magnets?', o: ['The ends attract each other strongly', 'Both bars feel warm when held close', 'One end of a bar repels an end of the other bar', 'Both bars attract a copper coin'], a: 2, e: 'Unmagnetised iron or steel is attracted by induced magnetism, so only repulsion conclusively proves a bar is already a magnet.' }
      ]
    },
    electromag: {
      title: 'Currents, solenoids & electromagnets',
      words: [
        ['Right-hand grip rule', 'thumb along conventional current; curled fingers show circular field around wire'],
        ['Solenoid', 'long current-carrying wire coil producing a uniform internal, bar-magnet external field'],
        ['Solenoid end rule', 'viewed end-on, anticlockwise current is a North pole; clockwise is South'],
        ['Electromagnet strength', 'increased by larger current, more coil turns, or adding a soft-iron core'],
        ['Relay', 'small control current energises an electromagnet to switch a separate high-current circuit']
      ],
      qs: [
        { q: 'Looking end-on at one end of a solenoid, conventional current flows anticlockwise around the coil. Which pole faces you?', o: ['North pole', 'South pole', 'Neutral point', 'No pole unless the core is steel'], a: 0, e: 'By the solenoid end rule, anticlockwise current traces an N (North pole), while clockwise traces an S (South pole).' },
        { q: 'An electromagnet has 200 turns carrying 3 A on a soft-iron core. If current doubles to 6 A and turns double to 400, by what factor does strength increase?', o: ['2 times', '3 times', '4 times', '8 times'], a: 2, e: 'Electromagnet strength scales with current times turns (ampere-turns): doubling both multiplies strength by 2 × 2 = 4.' }
      ]
    },
    motor: {
      title: 'Motor effect, FLHR & DC motor',
      words: [
        ['Motor effect', 'force felt by a current-carrying conductor placed across a magnetic field'],
        ["Fleming's Left-Hand Rule", 'First finger Field (N to S), seCond Current (+ to −), thuMb Motion'],
        ['Parallel wire rule', 'motor-effect force is maximum at 90 degrees and zero when parallel'],
        ['Split-ring commutator', 'reverses coil current every half-turn so DC motor spins one way'],
        ['Moving-coil loudspeaker', 'AC in a coil creates a reversing motor force vibrating a cone']
      ],
      qs: [
        { q: 'What is the exact role of the split-ring commutator in a simple DC motor?', o: ['It steps up the battery voltage to spin the coil faster', 'It reverses the current in the coil every half-turn for one-way rotation', 'It converts DC into AC for the National Grid', 'It stops the coil whenever its plane is parallel to the field'], a: 1, e: 'At vertical dead-centre each half-turn (180°), the split-ring commutator reverses coil current so torque keeps turning the same way.' },
        { q: 'A horizontal wire carries conventional current due east through a magnetic field pointing vertically downward. Which direction is the force?', o: ['Due south', 'Vertically upward', 'Due west', 'Due north'], a: 3, e: "By Fleming's Left-Hand Rule: First finger (Field) down, seCond finger (Current) east, so Left thuMb (Force) points north." }
      ]
    },
    induction: {
      title: "Induction, Lenz's law & AC generator",
      words: [
        ['Electromagnetic induction', 'inducing an e.m.f. whenever a conductor cuts field lines or flux changes'],
        ['Stationary magnet rule', 'a magnet held still inside a coil induces zero voltage'],
        ["Lenz's Law", 'induced current always opposes the change causing it, conserving energy'],
        ["Fleming's Right-Hand Rule", 'generator rule linking conductor motion (cause) to induced current (effect)'],
        ['Slip rings', 'two continuous rings in an AC generator keeping coil ends on fixed terminals'],
        ['Moving-coil microphone', 'sound vibrates coil in a magnet, cutting field lines to induce AC']
      ],
      qs: [
        { q: 'A very strong neodymium magnet is held completely stationary inside a 10,000-turn coil connected to a voltmeter. What does it read?', o: ['0 V', '10 V', '230 V', '10,000 V'], a: 0, e: 'A stationary magnet gives constant magnetic flux with zero field lines cut, so the induced e.m.f. is zero.' },
        { q: 'How does an AC generator differ from a DC motor in its sliding electrical contacts?', o: ['An AC generator uses a split-ring commutator instead of brushes', 'An AC generator uses two continuous slip rings so output alternates', 'An AC generator has no magnetic field around its coil', 'An AC generator works only when connected to a DC battery'], a: 1, e: 'Two continuous slip rings keep each coil end attached to the same external terminal, delivering alternating current (AC).' }
      ]
    },
    transformers: {
      title: 'Transformers & the National Grid',
      words: [
        ['Laminated soft-iron core', 'channels magnetic flux between coils while laminations reduce eddy-current heating'],
        ['Turns ratio equation', 'Vp divided by Vs equals Np divided by Ns for transformers'],
        ['Ideal power equation', 'Vp times Ip equals Vs times Is when 100 per cent efficient'],
        ['Step-up vs step-down', 'more secondary turns raises voltage; fewer secondary turns lowers voltage'],
        ['National Grid efficiency', 'stepping voltage up lowers cable current I, slashing I²R heat loss']
      ],
      qs: [
        { q: 'A transformer has 800 primary turns and 200 secondary turns on a 240 V AC supply. What is the secondary voltage?', o: ['960 V', '120 V', '60 V', '24 V'], a: 2, e: 'Using Vs = Vp × (Ns ÷ Np) = 240 × (200 ÷ 800) = 240 × 0.25 = 60 V (step-down).' },
        { q: 'Why does the National Grid step electricity up to 132–400 kV for long-distance overhead cables?', o: ['Higher voltage creates extra electrical power out of thin air', 'Higher voltage lowers current for fixed power, cutting I²R cable heat loss', 'Overhead cables only conduct when voltage exceeds 100 kV', 'Higher voltage increases current so charge reaches homes faster'], a: 1, e: 'For fixed power P = VI, stepping V up reduces current I, dramatically reducing cable thermal loss P_loss = I²R.' }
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
