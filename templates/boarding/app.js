/* Graduation: "Boarding pass". Do not edit per customer: edit data.js instead.
   Flow: tear the boarding pass -> the route -> passport stamps -> arrived. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar", Q = new URLSearchParams(location.search);
  var UI = { ar: {"next": "كمّل", "send": "ابعت ردّك على واتساب", "name": "اسمك", "guests": "عدد الأفراد", "map": "افتح الخريطة", "d": "يوم", "h": "ساعة", "m": "دقيقة", "s": "ثانية", "today": "النهارده اليوم الحلو 🤍", "again": "من الأول", "soundOn": "تشغيل الصوت", "soundOff": "كتم الصوت", "airline": "خطوط النجاح ✈", "passenger": "المسافر", "flight": "الرحلة", "gate": "البوابة", "seat": "المقعد", "date": "التاريخ", "boarding": "BOARDING", "tear": "المس الكعب عشان تقطع التذكرة", "routeTitle": "خط سير الرحلة", "fly": "طير للمحطة اللي بعدها ✈", "passTitle": "أختام الجواز", "stampHint": "اضغط على الختم", "stampIt": "اختم", "toss": "ارمي الكاب 🎓"},
    en: {"next": "Continue", "send": "Reply on WhatsApp", "name": "Your name", "guests": "Guests", "map": "Open in Maps", "d": "Days", "h": "Hours", "m": "Min", "s": "Sec", "today": "Today is the day 🤍", "again": "Start over", "soundOn": "Sound on", "soundOff": "Mute", "airline": "SUCCESS AIRWAYS ✈", "passenger": "Passenger", "flight": "Flight", "gate": "Gate", "seat": "Seat", "date": "Date", "boarding": "BOARDING", "tear": "Touch the stub to tear the ticket", "routeTitle": "The route", "fly": "Fly to the next stop ✈", "passTitle": "Passport stamps", "stampHint": "Press the stamp", "stampIt": "STAMP", "toss": "Toss the cap 🎓"} };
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
  var CONFETTI = ["#F28C28", "#13294B", "#FFD36B", "#5FA8E8", "#FFFFFF"];

  function replyBtn(R) { if (!R || !R.whatsapp) return null; var a = el("a", "btn", T.send); a.href = "https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent(R.message || ""); a.target = "_blank"; a.rel = "noopener"; return a; }

  var PLANE = '<svg viewBox="0 0 64 64"><path d="M30 6c2 0 4 2 4 6v14l22 12v6l-22-6v12l7 5v4l-11-3-11 3v-4l7-5V38L4 44v-6l22-12V12c0-4 2-6 4-6z" fill="currentColor"/></svg>';

  /* 0. the boarding pass: tear off the stub and the plane takes off */
  screen("passscr", function (s, i) {
    var pass = el("div", "bpass"), main = el("div", "bmain"), stub = btn("stub", null, tear), codes = el("div", "codes");
    function ap(c) { var d = el("div", "ap"); add(d, el("b", null, c.code), el("small", null, c.city)); return d; }
    add(codes, ap(D.from || {}), svg(PLANE, "pl"), ap(D.to || {}));
    var grid = el("div", "info");
    [[T.passenger, D.name], [T.flight, D.flight], [T.gate, D.gate], [T.seat, D.seat], [T.date, D.dateText]].forEach(function (r) { var d = el("div"); add(d, el("small", null, r[0]), el("b", null, r[1])); grid.appendChild(d); });
    add(main, el("p", "air", T.airline), codes, grid);
    add(stub, el("span", "bc"), el("span", "sb", T.boarding));
    stub.setAttribute("aria-label", T.tear);
    add(pass, main, stub);
    add(s, pass, el("p", "hint", T.tear));
    function tear() { if (pass.classList.contains("torn")) return; pass.classList.add("torn"); sfx.paper(); later(function () { s.classList.add("depart"); sfx.whoosh(); }, 600); later(function () { go(i + 1); }, 1900); }
  });

  /* 1. the route: one stop for each step of the journey, the plane flies on with every touch */
  screen("", function (s, i) {
    var ST = D.stops || [], map = el("div", "map"), plane = svg(PLANE, "fly"), card = el("div", "stopcard"), k = 0, nx = next(i, null, "fade");
    var pts = ST.map(function (_, j) { var n = Math.max(1, ST.length - 1); return [j % 2 ? 72 : 28, 88 - j * (76 / n)]; });
    var line = '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="' + pts.map(function (p) { return p.join(","); }).join(" ") + '" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 2" vector-effect="non-scaling-stroke"/></svg>';
    map.appendChild(svg(line, "path"));
    var dots = pts.map(function (p, j) { var d = el("span", "dot"); d.style.left = p[0] + "%"; d.style.top = p[1] + "%"; d.appendChild(el("small", null, ST[j].year)); map.appendChild(d); return d; });
    map.appendChild(plane);
    var fly = btn("btn", T.fly, function () { if (k < ST.length - 1) { k++; sfx.whoosh(); show(); } });
    function show() {
      var p = pts[k]; plane.style.left = p[0] + "%"; plane.style.top = p[1] + "%";
      if (k > 0) { var a = Math.atan2(pts[k][1] - pts[k - 1][1], pts[k][0] - pts[k - 1][0]) * 180 / Math.PI + 90; plane.style.setProperty("--r", a + "deg"); }
      dots.forEach(function (d, j) { d.classList.toggle("on", j <= k); });
      card.innerHTML = ""; add(card, el("small", null, ST[k].year), el("b", null, ST[k].title), el("p", null, ST[k].text));
      card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
      if (k === ST.length - 1) { fly.style.display = "none"; nx.classList.add("in"); later(sfx.ding, 600); }
    }
    add(s, el("h2", "h", T.routeTitle), map, card, fly, nx);
    s._show = show;
  }, function (s) { s._show(); });

  /* 2. the passport: one stamp for each achievement */
  screen("", function (s, i) {
    var SP = D.stamps || [], page = el("div", "passport"), k = 0, nx = next(i, null, "fade");
    var slots = SP.map(function () { var d = el("div", "slotp"); page.appendChild(d); return d; });
    var press = btn("stamper", null, function () {
      if (k >= SP.length) return; var st = SP[k], sl = slots[k], m = el("div", "stampm");
      m.style.setProperty("--r", (Math.random() * 24 - 12) + "deg"); add(m, el("span", "se", st.emoji), el("span", "sl", st.label)); sl.appendChild(m); sfx.thud();
      press.classList.remove("hit"); void press.offsetWidth; press.classList.add("hit");
      if (++k === SP.length) { press.classList.add("done"); later(function () { nx.classList.add("in"); }, 500); }
    });
    press.innerHTML = "<span>" + T.stampIt + "</span>"; press.setAttribute("aria-label", T.stampIt);
    add(s, el("h2", "h", T.passTitle), el("p", "hint", T.stampHint), page, press, nx);
  });

  /* 3. arrived: wishes like postcards, toss the cap, and the party */
  screen("scroll end", function (s) {
    var cards = el("div", "cards");
    (D.wishes || []).forEach(function (w, k) { var c = el("div", "postcard"); c.style.setProperty("--r", (k % 2 ? 2 : -2) + "deg"); add(c, el("p", null, w.text), el("b", null, "— " + w.from)); cards.appendChild(c); });
    var cap = btn("btn", T.toss, function () { var c = center(cap); burst(c[0], c[1], 40, null, "🎓"); burst(c[0], c[1], 40); sfx.whoosh(); sfx.sparkle(.2); });
    var P = D.party, party = null;
    if (P && P.title) { party = el("div", "partyb"); add(party, el("h3", null, P.title), el("p", "when", P.dateText), countdown(P.date), el("p", "place", "📍 " + P.venue), mapLink(P.map), rsvp(D.rsvp)); }
    add(s, el("div", "arrive", "🎓"), el("h1", "h big", D.arrive), el("p", "sub", D.arriveText), cap, cards, party, replyBtn(D.reply));
  });

  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  var q = parseInt(Q.get("s"), 10);
  go(q >= 0 && q < screens.length ? q : 0);
})();
