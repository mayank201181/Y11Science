// Scene Checkpoints for States of Matter & Particles (Ep 15 — Y11 IGCSE Science).
(function () {
  'use strict';
  var CP = {
      "cold": {
          "title": "No Covalent Bonds Were Harmed",
          "words": [
              [
                  "Intermolecular forces",
                  "Weak attractions between separate molecules overcome during melting and boiling"
              ],
              [
                  "Covalent O–H bonds",
                  "Strong bonds inside water molecules that stay intact when water boils"
              ],
              [
                  "Liquid particle spacing",
                  "Particles stay close and touching, giving liquids a fixed volume"
              ],
              [
                  "NH₃ + HCl white ring",
                  "Ammonium chloride forms nearer HCl because lighter ammonia diffuses faster"
              ]
          ],
          "qs": [
              {
                  "q": "Which forces or bonds are overcome when liquid water boils into steam at 100 °C?",
                  "o": [
                      "Strong covalent O–H bonds inside each H₂O molecule",
                      "Weak intermolecular forces between intact H₂O molecules",
                      "Ionic bonds between hydrogen and oxygen ions",
                      "Nuclear forces inside oxygen atoms"
                  ],
                  "a": 1,
                  "e": "Boiling is a physical change overcoming weak intermolecular forces; covalent O–H bonds stay untouched."
              },
              {
                  "q": "A student says gas particles swell bigger when heated. What actually changes?",
                  "o": [
                      "Each particle expands in radius as it absorbs thermal energy",
                      "New gas particles are created to fill the container",
                      "Particle size stays fixed, while particles gain kinetic energy and move faster",
                      "Particle mass increases so they push harder on the walls"
                  ],
                  "a": 2,
                  "e": "Heating never changes particle size or mass; it raises kinetic energy and collision speed."
              }
          ]
      },
      "states": {
          "title": "The three states & particle model",
          "words": [
              [
                  "Kinetic particle theory",
                  "Model describing matter as particles in constant, random motion"
              ],
              [
                  "Solid lattice",
                  "Regular ordered rows vibrating about fixed positions; fixed shape and volume"
              ],
              [
                  "Liquid state",
                  "Close, touching, disordered particles sliding past each other; fixed volume"
              ],
              [
                  "Gas state",
                  "Widely separated particles moving rapidly and randomly; highly compressible"
              ],
              [
                  "Compressibility",
                  "How easily pressure can reduce the volume of a substance: high in gases, which are mostly empty space"
              ]
          ],
          "qs": [
              {
                  "q": "Which description matches the particles and bulk properties of a liquid?",
                  "o": [
                      "Regular lattice, vibrating in place, fixed shape and fixed volume",
                      "Close and touching, sliding past each other, no fixed shape, fixed volume",
                      "Far apart with big gaps, fixed shape, easily compressed",
                      "Widely separated, moving rapidly, fills container, no fixed volume"
                  ],
                  "a": 1,
                  "e": "Liquid particles remain touching (giving fixed volume) but disordered and able to slide (taking container shape)."
              },
              {
                  "q": "Why is a solid much denser than the same substance as a gas?",
                  "o": [
                      "Solid particles are individually heavier than gas particles",
                      "Solid particles swell larger when cooled down",
                      "Far more particles are packed into each unit volume because spacing is tiny",
                      "Gases lose electrons and mass when they boil"
                  ],
                  "a": 2,
                  "e": "Every particle of a substance has identical mass; density order solid > liquid >> gas comes from spacing."
              }
          ]
      },
      "heating": {
          "title": "Changes of state & heating curves",
          "words": [
              [
                  "Sublimation",
                  "Direct change from solid to gas without becoming liquid (e.g. iodine, dry ice)"
              ],
              [
                  "Deposition",
                  "Direct change from gas to solid without becoming liquid (e.g. frost)"
              ],
              [
                  "Endothermic state change",
                  "Absorbs energy to overcome forces: melting, boiling, evaporation, sublimation"
              ],
              [
                  "Exothermic state change",
                  "Releases energy as forces reform: freezing, condensation, deposition"
              ],
              [
                  "Latent heat",
                  "Energy absorbed or released during state change at constant temperature"
              ]
          ],
          "qs": [
              {
                  "q": "Why is the boiling plateau on a pure substance's heating curve longer than its melting plateau?",
                  "o": [
                      "Boiling breaks covalent bonds while melting only breaks intermolecular forces",
                      "More energy is needed to overcome all intermolecular forces and fully separate particles",
                      "The heater automatically switches to a lower power at 100 °C",
                      "Gas particles have a higher mass than liquid particles"
                  ],
                  "a": 1,
                  "e": "Latent heat of vaporisation exceeds latent heat of fusion because particles must separate completely."
              },
              {
                  "q": "Why does a wet towel cool down as water evaporates below 100 °C?",
                  "o": [
                      "Only the fastest surface particles escape, lowering the remaining liquid's average kinetic energy",
                      "Slowest water molecules escape first, trapping heat inside the cloth",
                      "Evaporation is exothermic and releases cold air into the towel",
                      "Water molecules shrink when they turn into vapour"
                  ],
                  "a": 0,
                  "e": "Loss of the highest-energy surface particles reduces average kinetic energy, so temperature falls."
              }
          ]
      },
      "gases": {
          "title": "Gas pressure, temperature & volume",
          "words": [
              [
                  "Gas pressure",
                  "Total force per unit area from gas particles colliding with container walls"
              ],
              [
                  "Constant volume heating",
                  "Faster particles hit walls more often and harder, increasing gas pressure"
              ],
              [
                  "Constant pressure heating",
                  "Harder collisions push a free piston out, increasing gas volume"
              ],
              [
                  "Boyle's law (qualitative)",
                  "At constant temperature, pressure and volume are inversely proportional"
              ]
          ],
          "qs": [
              {
                  "q": "What causes gas pressure inside a sealed bicycle tyre?",
                  "o": [
                      "The weight of gas particles resting on the bottom of the tyre",
                      "Fast-moving gas particles colliding with the inner walls, exerting force per unit area",
                      "Repulsion between swollen gas molecules pushing each other",
                      "Covalent bonds forming between air molecules and rubber"
                  ],
                  "a": 1,
                  "e": "Gas pressure arises from constant particle collisions against the container walls."
              },
              {
                  "q": "A sealed gas syringe is held at constant temperature and its volume is doubled. What happens to the gas pressure?",
                  "o": [
                      "It doubles because particles move twice as fast",
                      "It stays the same because temperature is unchanged",
                      "It halves because particles hit walls half as often at the same speed",
                      "It drops to zero because particles stop colliding"
                  ],
                  "a": 2,
                  "e": "At constant temperature particle speed is unchanged; doubling volume halves wall collision frequency and pressure."
              }
          ]
      },
      "diffusion": {
          "title": "Diffusion, NH₃ + HCl & Brownian motion",
          "words": [
              [
                  "Diffusion",
                  "Net random movement of particles from higher to lower concentration until uniform"
              ],
              [
                  "Relative molecular mass (Mr)",
                  "Mass of one molecule relative to one-twelfth of a carbon-12 atom"
              ],
              [
                  "Ammonium chloride ring",
                  "NH₃(g) + HCl(g) → NH₄Cl(s); white solid formed nearer the HCl end"
              ],
              [
                  "Brownian motion",
                  "Random jerky motion of visible smoke or pollen specks hit by invisible molecules"
              ]
          ],
          "qs": [
              {
                  "q": "In Brownian motion under a microscope, what causes visible smoke particles in air to jiggle randomly?",
                  "o": [
                      "The smoke particles are air molecules vibrating on their own",
                      "Uneven bombardment by much smaller, fast-moving, invisible air molecules",
                      "Convection currents created by the microscope's glass lens",
                      "Electrostatic attraction between smoke particles and the microscope slide"
                  ],
                  "a": 1,
                  "e": "Visible specks are far larger than molecules; random uneven impacts by invisible fluid molecules knock them about."
              },
              {
                  "q": "In the NH₃ (Mr 17) and HCl (Mr 36.5) glass tube, what changes if the experiment is repeated at a higher temperature?",
                  "o": [
                      "The white ring forms sooner and at roughly the same relative position closer to HCl",
                      "The white ring forms closer to the NH₃ end because HCl speeds up more",
                      "The white ring forms exactly in the centre of the tube",
                      "No white ring forms because ammonia stops diffusing when warm"
                  ],
                  "a": 0,
                  "e": "Both gases move faster so they meet sooner, while lighter NH₃ still travels further than HCl."
              }
          ]
      },
      "solutions": {
          "title": "Dissolving, saturation & solubility",
          "words": [
              [
                  "Solute and solvent",
                  "Solute is the substance that dissolves; solvent is the liquid it dissolves in"
              ],
              [
                  "Aqueous solution (aq)",
                  "Uniform transparent mixture where water is the solvent"
              ],
              [
                  "Conservation of mass",
                  "Mass of solution equals mass of solute plus mass of solvent"
              ],
              [
                  "Saturated solution",
                  "Holds the maximum dissolved solute at that temperature; excess stays undissolved"
              ],
              [
                  "Solubility",
                  "Maximum grams of solute that dissolve in 100 g of water at a set temperature"
              ]
          ],
          "qs": [
              {
                  "q": "10 g of salt is dissolved completely in 100 g of water. What is the mass of the solution, and what type of change occurred?",
                  "o": [
                      "100 g; chemical change because the salt disappeared",
                      "105 g; irreversible physical change",
                      "110 g; reversible physical change",
                      "90 g; exothermic chemical reaction"
                  ],
                  "a": 2,
                  "e": "Mass is conserved (10 + 100 = 110 g), and evaporating the water recovers the salt."
              },
              {
                  "q": "In a 40 °C solubility practical, evaporating a filtered saturated sample leaves 12 g of dry solid after 40 g of water evaporates. What is the solubility?",
                  "o": [
                      "12 g per 100 g water",
                      "25 g per 100 g water",
                      "30 g per 100 g water",
                      "48 g per 100 g water"
                  ],
                  "a": 2,
                  "e": "Solubility = (mass of dry solid ÷ mass of water lost) × 100 = (12 ÷ 40) × 100 = 30 g per 100 g water."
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
