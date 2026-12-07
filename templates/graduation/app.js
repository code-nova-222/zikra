/* Graduation. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { toss: "اسحب الكاب لفوق أو المسه عشان ترميه", toDiploma: "استلم الشهادة 📜", untie: "فك الشريطة", toBook: "صفحة الذكريات ✍️", bookT: "كتبولك في الكتاب السنوي",
      toNext: "وبعدين؟", again: "من الأول", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت", open: "افتح الباب" },
    en: { toss: "Swipe the cap up or tap it to toss it", toDiploma: "Get your diploma 📜", untie: "Untie the ribbon", toBook: "The yearbook ✍️", bookT: "They signed your yearbook",
      toNext: "What's next?", again: "Start over", soundOn: "Sound on", soundOff: "Mute", open: "Open the door" }
  };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || "";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, txt, fn) { var b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function center(n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }

  /* ---------- sound: soft effects only ---------- */
  var S = { ctx: null, on: D.sounds !== false, master: null, file: null, b: null, nb: null };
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
  function tone(f, t, peak, d, type) { var c = S.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; env(g, t, peak, .005, d); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + d + .05); }
  function noise(t, f, q, peak, a, d, to, type) {
    var c = S.ctx; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; fl.type = type || "bandpass"; fl.Q.value = q; fl.frequency.setValueAtTime(f, t);
    if (to) fl.frequency.exponentialRampToValueAtTime(to, t + a + d); env(g, t, peak, a, d); s.connect(fl); fl.connect(g); g.connect(S.master); s.start(t, Math.random()); s.stop(t + a + d + .05);
  }
  var sfx = {
    whoosh: function () { var c = ac(); if (!c) return; noise(c.currentTime, 400, 1.2, .18, .25, .5, 2600); },
    cheer: function () { var c = ac(); if (!c) return; var t = c.currentTime; noise(t, 1200, .4, .12, .4, 1.8, 900); for (var i = 0; i < 26; i++) noise(t + .1 + Math.random() * 1.6, 2000 + Math.random() * 1500, 3, .05, .002, .03); },
    paper: function () { var c = ac(); if (!c) return; var t = c.currentTime; for (var i = 0; i < 5; i++) noise(t + i * .18, 3000, .8, .06, .05, .16); },
    stamp: function () { var c = ac(); if (!c) return; var t = c.currentTime; noise(t, 260, .7, .5, .002, .14, 0, "lowpass"); tone(90, t, .25, .15); },
    pen: function () { var c = ac(); if (!c) return; var t = c.currentTime; for (var i = 0; i < 4; i++) noise(t + i * .07, 4200, 2, .025, .01, .05); },
    chime: function () { var c = ac(); if (!c) return; var t = c.currentTime; [523.25, 659.25, 783.99, 1046.5].forEach(function (f, k) { tone(f, t + k * .12, .07, 1.2); }); }
  };

  /* ---------- confetti ---------- */
  var cv = document.getElementById("fx"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; } fit(); addEventListener("resize", fit);
  function burst(x, y, n, cols) {
    if (reduce) return; cols = cols || ["#E3B341", "#F8DA82", "#FFFFFF", "#7E9BE0", "#B33A3A"];
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = 6 + Math.random() * 11; bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 5 + Math.random() * 5, c: cols[i % cols.length], rot: Math.random() * 6, vr: (Math.random() - .5) * .4 }); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) { b.vy += .25; b.vx *= .985; b.vy *= .99; b.x += b.vx; b.y += b.vy; b.rot += b.vr; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot); cx.fillStyle = b.c; cx.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2 * Math.abs(Math.cos(b.rot * 2)) + 1); cx.restore(); });
    bits = bits.filter(function (b) { return b.y < innerHeight + 30; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(cls, build, show) { var s = el("section", "screen " + (cls || "")); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }

  /* 0. toss the cap */
  screen("", function (s) {
    var zone = el("div", "capzone"), cap = el("div", "cap");
    cap.innerHTML = '<svg viewBox="0 0 170 130"><ellipse cx="85" cy="122" rx="54" ry="6" fill="rgba(0,0,0,.25)"/>' +
      '<path d="M45 58 V92 Q85 112 125 92 V58 Z" fill="#1B1F2E"/><path d="M45 92 Q85 112 125 92" fill="none" stroke="#2D3349" stroke-width="3"/>' +
      '<path d="M85 18 L165 44 L85 70 L5 44 Z" fill="#222839" stroke="#0E1120" stroke-width="2"/><path d="M85 22 L155 44 L85 66 L15 44 Z" fill="#2A3146"/>' +
      '<circle cx="85" cy="44" r="5" fill="#E3B341"/>' +
      '<g class="tassel"><path d="M85 44 Q110 42 118 40 V84" fill="none" stroke="#E3B341" stroke-width="3"/><path d="M112 82 h12 l3 22 h-18z" fill="#E3B341"/><path d="M113 104 v8 M118 104 v10 M123 104 v8" stroke="#E3B341" stroke-width="2"/></g></svg>';
    zone.appendChild(cap); zone.setAttribute("role", "button"); zone.tabIndex = 0; zone.setAttribute("aria-label", T.toss);
    var hint = el("p", "hint", T.toss), after = el("div", "fade");
    add(after, el("p", "hello", D.hello), el("p", "muted", D.sub), btn("btn", T.toDiploma, function () { go(1); }));
    add(s, zone, hint, after);
    var done = false, sy = 0, down = false;
    function toss() {
      if (done) return; done = true; hint.style.display = "none"; cap.classList.add("toss"); sfx.whoosh();
      setTimeout(function () { var c = center(zone); burst(c[0], c[1] - 40, 140); burst(innerWidth * .15, innerHeight, 50); burst(innerWidth * .85, innerHeight, 50); sfx.cheer(); }, reduce ? 50 : 900);
      setTimeout(function () { after.classList.add("in"); }, reduce ? 100 : 1600);
    }
    zone.addEventListener("pointerdown", function (e) { down = true; sy = e.clientY; zone.setPointerCapture(e.pointerId); });
    zone.addEventListener("pointermove", function (e) { if (down && sy - e.clientY > 30) toss(); });
    zone.addEventListener("pointerup", function (e) { if (down && Math.abs(e.clientY - sy) < 8) toss(); down = false; });
    zone.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toss(); } });
  });

  /* 1. the diploma scroll */
  screen("", function (s) {
    var P = D.diploma || {}, sc = el("div", "scroll"), sheet = el("div", "sheet"), inn = el("div", "inner"), seal = el("div", "seal", P.stamp);
    add(inn, el("h3", null, P.title), el("p", null, P.text), el("p", "deg", P.degree), el("p", "school", P.school), seal);
    sheet.appendChild(inn);
    var rib = el("div", "ribbon");
    add(sc, el("div", "rodx"), sheet, el("div", "rodx"), rib);
    sc.setAttribute("role", "button"); sc.tabIndex = 0; sc.setAttribute("aria-label", T.untie);
    var hint = el("p", "hint", T.untie), after = el("div", "fade");
    add(after, btn("btn", T.toBook, function () { go(2); }));
    add(s, el("p", "h gold", "🎓 " + D.name), sc, hint, after);
    var open = false;
    function unroll() {
      if (open) return; open = true; sc.classList.add("open"); hint.style.display = "none"; sfx.paper();
      setTimeout(function () { seal.classList.add("in"); sfx.stamp(); sc.classList.add("thud"); }, reduce ? 100 : 1700);
      setTimeout(function () { after.classList.add("in"); }, reduce ? 150 : 2300);
    }
    sc.addEventListener("click", unroll);
    sc.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); unroll(); } });
  });

  /* 2. the yearbook page */
  screen("", function (s) {
    var page = el("div", "page"), notes = el("div", "notes"), sigs = [];
    (D.yearbook || []).forEach(function (y, k) { var n = el("div", "sig"); n.style.setProperty("--r", ((k % 2 ? 1 : -1) * (2 + k % 3)) + "deg"); add(n, el("b", null, y.from), el("span", null, y.text)); notes.appendChild(n); sigs.push(n); });
    add(page, el("p", "h", T.bookT), notes);
    var after = el("div", "fade"); add(after, btn("btn", T.toNext, function () { go(3); }));
    add(s, page, after);
    s._show = function () {
      sigs.forEach(function (n) { n.classList.remove("in"); }); after.classList.remove("in");
      sigs.forEach(function (n, k) { setTimeout(function () { n.classList.add("in"); sfx.pen(); }, 400 + k * (reduce ? 0 : 650)); });
      setTimeout(function () { after.classList.add("in"); }, 600 + sigs.length * (reduce ? 0 : 650));
    };
  }, function () { screens[2]._show(); });

  /* 3. the next chapter */
  screen("", function (s) {
    var N = D.next || {}, door = el("div", "door"); add(door, el("div", "frame"), el("div", "leaf"));
    door.setAttribute("role", "button"); door.tabIndex = 0; door.setAttribute("aria-label", T.open); door.style.cursor = "pointer";
    var hint = el("p", "hint", T.open), after = el("div", "fade"), card = el("div", "card");
    add(card, el("p", "h gold", N.title), el("p", null, N.text), el("p", "from", D.from));
    add(after, card, btn("btn ghost", T.again, function () { location.href = location.pathname; }));
    add(s, door, hint, after);
    var opened = false;
    function open() {
      if (opened) return; opened = true; door.classList.add("open"); hint.style.display = "none"; sfx.chime();
      setTimeout(function () { var c = center(door); burst(c[0], c[1], 70, ["#F8DA82", "#FFFFFF", "#E3B341"]); after.classList.add("in"); }, reduce ? 50 : 1000);
    }
    door.addEventListener("click", open);
    door.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });

  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
