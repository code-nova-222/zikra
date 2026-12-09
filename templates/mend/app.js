/* Sorry: "Mend it with gold". Do not edit per customer: edit data.js instead.
   Flow: put the broken heart back together -> the letter -> the question -> the ending. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar", Q = new URLSearchParams(location.search);
  var UI = { ar: {"next": "كمّل", "send": "ابعت ردّك على واتساب", "name": "اسمك", "guests": "عدد الأفراد", "map": "افتح الخريطة", "d": "يوم", "h": "ساعة", "m": "دقيقة", "s": "ثانية", "today": "النهارده اليوم الحلو 🤍", "again": "من الأول", "soundOn": "تشغيل الصوت", "soundOff": "كتم الصوت", "drag": "اسحبي القطع لمكانها، أو المسيها", "tellHim": "ابعتيله ردّك"},
    en: {"next": "Continue", "send": "Reply on WhatsApp", "name": "Your name", "guests": "Guests", "map": "Open in Maps", "d": "Days", "h": "Hours", "m": "Min", "s": "Sec", "today": "Today is the day 🤍", "again": "Start over", "soundOn": "Sound on", "soundOff": "Mute", "drag": "Drag the pieces back, or touch them", "tellHim": "Send your reply"} };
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
  var CONFETTI = ["#D9B45A", "#F3E2B3", "#C9506A", "#8C6FA8"];

  function replyBtn(R, label) { if (!R || !R.whatsapp) return null; var a = el("a", "btn", label || T.send); a.href = "https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent(R.message || ""); a.target = "_blank"; a.rel = "noopener"; return a; }
  function click(d) { var t = at(d); if (t < 0) return; hiss(t, 2400, 2, .1, .001, .02); thump(t, 300, 120, .06, .04); }

  var HEART = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 92'%3E%3Cpath d='M50 90S4 62 4 30A23 23 0 0 1 50 18 23 23 0 0 1 96 30c0 32-46 60-46 60z' fill='%23C9506A'/%3E%3C/svg%3E\")";

  /* 0. the broken heart: drag the pieces back (or touch them), the cracks fill with gold */
  screen("", function (s, i) {
    var box = el("div", "hbox"), homes = 0, line = el("p", "line fade", D.mendLine), nx = next(i, null, "fade");
    var CLIPS = ["polygon(0 0,52% 0,46% 30%,56% 48%,0 60%)", "polygon(52% 0,100% 0,100% 52%,56% 48%,46% 30%)", "polygon(0 60%,56% 48%,48% 72%,54% 100%,0 100%)", "polygon(56% 48%,100% 52%,100% 100%,54% 100%,48% 72%)"];
    var START = [[-70, -70, -22], [74, -56, 26], [-66, 92, 18], [70, 104, -20]];
    var seams = svg('<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M52 0L46 30 56 48 48 72 54 100M0 60L56 48 100 52" fill="none" stroke="#D9B45A" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>', "seams");
    CLIPS.forEach(function (cp, k) {
      var p = el("div", "piece"), x = START[k][0], y = START[k][1], r = START[k][2], sx, sy, ox, oy, moved, home = false;
      p.style.clipPath = cp; p.style.webkitClipPath = cp; p.style.backgroundImage = HEART; place();
      function place() { p.style.transform = home ? "none" : "translate(" + x + "px," + y + "px) rotate(" + r + "deg)"; }
      p.addEventListener("pointerdown", function (e) { if (home) return; try { p.setPointerCapture(e.pointerId); } catch (_) {} sx = e.clientX; sy = e.clientY; ox = x; oy = y; moved = 0; p.classList.add("drag"); ac(); });
      p.addEventListener("pointermove", function (e) { if (home || !p.classList.contains("drag")) return; x = ox + e.clientX - sx; y = oy + e.clientY - sy; moved = Math.max(moved, Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy)); r *= .96; place(); });
      p.addEventListener("pointerup", function () {
        if (home) return; p.classList.remove("drag");
        if (moved < 6 || Math.hypot(x, y) < 46) { home = true; p.classList.add("home"); place(); click(); sfx.thud(); if (++homes === 4) mended(); }
      });
      box.appendChild(p);
    });
    box.appendChild(seams);
    function mended() { later(function () { box.classList.add("gold"); sfx.ding(); sfx.sparkle(.3); line.classList.add("in"); nx.classList.add("in"); }, 400); }
    add(s, el("h2", "h", D.mendTitle), el("p", "hint", T.drag), box, line, nx);
  });

  /* 1. the letter */
  screen("scroll", function (s, i) {
    var letter = el("div", "letter"); (D.letter || []).forEach(function (p) { letter.appendChild(el("p", null, p)); });
    letter.appendChild(el("p", "sign", D.from));
    add(s, letter, next(i));
  });

  /* 2. one honest question: "not yet" runs away 3 times, then gives up, sad */
  screen("", function (s, i) {
    var ch = el("div", "choices"), dodges = 0;
    var no = btn("btn ghost runaway", D.notYet, function () { if (dodges >= 3) end(false); });
    function dodge(e) {
      if (dodges >= 3) return; if (e) e.preventDefault(); dodges++; sfx.whoosh();
      var r = no.getBoundingClientRect(), W = innerWidth, H = innerHeight, x, y, tries = 0;
      do { x = 20 + Math.random() * (W - r.width - 40); y = 90 + Math.random() * (H - r.height - 180); tries++; } while (tries < 20 && Math.abs(x - r.left) < r.width && Math.abs(y - r.top) < 120);
      var base = no._base || (no._base = { l: r.left - (no._dx || 0), t: r.top - (no._dy || 0) });
      no._dx = x - base.l; no._dy = y - base.t;
      no.style.transform = "translate(" + no._dx + "px," + no._dy + "px) rotate(" + (Math.random() * 16 - 8) + "deg)";
      if (dodges === 3) later(function () { no.classList.add("sad"); no._dx = no._dy = 0; no.style.transform = ""; no.textContent = D.notYet + " 😔"; }, 900);
    }
    no.addEventListener("pointerdown", dodge);
    no.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") dodge(); });
    add(ch, btn("btn", D.yes, function () { end(true); }), no);
    add(s, el("h1", "h q", D.question), ch);
    function end(yes) { answer = yes; go(i + 1); }
  });

  /* 3. the ending */
  var answer = true;
  screen("", function (s) {
    s._show = function () {
      s.innerHTML = "";
      if (answer) { add(s, el("div", "goldheart", "💛"), el("h1", "h", D.yesMsg), replyBtn(D.reply, T.tellHim)); var c = [innerWidth / 2, innerHeight / 2]; burst(c[0], c[1], 80, ["#D9B45A", "#F3E2B3", "#C9506A"]); sfx.sparkle(); }
      else add(s, el("div", "goldheart soft", "🤍"), el("h1", "h", D.notYetMsg), replyBtn(D.reply, T.tellHim));
      add(s, btn("btn ghost", T.again, function () { location.href = location.pathname; }));
    };
  }, function (s) { s._show(); });

  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  var q = parseInt(Q.get("s"), 10);
  go(q >= 0 && q < screens.length ? q : 0);
})();
