// Scene Checkpoints for Stoichiometry & The Mole (Ep 19 — Y11 IGCSE Science).
(function () {
  'use strict';
  var CP = {
      "cold": {
          "title": "One Mole to Rule Them All",
          "words": [
              [
                  "Avogadro constant (Nₐ)",
                  "6.02 × 10²³ particles in exactly one mole of any substance"
              ],
              [
                  "Molar gas volume",
                  "24 dm³ occupied by one mole of any gas at r.t.p."
              ],
              [
                  "Volume unit conversion",
                  "Divide cm³ by 1,000 to convert to dm³ before n = c × V"
              ],
              [
                  "Conservation of mass",
                  "Limits pure, dry percentage yield to 100% or below"
              ]
          ],
          "qs": [
              {
                  "q": "What volume in dm³ equals 25 cm³ of solution from a pipette?",
                  "o": [
                      "2.5 dm³",
                      "0.025 dm³",
                      "0.25 dm³",
                      "25,000 dm³"
                  ],
                  "a": 1,
                  "e": "1 dm³ = 1,000 cm³, so 25 cm³ ÷ 1,000 = 0.025 dm³."
              },
              {
                  "q": "Why is a reported percentage yield of 115% for a pure, dry product impossible?",
                  "o": [
                      "Because molar gas volume is 24 dm³, not 22.4 dm³",
                      "Because coefficients must always be added into Mr",
                      "Because reactions always produce double the theoretical mass",
                      "Conservation of mass means actual yield cannot exceed theoretical yield from the reactants"
                  ],
                  "a": 3,
                  "e": "Atoms cannot be created, so pure dry actual yield can never exceed theoretical yield (% yield ≤ 100%)."
              }
          ]
      },
      "molehub": {
          "title": "Equations, Mr & the Mole Central Hub",
          "words": [
              [
                  "Balancing equations",
                  "Adjust coefficients in front of formulae; never alter subscripts inside formulae"
              ],
              [
                  "Net ionic equation",
                  "Cancels unchanged spectator ions to show only reacting species with state symbols"
              ],
              [
                  "Relative formula mass (Mr)",
                  "Sum of all Ar values in one formula unit; equals molar mass M"
              ],
              [
                  "Moles from mass",
                  "n = m ÷ M, where mass is grams and M is g/mol"
              ],
              [
                  "Percentage by mass",
                  "(number of atoms × Ar ÷ Mr) × 100%"
              ]
          ],
          "qs": [
              {
                  "q": "What is the relative formula mass (Mr) of aluminium sulfate, Al₂(SO₄)₃ (Ar: Al = 27, S = 32, O = 16)?",
                  "o": [
                      "150",
                      "294",
                      "342",
                      "318"
                  ],
                  "a": 2,
                  "e": "2×27 + 3×(32 + 4×16) = 54 + 3×96 = 54 + 288 = 342."
              },
              {
                  "q": "What is the percentage by mass of nitrogen in ammonium nitrate, NH₄NO₃ (Mr = 80, Ar: N = 14)?",
                  "o": [
                      "35.0%",
                      "17.5%",
                      "28.0%",
                      "50.0%"
                  ],
                  "a": 0,
                  "e": "NH₄NO₃ contains TWO nitrogen atoms (2 × 14 = 28): (28 ÷ 80) × 100 = 35.0%."
              }
          ]
      },
      "masses": {
          "title": "Reacting masses, limiting & % yield",
          "words": [
              [
                  "3-step mole bridge",
                  "Convert mass to moles, apply equation mole ratio, convert back to mass"
              ],
              [
                  "Limiting reactant",
                  "Reactant used up first; smallest value of moles divided by coefficient"
              ],
              [
                  "Percentage yield",
                  "(actual yield ÷ theoretical yield) × 100%; over 100% means a wet or impure product"
              ],
              [
                  "Percentage purity",
                  "(mass of pure substance ÷ total sample mass) × 100%"
              ],
              [
                  "Mr coefficient trap",
                  "Always use Mr of one formula unit; never multiply Mr by coefficients"
              ]
          ],
          "qs": [
              {
                  "q": "How do you correctly identify the limiting reactant from known amounts of two reactants?",
                  "o": [
                      "Choose whichever reactant has the smaller mass in grams",
                      "Choose whichever reactant has the larger Mr",
                      "Choose whichever reactant has the bigger balancing coefficient",
                      "Divide moles of each reactant by its balancing coefficient; the smallest value limits"
                  ],
                  "a": 3,
                  "e": "Always convert to moles and divide by the equation coefficient; the smallest ratio runs out first."
              },
              {
                  "q": "Heating 8.0 g CaCO₃ gives a theoretical yield of 4.48 g CaO, and 3.92 g is actually collected. What is the % yield?",
                  "o": [
                      "49.0%",
                      "87.5%",
                      "114.3%",
                      "56.0%"
                  ],
                  "a": 1,
                  "e": "% yield = (actual ÷ theoretical) × 100 = (3.92 ÷ 4.48) × 100 = 87.5%."
              }
          ]
      },
      "empirical": {
          "title": "Empirical, molecular & hydrated salts",
          "words": [
              [
                  "Empirical formula",
                  "Simplest whole-number ratio of atoms of each element in a compound"
              ],
              [
                  "Molecular formula",
                  "Actual number of atoms of each element in one molecule; empirical formula × (Mr ÷ EFM)"
              ],
              [
                  "Crucible lid method",
                  "Peek for oxygen, shut for MgO smoke, reheat to constant mass"
              ],
              [
                  "Water of crystallisation",
                  "Water locked in hydrated salt·xH₂O; driven off on heating leaving anhydrous salt"
              ]
          ],
          "qs": [
              {
                  "q": "A compound has empirical formula CH₂O (empirical formula mass = 30) and Mr = 180. What is its molecular formula?",
                  "o": [
                      "C₆H₁₂O₆",
                      "C₃H₆O₃",
                      "C₂H₄O₂",
                      "C₆H₆O₆"
                  ],
                  "a": 0,
                  "e": "Multiplier n = 180 ÷ 30 = 6, so CH₂O × 6 gives C₆H₁₂O₆ (glucose)."
              },
              {
                  "q": "Heating 6.25 g hydrated CuSO₄·xH₂O leaves 4.00 g anhydrous CuSO₄ (Mr = 159.5; H₂O Mr = 18). What is x?",
                  "o": [
                      "2",
                      "3",
                      "5",
                      "7"
                  ],
                  "a": 2,
                  "e": "Water lost = 2.25 g (0.125 mol); anhydrous CuSO₄ = 4.00 ÷ 159.5 = 0.0251 mol; 0.125 ÷ 0.0251 = 4.98, so x = 5."
              }
          ]
      },
      "gases": {
          "title": "Molar gas volume & 24 dm³ balloons",
          "words": [
              [
                  "r.t.p. conditions",
                  "Room temperature and pressure: 25 °C and 1 atm (101 kPa)"
              ],
              [
                  "Molar gas volume",
                  "24 dm³ (24,000 cm³) per mole for any gas at r.t.p."
              ],
              [
                  "Gas volume formula",
                  "V (dm³) = n × 24; or n = V (cm³) ÷ 24,000"
              ],
              [
                  "Avogadro’s law",
                  "Equal gas volumes at same T and P contain equal moles"
              ],
              [
                  "Liquid water trap",
                  "Ignore H₂O(l) when using gas-volume ratios at r.t.p."
              ]
          ],
          "qs": [
              {
                  "q": "What volume of CO₂ at r.t.p. forms when 10 g CaCO₃ (Mr = 100) decomposes via CaCO₃(s) → CaO(s) + CO₂(g)?",
                  "o": [
                      "0.24 dm³",
                      "2.4 dm³",
                      "24 dm³",
                      "240 dm³"
                  ],
                  "a": 1,
                  "e": "n(CaCO₃) = 10 ÷ 100 = 0.10 mol → 0.10 mol CO₂ × 24 dm³/mol = 2.4 dm³."
              },
              {
                  "q": "In CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l) at r.t.p., 50 cm³ CH₄ burns completely. What gas volumes react and form?",
                  "o": [
                      "50 cm³ O₂ used; 100 cm³ CO₂ formed",
                      "100 cm³ O₂ used; 100 cm³ CO₂ and 100 cm³ H₂O gas formed",
                      "25 cm³ O₂ used; 50 cm³ CO₂ formed",
                      "100 cm³ O₂ used; 50 cm³ CO₂ formed (H₂O is liquid)"
                  ],
                  "a": 3,
                  "e": "By Avogadro’s law, gas volume ratio CH₄ : O₂ : CO₂ = 1 : 2 : 1 (50 : 100 : 50 cm³); liquid water is excluded."
              }
          ]
      },
      "titration": {
          "title": "Concentration & titration burette maths",
          "words": [
              [
                  "Concentration (mol/dm³)",
                  "c = n ÷ V, with volume V always converted to dm³"
              ],
              [
                  "Concentration unit conversion",
                  "Multiply mol/dm³ by molar mass M to obtain g/dm³"
              ],
              [
                  "Equivalence point",
                  "Exact point in a titration where acid and alkali completely neutralise"
              ],
              [
                  "Concordant titres",
                  "Repeat titres within 0.20 cm³ of each other, averaged after discarding the rough titre"
              ],
              [
                  "Back-titration",
                  "Add excess acid to insoluble sample, titrate leftover acid, then subtract"
              ]
          ],
          "qs": [
              {
                  "q": "How many moles of NaOH are in 25 cm³ of 0.20 mol/dm³ NaOH(aq)?",
                  "o": [
                      "5.0 mol",
                      "0.050 mol",
                      "0.0050 mol",
                      "0.0080 mol"
                  ],
                  "a": 2,
                  "e": "Convert 25 cm³ ÷ 1,000 = 0.025 dm³; then n = c × V = 0.20 × 0.025 = 0.0050 mol."
              },
              {
                  "q": "20.0 cm³ of 0.100 mol/dm³ H₂SO₄ neutralises 25.0 cm³ NaOH (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O). Find c(NaOH).",
                  "o": [
                      "0.160 mol/dm³",
                      "0.080 mol/dm³",
                      "0.040 mol/dm³",
                      "0.320 mol/dm³"
                  ],
                  "a": 0,
                  "e": "n(H₂SO₄) = 0.00200 mol → ×2 = 0.00400 mol NaOH → ÷ 0.0250 dm³ = 0.160 mol/dm³."
              }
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
