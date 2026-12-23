/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'No Sound in Space!',
      words: [
        ['Vacuum', 'empty space containing zero particles so mechanical sound waves cannot travel through it'],
        ['Electromagnetic waves', 'transverse oscillating electric and magnetic fields needing no medium in a vacuum'],
        ['Speed of light', 'speed shared by all electromagnetic waves in a vacuum, 3.0 × 10⁸ m/s'],
        ['Ionising radiation', 'high-energy UV, X-rays or gamma rays that knock electrons off atoms and mutate DNA']
      ],
      qs: [
        { q: 'Why can sound NOT travel through outer space?', o: ['Outer space is too cold for sound waves', 'A vacuum has no particles to vibrate and pass the wave on', 'Sound waves are transverse and reflect off stars', 'Gravity pulls sound waves back towards Earth'], a: 1, e: 'Sound is a mechanical wave requiring a material medium; a vacuum contains no particles.' },
        { q: 'A distant supernova emits gamma rays and radio waves simultaneously. Which reaches Earth first across empty space?', o: ['Gamma rays arrive first because they have higher frequency', 'Radio waves arrive first because they have longer wavelength', 'Both arrive at the exact same time at 3.0 × 10⁸ m/s', 'Neither can travel through the vacuum of space'], a: 2, e: 'All electromagnetic waves travel at the exact same speed c = 3.0 × 10⁸ m/s in a vacuum.' }
      ]
    },
    sound: {
      title: 'Longitudinal sound, medium & echoes',
      words: [
        ['Longitudinal wave', 'wave where particle vibrations are parallel to the direction of wave travel'],
        ['Compression', 'region in a sound wave where particles are squeezed together at above-normal pressure'],
        ['Rarefaction', 'region in a sound wave where particles are spread apart at below-normal pressure'],
        ['Echo', 'reflected sound wave heard separately from the original sound after travelling there and back'],
        ['Echo speed formula', 'wave speed equals two times distance divided by round-trip echo time'],
        ['Reverberation', 'persistence of sound in an enclosed hall caused by multiple reflections']
      ],
      qs: [
        { q: 'In which state of matter does sound generally travel fastest, and why?', o: ['Gases, because particles move randomly at high speed', 'Vacuum, because there are no particles to slow it down', 'Solids, because particles are closest together with stiffer bonds', 'Liquids, because particles can slide past each other'], a: 2, e: 'Sound travels fastest in solids like steel (~5,100 m/s) because particles are tightly packed with strong bonds.' },
        { q: 'A student stands 85 m from a flat cliff, claps, and hears the echo 0.50 s later. What is the speed of sound?', o: ['85 m/s', '170 m/s', '340 m/s', '425 m/s'], a: 2, e: 'The sound travels there and back (2 × 85 = 170 m), so v = 170 ÷ 0.50 = 340 m/s.' }
      ]
    },
    cro: {
      title: 'Oscilloscope traces, pitch & loudness',
      words: [
        ['Frequency', 'number of complete wave vibrations passing a point per second, measured in hertz'],
        ['Pitch', 'how high or low a sound seems, determined by its frequency'],
        ['Amplitude', 'maximum displacement of particles from rest position, determining the loudness of sound'],
        ['Oscilloscope (CRO)', 'screen plotting microphone voltage vertically against time horizontally as a waveform'],
        ['Time-base', 'oscilloscope control setting the time represented by each horizontal grid division']
      ],
      qs: [
        { q: 'At identical oscilloscope settings, Trace 1 has waves twice as close together while Trace 2 has peaks twice as tall. Which is true?', o: ['Trace 1 is louder and Trace 2 is higher-pitched', 'Trace 1 is higher-pitched and Trace 2 is louder', 'Both traces have identical pitch and loudness', 'Trace 2 is both louder and higher-pitched'], a: 1, e: 'Closer horizontal spacing means higher frequency (higher pitch); taller vertical peaks mean larger amplitude (louder).' },
        { q: 'An oscilloscope time-base is 2 ms per division and one complete wave spans 4 divisions. What is its frequency?', o: ['0.125 Hz', '8 Hz', '125 Hz', '250 Hz'], a: 2, e: 'T = 4 × 2 = 8 ms = 0.008 s (divide by 1,000), so f = 1 ÷ 0.008 = 125 Hz.' }
      ]
    },
    ultrasound: {
      title: 'Hearing range, ultrasound & Doppler',
      words: [
        ['Human audible range', 'frequencies audible to human ears from 20 Hz to 20,000 Hz (20 kHz)'],
        ['Ultrasound', 'longitudinal sound waves with frequencies above 20 kHz, beyond human hearing'],
        ['Sonar depth formula', 'depth equals wave speed times round-trip echo time divided by two'],
        ['Cavitation', 'rapid formation and violent collapse of microscopic bubbles used in ultrasonic cleaning'],
        ['Doppler effect', 'apparent change in observed frequency and wavelength when a wave source moves relative to an observer'],
        ['Doppler constant speed', 'wave speed in air stays constant while moving wavefronts bunch or stretch']
      ],
      qs: [
        { q: 'Why is ultrasound preferred over X-rays for pre-natal foetal scanning?', o: ['Ultrasound travels faster than X-rays through body tissue', 'Ultrasound is non-ionising and does not damage foetal DNA', 'Ultrasound is a transverse electromagnetic wave', 'X-rays cannot pass through soft human tissue'], a: 1, e: 'Ultrasound is non-ionising, making it safe for the developing foetus, whereas X-rays are ionising and can damage DNA.' },
        { q: 'A ship sends a sonar pulse into seawater (v = 1,500 m/s) and receives the seabed echo 0.40 s later. What is the depth of the seabed?', o: ['150 m', '300 m', '600 m', '1,200 m'], a: 1, e: 'Total round-trip path is 1,500 × 0.40 = 600 m, so seabed depth = 600 ÷ 2 = 300 m.' }
      ]
    },
    emorder: {
      title: 'The 7-band EM spectrum & c = f λ',
      words: [
        ['Transverse wave', 'wave whose oscillations are perpendicular to the direction of energy transfer'],
        ['EM spectrum order', 'Radio, Microwaves, Infrared, Visible, Ultraviolet, X-rays, Gamma from lowest to highest frequency'],
        ['Inverse f and λ trend', 'at constant speed c, higher frequency always means shorter wavelength and higher energy'],
        ['Visible ROYGBIV', 'Red, Orange, Yellow, Green, Blue, Indigo, Violet from longest to shortest wavelength'],
        ['EM wave equation', 'speed of light equals frequency times wavelength, c equals f times lambda']
      ],
      qs: [
        { q: 'Which list places all seven regions of the EM spectrum in order of INCREASING frequency?', o: ['Gamma, X-rays, UV, Visible, Infrared, Microwaves, Radio', 'Radio, Infrared, Microwaves, Visible, UV, X-rays, Gamma', 'Radio, Microwaves, Infrared, Visible, UV, X-rays, Gamma', 'Radio, Microwaves, UV, Visible, Infrared, X-rays, Gamma'], a: 2, e: 'From lowest to highest frequency (Raging Martians Invaded Venus Using X-ray Guns): Radio, Microwaves, Infrared, Visible, UV, X-rays, Gamma.' },
        { q: 'An X-ray tube emits X-rays of frequency 3.0 × 10¹⁸ Hz (c = 3.0 × 10⁸ m/s). What is their wavelength?', o: ['1.0 × 10⁻¹⁰ m', '1.0 × 10¹⁰ m', '9.0 × 10²⁶ m', '1.0 × 10⁻²⁶ m'], a: 0, e: 'λ = c ÷ f = (3.0 × 10⁸) ÷ (3.0 × 10¹⁸) = 1.0 × 10⁻¹⁰ m (subtracting 8 − 18 = −10).' }
      ]
    },
    emuses: {
      title: 'EM uses, hazards & ionising shield',
      words: [
        ['Microwave hazard', 'non-ionising absorption by water and fat causing internal heating of body tissue'],
        ['Infrared uses and hazard', 'TV remotes, thermal imaging and heaters; high intensity causes skin burns'],
        ['Ultraviolet hazard', 'ionising surface-cell damage causing sunburn, skin cancer, and eye cataracts'],
        ['X-ray uses', 'medical bone imaging and airport security bag scanning'],
        ['Gamma ray uses and shielding', 'radiotherapy and medical sterilisation; shielded by thick lead and lead screens; film badges only record the dose']
      ],
      qs: [
        { q: 'Which three regions of the electromagnetic spectrum are ionising radiation capable of damaging DNA?', o: ['Radio waves, microwaves, and infrared', 'Infrared, visible light, and ultraviolet', 'Ultraviolet, X-rays, and gamma rays', 'Microwaves, X-rays, and gamma rays'], a: 2, e: 'Only the highest-frequency bands — UV, X-rays, and gamma rays — carry enough energy per wave to ionise atoms and mutate DNA.' },
        { q: "Why does a TV remote control use infrared rather than microwaves, and what is infrared's main hazard?", o: ['Infrared travels short line-of-sight without passing through walls; hazard is skin burns', 'Infrared passes through brick walls cleanly; hazard is DNA mutation', 'Infrared travels faster than microwaves in air; hazard is internal heating', 'Infrared is radioactive so reaches further; hazard is cataracts'], a: 0, e: 'Infrared is short-range line-of-sight so it does not interfere with neighbouring rooms, and intense IR causes skin burns (non-ionising).' }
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
