/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'botany';
  var TTS_LANG = 'en-GB';
  var CP = {
    "cold": {
      "title": "Cold open: Leaf It to Lab S2",
      "words": [
        [
          "Plant dry mass",
          "comes mostly from carbon dioxide in air plus water, not soil"
        ],
        [
          "Root hair cells",
          "grow underground in darkness and have no chloroplasts"
        ],
        [
          "Ethanol safety",
          "ethanol is highly flammable; always turn off the Bunsen burner first"
        ],
        [
          "0.5 m × 0.5 m quadrat",
          "has an area of 0.25 m², not 0.5 m²"
        ]
      ],
      "qs": [
        {
          "q": "Why must you switch off the Bunsen burner before heating a leaf in ethanol?",
          "o": [
            "Ethanol freezes near a flame",
            "Ethanol is highly flammable and could ignite",
            "Flames turn iodine orange-brown",
            "Heat destroys starch permanently"
          ],
          "a": 1,
          "e": "Ethanol is highly flammable, so warm the tube safely inside a hot water bath with the flame off."
        },
        {
          "q": "What is the area of a 0.5 m × 0.5 m square quadrat?",
          "o": [
            "0.5 m²",
            "1.0 m²",
            "0.25 m²",
            "2.0 m²"
          ],
          "a": 2,
          "e": "0.5 m × 0.5 m = 0.25 m², so four such quadrats fit inside every 1 m²."
        }
      ]
    },
    "leaves": {
      "title": "Organs, leaf layers & cells",
      "words": [
        [
          "Waxy cuticle",
          "waterproof top layer reducing evaporation while letting sunlight through"
        ],
        [
          "Upper epidermis",
          "transparent protective layer with no chloroplasts so light reaches below"
        ],
        [
          "Palisade mesophyll",
          "tall top cells crammed with chloroplasts; main site of photosynthesis"
        ],
        [
          "Spongy mesophyll",
          "loosely packed cells with large air spaces for fast gas diffusion"
        ],
        [
          "Guard cells",
          "open stomata when turgid with water and close them when flaccid"
        ],
        [
          "Root hair cell",
          "long projection gives huge surface area; absorbs water and minerals; no chloroplasts"
        ]
      ],
      "qs": [
        {
          "q": "Which leaf layer contains the highest concentration of chloroplasts for photosynthesis?",
          "o": [
            "Waxy cuticle",
            "Upper epidermis",
            "Palisade mesophyll",
            "Lower epidermis"
          ],
          "a": 2,
          "e": "Tall palisade mesophyll cells sit directly beneath the transparent upper epidermis and are packed with chloroplasts."
        },
        {
          "q": "A student counts 38, 42 and 40 stomata in three 0.25 mm² microscope views. What is the mean stomatal density?",
          "o": [
            "10 stomata/mm²",
            "40 stomata/mm²",
            "120 stomata/mm²",
            "160 stomata/mm²"
          ],
          "a": 3,
          "e": "Mean = (38 + 42 + 40) ÷ 3 = 40 stomata; density = 40 ÷ 0.25 = 160 stomata/mm²."
        }
      ]
    },
    "photo": {
      "title": "Photosynthesis & the starch test",
      "words": [
        [
          "Photosynthesis",
          "endothermic reaction: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"
        ],
        [
          "Uses of glucose",
          "24-hour respiration, insoluble starch, cellulose, seed lipids, and proteins with nitrates"
        ],
        [
          "Destarching",
          "keep a plant in darkness for 24–48 hours to use up stored starch"
        ],
        [
          "B-E-R-I starch test",
          "Boil in water, Ethanol water bath, Rinse warm, add Iodine"
        ],
        [
          "Iodine result",
          "orange-brown iodine turns blue-black when starch is present"
        ]
      ],
      "qs": [
        {
          "q": "Which balanced symbol equation correctly represents photosynthesis?",
          "o": [
            "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
            "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O",
            "CO₂ + H₂O → energy + O₂",
            "6CO₂ + 6O₂ → C₆H₁₂O₆ + 6H₂O"
          ],
          "a": 0,
          "e": "Six carbon dioxide plus six water gives one glucose plus six oxygen, with light absorbed by chlorophyll."
        },
        {
          "q": "When a destarched variegated leaf is placed in sunlight and tested with iodine, which areas turn blue-black?",
          "o": [
            "Only the white areas",
            "Only the green areas containing chlorophyll",
            "The entire leaf evenly",
            "Neither area changes colour"
          ],
          "a": 1,
          "e": "Only the green areas contain chlorophyll to absorb light and make starch, turning iodine blue-black."
        }
      ]
    },
    "limits": {
      "title": "Limiting factors & pondweed",
      "words": [
        [
          "Limiting factor",
          "whatever factor in shortest supply stops photosynthesis rising further"
        ],
        [
          "Graph plateau",
          "flat section where another factor, not the x-axis factor, limits rate"
        ],
        [
          "Enzyme denaturation",
          "above 40–45 °C enzyme active sites warp permanently; never say killed"
        ],
        [
          "Sodium hydrogencarbonate",
          "added to pondweed water to supply excess carbon dioxide"
        ],
        [
          "Anomalous repeat",
          "wild outlier circled and excluded before calculating the mean rate"
        ]
      ],
      "qs": [
        {
          "q": "Why does the rate of photosynthesis drop sharply to zero above 45 °C?",
          "o": [
            "Light stops reaching the leaf",
            "Enzymes controlling photosynthesis denature",
            "Carbon dioxide freezes in air",
            "Chlorophyll turns into starch"
          ],
          "a": 1,
          "e": "High temperatures denature photosynthesis enzymes so their active sites change shape permanently."
        },
        {
          "q": "Pondweed makes 46, 48, 19 and 50 O₂ bubbles in 2 minutes. Dropping the anomaly, what is the mean rate?",
          "o": [
            "19 bubbles/min",
            "20.4 bubbles/min",
            "24 bubbles/min",
            "48 bubbles/min"
          ],
          "a": 2,
          "e": "Exclude anomalous 19. Mean in 2 minutes = (46 + 48 + 50) ÷ 3 = 48; rate = 48 ÷ 2 = 24 bubbles/min."
        }
      ]
    },
    "transport": {
      "title": "Xylem, phloem & transpiration",
      "words": [
        [
          "Xylem",
          "dead lignified tubes carrying water and minerals one way up"
        ],
        [
          "Phloem",
          "living sieve tubes carrying dissolved sugars both ways by translocation"
        ],
        [
          "Transpiration",
          "evaporation from spongy mesophyll and vapour diffusion out through stomata"
        ],
        [
          "Concentration gradient",
          "wind and dry air keep water-vapour gradient steep, speeding transpiration"
        ],
        [
          "Bubble potometer",
          "measures rate of water uptake; cut stem slanted underwater"
        ]
      ],
      "qs": [
        {
          "q": "How do xylem vessels differ from phloem tubes?",
          "o": [
            "Xylem carries sugars both ways through living cells",
            "Xylem carries water and minerals one way up through dead lignified tubes",
            "Phloem carries water up only without energy",
            "Both are dead hollow tubes with lignin spirals"
          ],
          "a": 1,
          "e": "Xylem is dead and lignified for one-way upward water transport; phloem is living and moves sugars both ways."
        },
        {
          "q": "In a potometer, the air bubble moves 42 mm in 6 minutes with a fan on. What is the rate of water uptake?",
          "o": [
            "3 mm/min",
            "6 mm/min",
            "7 mm/min",
            "36 mm/min"
          ],
          "a": 2,
          "e": "Rate = distance ÷ time = 42 mm ÷ 6 min = 7 mm/min."
        }
      ]
    },
    "flowers": {
      "title": "Flowers, pollination & seeds",
      "words": [
        [
          "Stamen & carpel",
          "male stamen makes pollen; female carpel has stigma, style, ovary, ovules"
        ],
        [
          "Wind-pollinated flower",
          "small dull petals, dangling anthers, feathery stigmas, light smooth pollen"
        ],
        [
          "Pollination",
          "transfer of pollen from an anther onto a stigma"
        ],
        [
          "Fertilisation",
          "pollen tube grows to ovule and male and female nuclei fuse"
        ],
        [
          "Seed dispersal",
          "spreads offspring away from parent to reduce competition for resources"
        ]
      ],
      "qs": [
        {
          "q": "Which set of features belongs to a wind-pollinated flower such as grass?",
          "o": [
            "Large bright petals, scent, sticky pollen",
            "Small dull petals, dangling anthers, large feathery stigmas",
            "Sugary nectar, enclosed anthers, spiky pollen",
            "Large petals, no pollen, sunken stomata"
          ],
          "a": 1,
          "e": "Wind-pollinated flowers have small dull petals, no scent or nectar, dangling anthers, and feathery stigmas."
        },
        {
          "q": "After fertilisation inside a flower, what do the ovule and ovary develop into?",
          "o": [
            "Ovule becomes fruit; ovary becomes seed",
            "Ovule becomes pollen; ovary becomes petal",
            "Ovule becomes seed; ovary becomes fruit",
            "Both become leaves"
          ],
          "a": 2,
          "e": "Each fertilised ovule develops into a seed while the surrounding ovary swells into a fruit."
        }
      ]
    },
    "fieldwork": {
      "title": "Quadrats & belt transects",
      "words": [
        [
          "Abiotic vs biotic",
          "abiotic factors are non-living (light, moisture); biotic are living (grazing, competition)"
        ],
        [
          "Random quadrats",
          "use random (x, y) coordinates to estimate population size without bias"
        ],
        [
          "Percentage cover",
          "used in a 10 × 10 gridded quadrat for mats like moss"
        ],
        [
          "Population formula",
          "mean per quadrat × (total habitat area ÷ area of one quadrat)"
        ],
        [
          "Belt transect",
          "quadrats at regular intervals along a tape across an abiotic gradient"
        ]
      ],
      "qs": [
        {
          "q": "Students sample a 20 m × 15 m clearing with ten 0.5 m × 0.5 m quadrats and count 35 ferns total. Estimated population?",
          "o": [
            "1050 ferns",
            "2100 ferns",
            "4200 ferns",
            "10500 ferns"
          ],
          "a": 2,
          "e": "Mean = 35 ÷ 10 = 3.5; clearing = 300 m²; quadrat = 0.25 m²; 300 ÷ 0.25 = 1200 quadrats; 3.5 × 1200 = 4200 ferns."
        },
        {
          "q": "Which fieldwork method best investigates how Mimosa pudica cover changes from a sunny walkway under a shady canopy?",
          "o": [
            "Throw one quadrat over your shoulder",
            "Run a belt transect at regular intervals and measure light intensity",
            "Count only plants touching the tree trunk",
            "Use a bubble potometer on the walkway"
          ],
          "a": 1,
          "e": "A belt transect with quadrats at regular intervals plus light-meter readings tracks distribution across a shade-to-sun gradient."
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
