/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Crash Test Crisis',
      words: [
        ['Crumple zone', 'stretches collision time for the same momentum change, reducing impact force'],
        ['Zero resultant force', 'balanced forces keep a moving object at constant velocity'],
        ['Weight (W = mg)', 'gravitational force in newtons; on Earth g equals 10 N/kg'],
        ['Spring extension', 'new stretched length minus original unstretched length, never total length']
      ],
      qs: [
        { q: 'How do seatbelts and crumple zones reduce the impact force on a passenger?', o: ['They absorb momentum so the change in momentum is smaller', 'They increase collision time for the same change in momentum', 'They decrease the mass of the car during impact', 'They eliminate inertia before the crash starts'], a: 1, e: 'The passenger undergoes the same change in momentum over a longer time, reducing the impact force.' },
        { q: 'A 50 kg astronaut travels from Earth (g = 10 N/kg) to the Moon (g = 1.6 N/kg). Which statement is correct?', o: ['Her weight is 50 kg on both Earth and the Moon', 'Her mass drops on the Moon while her weight stays constant', 'Her mass stays 50 kg everywhere; her weight is 500 N on Earth', 'Her weight is 500 kg on Earth and 80 kg on the Moon'], a: 2, e: 'Mass stays 50 kg everywhere; weight W = mg is a force in newtons (50 × 10 = 500 N on Earth).' }
      ]
    },
    newton: {
      title: "Forces, Newton's laws & weight",
      words: [
        ['Resultant force', 'single force with the same effect as all forces combined'],
        ["Newton's First Law", 'zero resultant force keeps an object at rest or constant velocity'],
        ["Newton's Second Law", 'resultant force equals mass times acceleration: F = ma'],
        ["Newton's Third Law", 'equal and opposite forces of the same type on two different bodies'],
        ['Mass vs Weight', 'mass is constant matter in kg; weight W = mg is gravity in N'],
        ['Terminal velocity', 'steady speed reached when upward drag equals downward weight, giving zero resultant']
      ],
      qs: [
        { q: "A book sits on a table. What is the Newton's-third-law pair to the Earth pulling the book down by gravity?", o: ['The table pushing the book upward by normal contact force', 'The gravitational pull of the book upward on the Earth', 'Friction between the book cover and the table', 'Air resistance pushing against the book'], a: 1, e: 'N3L pairs are the same type of force (both gravity) acting on two different bodies (Earth and book).' },
        { q: 'A 2 kg book is pushed horizontally with 8 N against 5 N of friction. What is its acceleration?', o: ['1.5 m/s²', '4.0 m/s²', '6.5 m/s²', '0.75 m/s²'], a: 0, e: 'Resultant force = 8 − 5 = 3 N, so a = F ÷ m = 3 ÷ 2 = 1.5 m/s².' }
      ]
    },
    stopping: {
      title: 'Stopping distance & circular motion',
      words: [
        ['Stopping distance', 'thinking distance plus braking distance needed to bring a vehicle to rest'],
        ['Thinking distance', 'speed times reaction time; increased by tiredness, alcohol, drugs or distractions'],
        ['Braking distance', 'distance travelled while braking; proportional to speed squared because F × d = ½mv²'],
        ['Centripetal force', 'inward resultant force keeping an object moving in a circle'],
        ['Tangent escape', "straight-line path followed by Newton's First Law if centripetal force disappears"]
      ],
      qs: [
        { q: 'Which factor increases ONLY the braking distance of a car, and not its thinking distance?', o: ['Driver tiredness', 'Using a mobile phone', 'Wet or icy road surface', 'Alcohol in the bloodstream'], a: 2, e: 'Wet or icy roads reduce tyre grip during braking; tiredness, phones and alcohol lengthen driver reaction time.' },
        { q: "A car's braking distance at 10 m/s is 6 m. Assuming the same braking force, what is its braking distance at 20 m/s?", o: ['6 m', '12 m', '18 m', '24 m'], a: 3, e: 'Braking distance scales with speed squared (F × d = ½mv²): doubling speed quadruples it to 4 × 6 = 24 m.' }
      ]
    },
    hooke: {
      title: "Hooke's law & spring graphs",
      words: [
        ["Hooke's Law (F = kx)", 'extension is directly proportional to force up to the limit of proportionality'],
        ['Spring constant (k)', 'spring stiffness in N/m, equal to the linear F–x graph gradient'],
        ['Parallax error', 'misreading a scale at an angle; avoided using an eye-level pointer'],
        ['Elastic limit', 'point slightly past limit of proportionality where permanent deformation starts'],
        ['Elastic potential energy', 'energy stored in a stretched spring, equal to area under graph ½kx²']
      ],
      qs: [
        { q: 'What does the gradient of the straight-line section of a Force–Extension graph represent?', o: ['Elastic potential energy stored', 'The spring constant k in N/m', 'The unstretched original length', 'The weight of the clamp stand'], a: 1, e: 'In F = kx, rise divided by run (F ÷ x) gives the spring constant k.' },
        { q: 'A spring of unstretched length 12 cm stretches to 18 cm under a 3 N load. What is its spring constant k in N/m?', o: ['0.17 N/m', '16.7 N/m', '50 N/m', '150 N/m'], a: 2, e: 'Extension x = 18 − 12 = 6 cm = 0.06 m, so k = 3 ÷ 0.06 = 50 N/m.' }
      ]
    },
    moments: {
      title: 'Moments, stability & pressure',
      words: [
        ['Moment (M = F × d)', 'force times perpendicular distance from pivot, measured in newton-metres (N m)'],
        ['Principle of Moments', 'for a balanced object, total clockwise moment equals total anticlockwise moment'],
        ['Centre of mass', "also called centre of gravity (the 4PH1 name): point where an object's whole weight effectively acts"],
        ['Stability', 'improved by a wider base area and a lower centre of mass'],
        ['Solid pressure (p = F ÷ A)', 'perpendicular force divided by contact area in m², measured in pascals'],
        ['Liquid pressure (p = ρgh)', 'fluid density times g times depth; acts equally in all directions']
      ],
      qs: [
        { q: 'Which combination makes a vehicle or tall block MOST stable against toppling?', o: ['Wide base and low centre of mass', 'Narrow base and low centre of mass', 'Wide base and high centre of mass', 'Narrow base and high centre of mass'], a: 0, e: 'A wide base and low centre of mass keep the vertical weight line inside the base even at larger tilts.' },
        { q: 'What is the water pressure at a depth of 5 m in water of density 1,000 kg/m³ (g = 10 N/kg)?', o: ['500 Pa', '5,000 Pa', '50,000 Pa', '500,000 Pa'], a: 2, e: 'Using p = ρgh = 1,000 × 10 × 5 = 50,000 Pa (50 kPa).' }
      ]
    },
    momentum: {
      title: 'Momentum & car safety',
      words: [
        ['Momentum (p = mv)', 'mass times velocity, a vector measured in kg m/s or N s'],
        ['Conservation of momentum', 'in a closed system, total momentum before equals total momentum after'],
        ['Inelastic collision', 'momentum is conserved, but kinetic energy transfers to heat and sound'],
        ['Impulse (F × Δt)', 'product of force and time, equal to the change in momentum Δp'],
        ['Rate of change of momentum', "resultant force F = (mv − mu) ÷ t from Newton's Second Law"],
        ['Car safety physics', 'same change in momentum over longer collision time gives smaller impact force']
      ],
      qs: [
        { q: 'Why does a car airbag reduce injury to a driver during a collision?', o: ["It reduces the driver's total change in momentum to zero", 'It increases collision time for the same momentum change, reducing force', 'It absorbs momentum so the car stops faster', 'It increases the rate of change of momentum'], a: 1, e: 'By F = Δp ÷ Δt, the same Δp over a longer time Δt decreases the rate of change of momentum and impact force.' },
        { q: 'A 2 kg trolley moving at 4 m/s collides and sticks to a stationary 3 kg trolley. What is their combined velocity?', o: ['0.8 m/s', '2.0 m/s', '2.7 m/s', '1.6 m/s'], a: 3, e: 'Total momentum before = 2 × 4 + 3 × 0 = 8 kg m/s; divided by combined mass 5 kg gives 8 ÷ 5 = 1.6 m/s.' }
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
