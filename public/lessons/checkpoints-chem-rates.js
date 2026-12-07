// Scene Checkpoints for Rate of Reaction & Equilibrium (Ep 22 — Y11 IGCSE Science).
(function () {
  'use strict';
  var CP = {
      "cold": {
          "title": "The Disappearing Cross",
          "words": [
              [
                  "Activation energy wall",
                  "Higher temperature lifts particles over Ea; a catalyst cuts a lower path"
              ],
              [
                  "Dynamic equilibrium",
                  "Equal forward and reverse rates with constant (not equal) concentrations"
              ],
              [
                  "Catalyst & equilibrium",
                  "Speeds both directions equally; causes zero shift in equilibrium yield"
              ],
              [
                  "Enzymes",
                  "Biological protein catalysts that lower Ea and denature above 40–45 °C"
              ]
          ],
          "qs": [
              {
                  "q": "What happens to a protein enzyme if heated above roughly 45 °C?",
                  "o": [
                      "It dies like a living cell",
                      "Its reaction rate doubles every 10 °C forever",
                      "It is denatured (permanent shape change) and stops working",
                      "It turns into an inorganic iron catalyst"
                  ],
                  "a": 2,
                  "e": "High temperature permanently changes an enzyme’s shape (denaturation), so rate plunges; never say ‘died’."
              },
              {
                  "q": "Why does an iron catalyst NOT increase the equilibrium percentage yield of ammonia in the Haber process?",
                  "o": [
                      "It speeds up forward and reverse reactions equally, giving zero shift in position",
                      "It is completely used up before equilibrium is reached",
                      "It only speeds up the reverse decomposition of ammonia",
                      "It raises the activation energy of the forward reaction"
                  ],
                  "a": 0,
                  "e": "Catalysts lower Ea for both directions equally, reaching equilibrium faster with zero change in yield."
              }
          ]
      },
      "collision": {
          "title": "Collision theory & 5 rate factors",
          "words": [
              [
                  "Collision theory",
                  "Particles react only with energy ≥ Ea and correct orientation"
              ],
              [
                  "Mark-scheme phrasing",
                  "Always state more frequent successful collisions (or collisions per second)"
              ],
              [
                  "Concentration / pressure",
                  "Packs more particles per unit volume, raising successful collision frequency"
              ],
              [
                  "Surface area",
                  "Smaller solid pieces raise surface-area-to-volume ratio, exposing more particles"
              ],
              [
                  "Temperature effect",
                  "More kinetic energy gives much higher proportion of collisions with E ≥ Ea"
              ],
              [
                  "Catalyst action",
                  "Alternative pathway with lower Ea raises proportion of successful collisions"
              ]
          ],
          "qs": [
              {
                  "q": "According to collision theory, what is the BIGGER reason why raising temperature sharply increases reaction rate?",
                  "o": [
                      "The activation energy Ea is lowered by heat",
                      "Particles gain kinetic energy so a much higher proportion collide with energy ≥ Ea",
                      "The total number of particles in the flask increases",
                      "Particles become larger so they hit each other more easily"
                  ],
                  "a": 1,
                  "e": "Heating gives slightly more frequent collisions AND, far more importantly, a much larger fraction exceeding Ea."
              },
              {
                  "q": "An uncatalysed reaction has reactants at 250 kJ/mol and a peak at 410 kJ/mol. A catalyst lowers the peak by 90 kJ/mol. What is the new Ea?",
                  "o": [
                      "320 kJ/mol",
                      "160 kJ/mol",
                      "90 kJ/mol",
                      "70 kJ/mol"
                  ],
                  "a": 3,
                  "e": "Original Ea = 410 − 250 = 160 kJ/mol; lowering peak to 320 gives new Ea = 320 − 250 = 70 kJ/mol."
              }
          ]
      },
      "graphs": {
          "title": "Measuring rate & rate graphs",
          "words": [
              [
                  "Rate of reaction",
                  "Change in quantity of reactant or product divided by time taken"
              ],
              [
                  "Disappearing cross",
                  "Sulfur precipitate hides cross; rate ∝ 1/time, giving one value per run"
              ],
              [
                  "Colorimeter",
                  "Measures light absorbance continuously and objectively as solution colour changes"
              ],
              [
                  "Tangent gradient",
                  "Slope (Δy ÷ Δx) of a tangent gives instantaneous rate at one moment"
              ],
              [
                  "Final plateau volume",
                  "Fixed by moles of limiting reactant, never changed by rate factors"
              ]
          ],
          "qs": [
              {
                  "q": "In a disappearing-cross experiment, run A takes 60 s and run B takes 15 s. How do their rates compare?",
                  "o": [
                      "Run B is 4 times faster than run A",
                      "Run A is 4 times faster than run B",
                      "Run B produces 4 times as much sulfur precipitate",
                      "Both runs have the same rate"
                  ],
                  "a": 0,
                  "e": "Rate is inversely proportional to time (rate ∝ 1/time), so 60 ÷ 15 = 4 times faster."
              },
              {
                  "q": "With excess zinc, 25 cm³ of 2.0 mol/dm³ HCl and 50 cm³ of 1.0 mol/dm³ HCl react separately. Compare their gas-volume curves.",
                  "o": [
                      "50 cm³ of 1.0 mol/dm³ HCl reaches double the final H₂ volume",
                      "25 cm³ of 2.0 mol/dm³ HCl reaches double the final H₂ volume",
                      "2.0 mol/dm³ starts steeper, but both reach the exact same final H₂ plateau",
                      "Both curves have identical initial gradient and plateau"
                  ],
                  "a": 2,
                  "e": "Both hold 0.050 mol HCl (same limiting moles → same plateau), while 2.0 mol/dm³ starts steeper."
              }
          ]
      },
      "equilibrium": {
          "title": "Reversible reactions & equilibrium",
          "words": [
              [
                  "Reversible reaction (⇌)",
                  "Proceeds forward and backward with opposite energy changes of equal magnitude"
              ],
              [
                  "Water tests",
                  "Anhydrous CuSO₄ turns white to blue; anhydrous CoCl₂ turns blue to pink"
              ],
              [
                  "Closed system",
                  "Sealed vessel where no reactants or products can enter or leave"
              ],
              [
                  "Dynamic equilibrium",
                  "Forward rate equals reverse rate while reactant and product concentrations stay constant"
              ],
              [
                  "Position of equilibrium",
                  "Relative balance of species: right means more products, left more reactants"
              ]
          ],
          "qs": [
              {
                  "q": "Which two features correctly define dynamic equilibrium in a closed system?",
                  "o": [
                      "Both reactions have stopped and concentrations are zero",
                      "Forward rate is faster than reverse rate and concentrations are equal",
                      "Both reactions have stopped and concentrations are equal",
                      "Forward rate equals reverse rate (both continuing) and concentrations remain constant"
                  ],
                  "a": 3,
                  "e": "At dynamic equilibrium both reactions continue at equal rates and concentrations stay constant (not necessarily equal)."
              },
              {
                  "q": "Why can equilibrium NOT be established if NH₄Cl(s) ⇌ NH₃(g) + HCl(g) is heated in an open test tube?",
                  "o": [
                      "Ammonium chloride cannot decompose in air",
                      "Gases escape from the open tube, so the reverse reaction cannot balance the forward reaction",
                      "The forward and reverse energy changes become unequal",
                      "Open flasks lower the activation energy to zero"
                  ],
                  "a": 1,
                  "e": "Dynamic equilibrium requires a closed system; if gaseous products escape, the reverse reaction cannot catch up."
              }
          ]
      },
      "lechatelier": {
          "title": "Le Chatelier's Principle",
          "words": [
              [
                  "Le Chatelier’s Principle",
                  "Equilibrium shifts in the direction that opposes an imposed change"
              ],
              [
                  "Temperature shift",
                  "Heating favours endothermic direction; cooling favours exothermic direction"
              ],
              [
                  "Pressure shift (gases)",
                  "Higher pressure shifts toward fewer gas moles; equal moles gives no shift"
              ],
              [
                  "Concentration shift",
                  "Adding a species shifts away from it; removing shifts toward it"
              ],
              [
                  "Catalyst zero shift",
                  "Speeds forward and reverse equally; equilibrium reached faster with unchanged position"
              ]
          ],
          "qs": [
              {
                  "q": "For H₂(g) + I₂(g) ⇌ 2HI(g), what happens to the position of equilibrium when pressure is increased?",
                  "o": [
                      "Shifts to the right to make more HI",
                      "Shifts to the left to make more H₂ and I₂",
                      "No shift, because both sides have 2 moles of gas",
                      "Equilibrium stops completely"
                  ],
                  "a": 2,
                  "e": "Left has 1 + 1 = 2 gas moles and right has 2 gas moles; equal gas moles means pressure causes no shift."
              },
              {
                  "q": "For 2NO₂(g, brown) ⇌ N₂O₄(g, colourless) with ΔH = −58 kJ/mol, what happens when the sealed flask is cooled?",
                  "o": [
                      "Shifts right (exothermic), producing more colourless N₂O₄ so the gas turns paler",
                      "Shifts left (endothermic), producing more brown NO₂ so the gas turns darker",
                      "No change in colour because pressure stayed constant",
                      "Shifts right and turns darker brown"
                  ],
                  "a": 0,
                  "e": "Cooling favours the exothermic forward reaction to oppose heat loss, making more colourless N₂O₄ (paler)."
              }
          ]
      },
      "haber": {
          "title": "Haber & Contact compromises",
          "words": [
              [
                  "Haber equation",
                  "N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ/mol (4 → 2 gas mol)"
              ],
              [
                  "Haber conditions",
                  "Compromise ~450 °C, ~200 atm, iron catalyst; liquefy NH₃ and recycle gases"
              ],
              [
                  "Temperature compromise",
                  "Lower temperature boosts exothermic yield but slows rate too much"
              ],
              [
                  "Pressure compromise",
                  "Higher pressure boosts rate and yield, but above 200 atm is costly/unsafe"
              ],
              [
                  "Contact process",
                  "2SO₂ + O₂ ⇌ 2SO₃ at ~450 °C, 1–2 atm, V₂O₅ catalyst (~98% yield)"
              ]
          ],
          "qs": [
              {
                  "q": "Where do the nitrogen and hydrogen raw materials for the Haber process come from?",
                  "o": [
                      "Both are extracted by electrolysis of sea water",
                      "Nitrogen from fractional distillation of liquid air; hydrogen from methane via steam reforming",
                      "Nitrogen from limestone; hydrogen from fractional distillation of liquid air",
                      "Both are mined as solid mineral ores"
                  ],
                  "a": 1,
                  "e": "Air provides N₂ by fractional distillation; natural gas (methane) provides H₂ via steam reforming."
              },
              {
                  "q": "Why does the Contact process (2SO₂ + O₂ ⇌ 2SO₃) run at ~1–2 atm even though higher pressure favours SO₃?",
                  "o": [
                      "Because both sides have equal moles of gas (2 vs 2)",
                      "Because V₂O₅ catalyst already increases the equilibrium yield to 100%",
                      "Because high pressure shifts equilibrium toward SO₂ and O₂",
                      "Because the yield is already ~98% at 1–2 atm, so high-pressure plant cost is unnecessary"
                  ],
                  "a": 3,
                  "e": "3 gas moles → 2 gas moles means pressure would raise yield slightly, but ~98% is already achieved cheaply at 1–2 atm."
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
