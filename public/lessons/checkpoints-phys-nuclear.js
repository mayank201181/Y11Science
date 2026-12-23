/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Half-Life, Full Meltdown!',
      words: [
        ['Irradiation', 'exposure to external radiation; kills microbes and never makes objects radioactive'],
        ['Proton number Z', 'number of protons in the nucleus; defines which element an atom is'],
        ['Nucleon number A', 'total number of protons and neutrons in the nucleus'],
        ['Isotopes', 'atoms of the same element with different numbers of neutrons']
      ],
      qs: [
        { q: 'Why are gamma-sterilised strawberries completely safe to eat immediately?', o: ['Gamma rays have zero energy to harm living cells', 'Irradiation kills microbes without leaving any radioactive atoms behind', 'Strawberries absorb gamma rays and convert them into neutrons', 'Gamma radiation is completely stopped by strawberry skin'], a: 1, e: 'External gamma exposure is irradiation: it kills microbes without making the food radioactive.' },
        { q: 'Which quantity defines which chemical element an atom belongs to?', o: ['Nucleon number A', 'Neutron number N', 'Proton number Z', 'Half-life t½'], a: 2, e: 'Proton number Z counts protons in the nucleus and uniquely identifies the element.' }
      ]
    },
    nucleus: {
      title: 'Nuclear model, nuclides & isotopes',
      words: [
        ['Rutherford scattering', 'most alphas pass through empty space; 1 in 8,000 bounce off a tiny positive nucleus'],
        ['Nuclear scale', 'nucleus is about 10,000 times smaller than the whole atom'],
        ['Neutron number', 'nucleon number A minus proton number Z'],
        ['Isotopes', 'same proton number and identical chemistry, different neutron number and stability']
      ],
      qs: [
        { q: 'Beyond 4PH1: in the Geiger–Marsden gold-foil experiment, what did the rare back-scatter of alpha particles prove?', o: ['Electrons sit inside the nucleus and repel alpha particles', 'Positive charge is spread evenly throughout the whole atom', 'Almost all mass and all positive charge sit in a tiny, dense central nucleus', 'Gold atoms contain no empty space between particles'], a: 2, e: 'Only a tiny, dense, positively charged nucleus can exert enough repulsive Coulomb force to bounce positive alpha particles straight back.' },
        { q: 'How many neutrons are inside a nucleus of uranium-235 (proton number 92)?', o: ['92', '143', '146', '235'], a: 1, e: 'Neutron number N = A − Z = 235 − 92 = 143 neutrons.' }
      ]
    },
    radiation: {
      title: 'Alpha, beta, gamma & decay equations',
      words: [
        ['Alpha particle', 'helium nucleus, 2 protons and 2 neutrons, charge +2, most ionising, stopped by paper'],
        ['Beta-minus particle', 'fast electron emitted from the nucleus when a neutron becomes a proton, stopped by aluminium'],
        ['Gamma radiation', 'uncharged electromagnetic wave, least ionising, reduced by thick lead or concrete'],
        ['Alpha decay rule', 'nucleon number A decreases by 4 and proton number Z decreases by 2'],
        ['Beta-minus decay rule', 'nucleon number A stays unchanged and proton number Z increases by 1'],
        ['Becquerel (Bq)', 'unit of activity; one becquerel equals one nuclear decay per second']
      ],
      qs: [
        { q: 'Where does a beta-minus particle come from during radioactive decay?', o: ['It is knocked out of an outer electron shell', 'It is created in the nucleus when a neutron turns into a proton', 'It is absorbed from background radiation and re-emitted', 'It breaks away from a helium-4 alpha particle'], a: 1, e: 'Beta-minus particles are fast electrons created inside the nucleus when a neutron converts into a proton plus an electron.' },
        { q: 'Carbon-14 (A = 14, Z = 6) undergoes beta-minus decay. What are A and Z of the daughter nucleus?', o: ['A = 14, Z = 5 (boron-14)', 'A = 10, Z = 4 (beryllium-10)', 'A = 14, Z = 7 (nitrogen-14)', 'A = 13, Z = 7 (nitrogen-13)'], a: 2, e: 'In beta-minus decay A stays 14 and Z increases by 1 (6 = 7 + (−1)), giving nitrogen-14.' }
      ]
    },
    halflife: {
      title: 'Background radiation & half-life curves',
      words: [
        ['Background radiation', 'ever-present low-level radiation, mostly natural with radon gas the largest source'],
        ['Half-life', 'average time for half the unstable nuclei or activity to decay'],
        ['Corrected count rate', 'measured count rate minus background count rate, giving counts from source alone'],
        ['Carbon-14 dating', 'uses carbon-14 half-life of about 5,730 years to date organic remains']
      ],
      qs: [
        { q: 'Which natural source is typically the largest single contributor to background radiation?', o: ['Nuclear power station waste', 'Medical X-rays', 'Radon gas seeping from rocks and soil', 'Potassium-40 in food'], a: 2, e: 'Radon gas from uranium-bearing rocks and soil accounts for roughly half of average background radiation.' },
        { q: 'A source gives a measured count rate of 1,640 counts/min with background 40 counts/min and half-life 5 min. What is the measured count rate after 15 min?', o: ['200 counts/min', '205 counts/min', '240 counts/min', '440 counts/min'], a: 2, e: 'Subtract background first: 1,640 − 40 = 1,600. After 3 half-lives: 1,600 → 800 → 400 → 200. Add background back: 200 + 40 = 240 counts/min.' }
      ]
    },
    safety: {
      title: 'Irradiation, contamination, uses & safety',
      words: [
        ['Irradiation', 'exposure to external radiation; stops when shielded and does not make objects radioactive'],
        ['Contamination', 'unwanted radioactive atoms on or inside an object, continuing to emit radiation'],
        ['Medical tracer', 'gamma emitter with a short half-life so it escapes the body and minimises dose'],
        ['Smoke detector source', 'americium-241 alpha emitter; ionises air gap and is stopped safely by casing'],
        ['Foil thickness gauge', 'beta emitter with long half-life; partly absorbed so count varies with sheet thickness']
      ],
      qs: [
        { q: 'Why is an alpha source far more dangerous inside the body than outside the body?', o: ['Alpha particles speed up once inside blood vessels', 'Outside the body dead skin stops alpha, whereas inside it intensely ionises living cells', 'Alpha turns into gamma rays when swallowed', 'Alpha has the longest penetrating range inside human tissue'], a: 1, e: 'Dead skin stops alpha outside, but internal alpha contamination deposits intense ionising energy directly into soft tissue and DNA.' },
        { q: 'Which radiation type and half-life are best for an injected medical tracer?', o: ['Alpha emitter with a 1,000-year half-life', 'Beta emitter with a 50-year half-life', 'Gamma emitter with a short half-life of a few hours', 'Alpha emitter with a 6-hour half-life'], a: 2, e: 'Gamma escapes the body to a gamma camera with low ionisation, and a short half-life (like Tc-99m, 6 h) minimises patient dose.' }
      ]
    },
    fissionfusion: {
      title: 'Nuclear fission, reactors & star fusion',
      words: [
        ['Nuclear fission', 'heavy nucleus like U-235 absorbs a slow neutron and splits, releasing 2 to 3 neutrons'],
        ['Moderator', 'graphite or water in a reactor that slows fast neutrons so U-235 absorbs them'],
        ['Control rods', 'boron or cadmium rods that absorb surplus neutrons to steady or stop the reaction'],
        ['Nuclear fusion', 'joining two light nuclei into a heavier nucleus in stars at extreme temperature and pressure'],
        ['Mass-energy release', 'products have less total mass; lost mass becomes energy via E equals mc squared']
      ],
      qs: [
        { q: 'In a nuclear fission reactor, what are the distinct roles of the moderator and the control rods?', o: ['Moderator absorbs neutrons; control rods slow neutrons down', 'Moderator slows fast neutrons; control rods absorb surplus neutrons', 'Both moderator and control rods boil water directly into steam', 'Moderator splits uranium; control rods reflect gamma rays back'], a: 1, e: 'Graphite or water moderator acts like a speed bump slowing neutrons, while boron control rods act like a sponge absorbing surplus neutrons.' },
        { q: 'Why does nuclear fusion in stars require temperatures above ten million kelvin and high pressure?', o: ['Cold hydrogen nuclei cannot absorb slow neutrons', 'High temperature and pressure overcome electrostatic repulsion between positive nuclei so they collide and fuse', 'Fusion only happens when uranium-235 melts into plasma', 'High temperature removes all protons from hydrogen atoms'], a: 1, e: 'Positively charged hydrogen nuclei repel strongly; extreme temperature gives huge kinetic energy to overcome repulsion and high pressure increases collisions.' }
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
