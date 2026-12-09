/* Engagement: "The mashrabiya". Do not edit per customer: edit data.js instead.
   Flow: open the carved shutters -> the courtyard and memory tiles -> the zellige star puzzle -> the invitation. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar", Q = new URLSearchParams(location.search);
  var UI = { ar: {"next": "كمّل", "send": "ابعت ردّك على واتساب", "name": "اسمك", "guests": "عدد الأفراد", "map": "افتح الخريطة", "d": "يوم", "h": "ساعة", "m": "دقيقة", "s": "ثانية", "today": "النهارده اليوم الحلو 🤍", "again": "من الأول", "soundOn": "تشغيل الصوت", "soundOff": "كتم الصوت", "openDoors": "المس المقبض عشان الشيش يتفتح", "flip": "المس كل بلاطة عشان تتقلب", "turn": "المس البلاطة عشان تلف", "invite": "ويسعدنا تشريفكم"},
    en: {"next": "Continue", "send": "Reply on WhatsApp", "name": "Your name", "guests": "Guests", "map": "Open in Maps", "d": "Days", "h": "Hours", "m": "Min", "s": "Sec", "today": "Today is the day 🤍", "again": "Start over", "soundOn": "Sound on", "soundOff": "Mute", "openDoors": "Touch the handle to open the shutters", "flip": "Touch each tile to turn it over", "turn": "Touch a tile to turn it", "invite": "We would love to see you"} };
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
  var CONFETTI = ["#D4A64A", "#F6EEDC", "#C0603F", "#1E6B70", "#FFE5A8"];

  var DECOR = '<svg viewBox="0 0 220 60"><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 58V30a100 26 0 0 1 200 0v28"/><path d="M30 58V36a80 20 0 0 1 160 0v22"/></g><path d="M110 2l6 10-6 10-6-10z" fill="currentColor"/></svg>';
  var STAR = function (fg, bg, mid) { return '<rect width="200" height="200" fill="' + bg + '"/><g fill="' + fg + '"><rect x="45" y="45" width="110" height="110"/><rect x="45" y="45" width="110" height="110" transform="rotate(45 100 100)"/></g>' +
    '<circle cx="100" cy="100" r="34" fill="' + mid + '"/><g fill="#F6EEDC"><rect x="80" y="80" width="40" height="40"/><rect x="80" y="80" width="40" height="40" transform="rotate(45 100 100)"/></g>' +
    '<g fill="' + fg + '" opacity=".8"><path d="M0 0h40L0 40zM200 0h-40l40 40zM0 200h40L0 160zM200 200h-40l40-40z"/></g>'; };
  var TILE = '<svg viewBox="0 0 200 200">' + STAR("#D4A64A", "#14555A", "#C0603F") + '</svg>';

  /* 0. a carved mashrabiya: touch the handle and the two shutters open like doors */
  screen("doors", function (s, i) {
    var plaque = el("div", "plaque"), knob = btn("knob", null, openD);
    knob.setAttribute("aria-label", T.openDoors);
    add(plaque, el("p", "pk", D.kicker), el("h1", "pn", D.her + " & " + D.him));
    add(s, el("div", "shutter l"), el("div", "shutter r"), plaque, knob, el("p", "hint dh", T.openDoors));
    function openD() { if (s.classList.contains("open")) return; s.classList.add("open"); sfx.creak(); later(sfx.water, 600); later(function () { go(i + 1); }, 1700); }
  });

  /* 1. the courtyard: names under the arch, a fountain, and tiles that turn over to show a memory each */
  screen("scroll court", function (s, i) {
    var arch = el("div", "arch"), T1 = D.tiles || [], left = T1.length, nx = next(i, null, "fade"), grid = el("div", "tiles");
    add(arch, el("p", "pk", D.kicker), el("h1", "pn", D.her), el("p", "amp", "&"), el("h1", "pn", D.him));
    var fountain = svg('<svg viewBox="0 0 200 110"><path d="M20 100h160l-14 10H34z" fill="#0B3A40"/><path d="M30 80h140v20H30z" fill="#1E6B70" stroke="#D4A64A" stroke-width="2"/>' +
      '<path d="M90 80V50h20v30" fill="#1E6B70" stroke="#D4A64A" stroke-width="2"/><ellipse cx="100" cy="50" rx="30" ry="7" fill="#1E6B70" stroke="#D4A64A" stroke-width="2"/>' +
      '<g class="jet" fill="none" stroke="#9EE0E6" stroke-width="3" stroke-linecap="round"><path d="M100 44q-6-30-26 32"/><path d="M100 44q6-30 26 32"/><path d="M100 44V14"/></g></svg>', "fountain");
    T1.forEach(function (t) {
      var b = btn("tile", null, function () { if (b.classList.contains("flip")) return; b.classList.add("flip"); sfx.tap(); sfx.ding(.15); if (--left === 0) later(function () { nx.classList.add("in"); }, 800); });
      var back = el("span", "back"); add(back, pic(t, "tp"), el("span", "tt", t.text));
      add(b, svg(TILE, "front"), back); b.setAttribute("aria-label", T.flip); grid.appendChild(b);
    });
    add(s, arch, fountain, el("h2", "h", D.tilesTitle), el("p", "hint", T.flip), grid, nx);
  });

  /* 2. the zellige puzzle: turn the four tiles until the star is whole, and the date shows */
  screen("", function (s, i) {
    var grid = el("div", "zel"), tiles = [], nx = next(i, null, "fade"), rev = el("p", "reveal fade", D.puzzleReveal || (D.party || {}).dateText), solved = false;
    var INNER = STAR("#D4A64A", "#14555A", "#C0603F").replace(/200/g, "200");
    [[0, 0], [100, 0], [0, 100], [100, 100]].forEach(function (o, k) {
      var c = 1 + Math.floor(Math.random() * 3), b = btn("z", null, function () {
        if (solved) return; c++; b.style.transform = "rotate(" + (c * 90) + "deg)"; b._c = c; sfx.tap(); check();
      });
      b.innerHTML = '<svg viewBox="' + o[0] + " " + o[1] + ' 100 100">' + INNER + '</svg>'; b._c = c; b.style.transform = "rotate(" + (c * 90) + "deg)"; b.setAttribute("aria-label", T.turn);
      tiles.push(b); grid.appendChild(b);
    });
    function check() {
      if (!tiles.every(function (b) { return b._c % 4 === 0; })) return;
      solved = true; later(function () { grid.classList.add("solved"); sfx.ding(); sfx.sparkle(.2); var c = center(grid); burst(c[0], c[1], 60); rev.classList.add("in"); nx.classList.add("in"); }, 450);
    }
    add(s, el("h2", "h", D.puzzleTitle), el("p", "hint", T.turn), grid, rev, nx);
  });

  /* the invitation: the day, a live countdown, the place and the RSVP */
  screen("scroll party", function (s) {
    var P = D.party || {};
    add(s, DECOR ? svg(DECOR, "decor") : null, el("p", "kicker", T.invite), el("h2", "h", P.title), el("p", "when", P.dateText), countdown(P.date),
      el("p", "place", "📍 " + (P.venue || "")), mapLink(P.map), rsvp(D.rsvp), el("p", "thanks", D.thanks));
  });

  // hanging lanterns over the courtyard and the invitation
  var lan = el("div", "lanterns"); for (var l = 0; l < 3; l++) lan.appendChild(svg('<svg viewBox="0 0 40 110"><line x1="20" y1="0" x2="20" y2="40" stroke="#D4A64A"/><path d="M12 50l8-8 8 8z" fill="#D4A64A"/><path d="M10 51h20l4 18-4 20H10l-4-20z" fill="#7A2E1F" stroke="#D4A64A" stroke-width="1.5"/><path d="M13 55h14l2 14-2 16H13l-2-16z" fill="#FFC86B" opacity=".9"/><path d="M12 89h16l-4 7h-8z" fill="#D4A64A"/></svg>', "lan"));
  document.body.appendChild(lan);

  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  var q = parseInt(Q.get("s"), 10);
  go(q >= 0 && q < screens.length ? q : 0);
})();
