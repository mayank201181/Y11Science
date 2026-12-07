/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Flat Line Doesn't Mean Stopped!",
      words: [
        ['Velocity', 'speed in a stated direction; it is a vector quantity'],
        ['Flat velocity-time line', 'means constant speed with zero acceleration, never stationary unless zero'],
        ['SI motion units', 'metres, seconds, metres per second and metres per second squared'],
        ['Reaction time', 'about 0.2 seconds human delay between seeing an event and responding']
      ],
      qs: [
        { q: 'On a velocity-time graph, what does a horizontal line at 15 m/s represent?', o: ['The car has stopped at traffic lights', 'The car moves at a constant velocity of 15 m/s', 'The car is decelerating steadily', 'The car is moving backwards'], a: 1, e: 'A flat line above the time axis on a velocity-time graph means constant velocity and zero acceleration; stopped requires v = 0.' },
        { q: 'Why is electronic timing preferred over a hand-held stopwatch for timing a short steel-ball fall?', o: ['Stopwatches cannot measure in seconds', 'Electronic timers remove the roughly 0.2 s human reaction-time error', 'Stopwatches make the ball fall faster', 'Electronic timers eliminate gravity during the drop'], a: 1, e: 'Human reaction time is roughly 0.2 s, which causes a large percentage error on short intervals.' }
      ]
    },
    vectors: {
      title: 'Scalars, vectors & acceleration',
      words: [
        ['Scalar', 'quantity with magnitude only, such as distance, speed, mass and time'],
        ['Vector', 'quantity with magnitude and direction, like displacement, velocity and acceleration'],
        ['Displacement', 'straight-line distance from start to finish in a stated direction'],
        ['Average speed', 'total distance divided by total time, measured in metres per second'],
        ['Acceleration', 'rate of change of velocity, final minus initial velocity over time'],
        ['Deceleration', 'negative acceleration when an object slows down opposite to motion']
      ],
      qs: [
        { q: 'Which list contains ONLY vector quantities?', o: ['Distance, speed, mass, time', 'Speed, velocity, distance, energy', 'Displacement, velocity, acceleration, force', 'Mass, time, energy, displacement'], a: 2, e: 'Displacement, velocity, acceleration and force all have both magnitude and direction.' },
        { q: 'A train slows uniformly from 30 m/s to 10 m/s in 5 s. What is its acceleration?', o: ['-4 m/s²', '+4 m/s²', '-6 m/s²', '+8 m/s²'], a: 0, e: 'a = (v − u) ÷ t = (10 − 30) ÷ 5 = −20 ÷ 5 = −4 m/s² (a deceleration of 4 m/s²).' }
      ]
    },
    graphs: {
      title: 'Distance–time & velocity–time graphs',
      words: [
        ['Distance-time gradient', 'slope equals speed; flat horizontal line means the object is stationary'],
        ['Tangent', 'straight line just touching a curve whose gradient gives instantaneous speed'],
        ['Velocity-time gradient', 'slope equals acceleration; positive accelerates, negative decelerates, flat means constant speed'],
        ['Area under v-t graph', 'shaded area between the line and time axis equals distance travelled'],
        ['Trapezium area', 'half the sum of parallel velocities multiplied by the time interval']
      ],
      qs: [
        { q: 'Which feature of a velocity-time graph gives the distance travelled?', o: ['The gradient of the line', 'The y-axis intercept', 'The highest speed reached', 'The area between the line and the time axis'], a: 3, e: 'Velocity (m/s) multiplied by time (s) equals metres, so the area under a velocity-time graph gives distance.' },
        { q: 'A car accelerates uniformly from 0 to 24 m/s in 6 s, then stays at 24 m/s for 4 s. What total distance does it travel?', o: ['240 m', '168 m', '144 m', '96 m'], a: 1, e: 'Triangle = ½ × 6 × 24 = 72 m; rectangle = 4 × 24 = 96 m; total = 72 + 96 = 168 m.' }
      ]
    },
    suvat: {
      title: 'Equations of motion (SUVAT)',
      words: [
        ['Uniform acceleration', 'constant acceleration in size and direction, required for SUVAT equations'],
        ['v = u + at', 'equation of motion used when displacement s is not involved'],
        ['v² = u² + 2as', 'equation of motion used when time t is neither given nor wanted'],
        ['s = ut + ½at²', 'combined equation finding displacement from initial speed, acceleration and time'],
        ['Stopping distance', 'thinking distance plus braking distance; higher speed increases both']
      ],
      qs: [
        { q: 'When is it valid to apply the SUVAT equations of motion?', o: ['Only when acceleration is uniform and constant', 'Only when speed stays constant at zero', 'Whenever air resistance is changing rapidly', 'Only when distance is measured in kilometres'], a: 0, e: 'SUVAT equations assume uniform (constant) acceleration; they fail if acceleration changes.' },
        { q: 'A car brakes uniformly from 30 m/s to rest with deceleration 5 m/s² (a = −5 m/s²). Time is unknown. What is its braking distance?', o: ['45 m', '60 m', '90 m', '180 m'], a: 2, e: 'Using v² = u² + 2as: 0 = 30² + 2(−5)s → 0 = 900 − 10s → s = 90 m.' }
      ]
    },
    practical: {
      title: 'Measuring speed, acceleration & g',
      words: [
        ['Light gate', 'beam sensor and data logger measuring speed as card width over block time'],
        ['Two-gate acceleration', 'find speeds u and v at each gate, then divide change by travel time'],
        ['Ticker-tape timer', 'vibrating arm printing 50 dots per second, 0.02 seconds between adjacent dots'],
        ['Measuring g', 'drop ball from rest through height h; g equals two h over t squared']
      ],
      qs: [
        { q: 'A ticker-tape timer prints 50 dots per second. What is the time interval between two adjacent dots?', o: ['0.50 s', '0.20 s', '0.05 s', '0.02 s'], a: 3, e: 'At 50 dots per second, each gap is 1 ÷ 50 = 0.02 s.' },
        { q: 'In a free-fall experiment, students plot fall height h against t² and get a straight line through the origin with gradient 4.9 m/s². What value of g does this give?', o: ['2.45 m/s²', '4.9 m/s²', '9.8 m/s²', '19.6 m/s²'], a: 2, e: 'Since h = ½gt², the gradient of h against t² is ½g, so g = 2 × 4.9 = 9.8 m/s².' }
      ]
    },
    terminal: {
      title: 'Free fall & terminal velocity',
      words: [
        ['Free fall', 'motion under gravity alone with no air resistance, accelerating at 10 m/s²'],
        ['Air resistance (drag)', 'upward resistive fluid force opposing downward motion and increasing with speed'],
        ['Resultant force', 'overall net force found by combining all forces on an object'],
        ['Terminal velocity', 'constant maximum speed when upward drag equals downward weight, giving zero acceleration'],
        ['Parachute deceleration', 'drag exceeds weight, creating upward resultant force that slows downward fall']
      ],
      qs: [
        { q: 'At terminal velocity, which statement correctly describes the forces on a falling skydiver?', o: ['Upward drag equals downward weight, so resultant force and acceleration are zero', 'Weight becomes zero so the skydiver floats weightlessly', 'Air resistance is zero so acceleration stays at 10 m/s²', 'Drag equals weight so the skydiver immediately stops moving'], a: 0, e: 'Balanced forces (drag = weight) give zero resultant force and zero acceleration, so she falls at constant speed.' },
        { q: 'Immediately after a falling skydiver opens her parachute, what happens to her resultant force and motion?', o: ['Downward resultant force makes her accelerate faster', 'Upward resultant force makes her fly upwards into the sky', 'Upward resultant force makes her decelerate while still falling downwards', 'Zero resultant force keeps her speed completely unchanged'], a: 2, e: 'Opening the parachute makes drag exceed weight, so the upward resultant force opposes her downward velocity and decelerates her.' }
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
