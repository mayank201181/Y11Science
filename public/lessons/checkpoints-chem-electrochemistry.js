// Scene Checkpoints for Electrochemistry (Ep 20 — Y11 IGCSE Science).
(function () {
  'use strict';
  var CP = {
      "cold": {
          "title": "PANIC at the Electrodes",
          "words": [
              [
                  "Charge carriers",
                  "Electrons move in wires and electrodes; mobile ions move inside electrolyte"
              ],
              [
                  "PANIC mnemonic",
                  "Positive is Anode; Negative is Cathode in an electrolysis cell"
              ],
              [
                  "OIL RIG mnemonic",
                  "Oxidation Is Loss of electrons; Reduction Is Gain of electrons"
              ],
              [
                  "Molten or aqueous",
                  "Ionic compounds conduct only when ions are freed from fixed lattice"
              ]
          ],
          "qs": [
              {
                  "q": "What carries electrical charge through a molten or aqueous electrolyte during electrolysis?",
                  "o": [
                      "Free electrons swimming between electrodes",
                      "Neutral water molecules",
                      "Mobile positive and negative ions",
                      "Atoms vibrating in place"
                  ],
                  "a": 2,
                  "e": "Electrons move ONLY in external wires and electrodes; mobile ions carry charge through the liquid."
              },
              {
                  "q": "Using PANIC and OIL RIG, which electrode is negative and what happens there?",
                  "o": [
                      "The cathode is negative, where cations gain electrons (reduction)",
                      "The anode is negative, where anions gain electrons (reduction)",
                      "The cathode is negative, where cations lose electrons (oxidation)",
                      "The anode is negative, where cations lose electrons (oxidation)"
                  ],
                  "a": 0,
                  "e": "PANIC: Negative is Cathode; OIL RIG: cations gain electrons there (Reduction Is Gain)."
              }
          ]
      },
      "basics": {
          "title": "Electrolysis, PANIC & OIL RIG",
          "words": [
              [
                  "Electrolysis",
                  "Decomposition of a molten or aqueous ionic compound using direct current"
              ],
              [
                  "Electrolyte",
                  "Molten or dissolved ionic compound containing free-moving ions"
              ],
              [
                  "Cathode (−) reduction",
                  "Negative electrode attracting cations that gain electrons (written on left)"
              ],
              [
                  "Anode (+) oxidation",
                  "Positive electrode attracting anions that lose electrons (written on right)"
              ],
              [
                  "Inert electrodes",
                  "Carbon (graphite) or platinum rods conducting without reacting with electrolyte"
              ]
          ],
          "qs": [
              {
                  "q": "Why can solid sodium chloride NOT be electrolysed until it is melted or dissolved in water?",
                  "o": [
                      "Solid sodium chloride contains no ions at all",
                      "Its ions are fixed in the lattice and cannot move to carry charge",
                      "Its electrons are locked in covalent bonds",
                      "Direct current only works on neutral liquids"
                  ],
                  "a": 1,
                  "e": "Solid salt DOES contain ions, but they are fixed in position until melting or dissolving frees them."
              },
              {
                  "q": "During electrolysis, which electrode do anions migrate towards, and what happens when they discharge?",
                  "o": [
                      "Negative cathode, where they gain electrons and are reduced",
                      "Negative cathode, where they lose electrons and are oxidised",
                      "Positive anode, where they gain electrons and are reduced",
                      "Positive anode, where they lose electrons and are oxidised"
                  ],
                  "a": 3,
                  "e": "Opposite charges attract: negative anions move to the positive anode, losing electrons (oxidation)."
              }
          ]
      },
      "molten": {
          "title": "Molten electrolysis & aluminium",
          "words": [
              [
                  "Molten PbBr₂ products",
                  "Silvery liquid lead at cathode; brown Br₂ vapour at anode"
              ],
              [
                  "Diatomic halogen rule",
                  "Write 2Br⁻ → Br₂ + 2e⁻ or 2Cl⁻ → Cl₂ + 2e⁻"
              ],
              [
                  "Cryolite (Na₃AlF₆)",
                  "Molten solvent lowering Al₂O₃ temperature from ~2050 °C to ~950 °C (beyond 4CH1)"
              ],
              [
                  "Aluminium half-equations",
                  "Cathode Al³⁺ + 3e⁻ → Al; anode 2O²⁻ → O₂ + 4e⁻"
              ],
              [
                  "Carbon anode wear",
                  "Hot oxygen burns carbon blocks away (C + O₂ → CO₂)"
              ]
          ],
          "qs": [
              {
                  "q": "Beyond 4CH1: why is purified aluminium oxide (Al₂O₃) dissolved in molten cryolite before electrolysis?",
                  "o": [
                      "To stop aluminium from melting inside the tank",
                      "To prevent oxygen gas from forming at the anode",
                      "To lower the operating temperature from ~2050 °C to ~950 °C, saving energy",
                      "To make aluminium less reactive than carbon"
                  ],
                  "a": 2,
                  "e": "Pure Al₂O₃ melts at ~2050 °C; dissolving it in cryolite lowers operating temperature to ~950 °C."
              },
              {
                  "q": "Combining Al³⁺ + 3e⁻ → Al and 2O²⁻ → O₂ + 4e⁻ gives which balanced overall ionic equation?",
                  "o": [
                      "4Al³⁺ + 6O²⁻ → 4Al + 3O₂",
                      "2Al³⁺ + 3O²⁻ → 2Al + O₂",
                      "Al³⁺ + 2O²⁻ → Al + O₂",
                      "4Al³⁺ + 3O²⁻ → 4Al + 3O₂"
                  ],
                  "a": 0,
                  "e": "Multiply cathode by 4 and anode by 3 so 12e⁻ cancel: 4Al³⁺ + 6O²⁻ → 4Al + 3O₂."
              }
          ]
      },
      "aqueous": {
          "title": "Aqueous selectivity & brine",
          "words": [
              [
                  "Selective discharge",
                  "Rule deciding which competing aqueous ion discharges at each electrode"
              ],
              [
                  "Cathode rule",
                  "Metals below H deposit; well above H gives H₂ (2H⁺ + 2e⁻ → H₂)"
              ],
              [
                  "Inert anode rule",
                  "A halide gives the halogen; no halide (or a very dilute one) gives O₂"
              ],
              [
                  "Chlor-alkali brine trio",
                  "Concentrated NaCl(aq) yields H₂ at cathode, Cl₂ at anode, NaOH(aq) left"
              ],
              [
                  "Electrode gas tests",
                  "H₂ pops lit splint; O₂ relights glowing splint; Cl₂ bleaches damp litmus"
              ]
          ],
          "qs": [
              {
                  "q": "What are the three products from electrolysing concentrated aqueous NaCl (brine) with carbon electrodes?",
                  "o": [
                      "Sodium metal at cathode, oxygen at anode, HCl left in solution",
                      "Sodium metal at cathode, chlorine at anode, water left in solution",
                      "Hydrogen at cathode, oxygen at anode, NaCl left in solution",
                      "Hydrogen at cathode, chlorine at anode, NaOH(aq) left in solution"
                  ],
                  "a": 3,
                  "e": "Na is above H so H₂ forms at cathode; concentrated Cl⁻ gives Cl₂ at anode; Na⁺ and OH⁻ remain as NaOH(aq)."
              },
              {
                  "q": "Beyond 4CH1: why does very dilute NaCl(aq) give oxygen at an inert anode instead of chlorine?",
                  "o": [
                      "Very dilute NaCl contains no chloride ions at all",
                      "OH⁻ is easier to oxidise, so it is preferentially discharged when [Cl⁻] is low",
                      "Water reacts with chlorine before bubbles can escape",
                      "Sodium ions block chloride ions from moving"
                  ],
                  "a": 1,
                  "e": "OH⁻ is easier to oxidise than Cl⁻, but it only wins when Cl⁻ is very dilute: ordinary NaCl(aq) gives Cl₂."
              }
          ]
      },
      "equations": {
          "title": "CuSO₄ electrodes & half-equations",
          "words": [
              [
                  "CuSO₄ (inert carbon)",
                  "Pink-brown copper at cathode, O₂ at anode; blue colour fades"
              ],
              [
                  "CuSO₄ (active copper)",
                  "Cathode grows copper, anode dissolves (Cu → Cu²⁺ + 2e⁻); blue stays constant (beyond 4CH1)"
              ],
              [
                  "Half-equation rules",
                  "Shows one electrode with explicit e⁻; balances both atoms and charge"
              ],
              [
                  "Hydroxide oxidation",
                  "4OH⁻ → O₂ + 2H₂O + 4e⁻ (or 2H₂O → O₂ + 4H⁺ + 4e⁻)"
              ]
          ],
          "qs": [
              {
                  "q": "How does the blue colour of aqueous CuSO₄ change during electrolysis with carbon versus copper electrodes?",
                  "o": [
                      "Fades with inert carbon electrodes; stays constant with active copper electrodes",
                      "Stays constant with carbon electrodes; fades with copper electrodes",
                      "Fades equally in both tanks",
                      "Turns darker blue with carbon electrodes"
                  ],
                  "a": 0,
                  "e": "Carbon removes Cu²⁺ (fades); an active copper anode dissolves (Cu → Cu²⁺ + 2e⁻), keeping [Cu²⁺] constant. (Copper electrodes are beyond 4CH1.)"
              },
              {
                  "q": "Which overall ionic equation combines 2Cu²⁺ + 4e⁻ → 2Cu and 4OH⁻ → O₂ + 2H₂O + 4e⁻?",
                  "o": [
                      "Cu²⁺ + 4OH⁻ → Cu + O₂ + 2H₂O",
                      "2Cu²⁺ + 2OH⁻ → 2Cu + O₂ + H₂O",
                      "2Cu²⁺ + 4OH⁻ → 2Cu + O₂ + 2H₂O",
                      "2Cu²⁺ + 4OH⁻ + 4e⁻ → 2Cu + O₂ + 2H₂O"
                  ],
                  "a": 2,
                  "e": "Adding the two 4-electron half-equations cancels 4e⁻ on both sides, balancing atoms and charge (0 = 0)."
              }
          ]
      },
      "apps": {
          "title": "Electroplating, refining & fuel cells",
          "words": [
              [
                  "Electroplating setup",
                  "Object is negative cathode; plating metal is positive anode in metal-salt electrolyte (beyond 4CH1)"
              ],
              [
                  "Copper purification",
                  "Impure Cu anode dissolves; pure Cu grows on cathode in CuSO₄(aq) (beyond 4CH1)"
              ],
              [
                  "Anode sludge",
                  "Insoluble impurities collecting under copper anode, holding precious Ag, Au, Pt"
              ],
              [
                  "H₂–O₂ fuel cell",
                  "Converts chemical energy directly to electricity: 2H₂ + O₂ → 2H₂O (beyond 4CH1)"
              ]
          ],
          "qs": [
              {
                  "q": "To silver-plate a spoon, how must the spoon, silver rod, and electrolyte be arranged?",
                  "o": [
                      "Spoon as anode (+), silver rod as cathode (−), CuSO₄(aq) electrolyte",
                      "Spoon as cathode (−), silver rod as anode (+), AgNO₃(aq) electrolyte",
                      "Spoon as cathode (−), carbon rod as anode (+), pure water electrolyte",
                      "Spoon as anode (+), carbon rod as cathode (−), AgNO₃(aq) electrolyte"
                  ],
                  "a": 1,
                  "e": "The object to be plated is always the negative cathode, the plating metal is the anode, in its salt solution. (Beyond 4CH1.)"
              },
              {
                  "q": "Which pair states one true advantage and one true disadvantage of the hydrogen–oxygen fuel cell?",
                  "o": [
                      "Advantage: burns H₂ cheaply; disadvantage: emits CO₂",
                      "Advantage: uses no catalysts; disadvantage: low 25% efficiency",
                      "Advantage: easy H₂ storage; disadvantage: produces toxic SO₂",
                      "Advantage: only product is water; disadvantage: H₂ is flammable/hard to store and platinum is costly"
                  ],
                  "a": 3,
                  "e": "Fuel cells run cleanly (~60% efficient, only H₂O produced) but need costly Pt catalysts and H₂ storage. (Beyond 4CH1.)"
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
