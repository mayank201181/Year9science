/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'scientific-skills';
  var TTS_LANG = 'en-GB';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["Fair test", "Investigation changing only one independent variable while keeping all other factors constant."],
        ["Outlier (anomaly)", "Repeat reading far outside the tight cluster of other concordant measurements."],
        ["Zero error", "Systematic offset when an empty measuring instrument does not read zero."]
      ],
      qs: [
        { q: "Why can Neel NOT conclude from his first sugar test that 60 °C water dissolves sugar faster?", o: ["Because 60 °C is too cool to dissolve sugar", "Because he changed four variables at once: temperature, surface area, water volume, and stirring", "Because icing sugar never dissolves in hot water", "Because he used a stopwatch instead of a thermometer"], a: 1, e: "Changing four factors at once makes it impossible to tell which factor caused the faster dissolving — it is not a fair test." },
        { q: "Neel's marble-chip timings are 34.2 s, 34.6 s, 51.8 s, and 34.4 s. Which reading is the outlier that must be circled and excluded?", o: ["34.2 s", "34.6 s", "51.8 s", "34.4 s"], a: 2, e: "51.8 s sits far outside the tight 34.2–34.6 s cluster, so it is an anomalous result and must be excluded from the mean." }
      ]
    },
    variables: {
      title: "Variables, hypotheses & fair tests",
      words: [
        ["Independent variable (IV)", "The single factor you deliberately change across five or more equal intervals."],
        ["Dependent variable (DV)", "The factor you measure with a named instrument and unit to see the effect."],
        ["Control variables (CVs)", "Other influential factors kept constant using exact volume, mass, or concentration."],
        ["Valid investigation", "Fair test where only the independent variable changes, genuinely testing your hypothesis."],
        ["Testable hypothesis", "Clear prediction linking independent and dependent variables, backed by a scientific reason."],
        ["CORMS", "Method checklist: Change, Object/Organism, Repeats (3+), Measure (instrument + unit), Same controls."]
      ],
      qs: [
        { q: "A student tests how hydrochloric acid concentration affects the volume of hydrogen gas made with magnesium ribbon in 60 s. Which control variable is phrased correctly for full exam marks?", o: ["Keep the amount of acid the same", "Keep the volume of acid at 25 cm³ and the magnesium ribbon length at 3.0 cm", "Change both acid volume and concentration together", "Keep the volume of hydrogen gas constant at 60 cm³"], a: 1, e: "Never write vague 'amount' — specify exact measurable quantities like volume (25 cm³), length/mass (3.0 cm), and starting temperature (25 °C)." },
        { q: "When heating 50 cm³ of 1.0 mol/dm³ sulfuric acid with copper oxide, which row correctly pairs hazard, risk, and precaution?", o: ["Hazard: safety goggles; Risk: hot acid; Precaution: stand up", "Hazard: copper oxide; Risk: goggles fogging; Precaution: boil vigorously", "Hazard: hot dilute sulfuric acid (irritant); Risk: eye or skin splashes; Precaution: wear safety goggles and warm gently", "Hazard: 50 cm³ beaker; Risk: low temperature; Precaution: sit down while heating"], a: 2, e: "A risk assessment links the hazard (hot dilute sulfuric acid), the risk of harm (eye or skin splashes), and a matching precaution (safety goggles, gentle warming, standing up)." }
      ]
    },
    diagrams: {
      title: "2D diagrams, tables & data maths",
      words: [
        ["2D scientific diagram", "Ruled sharp-pencil cross-section with open necks, no shading, and straight uncrossed label lines."],
        ["Results table units", "Write units only in column headers (e.g. Time / s), never inside data cells."],
        ["Concordant repeats", "Repeat measurements that agree closely with one another in a tight cluster."],
        ["Mean (concordant)", "Sum of concordant readings divided by the count of remaining concordant trials."],
        ["Range & uncertainty", "Range is max minus min; uncertainty equals plus or minus half the range."],
        ["Percentage change", "Final minus initial, divided by the original initial value, multiplied by 100%."]
      ],
      qs: [
        { q: "Four gas-volume repeats are 28.4 cm³, 28.8 cm³, 19.5 cm³, and 28.6 cm³. Excluding the anomaly, what are the mean and concordant range?", o: ["Mean = 26.3 cm³, Range = 9.3 cm³", "Mean = 28.6 cm³, Range = 0.4 cm³", "Mean = 21.5 cm³, Range = 0.4 cm³", "Mean = 28.6 cm³, Range = 9.3 cm³"], a: 1, e: "Exclude 19.5 cm³: Mean = (28.4 + 28.8 + 28.6) ÷ 3 = 85.8 ÷ 3 = 28.6 cm³, and concordant range = 28.8 − 28.4 = 0.4 cm³ (uncertainty ± 0.2 cm³)." },
        { q: "A potato cylinder's mass rises from 4.00 g to 4.60 g after soaking in pure water. What is the percentage change in mass?", o: ["+13%", "+0.60%", "+15%", "+60%"], a: 2, e: "Change = 4.60 − 4.00 = +0.60 g. Divide by initial mass: (0.60 ÷ 4.00) × 100% = +15%." }
      ]
    },
    graphs: {
      title: "Graphs, gradients & PEE conclusions",
      words: [
        ["Categoric vs continuous", "Categoric IV uses a bar chart with gaps; continuous IV uses a scatter/line graph."],
        ["DRY MIX", "Dependent (Responding) variable on Y-axis; Manipulated (Independent) variable on X-axis."],
        ["SLAPUK", "Graph rules: linear Scale (>50%), Line of best fit, Axes, Points (×), Units, Key."],
        ["Directly proportional", "Straight line of best fit passing through the origin (0, 0); y ÷ x is constant."],
        ["Gradient (Δy ÷ Δx)", "Vertical change divided by horizontal change between two wide points on the best-fit line."],
        ["PEE conclusion", "Point (pattern), Evidence (quote two+ data values with units), and Explain (scientific reason)."]
      ],
      qs: [
        { q: "A straight line of best fit for spring extension (mm) against force (N) passes through (1.0, 6.0) and (5.0, 30.0). What is its gradient, and is extension directly proportional to force?", o: ["Gradient = 6.0 mm/N; yes, directly proportional because it is straight and passes through (0, 0)", "Gradient = 6.0 mm/N; no, because straight lines are never directly proportional", "Gradient = 4.0 mm/N; yes, directly proportional", "Gradient = 0.17 mm/N; no, because (1.0, 6.0) is not the origin"], a: 0, e: "Gradient = (30.0 − 6.0) ÷ (5.0 − 1.0) = 24.0 ÷ 4.0 = 6.0 mm/N. At x = 0, y = 0, so it is a straight line through the origin — directly proportional!" },
        { q: "Which statement correctly distinguishes interpolation from extrapolation?", o: ["Interpolation extends beyond your measured data and is risky; extrapolation stays inside and is reliable", "Both mean joining plotted graph dots with a zig-zag ruler line", "Interpolation estimates inside your measured range (reliable); extrapolation extends beyond it (risky)", "Extrapolation is only used for categoric bar charts with gaps"], a: 2, e: "Interpolation estimates a value inside your measured range (reliable), whereas extrapolation extends beyond your data (risky because the trend may change)." }
      ]
    },
    accuracy: {
      title: "Accuracy, precision & repeatability",
      words: [
        ["Accurate", "Measurement that lies close to the accepted true value."],
        ["Precise", "Repeat measurements tightly clustered around their mean with a small range."],
        ["Percentage error", "Gap between measured and true values, divided by true value, times 100%."],
        ["Repeatable", "Same person using the same kit and method obtains similar results."],
        ["Reproducible", "Different person, kit, or method independently produces the same scientific finding."]
      ],
      qs: [
        { q: "A student weighs a 50.0 g brass mass three times on an un-tared balance and records 52.5 g, 52.4 g, and 52.6 g. How should these results be described?", o: ["Accurate and precise", "Precise, but not accurate (mean is 2.5 g above the true value)", "Accurate mean, but low precision", "Neither accurate nor precise"], a: 1, e: "The repeat range is only 0.2 g (high precision), yet the mean (52.5 g) sits 2.5 g away from the 50.0 g true mass (low accuracy due to zero error)." },
        { q: "Several independent NEA monitoring stations across Singapore measure matching rainfall and PSI trends using separate sensors. Which term best describes this?", o: ["Reproducible", "Anomalous", "Parallax error", "Categoric"], a: 0, e: "When different equipment, teams, or sites obtain the same finding independently, the results are reproducible." }
      ]
    },
    errors: {
      title: "Errors, resolution & upgrades",
      words: [
        ["Systematic error", "Consistent shift in one direction reducing accuracy; cannot be fixed by taking repeats."],
        ["Random error", "Unpredictable scatter above and below the true value; reduced by repeats and a mean."],
        ["True value formula", "True value equals Measured reading minus Zero error (watch negative signs!)."],
        ["Resolution", "Smallest change an instrument can detect — the value of one smallest scale division."],
        ["Concrete upgrade", "Specific kit change (gas syringe, water bath, digital probe, light gate) reducing an error."]
      ],
      qs: [
        { q: "An uncalibrated balance reads −0.3 g when empty, and 42.5 g when holding a metal block. What is the true mass of the block?", o: ["42.2 g", "42.5 g", "42.8 g", "43.1 g"], a: 2, e: "True value = Measured − Zero error = 42.5 − (−0.3) = 42.5 + 0.3 = 42.8 g, because the balance started 0.3 g too low." },
        { q: "A 50 cm³ measuring cylinder has numbered marks every 10 cm³ divided into 10 equal small intervals. What is its resolution, and which upgrade better collects a soluble gas?", o: ["Resolution 10 cm³; be more careful", "Resolution 1 cm³; use a gas syringe for higher resolution and to prevent gas dissolving", "Resolution 0.1 cm³; use a Bunsen burner", "Resolution 5 cm³; take 20 more repeats to remove zero error"], a: 1, e: "Resolution = 10 cm³ ÷ 10 = 1 cm³. Replacing a water-trough measuring cylinder with a gas syringe gives higher resolution and stops soluble gas dissolving." }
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
