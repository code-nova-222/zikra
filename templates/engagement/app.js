/* Engagement. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { tapBox: "افتح العلبة 💍", how: "حصل إزاي؟", swipe: "اسحب الصورة لجنب", left: "فاضل", next: "يلا نلعب", game: "مين فيهم؟",
      both: "الاتنين 😄", gotIt: "عرفتها! 🎯", nope: "تؤ تؤ 😜", more: "اللي بعده", toParty: "الحفلة", d: "يوم", h: "ساعة", m: "دقيقة",
      map: "افتح الخريطة", name: "اسمك", guests: "عدد الأفراد", send: "أكّد حضورك", again: "من الأول", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت" },
    en: { tapBox: "Open the box 💍", how: "How it happened", swipe: "Swipe the photo away", left: "left", next: "Let's play", game: "Who's who?",
      both: "Both 😄", gotIt: "You know them! 🎯", nope: "Nope 😜", more: "Next", toParty: "The party", d: "Days", h: "Hours", m: "Min",
      map: "Open in Maps", name: "Your name", guests: "Guests", send: "Confirm you're coming", again: "Start over", soundOn: "Sound on", soundOff: "Mute" }
  };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || "";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, txt, fn) { var b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function num(n) { return L === "ar" ? Number(n).toLocaleString("ar-EG", { useGrouping: false }) : String(n); }
  function pic(o, cls) { var d = el("div", cls); if (o && o.photo) { var im = el("img"); im.src = o.photo; im.alt = ""; d.appendChild(im); } else d.textContent = (o && o.emoji) || "💗"; return d; }
  var HEART = '<svg viewBox="0 0 24 22"><path fill="currentColor" d="M12 21.5 10.4 20C4.6 14.8 1 11.5 1 7.4 1 4.1 3.6 1.5 6.9 1.5c1.9 0 3.7.9 5.1 2.3 1.4-1.4 3.2-2.3 5.1-2.3 3.3 0 5.9 2.6 5.9 5.9 0 4.1-3.6 7.4-9.4 12.6z"/></svg>';
  var STAR4 = '<svg viewBox="0 0 20 20"><path fill="currentColor" d="M10 0c.8 5.6 4.4 9.2 10 10-5.6.8-9.2 4.4-10 10-.8-5.6-4.4-9.2-10-10C5.6 9.2 9.2 5.6 10 0z"/></svg>';
  var RING = '<svg viewBox="0 0 84 96"><defs><linearGradient id="band" x1="0" x2="1"><stop offset="0" stop-color="#B8873A"/><stop offset=".45" stop-color="#F6DC9A"/><stop offset="1" stop-color="#A97A30"/></linearGradient>' +
    '<linearGradient id="gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#D8F1FF"/><stop offset="1" stop-color="#9FD3F2"/></linearGradient></defs>' +
    '<ellipse cx="42" cy="64" rx="30" ry="28" fill="none" stroke="url(#band)" stroke-width="7"/>' +
    '<path d="M26 26 L34 16 H50 L58 26 L42 44 Z" fill="url(#gem)" stroke="#BFE3F7" stroke-width="1"/>' +
    '<path d="M26 26 H58 M34 16 L38 26 L42 44 L46 26 L50 16" stroke="#fff" stroke-width=".9" fill="none" opacity=".9"/>' +
    '<path d="M36 36 L42 44" stroke="#9FD3F2" stroke-width="1"/></svg>';

  /* ---------- sound: soft effects only ---------- */
  var S = { ctx: null, on: D.sounds !== false, master: null, file: null, b: null };
  var SP_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  var SP_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  function ac() {
    if (D.sounds === false) return null;
    if (!S.ctx) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      S.ctx = new C(); S.master = S.ctx.createGain(); S.master.gain.value = S.on ? 1 : 0; S.master.connect(S.ctx.destination);
      S.b = btn("sound", null, function () { S.on = !S.on; S.master.gain.setTargetAtTime(S.on ? 1 : 0, S.ctx.currentTime, .1); if (S.file) S.file.volume = S.on ? .5 : 0; paint(); });
      document.body.appendChild(S.b); paint();
      if (D.audio) { S.file = new Audio(D.audio); S.file.loop = true; S.file.volume = S.on ? .5 : 0; var p = S.file.play(); if (p && p.catch) p.catch(function () {}); }
    }
    if (S.ctx.state === "suspended") S.ctx.resume();
    return S.ctx;
  }
  function paint() { S.b.innerHTML = S.on ? SP_ON : SP_OFF; S.b.setAttribute("aria-label", S.on ? T.soundOff : T.soundOn); }
  function env(g, t, peak, a, d) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  function tone(f, t, peak, d, type, to) { var c = S.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type || "sine"; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); env(g, t, peak, .006, d); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + d + .05); }
  var noiseBuf = null;
  function whoosh(t, from, to, peak, d) {
    var c = S.ctx; if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); var x = noiseBuf.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noiseBuf; f.type = "bandpass"; f.Q.value = .8;
    f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + d); env(g, t, peak, d * .3, d * .7); s.connect(f); f.connect(g); g.connect(S.master); s.start(t); s.stop(t + d + .05);
  }
  var sfx = {
    click: function () { var c = ac(); if (!c) return; var t = c.currentTime; tone(900, t, .12, .05, "triangle", 300); tone(220, t + .02, .1, .12, "sine", 120); },
    sparkle: function (delay) { var c = ac(); if (!c) return; var t = c.currentTime + (delay || 0); [2093, 2637, 3136, 3520, 4186].forEach(function (f, k) { tone(f, t + k * .07 + Math.random() * .03, .045, .5); }); },
    swipe: function () { var c = ac(); if (!c) return; whoosh(c.currentTime, 500, 2400, .09, .3); },
    pop: function () { var c = ac(); if (!c) return; tone(660, c.currentTime, .12, .14, "sine", 1100); },
    yay: function () { var c = ac(); if (!c) return; var t = c.currentTime; [784, 988, 1175, 1568].forEach(function (f, k) { tone(f, t + k * .09, .06, .5); }); }
  };

  /* ---------- floating hearts + heart burst ---------- */
  if (!reduce) {
    var hb = document.getElementById("hearts");
    for (var i = 0; i < 9; i++) {
      var h = el("i", "fh"); h.innerHTML = HEART; var s = 10 + Math.random() * 16;
      h.style.cssText = "left:" + Math.random() * 100 + "%;width:" + s + "px;height:" + s + "px;animation-duration:" + (12 + Math.random() * 10) + "s;animation-delay:" + (-Math.random() * 20) + "s";
      hb.appendChild(h);
    }
  }
  var cv = document.getElementById("burst"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; } fit(); addEventListener("resize", fit);
  function heartPath(x, y, r) { cx.beginPath(); cx.moveTo(x, y + r * .35); cx.bezierCurveTo(x, y, x - r, y, x - r, y + r * .35); cx.bezierCurveTo(x - r, y + r * .8, x, y + r * 1.1, x, y + r * 1.4); cx.bezierCurveTo(x, y + r * 1.1, x + r, y + r * .8, x + r, y + r * .35); cx.bezierCurveTo(x + r, y, x, y, x, y + r * .35); cx.fill(); }
  function burst(x, y, n) {
    if (reduce) return;
    var cols = ["#E0476B", "#F27A93", "#FFB3C1", "#FFD6A5", "#D8A04A"];
    for (var i = 0; i < (n || 60); i++) { var a = Math.random() * 6.28, v = 4 + Math.random() * 8; bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 4 + Math.random() * 6, c: cols[i % 5], life: 1 }); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) { b.vy += .22; b.vx *= .98; b.x += b.vx; b.y += b.vy; b.life -= .012; cx.globalAlpha = Math.max(0, b.life); cx.fillStyle = b.c; heartPath(b.x, b.y, b.r); });
    cx.globalAlpha = 1; bits = bits.filter(function (b) { return b.life > 0 && b.y < innerHeight + 30; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(cls, build, show) { var s = el("section", "screen " + (cls || "")); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }

  /* 0. ring box */
  screen("", function (s) {
    var box = el("div", "box"); box.setAttribute("role", "button"); box.tabIndex = 0; box.setAttribute("aria-label", T.tapBox);
    var ring = el("div", "ring"); ring.innerHTML = RING;
    add(box, el("div", "base"), el("div", "lid"), ring);
    [[8, 30], [150, 20], [30, -10], [130, 70], [80, -30], [165, -12]].forEach(function (p, k) { var sp = el("i", "spark"); sp.innerHTML = STAR4; sp.style.cssText = "left:" + p[0] + "px;top:" + p[1] + "px;animation-delay:" + (.5 + k * .12) + "s"; box.appendChild(sp); });
    var hint = el("p", "hint", T.tapBox);
    var yes = el("div", "fade"), couple = el("p", "couple");
    add(couple, document.createTextNode(D.her.name + " "), el("i", null, "&"), document.createTextNode(" " + D.him.name));
    add(yes, el("p", "yes", D.saidYes), couple, el("p", "muted", D.line), btn("btn", T.how, function () { go(1); }));
    add(s, box, hint, yes);
    var opened = false;
    function open() {
      if (opened) return; opened = true; box.classList.add("open"); hint.style.display = "none"; sfx.click(); sfx.sparkle(.45);
      setTimeout(function () { var r = box.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 40, 70); yes.classList.add("in"); }, reduce ? 100 : 900);
    }
    box.addEventListener("click", open);
    box.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });

  /* 1. polaroids: swipe the top one away */
  screen("", function (s) {
    var stack = el("div", "stack"), count = el("p", "count"), done = el("div", "fade");
    var list = (D.polaroids || []).slice(), cards = [];
    list.slice().reverse().forEach(function (p, k) {
      var c = el("div", "pol"); c.style.setProperty("--rot", ((k % 2 ? 1 : -1) * (2 + Math.random() * 5)).toFixed(1) + "deg");
      add(c, el("span", "tape"), pic(p, "ph"), el("p", null, p.caption)); stack.appendChild(c); cards.unshift(c);
    });
    add(done, btn("btn", T.next, function () { go(2); }));
    add(s, el("h2", "h", T.how), el("p", "muted", T.swipe), stack, count, done);
    var top = 0;
    function upd() { var left = cards.length - top; count.textContent = left > 0 ? num(left) + " " + T.left : ""; if (!left) done.classList.add("in"); }
    upd();
    cards.forEach(function (c) {
      var sx = 0, sy = 0, dx = 0, dy = 0, down = false, moved = false;
      c.addEventListener("pointerdown", function (e) { if (c !== cards[top]) return; down = true; moved = false; sx = e.clientX; sy = e.clientY; c.setPointerCapture(e.pointerId); c.classList.add("drag"); });
      c.addEventListener("pointermove", function (e) { if (!down) return; dx = e.clientX - sx; dy = e.clientY - sy; if (Math.abs(dx) > 4) moved = true; c.style.setProperty("--dx", dx + "px"); c.style.setProperty("--dy", dy * .3 + "px"); });
      function release() {
        if (!down) return; down = false; c.classList.remove("drag");
        if (Math.abs(dx) > 70 || !moved) fling(c, dx || (L === "ar" ? -1 : 1)); else { c.style.setProperty("--dx", "0px"); c.style.setProperty("--dy", "0px"); }
        dx = dy = 0;
      }
      c.addEventListener("pointerup", release); c.addEventListener("pointercancel", release);
    });
    function fling(c, dir) {
      sfx.swipe(); c.style.setProperty("--dx", (dir > 0 ? 1 : -1) * innerWidth + "px"); c.style.setProperty("--dy", "-40px"); c.classList.add("gone");
      top++; setTimeout(function () { c.style.visibility = "hidden"; }, 450); upd();
    }
  });

  /* 2. him or her? */
  screen("", function (s) {
    var g = D.game || [], k = 0;
    var dots = el("div", "dots"), q = el("h2", "h"), say = el("p", "say"), prompt = el("div", "prompt");
    add(prompt, dots, el("p", "muted", T.game), q);
    var faces = el("div", "faces");
    var her = btn("face", null, function () { pick("her"); }), him = btn("face", null, function () { pick("him"); });
    add(her, pic(D.her, "av"), el("span", null, D.her.name)); add(him, pic(D.him, "av"), el("span", null, D.him.name));
    add(faces, her, him);
    var both = btn("both", T.both, function () { pick("both"); });
    var nextB = el("div", "fade"); add(nextB, btn("btn", T.more, step));
    add(s, prompt, faces, both, say, nextB);
    var locked = false;
    function show() {
      locked = false; nextB.classList.remove("in"); say.textContent = ""; [her, him].forEach(function (f) { f.classList.remove("pick", "dim"); });
      dots.innerHTML = ""; g.forEach(function (x, i) { var d = el("span", i <= k ? "on" : null); d.innerHTML = HEART; d.style.width = "16px"; dots.appendChild(d); });
      q.textContent = g[k].q;
      nextB.firstChild.textContent = k === g.length - 1 ? T.toParty : T.more;
    }
    function pick(who) {
      if (locked) return; locked = true; sfx.pop();
      var ans = g[k].answer || "both", right = who === ans;
      her.classList.toggle("pick", who === "her" || who === "both"); him.classList.toggle("pick", who === "him" || who === "both");
      her.classList.toggle("dim", who === "him"); him.classList.toggle("dim", who === "her");
      say.textContent = (right ? T.gotIt : T.nope) + " " + (g[k].say || "");
      if (right) { var r = (who === "him" ? him : her).getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 40, 26); }
      nextB.classList.add("in");
    }
    function step() { if (k < g.length - 1) { k++; show(); } else go(3); }
    if (g.length) show(); else s._skip = true;
  }, function () { if (screens[2]._skip) go(3); });

  /* 3. party + rsvp */
  var tick = null;
  screen("scroll", function (s) {
    var P = D.party || {}, card = el("div", "card");
    var clock = el("div", "clock"), cells = ["d", "h", "m"].map(function (k) { var c = el("div"), b = el("b", null, "-"); add(c, b, el("small", null, T[k])); clock.appendChild(c); return b; });
    add(card, el("span", "ribbon", D.her.name + " & " + D.him.name), el("h2", "h", P.title), clock, el("p", "venue", P.dateText), el("p", "muted", P.venue));
    if (P.map) { var a = el("a", "maplink", T.map); a.href = P.map; a.target = "_blank"; a.rel = "noopener"; card.appendChild(a); }
    var R = D.rsvp || {};
    if (R.whatsapp) {
      var name = el("input", "field"); name.placeholder = T.name; name.maxLength = 40; name.autocomplete = "name";
      var n = 1, max = R.max || 6, out = el("output"), minus = btn(null, "−", function () { set(n - 1); }), plus = btn(null, "+", function () { set(n + 1); });
      function set(v) { n = Math.max(1, Math.min(max, v)); out.innerHTML = ""; add(out, el("b", null, num(n)), document.createTextNode(T.guests)); minus.disabled = n <= 1; plus.disabled = n >= max; }
      set(1);
      var st = el("div", "stepper"); add(st, minus, out, plus);
      var thanks = el("p", "say");
      var send = btn("btn", T.send, function () {
        var who = name.value.trim();
        if (!who) { name.classList.remove("shake"); void name.offsetWidth; name.classList.add("shake"); name.focus(); return; }
        var msg = (R.message || "").replace(/\{name\}/g, who).replace(/\{n\}/g, n);
        var l = el("a"); l.href = "https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent(msg); l.target = "_blank"; l.rel = "noopener"; document.body.appendChild(l); l.click(); l.remove();
        thanks.textContent = D.thanks || ""; sfx.yay(); var r = send.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 80);
      });
      add(card, name, st, send, thanks);
    }
    add(s, card, btn("btn ghost", T.again, function () { location.href = location.pathname; }));
    var target = new Date(P.date).getTime();
    s._tick = function () { var left = Math.max(0, target - Date.now()); var v = [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60]; cells.forEach(function (c, k) { c.textContent = num(v[k]); }); };
  }, function () { var s = screens[3]; s._tick(); clearInterval(tick); tick = setInterval(s._tick, 15000); });

  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  if (q > 0) addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
