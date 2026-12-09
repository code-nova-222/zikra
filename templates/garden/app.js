/* Engagement: "The garden". Do not edit per customer: edit data.js instead.
   Flow: water the seed -> a bud per memory -> pluck the daisy -> the invitation. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar", Q = new URLSearchParams(location.search);
  var UI = { ar: {"next": "كمّل", "send": "ابعت ردّك على واتساب", "name": "اسمك", "guests": "عدد الأفراد", "map": "افتح الخريطة", "d": "يوم", "h": "ساعة", "m": "دقيقة", "s": "ثانية", "today": "النهارده اليوم الحلو 🤍", "again": "من الأول", "soundOn": "تشغيل الصوت", "soundOff": "كتم الصوت", "hold": "اضغط مطوّل على الرشّاشة واسقي البذرة", "keep": "كمّل سقي… 💧", "tapBud": "المس كل برعم عشان يفتّح", "pluck": "اقطف ورقة ورقة", "invite": "ودلوقتي…"},
    en: {"next": "Continue", "send": "Reply on WhatsApp", "name": "Your name", "guests": "Guests", "map": "Open in Maps", "d": "Days", "h": "Hours", "m": "Min", "s": "Sec", "today": "Today is the day 🤍", "again": "Start over", "soundOn": "Sound on", "soundOff": "Mute", "hold": "Press and hold the watering can", "keep": "Keep watering… 💧", "tapBud": "Touch each bud to open it", "pluck": "Pluck the petals one by one", "invite": "And now…"} };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || "";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, txt, fn) { var b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function svg(html, cls) { var s = el("span", cls); s.innerHTML = html; return s; }
  function num(n) { return L === "ar" ? Number(n).toLocaleString("ar-EG", { useGrouping: false }) : String(n); }
  function center(n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pic(p, cls) {   // a photo when there is one, else the emoji
    var d = el("div", "pic " + (cls || "")); p = p || {};
    if (p.photo) { var im = el("img"); im.src = p.photo; im.alt = p.caption || p.text || ""; im.loading = "lazy"; d.appendChild(im); } else d.textContent = p.emoji || "🤍";
    return d;
  }
  function later(fn, ms) { return setTimeout(fn, reduce ? Math.min(ms, 120) : ms); }

  /* ---------- sound: short effects tied to actions, silence in between. No music, no hum, no voice. ---------- */
  var S = { ctx: null, on: D.sounds !== false, master: null, nb: null, b: null };
  var SP_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  var SP_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  function ac() {
    if (D.sounds === false) return null;
    if (!S.ctx) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      S.ctx = new C(); S.master = S.ctx.createGain(); S.master.gain.value = S.on ? 1 : 0; S.master.connect(S.ctx.destination);
      S.b = btn("sound", null, function () { S.on = !S.on; S.master.gain.setTargetAtTime(S.on ? 1 : 0, S.ctx.currentTime, .05); paint(); });
      document.body.appendChild(S.b); paint();
    }
    if (S.ctx.state === "suspended") S.ctx.resume();
    return S.ctx;
  }
  function paint() { S.b.innerHTML = S.on ? SP_ON : SP_OFF; S.b.setAttribute("aria-label", S.on ? T.soundOff : T.soundOn); }
  function env(g, t, peak, a, d) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  function hiss(t, f, q, peak, a, d, to) {
    var c = S.ctx; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; fl.type = "bandpass"; fl.Q.value = q; fl.frequency.setValueAtTime(f, t);
    if (to) fl.frequency.exponentialRampToValueAtTime(to, t + a + d);
    env(g, t, peak, a, d); s.connect(fl); fl.connect(g); g.connect(S.master); s.start(t, Math.random()); s.stop(t + a + d + .05);
  }
  function thump(t, f0, f1, peak, d, type) {   // one short knock or blip: the pitch moves, nothing is held
    var c = S.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type || "sine";
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d * .8);
    env(g, t, peak, .004, d); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + d + .05);
  }
  function at(d) { var c = ac(); return c ? c.currentTime + (d || 0) : -1; }
  var sfx = {
    tap: function () { var t = at(); if (t < 0) return; hiss(t, 1900, 1.6, .14, .002, .04); },
    pop: function (d) { var t = at(d); if (t < 0) return; thump(t, 900, 180, .16, .07); hiss(t, 2600, 1.4, .1, .001, .04); },
    paper: function (d) { var t = at(d); if (t < 0) return; hiss(t, 1800, .7, .09, .05, .3); hiss(t + .15, 3200, 1, .05, .02, .15); },
    whoosh: function () { var t = at(); if (t < 0) return; hiss(t, 380, .7, .08, .22, .4, 1600); },
    sparkle: function (d) { var t = at(d); if (t < 0) return; for (var i = 0; i < 12; i++) { var f = 2600 + Math.random() * 2600; thump(t + i * .045 + Math.random() * .03, f, f * 1.08, .025, .12); } },
    thud: function (d) { var t = at(d); if (t < 0) return; thump(t, 120, 50, .35, .25); hiss(t, 500, .8, .06, .005, .12); },
    ding: function (d) { var t = at(d); if (t < 0) return; thump(t, 1760, 1740, .07, .9); thump(t, 2640, 2620, .025, .6); },
    coin: function (d) { var t = at(d); if (t < 0) return; thump(t, 1900, 1880, .06, .12, "square"); thump(t + .07, 2500, 2480, .05, .25, "square"); },
    bloop: function (d) { var t = at(d); if (t < 0) return; var f = 260 + Math.random() * 240; thump(t, f, f * 2.3, .1, .1); },
    scratch: function () { var t = at(); if (t < 0) return; hiss(t, 3500, 2, .05, .005, .06); },
    water: function (d) { var t = at(d); if (t < 0) return; for (var i = 0; i < 6; i++) { var f = 400 + Math.random() * 700, tt = t + Math.random() * .5; thump(tt, f, f * 2.2, .03, .08); } hiss(t, 1200, .6, .05, .1, .6); },
    creak: function () { var t = at(); if (t < 0) return; var c = S.ctx, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth";
      o.frequency.setValueAtTime(70, t); o.frequency.linearRampToValueAtTime(110, t + .5); o.frequency.linearRampToValueAtTime(80, t + .9); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = 4;
      env(g, t, .05, .1, .9); o.connect(f); f.connect(g); g.connect(S.master); o.start(t); o.stop(t + 1.1); }
  };
  document.addEventListener("visibilitychange", function () { if (S.ctx) { if (document.hidden) S.ctx.suspend(); else S.ctx.resume(); } });

  /* ---------- confetti ---------- */
  var cv = document.getElementById("fx"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; } fit(); addEventListener("resize", fit);
  function burst(x, y, n, cols, shape) {
    if (reduce) return; cols = cols || CONFETTI;
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = 5 + Math.random() * 9; bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 3 + Math.random() * 4, c: cols[i % cols.length], rot: Math.random() * 6, sh: shape }); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) {
      b.vy += .22; b.vx *= .985; b.x += b.vx; b.y += b.vy; b.rot += .1; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot); cx.fillStyle = b.c;
      if (b.sh) { cx.font = (b.r * 4) + "px serif"; cx.fillText(b.sh, 0, 0); } else { cx.beginPath(); cx.ellipse(0, 0, b.r, b.r * .55, 0, 0, 7); cx.fill(); }
      cx.restore();
    });
    bits = bits.filter(function (b) { return b.y < innerHeight + 30; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- screens: one at a time ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(cls, build, show) { var s = el("section", "screen " + (cls || "")); app.appendChild(s); build(s, screens.length); screens.push(s); onShow.push(show || null); return s; }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); screens[i].scrollTop = 0; if (onShow[i]) onShow[i](screens[i]); }
  function next(i, label, cls) { return btn("btn " + (cls || ""), label || T.next, function () { sfx.tap(); go(i + 1); }); }

  /* ---------- the day: a live countdown ---------- */
  function countdown(date) {
    var box = el("div", "count"), cells = [T.d, T.h, T.m, T.s].map(function (l) { var c = el("div"), b = el("b"); add(c, b, el("small", null, l)); box.appendChild(c); return b; });
    (function tick() {
      var ms = new Date(date) - Date.now();
      if (!(ms > 0)) { box.innerHTML = ""; box.appendChild(el("p", "today", T.today)); return; }
      var s = Math.floor(ms / 1000); [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (v, k) { cells[k].textContent = num(v); });
      setTimeout(tick, 1000);
    })();
    return box;
  }
  /* ---------- RSVP: name and number of guests, sent on WhatsApp ---------- */
  function rsvp(R) {
    if (!R || !R.whatsapp) return null;
    var box = el("div", "rsvp"), name = el("input", "inp"), n = 1, max = Math.max(1, parseInt(Q.get("n"), 10) || R.max || 6), val = el("b", null, num(1));
    name.placeholder = T.name; name.value = (Q.get("to") || "").slice(0, 60); name.setAttribute("aria-label", T.name);
    var st = el("div", "stepper");
    add(st, btn("st", "−", function () { if (n > 1) { n--; val.textContent = num(n); sfx.tap(); } }), val, btn("st", "+", function () { if (n < max) { n++; val.textContent = num(n); sfx.tap(); } }));
    var send = btn("btn", T.send, function () {
      var nm = name.value.trim(); if (!nm) { name.focus(); name.classList.add("err"); return; }
      var msg = (R.message || "{name} - {n}").replace("{name}", nm).replace("{n}", num(n));
      sfx.pop(); window.open("https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
    name.addEventListener("input", function () { name.classList.remove("err"); });
    add(box, name, el("p", "lbl", T.guests), st, send);
    return box;
  }
  function mapLink(href) { if (!href) return null; var a = el("a", "btn ghost", T.map); a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; }
  var CONFETTI = ["#E46A8C", "#F29BB0", "#B98AE0", "#FFD36B", "#6FB07A"];

  var COLS = ["#E46A8C", "#F29BB0", "#B98AE0", "#F6A46B", "#E46A8C", "#F29BB0"];
  function FLOWER(c) { return '<svg viewBox="0 0 40 40">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="20" cy="10" rx="7" ry="10" fill="' + c + '" transform="rotate(' + a + ' 20 20)"/>'; }).join("") + '<circle cx="20" cy="20" r="6" fill="#FFD36B"/></svg>'; }
  var DECOR = null;

  /* 0. a seed in a pot: hold the watering can until it grows into a garden */
  screen("seed", function (s, i) {
    var stage = el("div", "plant");
    stage.innerHTML = '<svg class="stem" viewBox="0 0 200 260"><path class="sp" d="M100 258C100 210 70 186 80 146S122 92 100 34" fill="none" stroke="#4E8A5B" stroke-width="7" stroke-linecap="round"/>' +
      '<path class="leaf" d="M84 176c-30-6-40-26-38-36 16 0 34 14 38 36z" fill="#6FB07A"/><path class="leaf" d="M108 116c28-8 40-26 38-38-16 0-34 14-38 38z" fill="#6FB07A"/><path class="leaf" d="M92 76c-22-4-30-18-30-26 12 0 26 10 30 26z" fill="#6FB07A"/></svg>';
    var flowers = el("div", "flowers");
    [[50, 0], [24, 16], [76, 14], [34, 34], [66, 32]].forEach(function (p, k) { var f = svg(FLOWER(COLS[k]), "flower"); f.style.left = p[0] + "%"; f.style.top = p[1] + "%"; flowers.appendChild(f); });
    stage.appendChild(flowers);
    var pot = svg('<svg viewBox="0 0 160 110"><path d="M12 14h136l-16 92H28z" fill="#D9825B"/><rect x="2" y="2" width="156" height="24" rx="7" fill="#E89A72"/><path d="M44 62q36 18 72 0" stroke="#C06D49" stroke-width="5" fill="none" stroke-linecap="round"/></svg>', "pot");
    var names = el("h1", "names fade"); add(names, el("span", null, D.her), el("i", null, "🌷"), el("span", null, D.him));
    var drops = el("div", "drops");
    var can = btn("can", null, null); can.setAttribute("aria-label", T.hold);
    can.innerHTML = '<svg viewBox="0 0 130 90"><path d="M22 30h56v50H22z" fill="#7FB3C9" stroke="#3A5E6E" stroke-width="4" stroke-linejoin="round"/><path d="M78 44l36-24 6 7-38 30" fill="#7FB3C9" stroke="#3A5E6E" stroke-width="4" stroke-linejoin="round"/><path d="M32 30q18-28 36 0" fill="none" stroke="#3A5E6E" stroke-width="5"/><circle cx="118" cy="22" r="5" fill="#3A5E6E"/></svg>';
    var bar = el("div", "grow"), fill = el("i"); bar.appendChild(fill);
    var hint = el("p", "hint", T.hold), line = el("p", "line fade", D.bloomLine), nx = next(i, null, "fade");
    stage.appendChild(can);
    add(s, el("p", "seedline", D.seed), names, stage, pot, drops, bar, hint, line, nx);
    var path = stage.querySelector(".sp"), len = 0, leaves = stage.querySelectorAll(".leaf");
    var g = 0, holding = false, last = 0, done = false, lastSnd = 0;
    s._init = function () { if (len) return; len = path.getTotalLength(); path.style.strokeDasharray = len; path.style.strokeDashoffset = len; };
    function step(ts) {
      if (!holding || done) return;
      var dt = last ? Math.min(ts - last, 50) : 16; last = ts; g = Math.min(1, g + dt / 2600);
      path.style.strokeDashoffset = len * (1 - g); fill.style.width = (g * 100) + "%";
      leaves.forEach(function (lf, k) { lf.classList.toggle("on", g > .25 + k * .22); });
      if (Math.random() < .55) { var d = el("i"); d.style.left = (40 + Math.random() * 20) + "%"; drops.appendChild(d); setTimeout(function () { d.remove(); }, 700); }
      if (ts - lastSnd > 420) { sfx.water(); lastSnd = ts; }
      if (g >= 1) bloom(); else requestAnimationFrame(step);
    }
    function hold(e) { if (done || holding) return; if (e) e.preventDefault(); s._init(); holding = true; last = 0; can.classList.add("pour"); hint.textContent = T.keep; requestAnimationFrame(step); }
    function stop() { holding = false; can.classList.remove("pour"); }
    can.addEventListener("pointerdown", hold);
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { can.addEventListener(ev, stop); });
    can.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") hold(e); });
    can.addEventListener("keyup", stop);
    can.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    function bloom() {
      done = true; stop(); hint.style.visibility = "hidden"; can.classList.add("away"); bar.classList.add("away");
      flowers.querySelectorAll(".flower").forEach(function (f, k) { later(function () { f.classList.add("on"); sfx.pop(); }, 150 + k * 200); });
      later(function () { names.classList.add("in"); line.classList.add("in"); nx.classList.add("in"); var c = center(stage); burst(c[0], c[1] - 60, 50); sfx.sparkle(); }, 1300);
    }
  }, function (s) { s._init(); });

  /* 1. one bud for each memory: touch it and it opens */
  screen("scroll", function (s, i) {
    var list = el("div", "vine"), M = D.memories || [], left = M.length, nx = next(i, null, "fade");
    M.forEach(function (m, k) {
      var row = el("div", "mem"), bud = btn("bud", null, null), card = el("div", "mcard");
      bud.innerHTML = FLOWER(COLS[k % COLS.length]); bud.setAttribute("aria-label", T.tapBud);
      add(card, pic(m, "mpic"), el("p", null, m.text));
      bud.onclick = function () {
        if (row.classList.contains("open")) return; row.classList.add("open"); sfx.pop(); sfx.sparkle(.1);
        if (--left === 0) later(function () { nx.classList.add("in"); }, 700);
      };
      add(row, bud, card); list.appendChild(row);
    });
    add(s, el("h2", "h", D.memoriesTitle), el("p", "hint", T.tapBud), list, nx);
  });

  /* 2. pluck the daisy: every petal says something sweet, the last one says yes */
  screen("", function (s, i) {
    var n = D.petals || 7, daisy = el("div", "daisy"), left = n, said = el("p", "said", "🌼"), nx = next(i, null, "fade");
    for (var k = 0; k < n; k++) (function (k) {
      var p = btn("petal", null, function () {
        if (p.classList.contains("off")) return; p.classList.add("off"); left--; sfx.paper();
        if (left === 0) { said.textContent = D.lastPetal; said.classList.add("big"); var c = center(daisy); burst(c[0], c[1], 60, null, "💗"); sfx.sparkle(); later(function () { nx.classList.add("in"); }, 800); }
        else { said.textContent = (n - left) % 2 ? D.sayA : D.sayB; said.classList.remove("pulse"); void said.offsetWidth; said.classList.add("pulse"); }
      });
      p.style.setProperty("--a", (k * 360 / n) + "deg"); p.setAttribute("aria-label", T.pluck); daisy.appendChild(p);
    })(k);
    daisy.appendChild(el("div", "core"));
    add(s, el("h2", "h", D.daisyTitle), el("p", "hint", T.pluck), daisy, said, nx);
  });

  /* the invitation: the day, a live countdown, the place and the RSVP */
  screen("scroll party", function (s) {
    var P = D.party || {};
    add(s, DECOR ? svg(DECOR, "decor") : null, el("p", "kicker", T.invite), el("h2", "h", P.title), el("p", "when", P.dateText), countdown(P.date),
      el("p", "place", "📍 " + (P.venue || "")), mapLink(P.map), rsvp(D.rsvp), el("p", "thanks", D.thanks));
  });

  // fireflies drifting over the whole thing
  if (!reduce) { var ff = el("div", "flies"); for (var f = 0; f < 14; f++) { var b = el("i"); b.style.left = Math.random() * 100 + "%"; b.style.top = Math.random() * 100 + "%"; b.style.animationDelay = (-Math.random() * 9) + "s"; b.style.animationDuration = (7 + Math.random() * 6) + "s"; ff.appendChild(b); } document.body.appendChild(ff); }

  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  var q = parseInt(Q.get("s"), 10);
  go(q >= 0 && q < screens.length ? q : 0);
})();
