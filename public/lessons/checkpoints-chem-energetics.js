// Scene Checkpoints for Chemical Energetics (Ep 21 — Y11 IGCSE Science).
(function () {
  'use strict';
  var CP = {
      "cold": {
          "title": "Boba Cups & Bond Breakups",
          "words": [
              [
                  "Calorimetry equation",
                  "q = m × c × ΔT, using c = 4.2 J/g/°C"
              ],
              [
                  "BENDO / MEXO",
                  "Bond breaking is endothermic; bond making is exothermic"
              ],
              [
                  "Bond-energy ΔH",
                  "Sum of bonds broken minus sum of bonds made"
              ],
              [
                  "Biology energetics",
                  "Respiration is exothermic; photosynthesis is endothermic, absorbing light energy"
              ]
          ],
          "qs": [
              {
                  "q": "Which formula correctly calculates enthalpy change ΔH from bond energies?",
                  "o": [
                      "ΔH = Σ(bonds broken) − Σ(bonds made)",
                      "ΔH = Σ(bonds made) − Σ(bonds broken)",
                      "ΔH = Σ(bonds broken) + Σ(bonds made)",
                      "ΔH = Σ(bonds broken) ÷ Σ(bonds made)"
                  ],
                  "a": 0,
                  "e": "Breaking absorbs energy (+), making releases energy (−), so ΔH = Σ(broken) − Σ(made)."
              },
              {
                  "q": "Burning 1.0 g of ethanol heats 100 g of water in a can. Which mass must be substituted for m in q = mcΔT?",
                  "o": [
                      "1.0 g (mass of ethanol burned)",
                      "101.0 g (water plus fuel)",
                      "100 g (mass of water heated)",
                      "46 g (molar mass of ethanol)"
                  ],
                  "a": 2,
                  "e": "m in q = mcΔT is always the mass of water or solution changing temperature, never the fuel burned."
              }
          ]
      },
      "exoendo": {
          "title": "Exothermic, endothermic & ΔH signs",
          "words": [
              [
                  "Enthalpy change (ΔH)",
                  "Heat energy change at constant pressure: H(products) − H(reactants) in kJ mol⁻¹"
              ],
              [
                  "Exothermic (−ΔH)",
                  "Transfers energy to surroundings; temperature rises; products have lower energy"
              ],
              [
                  "Endothermic (+ΔH)",
                  "Absorbs energy from surroundings; temperature falls; products have higher energy"
              ],
              [
                  "Thermal decomposition",
                  "Endothermic breakdown (CaCO₃ → CaO + CO₂) needing continuous heating"
              ],
              [
                  "Experimental proof",
                  "Only temperature change of surroundings proves exothermic or endothermic energy flow"
              ]
          ],
          "qs": [
              {
                  "q": "Dissolving ammonium nitrate cools water from 21 °C to 14 °C. How is it classified and what is the sign of ΔH?",
                  "o": [
                      "Exothermic, ΔH negative (−)",
                      "Exothermic, ΔH positive (+)",
                      "Endothermic, ΔH negative (−)",
                      "Endothermic, ΔH positive (+)"
                  ],
                  "a": 3,
                  "e": "Temperature fell because the reaction absorbed energy from water: endothermic, ΔH is positive (+)."
              },
              {
                  "q": "Why do gas bubbles alone NOT prove whether a reaction is exothermic or endothermic?",
                  "o": [
                      "Gas bubbles only ever occur in endothermic reactions",
                      "Only temperature change proves heat flow; e.g. heating CaCO₃ gives CO₂ yet is endothermic",
                      "Exothermic reactions never produce any gases",
                      "Thermometers cannot measure reactions that make gases"
                  ],
                  "a": 1,
                  "e": "Bubbles, colour shifts, or precipitates never indicate energy direction; only temperature change proves exo/endo."
              }
          ]
      },
      "profiles": {
          "title": "Energy level diagrams, Ea & catalysts",
          "words": [
              [
                  "Activation energy (Ea)",
                  "Minimum collision energy to react; vertical height from reactants to peak"
              ],
              [
                  "ΔH arrow",
                  "Single-headed arrow from reactants to products: down (−) exo, up (+) endo"
              ],
              [
                  "Catalyst on profile",
                  "Provides alternative pathway with lower peak (lower Ea); leaves ΔH unchanged"
              ],
              [
                  "Heating effect",
                  "Raises kinetic energy so more collisions meet Ea; leaves Ea and ΔH unchanged"
              ],
              [
                  "Reversing a reaction",
                  "Flips the sign of ΔH while keeping the same numerical magnitude"
              ]
          ],
          "qs": [
              {
                  "q": "An energy level diagram has reactants at 80, peak at 200, and products at 120 kJ mol⁻¹. What are Ea and ΔH?",
                  "o": [
                      "Ea = 200 kJ mol⁻¹, ΔH = +40 kJ mol⁻¹",
                      "Ea = 120 kJ mol⁻¹, ΔH = −40 kJ mol⁻¹",
                      "Ea = 120 kJ mol⁻¹, ΔH = +40 kJ mol⁻¹",
                      "Ea = 80 kJ mol⁻¹, ΔH = +120 kJ mol⁻¹"
                  ],
                  "a": 2,
                  "e": "Both start from reactants: Ea = 200 − 80 = 120 kJ mol⁻¹; ΔH = 120 − 80 = +40 kJ mol⁻¹."
              },
              {
                  "q": "How does adding a catalyst change an energy level diagram?",
                  "o": [
                      "Lowers the peak (lower Ea), leaving reactant level, product level, and ΔH unchanged",
                      "Lowers both Ea and ΔH by equal amounts",
                      "Raises the reactants level to reach the peak faster",
                      "Removes the activation energy peak completely"
                  ],
                  "a": 0,
                  "e": "A catalyst offers an alternative pathway with lower Ea, without moving reactant or product levels (ΔH same)."
              }
          ]
      },
      "bonds": {
          "title": "BENDO, MEXO & bond energy maths",
          "words": [
              [
                  "Bond energy",
                  "Energy needed to break one mole of gaseous covalent bonds (always positive)"
              ],
              [
                  "Exothermic bond balance",
                  "More energy released making product bonds than absorbed breaking reactant bonds"
              ],
              [
                  "Coefficient bond count",
                  "Multiply bonds per molecule by equation coefficient: 2NH₃ has 6 N–H"
              ],
              [
                  "Average bond energies",
                  "Data-book values are averages across compounds, making calculated ΔH approximate"
              ]
          ],
          "qs": [
              {
                  "q": "Why is bond breaking ALWAYS endothermic?",
                  "o": [
                      "Breaking bonds releases stored chemical heat",
                      "Energy must be supplied to overcome electrostatic attractions holding bonded atoms together",
                      "Product molecules always have higher energy than reactants",
                      "Bond energy values in data books are negative"
                  ],
                  "a": 1,
                  "e": "BENDO: pulling bonded atoms apart requires energy input, so bond breaking is always endothermic."
              },
              {
                  "q": "For N₂ + 3H₂ → 2NH₃ (N≡N = 945, H–H = 436, N–H = 391 kJ mol⁻¹), calculate ΔH.",
                  "o": [
                      "+93 kJ mol⁻¹",
                      "+1,080 kJ mol⁻¹",
                      "−1,080 kJ mol⁻¹",
                      "−93 kJ mol⁻¹"
                  ],
                  "a": 3,
                  "e": "Broken = 945 + 3(436) = 2,253 kJ; made = 6(391) = 2,346 kJ; ΔH = 2,253 − 2,346 = −93 kJ mol⁻¹."
              }
          ]
      },
      "calorimetry": {
          "title": "Calorimetry: q = mcΔT & practicals",
          "words": [
              [
                  "Specific heat capacity (c)",
                  "Energy heating 1 g by 1 °C; for water c = 4.2 J/g/°C"
              ],
              [
                  "Polystyrene cup",
                  "Insulated calorimeter with lid; add both solution volumes (1 cm³ = 1 g)"
              ],
              [
                  "Cooling extrapolation",
                  "Extend cooling line back to mixing time to find true maximum ΔT"
              ],
              [
                  "Combustion error",
                  "Heat loss, soot, and evaporation make measured |ΔH| smaller than data book"
              ]
          ],
          "qs": [
              {
                  "q": "When mixing 50 cm³ HCl(aq) with 50 cm³ NaOH(aq) in a polystyrene cup, what value of m goes into q = mcΔT?",
                  "o": [
                      "100 g (combined solution volume, assuming 1 cm³ = 1 g)",
                      "50 g (only the acid volume)",
                      "4.2 g (specific heat capacity)",
                      "1.0 g (mass of salt formed)"
                  ],
                  "a": 0,
                  "e": "All 100 cm³ of mixed aqueous solution warms up, so m = 50 + 50 = 100 g."
              },
              {
                  "q": "Why is an experimentally measured spirit-burner combustion |ΔH| always smaller than the data-book value?",
                  "o": [
                      "Water has a specific heat capacity higher than 4.2 J/g/°C",
                      "Stirring adds extra heat energy to the water",
                      "Heat loss to surroundings/apparatus, incomplete combustion (soot), and fuel evaporation reduce measured heat",
                      "Copper cans absorb zero thermal energy"
                  ],
                  "a": 2,
                  "e": "Heat escaping to air and can (plus soot and evaporation) lowers ΔT, making measured |ΔH| smaller."
              }
          ]
      },
      "molar": {
          "title": "4-step molar enthalpy pipeline",
          "words": [
              [
                  "Steps 1 & 2",
                  "Compute q = mcΔT in joules, then divide by 1,000 for kilojoules"
              ],
              [
                  "Step 3: molar ΔH",
                  "Divide energy in kJ by moles of fuel or limiting reactant"
              ],
              [
                  "Step 4: sign rule",
                  "Attach negative (−) if temperature rose, positive (+) if temperature fell"
              ],
              [
                  "Fair fuel comparison",
                  "Keep water mass, start temperature, fuel mass, flame distance, and shield constant"
              ]
          ],
          "qs": [
              {
                  "q": "100 g of water warms by 18 °C (c = 4.2 J/g/°C). What is the energy transferred q in kJ?",
                  "o": [
                      "7,560 kJ",
                      "7.56 kJ",
                      "0.756 kJ",
                      "75.6 kJ"
                  ],
                  "a": 1,
                  "e": "q = 100 × 4.2 × 18 = 7,560 J; divide by 1,000 to convert J to kJ → 7.56 kJ."
              },
              {
                  "q": "Mixing 50 cm³ of 1.0 mol/dm³ HCl and 50 cm³ of 1.0 mol/dm³ NaOH gives ΔT = +6.8 °C (q = 2.856 kJ, n = 0.050 mol). Find ΔH.",
                  "o": [
                      "+57.1 kJ mol⁻¹",
                      "−28.6 kJ mol⁻¹",
                      "−57,100 kJ mol⁻¹",
                      "−57.1 kJ mol⁻¹"
                  ],
                  "a": 3,
                  "e": "2.856 kJ ÷ 0.050 mol = 57.1 kJ mol⁻¹; temperature rose so attach negative sign: −57.1 kJ mol⁻¹."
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
