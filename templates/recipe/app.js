/* Mother's Day: "Mum's recipe". Do not edit per customer: edit data.js instead.
   Flow: the recipe card -> ingredients into the pot, stir -> lift the cover for the message. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar", Q = new URLSearchParams(location.search);
  var UI = { ar: {"next": "كمّل", "send": "ابعت ردّك على واتساب", "name": "اسمك", "guests": "عدد الأفراد", "map": "افتح الخريطة", "d": "يوم", "h": "ساعة", "m": "دقيقة", "s": "ثانية", "today": "النهارده اليوم الحلو 🤍", "again": "من الأول", "soundOn": "تشغيل الصوت", "soundOff": "كتم الصوت", "recipe": "وصفة", "cook": "يلا نطبخ 🍳", "intoPot": "حط المقادير في الحلة", "dragHint": "اسحب كل حاجة للحلة، أو المسها", "stir": "قلّب 🥄", "taste": "دوق 😋", "lift": "ارفع الغطا", "taughtTitle": "حاجات اتعلمناها منك"},
    en: {"next": "Continue", "send": "Reply on WhatsApp", "name": "Your name", "guests": "Guests", "map": "Open in Maps", "d": "Days", "h": "Hours", "m": "Min", "s": "Sec", "today": "Today is the day 🤍", "again": "Start over", "soundOn": "Sound on", "soundOff": "Mute", "recipe": "RECIPE", "cook": "Let's cook 🍳", "intoPot": "Into the pot", "dragHint": "Drag each one into the pot, or touch it", "stir": "Stir 🥄", "taste": "Taste 😋", "lift": "Lift the cover", "taughtTitle": "Things you taught us"} };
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
  var CONFETTI = ["#C9503A", "#E89A5A", "#FFFCF5", "#F2B07A"];

  function replyBtn(R, label) { if (!R || !R.whatsapp) return null; var a = el("a", "btn", label || T.send); a.href = "https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent(R.message || ""); a.target = "_blank"; a.rel = "noopener"; return a; }

  function sizzle(d) { var t = at(d || 0); if (t < 0) return; hiss(t, 5000, .6, .05, .05, 1.2, 2500); }

  /* 0. the recipe card: "a recipe for the best mum" */
  screen("", function (s, i) {
    var card = el("div", "rcard"), list = el("ul", "ing");
    (D.ingredients || []).forEach(function (g) { list.appendChild(add(el("li"), el("b", null, g.amount), el("span", null, g.name))); });
    add(card, el("small", null, T.recipe), el("h1", "h", D.recipeTitle), list);
    add(s, card, next(i, T.cook));
  });

  /* 1. into the pot: drag (or touch) every ingredient into the pot, then stir */
  screen("", function (s, i) {
    var G = D.ingredients || [], pot = el("div", "pot"), shelf = el("div", "shelf"), left = G.length, spoon = btn("btn", T.stir, null), stirs = 0, nx = next(i, T.taste, "fade");
    pot.innerHTML = '<div class="steam"><i></i><i></i><i></i></div><svg viewBox="0 0 200 140"><ellipse cx="100" cy="30" rx="84" ry="16" fill="#3D2A22"/><ellipse class="soup" cx="100" cy="32" rx="76" ry="11" fill="#E89A5A"/><path d="M16 30 Q20 130 100 132 Q180 130 184 30" fill="#C9503A"/><path d="M6 46 H24 M176 46 H194" stroke="#8E3424" stroke-width="10" stroke-linecap="round"/><ellipse cx="100" cy="30" rx="84" ry="16" fill="none" stroke="#8E3424" stroke-width="5"/></svg>';
    spoon.style.visibility = "hidden";
    function drop(j, b) { if (b.classList.contains("in")) return; b.classList.add("in"); var p = center(pot), q = center(b); b.style.transform = "translate(" + (p[0] - q[0]) + "px," + (p[1] - q[1] - 30) + "px) scale(.3)"; sfx.bloop(); pot.classList.remove("bub"); void pot.offsetWidth; pot.classList.add("bub");
      later(function () { b.style.opacity = 0; }, 450); if (--left === 0) { spoon.style.visibility = "visible"; sizzle(); } }
    G.forEach(function (g, j) {
      var b = btn("ingb", null, null); add(b, el("span", "ie", g.emoji || "🥄"), el("small", null, g.name)); shelf.appendChild(b);
      var sx, sy, dx = 0, dy = 0, drag = false;
      b.addEventListener("pointerdown", function (e) { if (b.classList.contains("in")) return; try { b.setPointerCapture(e.pointerId); } catch (_) {} sx = e.clientX; sy = e.clientY; drag = true; b.classList.add("drag"); ac(); });
      b.addEventListener("pointermove", function (e) { if (!drag) return; dx = e.clientX - sx; dy = e.clientY - sy; b.style.transform = "translate(" + dx + "px," + dy + "px)"; });
      b.addEventListener("pointerup", function () { if (!drag) return; drag = false; b.classList.remove("drag"); var p = pot.getBoundingClientRect(), r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        if ((cx > p.left && cx < p.right && cy > p.top - 40 && cy < p.bottom) || Math.abs(dx) + Math.abs(dy) < 6) drop(j, b); else b.style.transform = ""; dx = dy = 0; });
    });
    spoon.onclick = function () { stirs++; pot.classList.remove("stir"); void pot.offsetWidth; pot.classList.add("stir"); sfx.water(); if (stirs === 3) { pot.classList.add("done"); sfx.ding(); nx.classList.add("in"); var c = center(pot); burst(c[0], c[1] - 40, 50, null, "❤"); } };
    add(s, el("h2", "h", T.intoPot), el("p", "hint", T.dragHint), pot, shelf, spoon, nx);
  });

  /* 2. taste it: the dish arrives, lift the cover for the message, then the steps (what she taught us) */
  screen("scroll", function (s, i) {
    var dish = btn("dish", null, null), msg = el("div", "fade"), steps = el("ol", "steps");
    dish.innerHTML = '<span class="plate">' + (D.dishEmoji || "🍲") + '</span><span class="cloche"></span>';
    dish.setAttribute("aria-label", T.lift);
    dish.onclick = function () { if (dish.classList.contains("up")) return; dish.classList.add("up"); sfx.creak(); later(function () { msg.classList.add("in"); sfx.sparkle(); var c = center(dish); burst(c[0], c[1], 60); }, 600); };
    (D.taught || []).forEach(function (t) { steps.appendChild(el("li", null, t)); });
    add(msg, el("h1", "h big", D.message), el("p", "sub", D.from), el("h3", "h small", T.taughtTitle), steps, replyBtn(D.reply), btn("btn ghost", T.again, function () { location.href = location.pathname; }));
    add(s, el("p", "hint", T.lift), dish, msg);
  });

  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  var q = parseInt(Q.get("s"), 10);
  go(q >= 0 && q < screens.length ? q : 0);
})();
