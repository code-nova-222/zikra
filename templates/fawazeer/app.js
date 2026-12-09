/* Ramadan: "Fawazeer". Do not edit per customer: edit data.js instead.
   Flow: find the crescent -> fawazeer and lanterns -> the musaharati's drum -> the wheel of good deeds -> the greeting. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar", Q = new URLSearchParams(location.search);
  var UI = { ar: {"next": "كمّل", "send": "ابعت ردّك على واتساب", "name": "اسمك", "guests": "عدد الأفراد", "map": "افتح الخريطة", "d": "يوم", "h": "ساعة", "m": "دقيقة", "s": "ثانية", "today": "النهارده اليوم الحلو 🤍", "again": "من الأول", "soundOn": "تشغيل الصوت", "soundOff": "كتم الصوت", "kicker": "شوفنا الهلال!", "findMoon": "حرّك صباعك في السما ودوّر على الهلال 🔭", "letsPlay": "يلا نلعب 🌙", "fawTitle": "فوازير رمضان", "riddle": "فزورة", "right": "صح! 🎉", "tryAgain": "لأ، فكّر تاني 🤔", "allRight": "حليتها كلها! الفوانيس نوّرت ✨", "musTitle": "اصحى يا نايم!", "musHint": "اضرب على طبلة المسحراتي", "beat": "دُم دُم 🥁", "wheelTitle": "عجلة الخير", "spin": "لف العجلة", "spinAgain": "لف تاني"},
    en: {"next": "Continue", "send": "Reply on WhatsApp", "name": "Your name", "guests": "Guests", "map": "Open in Maps", "d": "Days", "h": "Hours", "m": "Min", "s": "Sec", "today": "Today is the day 🤍", "again": "Start over", "soundOn": "Sound on", "soundOff": "Mute", "kicker": "We saw the crescent!", "findMoon": "Move your finger across the sky to find the crescent 🔭", "letsPlay": "Let's play 🌙", "fawTitle": "Ramadan riddles", "riddle": "Riddle", "right": "Right! 🎉", "tryAgain": "Not that one, think again 🤔", "allRight": "All solved! The lanterns are lit ✨", "musTitle": "Wake up for suhoor!", "musHint": "Beat the musaharati's drum", "beat": "Doum doum 🥁", "wheelTitle": "The wheel of good deeds", "spin": "Spin", "spinAgain": "Spin again"} };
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
  var CONFETTI = ["#F0C04A", "#FFF3C4", "#2E8B7A", "#C8553D", "#FFFFFF"];

  function replyBtn(R) { if (!R || !R.whatsapp) return null; var a = el("a", "btn", T.send); a.href = "https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent(R.message || ""); a.target = "_blank"; a.rel = "noopener"; return a; }
  function doum(d) { var t = at(d); if (t < 0) return; thump(t, 110, 55, .4, .3); hiss(t, 300, .8, .08, .005, .15); }

  var CRESCENT = '<svg viewBox="0 0 60 60"><path d="M40 6a24 24 0 1 0 14 34A20 20 0 1 1 40 6z" fill="#FFE29A"/></svg>';

  /* 0. find the crescent: the sky is dark, your finger is a little telescope */
  screen("hunt", function (s, i) {
    var sky = el("div", "sky"), dark = el("div", "dark"), moon = btn("moon", null, found), title = el("div", "found fade"), nx = next(i, T.letsPlay, "fade");
    moon.innerHTML = CRESCENT; moon.setAttribute("aria-label", T.findMoon);
    moon.style.left = (15 + Math.random() * 62) + "%"; moon.style.top = (18 + Math.random() * 40) + "%";
    add(title, el("p", "k", T.kicker), el("h1", "big", D.title), el("p", "sub", D.subtitle));
    var hint = el("p", "hint huntHint", T.findMoon);
    add(sky, moon); add(s, sky, dark, hint, title, nx);
    function aim(e) { dark.style.setProperty("--x", e.clientX + "px"); dark.style.setProperty("--y", e.clientY + "px"); }
    s.addEventListener("pointermove", aim); s.addEventListener("pointerdown", aim);
    var helpT = setTimeout(function () { moon.classList.add("help"); }, 12000);
    function found() {
      if (s.classList.contains("got")) return; clearTimeout(helpT); s.classList.add("got"); sfx.ding(); sfx.sparkle(.2);
      var c = center(moon); burst(c[0], c[1], 60); later(function () { title.classList.add("in"); nx.classList.add("in"); }, 700);
    }
  });

  /* 1. fawazeer: every right answer lights a lantern */
  screen("", function (s, i) {
    var R = D.riddles || [], k = 0, lamps = el("div", "lamps"), card = el("div", "rcard"), say = el("p", "say"), nx = next(i, null, "fade");
    var L1 = R.map(function () { var l = el("span", "lamp"); lamps.appendChild(l); return l; });
    add(s, el("h2", "h", T.fawTitle), lamps, card, say, nx);
    function show() {
      card.innerHTML = ""; say.textContent = ""; var r = R[k];
      add(card, el("small", null, T.riddle + " " + num(k + 1)), el("p", "q", r.q));
      var opts = el("div", "opts");
      r.options.forEach(function (o, j) {
        var b = btn("opt", o, function () {
          if (card.classList.contains("solved")) return;
          if (j === r.answer) {
            card.classList.add("solved"); b.classList.add("right"); L1[k].classList.add("on"); sfx.coin(); sfx.sparkle(.1); say.textContent = r.say || T.right;
            later(function () { if (++k < R.length) { card.classList.remove("solved"); show(); } else { var c = center(lamps); burst(c[0], c[1], 60); nx.classList.add("in"); say.textContent = T.allRight; } }, 1600);
          } else { b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); sfx.thud(); say.textContent = T.tryAgain; }
        });
        opts.appendChild(b);
      });
      card.appendChild(opts);
    }
    if (R.length) show();
  });

  /* 2. the musaharati: beat the drum and the windows wake up one by one */
  screen("", function (s, i) {
    var street = el("div", "street"), n = 9, lit = 0, wins = [], nx = next(i, null, "fade"), line = el("p", "line fade", D.sohourLine);
    for (var k = 0; k < n; k++) { var w = el("span", "win"); w.appendChild(el("i", null, "😴")); street.appendChild(w); wins.push(w); }
    var order = shuffle(wins.map(function (_, k) { return k; }));
    var drum = btn("drum", null, function () {
      if (lit >= n) return; doum(); drum.classList.remove("hit"); void drum.offsetWidth; drum.classList.add("hit");
      var w = wins[order[lit++]]; w.classList.add("on"); w.firstChild.textContent = ["😊", "🙂", "😄", "🥱"][lit % 4]; later(function () { sfx.tap(); }, 120);
      if (lit === n) { later(function () { line.classList.add("in"); nx.classList.add("in"); sfx.sparkle(); }, 400); }
    });
    drum.innerHTML = '<svg viewBox="0 0 100 80"><ellipse cx="50" cy="20" rx="40" ry="12" fill="#F3E2B8" stroke="#5A3A1A" stroke-width="3"/><path d="M10 20v34c0 8 18 16 40 16s40-8 40-16V20" fill="#B5542F" stroke="#5A3A1A" stroke-width="3"/><path d="M10 34l18 30M90 34L72 64M30 30l12 38M70 30L58 68" stroke="#F0C04A" stroke-width="3"/></svg><span>' + T.beat + '</span>';
    add(s, el("h2", "h", T.musTitle), el("p", "hint", T.musHint), street, drum, line, nx);
  });

  /* 3. the wheel of good deeds: spin it for today's deed */
  screen("", function (s, i) {
    var DD = D.deeds || [], n = DD.length, wheel = el("div", "wheel"), res = el("p", "deed"), spun = 0, busy = false, nx = next(i, null, "fade");
    var cols = ["#F0C04A", "#2E8B7A", "#C8553D", "#3E4C9A", "#E59A3A", "#7A4FA0", "#3A9AB8", "#B5542F"];
    wheel.style.background = "conic-gradient(" + DD.map(function (_, k) { return cols[k % cols.length] + " " + (k * 360 / n) + "deg " + ((k + 1) * 360 / n) + "deg"; }).join(",") + ")";
    DD.forEach(function (d, k) { var lb = el("span", "wl", d.icon || "⭐"); lb.style.transform = "rotate(" + ((k + .5) * 360 / n) + "deg) translateY(-92px)"; wheel.appendChild(lb); });
    var spin = btn("btn", T.spin, function () {
      if (busy || !n) return; busy = true; res.textContent = ""; res.classList.remove("in");
      var pick = Math.floor(Math.random() * n), turns = 4 + Math.floor(Math.random() * 2);
      spun += turns * 360 + ((360 - ((pick + .5) * 360 / n)) - (spun % 360) + 360) % 360;
      wheel.style.transform = "rotate(" + spun + "deg)";
      var t0 = Date.now(); (function tick() { var e = (Date.now() - t0) / 4000; if (e < 1) { sfx.tap(); setTimeout(tick, 40 + e * e * 320); } })();
      later(function () { busy = false; res.textContent = DD[pick].text; res.classList.add("in"); sfx.ding(); nx.classList.add("in"); spin.textContent = T.spinAgain; }, 4100);
    });
    add(s, el("h2", "h", T.wheelTitle), add(el("div", "wheelw"), wheel, el("span", "pin")), res, spin, nx);
  });

  /* 4. the card: a greeting, and an iftar invitation if there is one */
  screen("scroll end", function (s) {
    var I = D.iftar, inv = null;
    if (I && I.title) { inv = el("div", "inv"); add(inv, el("h3", null, I.title), el("p", "when", I.dateText), countdown(I.date), el("p", "place", "📍 " + I.venue), mapLink(I.map), rsvp(D.rsvp)); }
    add(s, svg(CRESCENT, "bigmoon"), el("h1", "big", D.greeting), el("p", "from", D.from), inv, replyBtn(D.reply), btn("btn ghost", T.again, function () { location.href = location.pathname; }));
  });

  // stars over everything
  var st = el("div", "stars"); for (var q = 0; q < 40; q++) { var b = el("i"); b.style.left = Math.random() * 100 + "%"; b.style.top = Math.random() * 70 + "%"; b.style.animationDelay = (-Math.random() * 4) + "s"; st.appendChild(b); } document.body.appendChild(st);

  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  var q = parseInt(Q.get("s"), 10);
  go(q >= 0 && q < screens.length ? q : 0);
})();
