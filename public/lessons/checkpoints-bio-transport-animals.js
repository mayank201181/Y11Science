/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Double Pumps & Biconcave Donuts',
      words: [
        ['Arteries vs veins', 'arteries carry blood away from heart; pulmonary artery carries deoxygenated blood'],
        ['Capillary wall', 'one cell thick for short diffusion distance between blood and tissues'],
        ['Phagocytes vs lymphocytes', 'phagocytes engulf pathogens; lymphocytes produce specific antibodies'],
        ['Passive heart valves', 'opened and shut purely by blood pressure differences, never muscles'],
        ['Cardiac output', 'heart rate multiplied by stroke volume, the volume per beat (beyond 4BI1)']
      ],
      qs: [
        { q: 'Which blood vessel carries oxygenated blood from the lungs back to the heart?', o: ['Pulmonary artery', 'Pulmonary vein', 'Vena cava', 'Coronary vein'], a: 1, e: 'Veins visit the heart; the pulmonary vein brings freshly oxygenated blood back from the lungs.' },
        { q: 'What is wrong with claiming that tiny muscles snap heart valves shut?', o: ['Heart valves stay open permanently during exercise', 'Valves are found only in arteries, not the heart', 'Smooth muscles only close semilunar valves, not AV valves', 'Heart valves are completely passive flaps operated solely by blood pressure differences'], a: 3, e: 'Heart valves contain no muscles to shut them; higher pressure behind or in front opens or closes them passively.' }
      ]
    },
    doubleloop: {
      title: 'Double circulation & 4-chamber heart',
      words: [
        ['Double circulation', 'blood enters heart twice per circuit via pulmonary and systemic loops'],
        ['Septum', 'muscular wall separating right deoxygenated side from left oxygenated side'],
        ['Left ventricle wall', 'three times thicker than right to generate high systemic blood pressure'],
        ['Heart diagram mirror rule', 'viewer’s left shows heart’s right side; viewer’s right shows heart’s left'],
        ['Coronary arteries', 'branch off aorta to supply heart muscle with oxygenated blood and glucose']
      ],
      qs: [
        { q: 'What is the main advantage of a mammalian double circulatory system over a fish’s single circulation?', o: ['The left ventricle re-pressurises oxygenated blood after the lungs for fast delivery to body organs', 'Blood passes through the heart only once so pressure stays low everywhere', 'Oxygenated and deoxygenated blood mix evenly inside the septum', 'The lungs receive higher blood pressure than the body muscles'], a: 0, e: 'Passing through lung capillaries drops pressure; returning to the heart lets the left ventricle re-pressurise blood for the body.' },
        { q: 'Why is the muscular wall of the left ventricle much thicker than the right ventricle wall?', o: ['The left ventricle holds three times more blood volume per beat', 'The left ventricle must pump blood against gravity only when standing', 'It must generate higher pressure to pump blood around the long, high-resistance systemic circuit', 'It receives blood directly from the vena cava under high pressure'], a: 2, e: 'Both ventricles pump the same stroke volume; the thicker left wall generates higher pressure for the long systemic loop.' }
      ]
    },
    cardiac: {
      title: 'Cardiac cycle, valves & SAN pacemaker',
      words: [
        ['Cardiac cycle', 'one heartbeat lasting 60 divided by heart rate: diastole, atrial and ventricular systole'],
        ['Atrioventricular (AV) valves', 'tricuspid and bicuspid valves shut during ventricular systole, preventing backflow to atria'],
        ['Semilunar valves', 'close when ventricles relax, preventing backflow from aorta and pulmonary artery'],
        ['Lub-dub heart sounds', 'lub is AV valves shutting; dub is semilunar valves shutting'],
        ['Sino-atrial node (SAN)', 'natural pacemaker in right atrium wall sending electrical impulses to start beats (beyond 4BI1)']
      ],
      qs: [
        { q: 'Where is the heart’s natural pacemaker (the sino-atrial node, SAN) located?', o: ['In the thick wall of the left ventricle', 'Inside the septum between ventricles', 'At the entrance of the pulmonary vein', 'In the wall of the right atrium'], a: 3, e: 'The SAN sits in the right atrium wall and initiates each beat with an electrical impulse. (Beyond 4BI1.)' },
        { q: 'A trained athlete has a resting heart rate of 48 beats per minute. How long does one complete cardiac cycle last?', o: ['0.80 s', '1.25 s', '0.48 s', '2.08 s'], a: 1, e: 'Cycle duration = 60 ÷ heart rate = 60 ÷ 48 = 1.25 s (1.3 s to 2 s.f.).' }
      ]
    },
    vessels: {
      title: 'Arteries, veins, capillaries & fluid',
      words: [
        ['Arteries', 'thick muscular elastic walls, narrow lumen, no valves; recoil smooths high-pressure surges'],
        ['Veins', 'thin walls, wide lumen, pocket valves preventing backflow of low-pressure blood'],
        ['Capillaries', 'one-cell-thick permeable walls and tiny lumen forcing red blood cells single-file'],
        ['Organ vessel sequence', 'artery to arteriole to capillary to venule to vein'],
        ['Tissue fluid', 'formed by pressure filtration at arterial capillary end; bathes cells for diffusion (beyond 4BI1)'],
        ['Lymph vessels', 'drain excess tissue fluid back to blood, preventing swelling, oedema (beyond 4BI1)']
      ],
      qs: [
        { q: 'Which features best match a vein carrying low-pressure blood back to the heart?', o: ['Thick elastic wall, narrow lumen, no valves', 'One-cell-thick wall, tiny lumen, high pressure', 'Thin wall, wide lumen, pocket valves present', 'Thick muscular wall, wide lumen, no valves'], a: 2, e: 'Veins carry low-pressure blood, so they have thin walls, wide lumens for low resistance, and pocket valves preventing backflow.' },
        { q: 'At the venous end of a capillary, why does most water return from tissue fluid into the blood?', o: ['Remaining plasma proteins lower blood water potential, drawing water back by osmosis', 'Ventricular systole directly sucks fluid through pocket valves', 'Red blood cells actively pump water using haemoglobin', 'Arterial pressure rises higher at the venous end than the arterial end'], a: 0, e: 'Large plasma proteins stay inside capillaries, keeping blood water potential lower so water returns by osmosis once pressure drops. (Beyond 4BI1.)' }
      ]
    },
    blood: {
      title: 'Four blood components & clotting',
      words: [
        ['Blood plasma', 'pale-yellow liquid transporting glucose, amino acids, hormones, urea, heat and hydrogencarbonate ions'],
        ['Red blood cells', 'no nucleus and biconcave disc shape packed with oxygen-binding haemoglobin'],
        ['Oxyhaemoglobin', 'reversibly binds oxygen in high-oxygen lungs and unloads it in respiring tissues'],
        ['Phagocytes vs lymphocytes', 'phagocytes engulf and digest pathogens; lymphocytes make specific antibodies and memory cells'],
        ['Blood clotting', 'platelets trigger soluble fibrinogen to insoluble fibrin mesh trapping cells to seal cuts']
      ],
      qs: [
        { q: 'How is most carbon dioxide transported in human blood?', o: ['Bound inside platelets as fibrin threads', 'Dissolved in blood plasma as hydrogencarbonate ions (HCO₃⁻)', 'Converted into urea inside red blood cells', 'Bound to antibodies released by lymphocytes'], a: 1, e: 'Most CO₂ travels dissolved in blood plasma as hydrogencarbonate ions (HCO₃⁻).' },
        { q: 'During blood clotting at a skin cut, which protein conversion forms the mesh that traps red blood cells?', o: ['Insoluble fibrin turns into soluble fibrinogen', 'Oxyhaemoglobin converts into insoluble collagen', 'Antibodies hydrolyse platelets into plasma', 'Soluble fibrinogen converts into insoluble fibrin threads'], a: 3, e: 'Platelets and clotting factors (with Ca²⁺) convert soluble fibrinogen into an insoluble fibrin mesh.' }
      ]
    },
    chd: {
      title: 'CHD, exercise & cardiac-output maths',
      words: [
        ['Coronary heart disease (CHD)', 'fatty atherosclerotic plaques narrow coronary arteries, cutting oxygen supply to heart muscle'],
        ['Angina vs heart attack', 'narrowing causes exertion chest pain; clot blockage kills oxygen-starved heart muscle'],
        ['CHD risk factors', 'saturated fat diet, smoking, lack of exercise, stress and genetics'],
        ['Prevention vs treatment', 'diet, exercise and statins prevent CHD; stents and bypass surgery treat blockages (beyond 4BI1)'],
        ['Exercise heart control', 'rising carbon dioxide alerts chemoreceptors and medulla to speed the heart (SAN: beyond 4BI1); adrenaline also acts'],
        ['Cardiac output', 'heart rate times stroke volume; divide cubic centimetres by 1,000 for cubic decimetres (beyond 4BI1)']
      ],
      qs: [
        { q: 'Which option correctly lists two medical TREATMENTS for already-narrowed coronary arteries rather than preventative measures?', o: ['Stents and coronary bypass surgery', 'Stopping smoking and eating less saturated fat', 'Regular aerobic exercise and stress reduction', 'Taking statins before any narrowing occurs and eating more fibre'], a: 0, e: 'Stents prop narrowed arteries open and bypass surgery grafts a vessel around a blockage; lifestyle changes and statins prevent CHD. (Treatments are beyond 4BI1.)' },
        { q: 'An athlete rests at 50 bpm with a stroke volume of 100 cm³. What is their cardiac output in dm³ per min?', o: ['0.5 dm³ per min', '500 dm³ per min', '5.0 dm³ per min', '50 dm³ per min'], a: 2, e: 'CO = 50 × 100 = 5,000 cm³ per min; divide by 1,000 to convert to 5.0 dm³ per min. (Cardiac output is beyond 4BI1.)' }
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
