/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var TOPIC_ID = 'further-forces';
  var TTS_LANG = 'en-GB';
  var CP = {
    cold: {
      title: 'Cold open: The Parachute That Flew Upward',
      words: [
        ['Parachute deceleration', 'huge upward drag creates an upward resultant force, slowing downward fall'],
        ['Y-axis check', 'always read the vertical axis before interpreting any motion graph'],
        ['Area unit conversion', '1 m\u00b2 equals 100 cm times 100 cm, or 10 000 cm\u00b2'],
        ['Spring extension', 'extra length stretched beyond the original unstretched length, never total length']
      ],
      qs: [
        {
          q: 'Why is Neel\u2019s claim that opening a parachute blasts a skydiver upward incorrect?',
          o: [
            'Gravity switches off as soon as the canopy opens',
            'The upward resultant force makes the skydiver decelerate while still falling downward',
            'Air resistance always points downward during a skydive',
            'Parachutes decrease the skydiver\u2019s mass to zero'
          ],
          a: 1,
          e: 'Opening a parachute spikes upward drag above weight, creating an upward resultant force that decelerates the skydiver downward.'
        },
        {
          q: 'What does a horizontal line above zero represent on a velocity\u2013time graph?',
          o: [
            'The object has completely stopped moving',
            'The object is accelerating rapidly',
            'The object is moving at a steady constant velocity',
            'The object is reversing back to the start'
          ],
          a: 2,
          e: 'Always check the y-axis first: a horizontal line above zero on a velocity\u2013time graph means constant non-zero velocity.'
        }
      ]
    },
    newton: {
      title: 'Resultant forces, Newton\u2019s laws & skydivers',
      words: [
        ['Scalar vs vector', 'scalars have size only; vectors have both size and direction'],
        ['Newton\u2019s First Law', 'zero resultant force keeps rest still and moving objects at constant velocity'],
        ['Newton\u2019s Second Law', 'F = m \u00d7 a; resultant force equals mass times acceleration'],
        ['Newton\u2019s Third Law', 'interacting objects exert equal and opposite forces of the same type'],
        ['Mass vs weight', 'mass (kg) stays constant everywhere; weight (N = m \u00d7 g) varies with gravity'],
        ['Terminal velocity', 'steady falling speed reached when upward air resistance equals downward weight']
      ],
      qs: [
        {
          q: 'A 1200 kg electric car has a 4200 N forward driving force and 1800 N of resistive drag and friction. What are its resultant force and acceleration?',
          o: [
            '6000 N forward; 5.0 m/s\u00b2',
            '2400 N forward; 2.0 m/s\u00b2',
            '4200 N forward; 3.5 m/s\u00b2',
            '1800 N backward; 1.5 m/s\u00b2'
          ],
          a: 1,
          e: 'Subtract opposing forces first: F_res = 4200 \u2212 1800 = 2400 N forward. Then a = F \u00f7 m = 2400 \u00f7 1200 = 2.0 m/s\u00b2.'
        },
        {
          q: 'An astronaut has a mass of 72 kg on Earth (g = 10 N/kg). What are her mass and weight on the Moon (g = 1.6 N/kg)?',
          o: [
            'Mass = 11.5 kg; Weight = 720 N',
            'Mass = 72 kg; Weight = 720 N',
            'Mass = 72 kg; Weight = 115.2 N',
            'Mass = 115.2 kg; Weight = 72 N'
          ],
          a: 2,
          e: 'Mass never depends on gravity so it stays 72 kg; Moon weight = m \u00d7 g = 72 \u00d7 1.6 = 115.2 N.'
        }
      ]
    },
    graphs: {
      title: 'Distance\u2013time & velocity\u2013time graphs',
      words: [
        ['Average speed', 'total distance divided by total time including stops, in m/s'],
        ['Acceleration', 'rate of change of velocity, a = (v \u2212 u) \u00f7 t, in m/s\u00b2'],
        ['Distance\u2013time gradient', 'slope equals speed; horizontal line means stationary; steeper means faster'],
        ['Velocity\u2013time gradient', 'slope equals acceleration; negative downward slope means constant deceleration'],
        ['Velocity\u2013time area', 'total area under the velocity\u2013time graph equals total distance travelled'],
        ['G-A-A-D mnemonic', 'on v\u2013t graphs: Gradients Are Acceleration and Area equals Distance']
      ],
      qs: [
        {
          q: 'A cyclist rides 180 m in 15 s, stops for 10 s at traffic lights, then rides 120 m in 15 s. What is her overall average speed?',
          o: ['7.5 m/s', '10.0 m/s', '12.0 m/s', '15.0 m/s'],
          a: 0,
          e: 'Include the stop in total time: total distance = 180 + 120 = 300 m, total time = 15 + 10 + 15 = 40 s, so 300 \u00f7 40 = 7.5 m/s.'
        },
        {
          q: 'An MRT train accelerates uniformly from 0 to 20 m/s in 10 s, cruises at 20 m/s for 25 s, then brakes uniformly to rest in 5 s. What total distance does it travel?',
          o: ['500 m', '550 m', '600 m', '650 m'],
          a: 3,
          e: 'Add areas under the v\u2013t graph: Triangle 1 (\u00bd \u00d7 10 \u00d7 20 = 100 m) + Rectangle (25 \u00d7 20 = 500 m) + Triangle 2 (\u00bd \u00d7 5 \u00d7 20 = 50 m) = 650 m.'
        }
      ]
    },
    pressure: {
      title: 'Pressure in solids, liquids & gases',
      words: [
        ['Solid pressure', 'P = F \u00f7 A; measured in pascals (1 Pa = 1 N/m\u00b2) or N/cm\u00b2'],
        ['Area conversion', '1 m\u00b2 = 10 000 cm\u00b2; divide cm\u00b2 by 10 000 for m\u00b2'],
        ['Multi-contact check', 'multiply one shoe area by 2 or one tyre area by 4'],
        ['Liquid pressure', 'acts equally in all directions and increases with depth and liquid density'],
        ['Gas pressure', 'caused by fast-moving gas particles colliding with the inner container walls'],
        ['Atmospheric pressure', 'caused by the weight of the air above (~101 000 Pa at sea level); drops with altitude']
      ],
      qs: [
        {
          q: 'A 600 N hiker switches from boots (0.04 m\u00b2 total area) to wide snowshoes (0.24 m\u00b2 total area). How does the pressure on the snow change?',
          o: [
            'Increases from 2500 Pa to 15 000 Pa',
            'Drops from 15 000 Pa to 2500 Pa (one-sixth the pressure)',
            'Stays constant at 600 Pa because weight did not change',
            'Drops to zero pascals because snowshoes float'
          ],
          a: 1,
          e: 'Boots: 600 \u00f7 0.04 = 15 000 Pa. Snowshoes: 600 \u00f7 0.24 = 2500 Pa. Increasing area 6 times cuts pressure to one-sixth.'
        },
        {
          q: 'A 36 N rectangular brick rests on a 15 cm by 8 cm face (area 120 cm\u00b2). What pressure does it exert in pascals (N/m\u00b2)?',
          o: ['0.30 Pa', '30 Pa', '3000 Pa', '4320 Pa'],
          a: 2,
          e: 'Convert area to m\u00b2 by dividing by 10 000: 120 \u00f7 10 000 = 0.012 m\u00b2. Then P = 36 \u00f7 0.012 = 3000 Pa.'
        }
      ]
    },
    moments: {
      title: 'Moments, levers & equilibrium',
      words: [
        ['Moment of a force', 'turning effect about a pivot: M = F \u00d7 d, measured in Nm'],
        ['Perpendicular distance', 'measured at right angles from pivot to force; convert cm \u00f7 100 to m'],
        ['Lever', 'force multiplier letting a small effort far from pivot lift a heavy load'],
        ['Principle of Moments', 'in equilibrium, sum of clockwise moments equals sum of anticlockwise moments'],
        ['Clock = Anti-Clock', 'add moments on each side separately and balance them around the pivot']
      ],
      qs: [
        {
          q: 'Maya (400 N) sits 1.8 m to the left of a seesaw\u2019s central pivot. How far to the right must her 600 N brother sit so the seesaw balances?',
          o: ['1.2 m', '1.8 m', '2.7 m', '3.0 m'],
          a: 0,
          e: 'Anticlockwise moment = 400 \u00d7 1.8 = 720 Nm. For equilibrium, 600 \u00d7 d = 720, so d = 720 \u00f7 600 = 1.2 m.'
        },
        {
          q: 'How does a crowbar let a 200 N push lift a 1000 N boulder without violating conservation of energy?',
          o: [
            'The crowbar creates extra energy inside the steel pivot',
            'The boulder loses 800 N of weight while being lifted',
            'Friction eliminates the boulder\u2019s gravitational force',
            'Your hand pushes 5 times further so work in equals work out; levers multiply force, never energy'
          ],
          a: 3,
          e: 'Work in (200 N \u00d7 5d = 1000d) equals work out (1000 N \u00d7 d): levers act as force multipliers, never energy multipliers.'
        }
      ]
    },
    hooke: {
      title: 'Hooke\u2019s law & stretching springs',
      words: [
        ['Extension (e)', 'stretched length minus original unstretched length; E is Extra, never Entire'],
        ['Hooke\u2019s Law', 'F = k \u00d7 e; extension is directly proportional to force within the limit'],
        ['Spring constant (k)', 'spring stiffness in N/m; equals the gradient of a Force\u2013Extension graph'],
        ['Elastic deformation', 'the spring returns to its exact original length when the force is removed'],
        ['Plastic deformation', 'past the elastic limit, the spring stays permanently stretched when unloaded']
      ],
      qs: [
        {
          q: 'A steel spring has an unstretched length of 12 cm and stretches to a total length of 27 cm under a 6.0 N weight. What is its spring constant k?',
          o: ['22.2 N/m', '27 N/m', '40 N/m', '50 N/m'],
          a: 2,
          e: 'Subtract original length first: e = 27 \u2212 12 = 15 cm = 0.15 m. Then k = F \u00f7 e = 6.0 \u00f7 0.15 = 40 N/m.'
        },
        {
          q: 'What happens if a spring is stretched beyond its limit of proportionality and elastic limit?',
          o: [
            'Its spring constant becomes infinite and it cannot stretch further',
            'The Force\u2013Extension graph curves and the spring stays permanently stretched (plastic deformation)',
            'It obeys Hooke\u2019s Law even more accurately and snaps back faster',
            'Its extension drops back to zero while the weight is still hanging'
          ],
          a: 1,
          e: 'Past the limit of proportionality, force and extension are no longer proportional; past the elastic limit, the spring suffers permanent plastic (inelastic) deformation.'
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
