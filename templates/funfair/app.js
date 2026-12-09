/* Eid: "The fun fair". Do not edit per customer: edit data.js instead.
   Flow: print the ticket -> the swing -> eidiya balloons -> the shooting booth -> the prize booth. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar", Q = new URLSearchParams(location.search);
  var UI = { ar: {"next": "كمّل", "send": "ابعت ردّك على واتساب", "name": "اسمك", "guests": "عدد الأفراد", "map": "افتح الخريطة", "d": "يوم", "h": "ساعة", "m": "دقيقة", "s": "ثانية", "today": "النهارده اليوم الحلو 🤍", "again": "من الأول", "soundOn": "تشغيل الصوت", "soundOff": "كتم الصوت", "ticketK": "تذكرة دخول", "to": "لـ:", "free": "دخول مجاني 🎟️", "print": "اطبع التذكرة", "printHint": "اضغط الزرار الأصفر", "enter": "المس التذكرة وادخل 🎡", "swingTitle": "المرجيحة", "swingHint": "زقّ المرجيحة لحد ما تلمس النجمة", "push": "زُق! 💨", "popTitle": "فرقع البالونات، كل واحدة فيها عيدية", "eidiya": "عيديتك", "pound": "جنيه", "shootTitle": "النيشان", "shootHint": "اضرب لما الهدف يبقى في النص", "fire": "اضرب 🎯", "hit": "إصابة! 💥", "close": "قرّبت! تاني", "won": "كسبت الجايزة", "youGot": "جمعت عيدية"},
    en: {"next": "Continue", "send": "Reply on WhatsApp", "name": "Your name", "guests": "Guests", "map": "Open in Maps", "d": "Days", "h": "Hours", "m": "Min", "s": "Sec", "today": "Today is the day 🤍", "again": "Start over", "soundOn": "Sound on", "soundOff": "Mute", "ticketK": "Admission", "to": "For:", "free": "Free entry 🎟️", "print": "Print ticket", "printHint": "Press the yellow button", "enter": "Touch the ticket to go in 🎡", "swingTitle": "The swing", "swingHint": "Push the swing until it touches the star", "push": "Push! 💨", "popTitle": "Pop the balloons, each has eidiya inside", "eidiya": "Your eidiya", "pound": "EGP", "shootTitle": "The shooting booth", "shootHint": "Fire when the target is in the middle", "fire": "Fire 🎯", "hit": "Hit! 💥", "close": "So close! Again", "won": "You won", "youGot": "You collected"} };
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
  var CONFETTI = ["#E8483F", "#19A79A", "#FFC53D", "#7A4FD6", "#FF7BAC"];

  function replyBtn(R) { if (!R || !R.whatsapp) return null; var a = el("a", "btn", T.send); a.href = "https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent(R.message || ""); a.target = "_blank"; a.rel = "noopener"; return a; }
  function doum(d) { var t = at(d); if (t < 0) return; thump(t, 110, 55, .4, .3); hiss(t, 300, .8, .08, .005, .15); }

  var total = 0;
  function money(n) { return num(n) + " " + T.pound; }

  /* 0. the ticket booth: press the button and your ticket prints */
  screen("booth", function (s, i) {
    var box = el("div", "boothbox"), slot = el("div", "tslot"), tk = btn("ticket", null, function () { if (!tk.classList.contains("out")) return; sfx.tap(); go(i + 1); });
    add(tk, el("small", null, T.ticketK), el("b", null, D.fairName), el("span", null, T.to + " " + (new URLSearchParams(location.search).get("to") || D.to)), el("em", null, T.free));
    var press = btn("pressb", T.print, function () { if (tk.classList.contains("out")) return; press.classList.add("down"); sfx.tap(); var t0 = 0;
      for (var k = 0; k < 8; k++) later(sfx.scratch, k * 90); later(function () { tk.classList.add("out"); sfx.ding(); hint.textContent = T.enter; }, 800); });
    var hint = el("p", "hint", T.printHint);
    add(box, el("p", "sign", "🎡 " + D.fairName + " 🎠"), slot, tk);
    add(s, box, press, hint);
  });

  /* 1. the swing: push it higher and higher until it touches the star */
  screen("", function (s, i) {
    var frame = el("div", "swingf"), sw = el("div", "swing"), star = el("span", "star", "⭐"), A = 6, goal = 62, t = 0, last = 0, done = false, nx = next(i, null, "fade");
    add(sw, el("i", "rope l"), el("i", "rope r"), el("span", "seat", D.kid || "🧒")); add(frame, star, sw);
    var push = btn("btn", T.push, function () { if (done) return; A = Math.min(goal + 4, A + 9); sfx.whoosh(); });
    add(s, el("h2", "h", T.swingTitle), el("p", "hint", T.swingHint), frame, push, nx);
    s._run = function () {
      requestAnimationFrame(function step(ts) {
        var dt = last ? Math.min(ts - last, 50) : 16; last = ts; t += dt / 1000;
        if (!done) A = Math.max(6, A - dt * .004);
        sw.style.transform = "rotate(" + (A * Math.sin(t * 2.6)) + "deg)";
        if (!done && A >= goal) { done = true; star.classList.add("got"); sfx.sparkle(); var c = center(star); burst(c[0], c[1], 50, null, "⭐"); push.style.display = "none"; nx.classList.add("in"); }
        if (screens[cur] === s) requestAnimationFrame(step); else last = 0;
      });
    };
  }, function (s) { s._run(); });

  /* 2. eidiya balloons: pop them, each one has money inside */
  screen("", function (s, i) {
    var sky = el("div", "bsky"), tot = el("p", "tot", T.eidiya + ": " + money(0)), popped = 0, goal = D.balloons || 8, AM = D.amounts || [5, 10, 20], nx = next(i, null, "fade"), timer = null;
    var cols = ["#E8483F", "#19A79A", "#FFC53D", "#7A4FD6", "#FF7BAC", "#3A9AD9"];
    add(s, el("h2", "h", T.popTitle), tot, sky, nx);
    function spawn() {
      if (popped >= goal || screens[cur] !== s) return;
      var b = btn("balloon", null, null), amt = AM[Math.floor(Math.random() * AM.length)];
      b.style.left = (8 + Math.random() * 74) + "%"; b.style.setProperty("--c", cols[Math.floor(Math.random() * cols.length)]); b.style.animationDuration = (5 + Math.random() * 3) + "s";
      b.setAttribute("aria-label", T.popTitle);
      b.onclick = function () {
        if (b.classList.contains("pop") || popped >= goal) return; b.classList.add("pop"); sfx.pop(); later(sfx.coin, 80);
        popped++; total += amt; tot.textContent = T.eidiya + ": " + money(total);
        var f = el("span", "plus", "+" + num(amt)); f.style.left = b.style.left; f.style.top = b.getBoundingClientRect().top - sky.getBoundingClientRect().top + "px"; sky.appendChild(f);
        setTimeout(function () { b.remove(); f.remove(); }, 900);
        if (popped >= goal) { sfx.sparkle(); var c = center(tot); burst(c[0], c[1], 60, null, "💵"); nx.classList.add("in"); }
      };
      b.addEventListener("animationend", function () { b.remove(); });
      sky.appendChild(b); timer = setTimeout(spawn, 650 + Math.random() * 450);
    }
    s._go = function () { clearTimeout(timer); spawn(); };
  }, function (s) { s._go(); });

  /* 3. the shooting booth: hit the moving target 3 times for a prize */
  screen("", function (s, i) {
    var lane = el("div", "lane"), tg = el("span", "target", "🎯"), hits = 0, pos = 0, dir = 1, last = 0, live = true, nx = next(i, null, "fade");
    var marks = el("div", "marks"); [0, 1, 2].forEach(function () { marks.appendChild(el("i")); });
    var msg = el("p", "say");
    add(lane, el("span", "aim"), tg);
    var fire = btn("btn", T.fire, function () {
      if (!live || hits >= 3) return;
      if (Math.abs(pos - .5) < .1) {
        hits++; marks.children[hits - 1].classList.add("on"); sfx.thud(); tg.classList.remove("hit"); void tg.offsetWidth; tg.classList.add("hit"); msg.textContent = T.hit;
        if (hits === 3) { live = false; fire.style.display = "none"; msg.textContent = T.won + " " + (D.prize || "🧸"); sfx.sparkle(); var c = center(lane); burst(c[0], c[1], 60); nx.classList.add("in"); }
      } else { sfx.whoosh(); msg.textContent = T.close; }
    });
    add(s, el("h2", "h", T.shootTitle), el("p", "hint", T.shootHint), marks, lane, msg, fire, nx);
    s._run = function () {
      requestAnimationFrame(function step(ts) {
        var dt = last ? Math.min(ts - last, 50) : 16; last = ts;
        if (live) { pos += dir * dt * (.0006 + hits * .00022); if (pos > 1) { pos = 1; dir = -1; } if (pos < 0) { pos = 0; dir = 1; } tg.style.left = (pos * 100) + "%"; }
        if (screens[cur] === s) requestAnimationFrame(step); else last = 0;
      });
    };
  }, function (s) { s._run(); });

  /* 4. the prize booth: your eidiya and a greeting */
  screen("scroll end", function (s) {
    var sum = el("p", "sumx");
    add(s, el("div", "prize", D.prize || "🧸"), el("h1", "big", D.greeting), el("p", "from", D.from), sum, replyBtn(D.reply), btn("btn ghost", T.again, function () { location.href = location.pathname; }));
    s._show = function () { sum.textContent = total ? T.youGot + " " + money(total) + " 💵" : ""; };
  }, function (s) { s._show(); var c = center(s.querySelector(".prize")); burst(c[0], c[1], 80); sfx.sparkle(); });

  // bunting over the fair
  var bt = el("div", "bunting"); for (var q = 0; q < 14; q++) bt.appendChild(el("i")); document.body.appendChild(bt);

  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  var q = parseInt(Q.get("s"), 10);
  go(q >= 0 && q < screens.length ? q : 0);
})();
