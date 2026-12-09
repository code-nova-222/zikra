/* Katb kitab: "The contract". Do not edit per customer: edit data.js instead.
   Flow: break the wax seal -> the contract (offer, acceptance, the guest signs as witness) -> verse and duaa -> the invitation. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar", Q = new URLSearchParams(location.search);
  var UI = { ar: {"next": "كمّل", "send": "ابعت ردّك على واتساب", "name": "اسمك", "guests": "عدد الأفراد", "map": "افتح الخريطة", "d": "يوم", "h": "ساعة", "m": "دقيقة", "s": "ثانية", "today": "النهارده اليوم الحلو 🤍", "again": "من الأول", "soundOn": "تشغيل الصوت", "soundOff": "كتم الصوت", "kicker": "بسم الله، وعلى بركة الله", "docTitle": "عقد قران", "sealWord": "مبارك", "breakSeal": "المس الختم عشان تفضّه", "basmala": "بسم الله الرحمن الرحيم", "groom": "الزوج", "bride": "الزوجة", "wali": "وليّ الأمر", "mahr": "الصداق", "witnesses": "الشاهدان", "ijab": "الإيجاب", "qabul": "القبول", "signHere": "وقّع بصباعك كشاهد على الفرحة ✍️", "amen": "اللهم آمين 🤍", "invite": "ويشرّفنا حضوركم"},
    en: {"next": "Continue", "send": "Reply on WhatsApp", "name": "Your name", "guests": "Guests", "map": "Open in Maps", "d": "Days", "h": "Hours", "m": "Min", "s": "Sec", "today": "Today is the day 🤍", "again": "Start over", "soundOn": "Sound on", "soundOff": "Mute", "kicker": "In the name of God, with His blessing", "docTitle": "Marriage contract", "sealWord": "Blessed", "breakSeal": "Touch the seal to break it", "basmala": "In the name of God, the Most Gracious, the Most Merciful", "groom": "Groom", "bride": "Bride", "wali": "Guardian", "mahr": "Dowry", "witnesses": "Witnesses", "ijab": "The offer", "qabul": "The acceptance", "signHere": "Sign with your finger as a witness ✍️", "amen": "Ameen 🤍", "invite": "We would be honoured"} };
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
  var CONFETTI = ["#B8914A", "#E6CF98", "#1F5A46", "#8E1B2C", "#FBF5E6"];

  var DECOR = '<svg viewBox="0 0 300 40"><path d="M10 20h110M180 20h110" stroke="currentColor" stroke-width="1.5"/><path d="M150 4l10 16-10 16-10-16z" fill="currentColor"/><circle cx="128" cy="20" r="4" fill="currentColor"/><circle cx="172" cy="20" r="4" fill="currentColor"/></svg>';
  function type(n, txt, done) {
    var k = 0; n.classList.add("on");
    (function t() { n.textContent = txt.slice(0, ++k); if (k % 3 === 0) sfx.scratch(); if (k < txt.length) setTimeout(t, reduce ? 0 : 45); else if (done) done(); })();
  }

  /* 0. the folded contract on the desk, sealed with red wax: break the seal */
  screen("desk", function (s, i) {
    var doc = btn("folded", null, open1), seal = el("span", "seal");
    add(seal, el("i", "half a"), el("i", "half b"), el("b", null, T.sealWord));
    add(doc, el("span", "ft", T.docTitle), el("span", "fn", D.bride + "  ·  " + D.groom), seal);
    doc.setAttribute("aria-label", T.breakSeal);
    add(s, el("p", "kick", T.kicker), doc, el("p", "hint", T.breakSeal));
    function open1() { if (doc.classList.contains("open")) return; doc.classList.add("open"); sfx.thud(); sfx.scratch(); later(function () { sfx.paper(); go(i + 1); }, 1200); }
  });

  /* 1. the contract: the offer, the acceptance, then the guest signs as a witness and the stamp lands */
  screen("scroll contract", function (s, i) {
    var paper = el("div", "parch");
    var rows = el("div", "rows");
    [[T.groom, D.groom], [T.bride, D.bride], [T.wali, D.wali], [T.mahr, D.mahr], [T.witnesses, (D.witnesses || []).join(L === "ar" ? " و" : " & ")]].forEach(function (r) {
      if (!r[1]) return; var d = el("div", "row"); add(d, el("span", "k", r[0]), el("span", "v", r[1])); rows.appendChild(d);
    });
    var say1 = el("p", "vow"), say2 = el("p", "vow"), signBox = el("div", "sign fade"), nx = next(i, null, "fade");
    var b2 = btn("btn ghost", T.qabul, function () { b2.remove(); sfx.tap(); type(say2, D.qabul, function () { signBox.classList.add("in"); later(sizePad, 50); }); });
    var b1 = btn("btn ghost", T.ijab, function () { b1.remove(); sfx.tap(); type(say1, D.ijab, function () { paper.insertBefore(b2, say2.nextSibling); }); });
    var pad = el("canvas", "pad"), pc = pad.getContext("2d"), ink = 0, drawing = false, lx = 0, ly = 0, stamped = false;
    var stamp = el("div", "stamp", D.stamp);
    add(signBox, el("p", "lbl2", T.signHere), pad, stamp);
    add(paper, svg(DECOR, "decor"), el("h1", "doc-h", T.docTitle), el("p", "basm", T.basmala), rows, say1, b1, say2, signBox);
    add(s, paper, nx);
    function sizePad() { var r = pad.getBoundingClientRect(); pad.width = r.width * 2; pad.height = r.height * 2; pc.setTransform(2, 0, 0, 2, 0, 0); pc.lineWidth = 2.4; pc.lineCap = "round"; pc.strokeStyle = "#1F3A6E"; }
    function pos(e) { var r = pad.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    pad.addEventListener("pointerdown", function (e) { drawing = true; pad.setPointerCapture(e.pointerId); var p = pos(e); lx = p[0]; ly = p[1]; });
    pad.addEventListener("pointermove", function (e) {
      if (!drawing) return; var p = pos(e); pc.beginPath(); pc.moveTo(lx, ly); pc.lineTo(p[0], p[1]); pc.stroke();
      ink += Math.hypot(p[0] - lx, p[1] - ly); lx = p[0]; ly = p[1]; if (Math.random() < .25) sfx.scratch();
      if (ink > 240 && !stamped) { stamped = true; later(function () { stamp.classList.add("on"); sfx.thud(); later(function () { nx.classList.add("in"); nx.scrollIntoView({ behavior: "smooth", block: "center" }); }, 600); }, 500); }
    });
    ["pointerup", "pointercancel"].forEach(function (ev) { pad.addEventListener(ev, function () { drawing = false; }); });
  });

  /* 2. the verse, word by word, and a duaa: "Ameen" showers gold */
  screen("", function (s, i) {
    var v = el("p", "verse"), words = (D.verse || "").split(/\s+/).filter(Boolean).map(function (w) { var sp = el("span", null, w + " "); v.appendChild(sp); return sp; });
    var du = el("p", "duaa fade", D.duaa), amen = btn("btn fade", T.amen, function () {
      if (amen.disabled) return; amen.disabled = true; var c = center(amen); burst(c[0], c[1], 70); sfx.sparkle(); later(function () { go(i + 1); }, 1500);
    });
    add(s, el("p", "orn", "۞"), v, el("p", "ref", D.verseRef ? "﴿ " + D.verseRef + " ﴾" : ""), du, amen);
    s._words = words; s._rest = [du, amen];
  }, function (s) {
    s._words.forEach(function (w, k) { w.classList.remove("in"); later(function () { w.classList.add("in"); }, 300 + k * 260); });
    later(function () { s._rest.forEach(function (n) { n.classList.add("in"); }); }, 500 + s._words.length * 260);
  });

  /* the invitation: the day, a live countdown, the place and the RSVP */
  screen("scroll party", function (s) {
    var P = D.party || {};
    add(s, DECOR ? svg(DECOR, "decor") : null, el("p", "kicker", T.invite), el("h2", "h", P.title), el("p", "when", P.dateText), countdown(P.date),
      el("p", "place", "📍 " + (P.venue || "")), mapLink(P.map), rsvp(D.rsvp), el("p", "thanks", D.thanks));
  });

  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  var q = parseInt(Q.get("s"), 10);
  go(q >= 0 && q < screens.length ? q : 0);
})();
