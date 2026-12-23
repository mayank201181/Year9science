/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'energy-and-efficiency';
  var TTS_LANG = 'en-GB';
  var CP = {
    cold: {
      title: 'Cold open: The 120% Efficiency Machine',
      words: [
        ['Conservation of energy', 'energy cannot be created or destroyed, only shifted or dissipated'],
        ['Efficiency limit', 'no real machine can exceed 1 or 100% efficiency'],
        ['Pathways vs stores', 'light, sound, and electricity are transfer pathways, never energy stores'],
        ['Dissipation', 'energy spreading thinly into the thermal store of the surroundings']
      ],
      qs: [
        {
          q: 'Why is Neel\u2019s claim of a 120% efficient scooter physically impossible?',
          o: [
            'Scooters only work on downhill slopes',
            'Efficiency above 100% would create energy out of nothing',
            'Light cannot travel through air',
            'Efficiency is always measured in joules'
          ],
          a: 1,
          e: 'By the Law of Conservation of Energy, useful output can never exceed total input, so efficiency cannot exceed 100%.'
        },
        {
          q: 'Why is painting a soup flask matt black a blunder if you want soup to stay hot?',
          o: [
            'Matt black is the best emitter of infrared radiation, so soup cools faster',
            'Matt black stops conduction in solids',
            'Matt black creates a vacuum inside',
            'Matt black reflects all infrared waves back in'
          ],
          a: 0,
          e: 'Matt (dull) black surfaces are the best emitters and absorbers of infrared radiation, making hot soup lose thermal energy faster.'
        }
      ]
    },
    stores: {
      title: 'Energy stores, pathways & conservation',
      words: [
        ['8 energy stores', 'kinetic, GPE, elastic, thermal, chemical, nuclear, magnetic, electrostatic'],
        ['4 transfer pathways', 'M-E-H-R: mechanical working, electrical working, heating, and radiation'],
        ['Joule (J)', 'SI unit of energy; 1 kJ = 1000 J, 1 MJ = 1 000 000 J'],
        ['Closed system', 'no energy enters or leaves; total energy before equals total after'],
        ['Dissipated energy', 'wasted energy spread into the thermal store of the surroundings'],
        ['Box-and-Arrow Check', 'states belong in store boxes; actions belong on pathway arrows']
      ],
      qs: [
        {
          q: 'A battery-powered toy car uses 200 J from its chemical store and gains 75 J in its kinetic store. How much energy is dissipated to the surroundings?',
          o: ['75 J', '125 J', '200 J', '275 J'],
          a: 1,
          e: 'By conservation of energy, dissipated energy = total input \u2212 useful output = 200 J \u2212 75 J = 125 J.'
        },
        {
          q: 'In an ideal closed system (zero air resistance), a falling ball starts with 180 J of GPE. When its GPE drops to 65 J, what is its kinetic store?',
          o: ['65 J', '115 J', '180 J', '245 J'],
          a: 1,
          e: 'Total mechanical energy stays 180 J throughout the fall, so kinetic energy = 180 J \u2212 65 J = 115 J.'
        }
      ]
    },
    sankey: {
      title: 'Sankey diagrams & efficiency',
      words: [
        ['Sankey diagram', 'arrow width shows energy or power; arrow length does not matter'],
        ['Efficiency formula', 'useful output divided by total input, times 100% for a percentage'],
        ['Efficiency guardrails', 'no units; always between 0 and 1, or 0% and 100%'],
        ['Reducing waste', 'lubrication, streamlining, thermal insulation, and tightening loose parts boost efficiency'],
        ['Regenerative braking', 'runs train or EV motors backwards as generators to recover kinetic energy']
      ],
      qs: [
        {
          q: 'An electric motor takes in 800 J electrically and transfers 600 J usefully to lift a crate. What is its efficiency?',
          o: ['25%', '60%', '75%', '133%'],
          a: 2,
          e: 'Efficiency = (600 J \u00f7 800 J) \u00d7 100% = 0.75 \u00d7 100% = 75% (with 200 J wasted thermally).'
        },
        {
          q: 'A wind turbine is 35% (0.35) efficient and generates 420 kJ of useful electrical energy. What was the total kinetic energy input from the wind?',
          o: ['147 kJ', '455 kJ', '1200 kJ', '1470 kJ'],
          a: 2,
          e: 'Rearrange to Total input = Useful \u00f7 Efficiency = 420 kJ \u00f7 0.35 = 1200 kJ (larger than useful output).'
        }
      ]
    },
    thermal: {
      title: 'Conduction, convection & IR radiation',
      words: [
        ['Conduction', 'mainly solids; vibrating particles collide, plus fast free electrons in metals'],
        ['Convection (H-E-D-R-S)', 'fluids only: heated, expands, density decreases, warm rises, cool sinks'],
        ['Infrared (IR) radiation', 'electromagnetic wave emitted by all objects; travels through a vacuum'],
        ['Matt black surface', 'best absorber and best emitter of infrared radiation'],
        ['Shiny silver surface', 'best reflector and poorest absorber or emitter of infrared radiation'],
        ['Vacuum flask', 'vacuum stops conduction and convection; silvered walls reflect IR; plastic lid insulates']
      ],
      qs: [
        {
          q: 'Why does a warm fluid rise in a convection current?',
          o: [
            'Heat itself is a light gas that floats upward',
            'Individual molecules lose mass when heated',
            'Heated fluid expands, becomes less dense, and rises as cooler denser fluid sinks',
            'Delocalised electrons push the liquid upward'
          ],
          a: 2,
          e: 'Never write "heat rises": heated fluid expands so the same mass fills a larger volume, lowering density so it rises.'
        },
        {
          q: 'An uninsulated wall transfers 2400 W of thermal energy outside. Cavity wall foam cuts heat loss by 65%. What is the new rate of energy loss?',
          o: ['840 W', '1560 W', '1750 W', '2335 W'],
          a: 0,
          e: 'Power saved = 0.65 \u00d7 2400 = 1560 W, leaving a new heat loss of 2400 \u2212 1560 = 840 W (or 0.35 \u00d7 2400 W).'
        }
      ]
    },
    workpower: {
      title: 'Work done, power & store equations',
      words: [
        ['Work done (W = F \u00d7 d)', 'energy transferred in joules when force (N) moves distance (m)'],
        ['Power (P = E \u00f7 t)', 'rate of energy transfer in watts; 1 W = 1 J/s'],
        ['SI Unit Audit', 'convert minutes \u00d760 to s, cm \u00f7100 to m, kW \u00d71000 to W'],
        ['Zero mechanical work', 'holding a heavy object still does 0 J work because d = 0'],
        ['GPE (E\u209a = m g h)', 'gravitational potential energy from mass, gravitational field strength, and vertical height'],
        ['Kinetic energy (\u00bd m v\u00b2)', 'energy of motion; doubling speed quadruples kinetic energy']
      ],
      qs: [
        {
          q: 'A student pushes a lab trolley with a steady 45 N force over 8.0 m in 6.0 s. What are the work done and power?',
          o: [
            'Work = 360 J; Power = 60 W',
            'Work = 360 J; Power = 2160 W',
            'Work = 53 J; Power = 8.8 W',
            'Work = 270 J; Power = 45 W'
          ],
          a: 0,
          e: 'First find work done: W = 45 N \u00d7 8.0 m = 360 J. Then power: P = 360 J \u00f7 6.0 s = 60 W.'
        },
        {
          q: 'A 2.4 kW electric kettle is switched on for 1.5 minutes. How much energy does it transfer?',
          o: ['3.6 J', '3600 J', '216 000 J (216 kJ)', '144 000 J (144 kJ)'],
          a: 2,
          e: 'Convert to SI units first: 2.4 kW = 2400 W and 1.5 min = 90 s. Then E = 2400 \u00d7 90 = 216 000 J (216 kJ).'
        }
      ]
    },
    resources: {
      title: 'Renewable & non-renewable resources',
      words: [
        ['Non-renewable resources', 'finite supplies: coal, oil, natural gas (fossil fuels) and nuclear uranium'],
        ['Renewable resources', 'naturally replenished: solar, wind, hydroelectric, tidal, wave, geothermal, and biomass'],
        ['Nuclear distinction', 'emits zero CO\u2082 during operation yet is non-renewable with radioactive waste'],
        ['Tengeh floating solar', '60 MW Singapore reservoir PV farm where water cools panels for efficiency'],
        ['Two-Axis Evaluation', 'always weigh both an environmental factor and a practical factor']
      ],
      qs: [
        {
          q: 'Which statement accurately classifies nuclear power?',
          o: [
            'Renewable and emits CO\u2082 during electricity generation',
            'Renewable and emits zero CO\u2082 during electricity generation',
            'Non-renewable and emits zero CO\u2082 during electricity generation',
            'Non-renewable and emits large amounts of CO\u2082 during operation'
          ],
          a: 2,
          e: 'Nuclear fuel (uranium) is finite so it is non-renewable, even though nuclear fission emits zero CO\u2082 while generating electricity.'
        },
        {
          q: 'Why is a floating solar farm on Tengeh Reservoir well suited to Singapore compared with geothermal or huge onshore wind farms?',
          o: [
            'Singapore has active volcanoes and steep mountain valleys',
            'Singapore has strong sunshine, limited spare land, and water cools panels to boost efficiency',
            'Solar panels produce steady power all night without storage',
            'Reservoirs create nuclear fuel naturally'
          ],
          a: 1,
          e: 'Singapore lacks volcanoes, steep hills, and strong steady wind, so water-cooled floating solar on reservoirs uses sunny space efficiently.'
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
