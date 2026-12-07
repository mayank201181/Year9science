/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'further-electricity';
  var TTS_LANG = 'en-GB';
  var CP = {
  "cold": {
    "title": "Cold open: The Fuse That Never Blew",
    "words": [
      [
        "Series current",
        "charge is conserved, so current is identical everywhere in one loop"
      ],
      [
        "Parallel resistance",
        "adding a parallel branch opens an extra pathway, lowering total resistance"
      ],
      [
        "Live wire fuse",
        "fuses belong in the live wire, rated just above normal current"
      ],
      [
        "Static electron transfer",
        "protons stay locked in atomic nuclei; only negative electrons move"
      ]
    ],
    "qs": [
      {
        "q": "Why is Neel’s claim that adding a resistor in parallel increases total resistance incorrect?",
        "o": [
          "Parallel resistors cancel out the battery voltage to zero",
          "Adding a parallel branch opens an extra pathway, allowing more total current and lowering total resistance",
          "Current gets completely used up in the first branch",
          "Parallel wires have infinite resistance at the junctions"
        ],
        "a": 1,
        "e": "A new parallel branch gives charge an extra pathway from the same voltage, raising total current and lowering total resistance."
      },
      {
        "q": "Why is putting a 13 A fuse in the neutral wire of a 1 A lamp doubly dangerous?",
        "o": [
          "It turns the neutral wire into a battery that melts the bulb",
          "It makes protons rush out of the lamp’s plastic shade",
          "The lamp stays live at 230 V even if the fuse blows, and a fault overheats the thin flex before 13 A is reached",
          "A 13 A fuse always melts instantly at 1 A"
        ],
        "a": 2,
        "e": "Fuses must sit in the brown live wire to isolate 230 V, and a 13 A fuse is far too big for a 1 A lamp’s thin flex."
      }
    ]
  },
  "charge": {
    "title": "Charge, current, PD & circuit symbols",
    "words": [
      [
        "Electric current (I)",
        "rate of flow of electric charge in amps (1 A = 1 C/s)"
      ],
      [
        "Charge equation",
        "Q = I × t; convert minutes × 60 to seconds first"
      ],
      [
        "Potential difference (V)",
        "energy transferred per coulomb of charge in volts (1 V = 1 J/C)"
      ],
      [
        "Ammeter vs voltmeter",
        "ammeter in series (low R); voltmeter in parallel across component (high R)"
      ],
      [
        "Conventional vs electron flow",
        "conventional current points + to −; electrons drift − to +"
      ],
      [
        "LDR vs LED arrows",
        "light arrows point IN to an LDR and OUT of an LED"
      ]
    ],
    "qs": [
      {
        "q": "A desk fan draws a steady current of 2.5 A for 4 minutes. How much electric charge is transferred?",
        "o": [
          "10 C",
          "150 C",
          "600 C",
          "960 C"
        ],
        "a": 2,
        "e": "Convert 4 minutes to seconds first: 4 × 60 = 240 s. Then Q = I × t = 2.5 × 240 = 600 C."
      },
      {
        "q": "How should an ammeter and a voltmeter be connected to test a resistor?",
        "o": [
          "Ammeter in series (low resistance); voltmeter in parallel across the resistor (high resistance)",
          "Both meters in series beside the cell",
          "Ammeter in parallel across the resistor; voltmeter in series in the main loop",
          "Both meters in parallel directly across the battery terminals only"
        ],
        "a": 0,
        "e": "An ammeter goes in series with very low resistance to count all current; a voltmeter goes in parallel with very high resistance so it steals virtually no current."
      }
    ]
  },
  "circuits": {
    "title": "Series vs parallel circuits",
    "words": [
      [
        "Series circuit rules",
        "current identical everywhere; PD splits across components; resistances add up"
      ],
      [
        "Parallel circuit rules",
        "PD identical across every branch; current splits; branches work independently"
      ],
      [
        "Total parallel resistance",
        "always smaller than the smallest individual branch resistor"
      ],
      [
        "Branch current method",
        "find each branch current with I = V ÷ R, then sum"
      ],
      [
        "Identical parallel shortcut",
        "two identical resistors R in parallel give combined resistance R ÷ 2"
      ]
    ],
    "qs": [
      {
        "q": "A 12 V battery is connected in series with a 4 Ω resistor and a 2 Ω resistor. What are the current and the PD across the 4 Ω resistor?",
        "o": [
          "Current = 6 A; PD across 4 Ω = 24 V",
          "Current = 2 A; PD across 4 Ω = 8 V",
          "Current = 3 A; PD across 4 Ω = 12 V",
          "Current = 2 A; PD across 4 Ω = 4 V"
        ],
        "a": 1,
        "e": "In series, R_total = 4 + 2 = 6 Ω, so I = 12 ÷ 6 = 2 A everywhere. PD across the 4 Ω resistor = 2 × 4 = 8 V (and 4 V across 2 Ω; 8 + 4 = 12 V)."
      },
      {
        "q": "A 4 Ω resistor and a 6 Ω resistor are connected in parallel across a 12 V battery. What is the total current leaving the battery?",
        "o": [
          "1.2 A",
          "2.0 A",
          "5.0 A",
          "10.0 A"
        ],
        "a": 2,
        "e": "Each parallel branch gets the full 12 V: I₁ = 12 ÷ 4 = 3 A and I₂ = 12 ÷ 6 = 2 A, so I_total = 3 + 2 = 5 A (giving R_total = 2.4 Ω < 4 Ω)."
      }
    ]
  },
  "ohmslaw": {
    "title": "Ohm’s law, I–V curves & sensors",
    "words": [
      [
        "Ohm’s Law",
        "V = I × R; I directly proportional to V at constant temperature"
      ],
      [
        "I–V graph slope",
        "gradient equals 1 ÷ R, so steeper line means lower resistance"
      ],
      [
        "Filament lamp curve",
        "S-curve flattens as heating makes metal ions vibrate more, raising resistance"
      ],
      [
        "Diode characteristic",
        "one-way valve: zero current in reverse bias, conducts steeply above ~0.7 V"
      ],
      [
        "L-U-R-D (LDR)",
        "Light Up → Resistance Down; semiconductor sensor for automatic streetlights"
      ],
      [
        "T-U-R-D (Thermistor)",
        "Temperature Up → Resistance Down; semiconductor sensor for AC thermostats"
      ]
    ],
    "qs": [
      {
        "q": "Why does the I–V graph of a glowing filament lamp curve flatter at higher potential differences?",
        "o": [
          "The tungsten melts into a semiconductor with extra free electrons",
          "Higher current heats the filament, making metal ions vibrate faster and collide more with electrons, increasing resistance",
          "The battery voltage stops pushing electrons once the bulb glows",
          "A flatter I–V graph actually means resistance has dropped to zero"
        ],
        "a": 1,
        "e": "Higher current raises filament temperature, so metal lattice ions vibrate faster and cause more frequent electron collisions, raising resistance."
      },
      {
        "q": "An LDR across a 12 V supply has a resistance of 200 Ω in bright sunlight and 4000 Ω in darkness. What happens to the current when it moves from sunlight into darkness?",
        "o": [
          "Drops from 0.06 A (60 mA) to 0.003 A (3 mA)",
          "Increases from 0.003 A to 0.06 A",
          "Stays constant at 0.06 A because the battery stays 12 V",
          "Increases 20 times from 0.06 A to 1.2 A"
        ],
        "a": 0,
        "e": "In bright light, I = 12 ÷ 200 = 0.06 A (60 mA). In darkness, resistance rises 20× to 4000 Ω, so current drops to 12 ÷ 4000 = 0.003 A (3 mA)."
      }
    ]
  },
  "power": {
    "title": "Electrical power, energy & 3-pin plugs",
    "words": [
      [
        "Electrical power",
        "rate of energy transfer in watts (J/s): P = I × V"
      ],
      [
        "Electrical energy",
        "E = P × t in joules; convert minutes × 60 to seconds"
      ],
      [
        "3-pin plug rhyme",
        "bLue Left (Neutral, 0 V), bRown Right (Live, 230 V), sTriped Top (Earth)"
      ],
      [
        "Earth + live fuse",
        "fault current surges down earth wire, melting live fuse to isolate 230 V"
      ],
      [
        "Circuit breaker",
        "safety switch (RCCB/MCB) acting faster than a fuse and easily reset"
      ],
      [
        "Double insulation",
        "plastic outer casing cannot become live, so no earth wire is needed"
      ]
    ],
    "qs": [
      {
        "q": "A 2300 W electric kettle runs on the 230 V mains for 2 minutes. What are its operating current, correct fuse (3 A, 5 A, or 13 A), and energy transferred?",
        "o": [
          "10 A; 5 A fuse; 4600 J",
          "10 A; 13 A fuse; 276 000 J (276 kJ)",
          "0.1 A; 3 A fuse; 276 J",
          "10 A; 13 A fuse; 4600 J"
        ],
        "a": 1,
        "e": "I = 2300 ÷ 230 = 10 A, so pick the next fuse above 10 A (13 A). Convert 2 min = 120 s: E = 2300 × 120 = 276 000 J = 276 kJ."
      },
      {
        "q": "Which wire colour, position, and safety component protect a metal-cased appliance inside a UK/Singapore 3-pin plug?",
        "o": [
          "Blue live wire on the left containing the fuse",
          "Brown neutral wire at the top connected to the metal case",
          "Brown live wire on the right containing the fuse, plus green/yellow earth wire at the top connected to the metal case",
          "Green/yellow live wire on the right carrying 230 V"
        ],
        "a": 2,
        "e": "bLue Left (Neutral, 0 V), bRown Right (Live, 230 V with fuse), sTriped Top (Earth, 0 V attached to metal casing)."
      }
    ]
  },
  "static": {
    "title": "Static electricity & charging by friction",
    "words": [
      [
        "Charging by friction",
        "rubbing two insulators transfers only negative electrons; protons never move"
      ],
      [
        "Gaining electrons",
        "an insulator that gains electrons becomes negatively charged (−)"
      ],
      [
        "Losing electrons",
        "an insulator that loses electrons is left positively charged (+)"
      ],
      [
        "Electrostatic forces",
        "like charges repel (+/+ or −/−); unlike charges attract (+/−)"
      ],
      [
        "Earthing strap",
        "copper cable draining static electrons safely to ground during aircraft refuelling"
      ]
    ],
    "qs": [
      {
        "q": "A pupil rubs a perspex (acrylic) rod with a dry woollen cloth and the perspex rod becomes positively charged. How did this happen?",
        "o": [
          "Positive protons rubbed off the woollen cloth onto the perspex rod",
          "Negatively charged electrons transferred off the perspex rod onto the woollen cloth",
          "Both protons and neutrons moved from the cloth to the rod",
          "Negatively charged electrons moved from the woollen cloth onto the perspex rod"
        ],
        "a": 1,
        "e": "Protons are locked inside atomic nuclei and never move. The perspex rod becomes positive because negative electrons transfer off it onto the cloth."
      },
      {
        "q": "Why do Changi Airport ground crew clip a copper earthing cable between a fuel tanker and an aircraft before pumping aviation fuel?",
        "o": [
          "To power the aircraft’s cabin lights with 230 V AC",
          "To magnetise the wings so fuel flows faster",
          "To drain static electrons built up by fuel friction safely to earth, preventing sparks",
          "To increase friction inside the fuel hose"
        ],
        "a": 2,
        "e": "Fuel rushing through hoses transfers electrons by friction; the copper earthing strap safely drains static charge to ground so no spark can ignite fuel vapour."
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
