/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Measure From the Normal!',
      words: [
        ['Normal', 'imaginary dashed line perpendicular at ninety degrees to a reflecting or refracting surface'],
        ['Wave transfer', 'waves transfer energy and information without transferring matter'],
        ['Refraction frequency rule', 'frequency never changes when light enters glass; only speed and wavelength change'],
        ['Endoscope', 'medical instrument using total internal reflection in optical fibres to carry light']
      ],
      qs: [
        { q: 'What do all waves transfer from one place to another?', o: ['Matter and particles of the medium', 'Energy and information without transferring matter', 'Only electrical charge through solids', 'Mass from the source to the observer'], a: 1, e: 'Particles of the medium oscillate in place; only energy and information travel outward.' },
        { q: 'A light ray strikes a plane mirror at 35° to the mirror surface. What is its angle of incidence?', o: ['35°', '55°', '70°', '90°'], a: 1, e: 'Angles are always measured from the 90° normal, so i = 90° − 35° = 55°.' }
      ]
    },
    waves: {
      title: 'Waves, equations & the Doppler effect',
      words: [
        ['Transverse wave', 'oscillation perpendicular to energy transfer, such as light, water ripples and S-waves'],
        ['Longitudinal wave', 'oscillation parallel to energy transfer, such as sound with compressions and rarefactions'],
        ['Wavelength', 'distance between two successive in-phase points, crest to next crest, in metres'],
        ['Amplitude', 'maximum displacement from rest equilibrium to crest, never peak to trough'],
        ['Wave equation', 'wave speed equals frequency times wavelength, and period equals one over frequency'],
        ['Doppler effect', 'shift in observed wavelength and frequency when a source moves relative to the observer; wave speed stays constant']
      ],
      qs: [
        { q: 'Which wave is longitudinal and travels by compressions and rarefactions?', o: ['Visible light in air', 'Water surface ripples', 'Sound waves in air', 'Waves along a guitar string'], a: 2, e: 'Sound in air is longitudinal, with air molecules oscillating parallel to the direction of travel.' },
        { q: 'Sound travels at 340 m/s and has a period of 0.0025 s. What is its wavelength?', o: ['0.85 m', '1.18 m', '400 m', '850 m'], a: 0, e: 'First f = 1 ÷ 0.0025 = 400 Hz; then λ = v ÷ f = 340 ÷ 400 = 0.85 m.' }
      ]
    },
    reflect: {
      title: 'Reflection & plane mirror images',
      words: [
        ['Law of reflection', 'angle of incidence equals angle of reflection, both measured from the normal'],
        ['Virtual image', 'image where rays only appear to diverge from; cannot form on a screen'],
        ['Lateral inversion', 'left and right appear swapped in a plane mirror image'],
        ['Plane mirror image', 'virtual, upright, same size, laterally inverted and equal distance behind the mirror']
      ],
      qs: [
        { q: 'Which list correctly describes the image formed in a flat plane mirror?', o: ['Real, inverted, magnified, behind the mirror', 'Virtual, upright, same size, laterally inverted', 'Virtual, inverted, diminished, in front of the mirror', 'Real, upright, same size, laterally inverted'], a: 1, e: 'A plane mirror always produces a virtual, upright, same-size, laterally inverted image at equal distance behind the mirror.' },
        { q: 'How do you locate the virtual image in a plane mirror ray diagram?', o: ['Draw one ray straight through the mirror glass', 'Extend two reflected rays behind the mirror with dashed lines until they cross', 'Measure 45 degrees from the mirror surface', 'Project the reflected rays onto a white screen behind the mirror'], a: 1, e: 'Reflect two rays using i = r, then extend both reflected rays backward as dashed lines to their intersection.' }
      ]
    },
    refract: {
      title: "Refraction, Snell's law & glass practical",
      words: [
        ['Refraction', 'change in wave speed and direction on crossing into a different medium'],
        ['Refractive index', 'dimensionless ratio n equals sine i divided by sine r, or c over v'],
        ['Constant frequency', 'entering denser glass reduces speed and wavelength while frequency stays unchanged'],
        ['Apparent depth', 'submerged objects look shallower because exiting rays bend away from the normal'],
        ['Snell practical gradient', 'plotting sine i against sine r gives a straight line with gradient n']
      ],
      qs: [
        { q: 'When red light enters glass (n = 1.5) from air, what happens to its speed, wavelength and frequency?', o: ['Speed, wavelength and frequency all decrease', 'Speed and wavelength decrease while frequency stays constant', 'Speed increases while frequency and wavelength decrease', 'Frequency decreases while wavelength stays constant'], a: 1, e: 'Frequency is fixed by the source and never changes in refraction; slowing down reduces wavelength (v = fλ).' },
        { q: 'A ray in air strikes glass at i = 40° and refracts to r = 25°. What is the refractive index n?', o: ['0.66', '1.33', '1.52', '1.60'], a: 2, e: 'Using degrees mode: n = sin 40° ÷ sin 25° = 0.6428 ÷ 0.4226 = 1.52 (no unit).' }
      ]
    },
    tir: {
      title: 'Critical angle, TIR & optical fibres',
      words: [
        ['Critical angle', 'incidence angle in denser medium where refracted ray grazes boundary at ninety degrees'],
        ['Total internal reflection', 'complete reflection inside denser medium when angle of incidence exceeds critical angle'],
        ['Critical angle formula', 'sine c equals one divided by n, or n equals one over sine c'],
        ['Optical fibre cladding', 'lower refractive index outer glass layer ensuring TIR and preventing surface scratches'],
        ['Reflecting prism', 'forty-five degree glass prism turning light by ninety or one hundred eighty degrees']
      ],
      qs: [
        { q: 'What TWO conditions are required for total internal reflection (TIR) to occur?', o: ['Light goes air to glass and i is less than c', 'Light goes denser to less dense medium and i is greater than c', 'Light strikes along the normal at 0 degrees in any medium', 'Light reflects off tiny silvered mirrors inside the glass'], a: 1, e: 'TIR requires light travelling from a more optically dense to a less dense medium AND angle of incidence i > c.' },
        { q: 'Glass has refractive index n = 1.5 (critical angle 41.8°). What happens to a ray inside glass hitting air at 50°?', o: ['It bends towards the normal into air', 'It grazes exactly along the surface at 90°', 'Total internal reflection occurs because 50° exceeds 41.8°', 'Half refracts and half stops at the boundary'], a: 2, e: 'Light travels glass to air and 50° > 41.8°, so 100% total internal reflection occurs.' }
      ]
    },
    spread: {
      title: 'Diffraction, prism dispersion & lenses',
      words: [
        ['Diffraction', 'spreading of waves through a gap or round an obstacle with unchanged wavelength'],
        ['Maximum diffraction', 'strongest spreading when gap width is roughly equal to the wavelength'],
        ['Dispersion', 'splitting white light into a spectrum because glass refracts violet most, red least'],
        ['Converging lens', 'convex lens focusing parallel rays to principal focus F at focal length f'],
        ['Magnification', 'dimensionless ratio of image height to object height, or image to object distance']
      ],
      qs: [
        { q: 'When white light passes through a glass prism, which visible colour is refracted (deviated) the most?', o: ['Red', 'Yellow', 'Green', 'Violet'], a: 3, e: 'Violet has the shortest visible wavelength and highest refractive index in glass, so it bends the most.' },
        { q: 'Extension (beyond 4PH1): an object 2.0 cm tall is 30 cm from a converging lens and forms a real image 15 cm away. What is the image height?', o: ['0.5 cm', '1.0 cm', '2.0 cm', '4.0 cm'], a: 1, e: 'Magnification = 15 ÷ 30 = 0.5, so image height = 0.5 × 2.0 cm = 1.0 cm.' }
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
