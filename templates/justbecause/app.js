/* Just because. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { peel: "اسحبي الورقة أو المسيها", forYou: "عشانك إنتي، من غير أي سبب", jar: "برطمان الأسباب", jarSub: "المسي البرطمان، كل مرة سبب", reason: "سبب رقم", of: "من",
      enough: "كفاية كده 🙈", more: "المسي البرطمان تاني", wall: "حيطة الصور", wallSub: "المسي أي صورة", next: "التالي", couponT: "وهدية صغيرة", tear: "اسحبي الطرف لتحت عشان تقطعيه",
      cut: "اقطعي هنا ✂", from: "بحبك، ", again: "من الأول", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت", open: "افتحي" },
    en: { peel: "Peel or tap the note", forYou: "For you, for no reason at all", jar: "The reasons jar", jarSub: "Tap the jar, one reason each time", reason: "Reason", of: "of",
      enough: "OK that's enough 🙈", more: "Tap the jar again", wall: "The photo wall", wallSub: "Tap any photo", next: "Next", couponT: "And a little gift", tear: "Pull the stub down to tear it off",
      cut: "tear here ✂", from: "Love, ", again: "Start over", soundOn: "Sound on", soundOff: "Mute", open: "Open" }
  };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || "";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rtl = root.dir === "rtl";

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, txt, fn) { var b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function num(n) { return L === "ar" ? Number(n).toLocaleString("ar-EG") : String(n); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var PASTELS = ["#FFB8CB", "#B6E8D3", "#FFE27A", "#D6C6FF", "#BFE1FF"];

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
  function tone(f, t, peak, d, type, to) { var c = S.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type || "sine"; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); env(g, t, peak, .006, d); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + d + .05); }
  function noise(t, f, q, peak, a, d, to) {
    var c = S.ctx; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; fl.type = "bandpass"; fl.Q.value = q; fl.frequency.setValueAtTime(f, t);
    if (to) fl.frequency.exponentialRampToValueAtTime(to, t + a + d); env(g, t, peak, a, d); s.connect(fl); fl.connect(g); g.connect(S.master); s.start(t, Math.random() * .5); s.stop(t + a + d + .05);
  }
  var sfx = {
    peel: function () { var c = ac(); if (!c) return; noise(c.currentTime, 1200, .7, .1, .05, .35, 4000); },
    pop: function () { var c = ac(); if (!c) return; var t = c.currentTime; tone(420, t, .14, .12, "sine", 900); noise(t + .05, 3000, 1, .05, .01, .2, 5000); },
    tap: function () { var c = ac(); if (!c) return; tone(700, c.currentTime, .08, .08, "triangle", 500); },
    tear: function () { var c = ac(); if (!c) return; var t = c.currentTime; for (var i = 0; i < 14; i++) noise(t + i * .03 + Math.random() * .02, 2500 + Math.random() * 3000, 2, .1, .003, .04); },
    stamp: function () { var c = ac(); if (!c) return; var t = c.currentTime; tone(140, t, .25, .15, "sine", 60); noise(t, 600, .8, .12, .005, .08); },
    yay: function () { var c = ac(); if (!c) return; var t = c.currentTime; [523, 659, 784, 1047].forEach(function (f, k) { tone(f, t + k * .08, .06, .4, "triangle"); }); }
  };

  /* ---------- doodles in the corners ---------- */
  var DOODLES = [
    '<svg width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M23 4l5 12 13 1-10 8 4 13-12-7-12 7 4-13-10-8 13-1z"/></svg>',
    '<svg width="60" height="24" viewBox="0 0 60 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M2 12c6-10 10 10 16 0s10 10 16 0 10 10 16 0 6 6 8 4"/></svg>',
    '<svg width="40" height="36" viewBox="0 0 24 22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20 10.6 18.7C5.4 14 2 11 2 7.3 2 4.3 4.4 2 7.3 2c1.7 0 3.3.8 4.7 2.1C13.4 2.8 15 2 16.7 2 19.6 2 22 4.3 22 7.3c0 3.7-3.4 6.7-8.6 11.4z"/></svg>',
    '<svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="22" cy="22" r="8"/><path d="M22 4v6M22 34v6M4 22h6M34 22h6M9 9l4 4M31 31l4 4M9 35l4-4M31 13l4-4"/></svg>',
    '<svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 28C10 10 24 8 28 6M20 6h8v8"/></svg>'
  ];
  (function () {
    var box = document.getElementById("doodles"), spots = [[6, 7], [78, 5], [4, 82], [80, 86], [86, 44], [3, 46]];
    spots.forEach(function (p, k) {
      var w = el("div"); w.innerHTML = DOODLES[k % DOODLES.length]; var s = w.firstChild;
      s.style.left = p[0] + "%"; s.style.top = p[1] + "%"; s.style.color = ["#FF6F91", "#3B3355", "#FF6F91", "#E0A800", "#5AB896", "#8C6FE0"][k]; s.style.animationDelay = (-k * .7) + "s";
      box.appendChild(s);
    });
  })();

  /* ---------- confetti of hearts and stars ---------- */
  var cv = document.getElementById("burst"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; } fit(); addEventListener("resize", fit);
  function burst(x, y, n) {
    if (reduce) return;
    for (var i = 0; i < (n || 50); i++) { var a = Math.random() * 6.28, v = 3 + Math.random() * 8; bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, r: 4 + Math.random() * 5, c: PASTELS[i % 5], k: i % 3, rot: Math.random() * 6, life: 1 }); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) {
      b.vy += .2; b.vx *= .98; b.x += b.vx; b.y += b.vy; b.rot += .1; b.life -= .011;
      cx.save(); cx.globalAlpha = Math.max(0, b.life); cx.translate(b.x, b.y); cx.rotate(b.rot); cx.fillStyle = b.c; cx.strokeStyle = "#3B3355"; cx.lineWidth = 1.2;
      cx.beginPath(); if (b.k === 0) cx.arc(0, 0, b.r, 0, 7); else if (b.k === 1) cx.rect(-b.r, -b.r * .6, b.r * 2, b.r * 1.2); else { for (var i = 0; i < 5; i++) { var a = i * 1.2566 - 1.57; cx.lineTo(Math.cos(a) * b.r * 1.3, Math.sin(a) * b.r * 1.3); a += .628; cx.lineTo(Math.cos(a) * b.r * .55, Math.sin(a) * b.r * .55); } cx.closePath(); }
      cx.fill(); cx.stroke(); cx.restore();
    });
    bits = bits.filter(function (b) { return b.life > 0; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(build, show) { var s = el("section", "screen"); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }
  function center(n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }

  /* 0. a sticky note to peel off */
  screen(function (s) {
    var board = el("div", "board"), under = el("div", "under"), sticky = el("div", "sticky");
    add(under, el("p", "to", D.to), el("p", "muted", T.forYou));
    add(sticky, el("span", "pin"), document.createTextNode(D.note || T.open));
    sticky.setAttribute("role", "button"); sticky.tabIndex = 0; sticky.setAttribute("aria-label", T.peel);
    add(board, under, sticky);
    var hint = el("p", "hint", T.peel), after = el("div", "fade");
    add(after, el("p", "h", D.hello), btn("btn", T.next + " ✨", function () { go(1); }));
    add(s, board, hint, after);
    var sx = 0, sy = 0, down = false, moved = 0, done = false;
    function peel(dx) {
      if (done) return; done = true; sfx.peel();
      sticky.style.setProperty("--px", (dx || 60) + "px"); sticky.style.setProperty("--pr", ((dx || 1) > 0 ? 35 : -35) + "deg");
      sticky.classList.remove("drag"); sticky.classList.add("peeled"); hint.style.visibility = "hidden";
      setTimeout(function () { var c = center(board); burst(c[0], c[1], 40); after.classList.add("in"); }, reduce ? 50 : 550);
    }
    sticky.addEventListener("pointerdown", function (e) { down = true; moved = 0; sx = e.clientX; sy = e.clientY; sticky.setPointerCapture(e.pointerId); sticky.classList.add("drag"); });
    sticky.addEventListener("pointermove", function (e) {
      if (!down || done) return; var dx = e.clientX - sx, dy = e.clientY - sy; moved = Math.hypot(dx, dy);
      sticky.style.transform = "rotate(" + (-3 + dx * .08) + "deg) translate(" + dx * .4 + "px," + Math.min(0, dy) * .5 + "px) rotateX(" + Math.min(40, moved * .3) + "deg)";
      if (moved > 110) { sticky.style.transform = ""; peel(dx); }
    });
    function up(e) { if (!down) return; down = false; sticky.style.transform = ""; sticky.classList.remove("drag"); if (moved < 8 || moved > 50) peel(e.clientX - sx); }
    sticky.addEventListener("pointerup", up); sticky.addEventListener("pointercancel", function () { down = false; sticky.style.transform = ""; sticky.classList.remove("drag"); });
    sticky.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); peel(60); } });
  });

  /* 1. the reasons jar */
  screen(function (s) {
    var reasons = D.reasons || [], bag = shuffle(reasons), pulled = 0;
    var wrap = el("div", "jar-wrap"), jar = el("button", "jar"); jar.type = "button"; jar.setAttribute("aria-label", T.jarSub);
    function drawJar() {
      var left = Math.max(0, reasons.length - (pulled % reasons.length || (pulled ? reasons.length : 0))), slips = "";
      var n = Math.max(3, Math.min(14, left || reasons.length));
      for (var i = 0; i < n; i++) {
        var x = 52 + (i * 37 % 96), y = 196 - Math.floor(i / 4) * 18 - (i % 3) * 4, r = (i * 47 % 70) - 35;
        slips += '<rect x="' + x + '" y="' + y + '" width="26" height="14" rx="2" fill="' + PASTELS[i % 5] + '" stroke="#3B3355" stroke-width="1.5" transform="rotate(' + r + ' ' + (x + 13) + ' ' + (y + 7) + ')"/>';
      }
      jar.innerHTML = '<svg viewBox="0 0 200 250" fill="none" stroke="#3B3355" stroke-width="3" stroke-linejoin="round">' +
        '<rect x="52" y="14" width="96" height="26" rx="6" fill="#FF6F91"/><path d="M52 27h96" stroke-dasharray="4 5" stroke="#fff" stroke-width="2"/>' +
        '<path d="M60 40 h80 q6 0 6 8 v6 q30 12 30 50 v108 q0 26 -26 26 h-100 q-26 0 -26 -26 v-108 q0 -38 30 -50 v-6 q0 -8 6 -8z" fill="rgba(191,225,255,.35)"/>' +
        slips + '<path d="M44 120 q-4 40 2 80" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>' +
        '<rect x="70" y="92" width="60" height="30" rx="6" fill="#FFF7E8" transform="rotate(-4 100 107)"/>' +
        '<text x="100" y="113" text-anchor="middle" font-size="15" fill="#3B3355" stroke="none" font-family="Marhey,Patrick Hand,sans-serif" transform="rotate(-4 100 107)">♥</text></svg>';
    }
    drawJar(); wrap.appendChild(jar);
    var tally = el("p", "tally"), done = el("div", "fade"), shade = el("div", "shade"), slip = null;
    add(done, btn("btn", T.enough, function () { go(2); }));
    add(s, el("h2", "h", T.jar), el("p", "muted", T.jarSub), wrap, tally, done);
    document.body.appendChild(shade);
    function close() { if (!slip) return; var sl = slip; slip = null; sl.classList.add("out"); shade.classList.remove("on"); setTimeout(function () { sl.remove(); }, 350); }
    shade.addEventListener("click", close);
    jar.onclick = function () {
      if (slip) { close(); return; }
      if (!bag.length) bag = shuffle(reasons);
      var text = bag.pop(); pulled++;
      jar.classList.remove("shake"); void jar.offsetWidth; jar.classList.add("shake"); sfx.pop();
      slip = el("div", "slip"); slip.style.setProperty("--r", (Math.random() * 6 - 3).toFixed(1) + "deg");
      add(slip, el("small", null, T.reason + " " + num((pulled - 1) % reasons.length + 1) + " " + T.of + " " + num(reasons.length)), document.createTextNode(text));
      slip.addEventListener("click", close);
      document.body.appendChild(slip); shade.classList.add("on");
      var c = center(jar); burst(c[0], c[1] - 60, 14);
      tally.textContent = T.more; drawJar();
      if (pulled >= 2) done.classList.add("in");
    };
    s._leave = close;
  });

  /* 2. the photo wall */
  screen(function (s) {
    var wall = el("div", "wall");
    (D.photos || []).forEach(function (p, k) {
      var c = el("button", "snap"); c.type = "button"; c.style.setProperty("--r", [-5, 4, 3, -4, 6, -2][k % 6] + "deg");
      var tp = el("span", "tp"); tp.style.background = PASTELS[(k + 1) % 5]; tp.style.setProperty("--tr", (k % 2 ? -4 : 3) + "deg");
      var ph = el("div", "ph"); ph.style.background = PASTELS[k % 5];
      if (p.photo) { var im = el("img"); im.src = p.photo; im.alt = p.caption || ""; ph.appendChild(im); } else ph.textContent = p.emoji || "📸";
      add(c, tp, ph, el("p", null, p.caption));
      c.onclick = function () { var was = c.classList.contains("big"); wall.querySelectorAll(".big").forEach(function (b) { b.classList.remove("big"); }); if (!was) {
          // grow towards the middle of the screen, never past its edges
          var r = c.getBoundingClientRect(), sc = Math.min(1.6, (innerWidth - 40) / r.width, (innerHeight - 120) / r.height);
          c.style.setProperty("--sc", sc.toFixed(2));
          c.style.setProperty("--tx", (innerWidth / 2 - (r.left + r.width / 2)) / sc + "px");
          c.style.setProperty("--ty", (innerHeight / 2 - (r.top + r.height / 2)) / sc + "px");
          c.classList.add("big"); sfx.tap();
        } };
      wall.appendChild(c);
    });
    add(s, el("h2", "h", T.wall), el("p", "muted", T.wallSub), wall, btn("btn", T.next + " 🎁", function () { go(3); }));
  });

  /* 3. a coupon to tear off */
  screen(function (s) {
    var C = D.coupon || {}, cp = el("div", "coupon"), main = el("div", "main"), perf = el("div", "perf"), stub = el("div", "stub", T.cut), stamp = el("span", "stamp", C.stamp || "✓");
    add(main, el("p", "h", C.title), el("p", null, C.text), stamp);
    add(cp, main, perf, stub);
    var hint = el("p", "hint", T.tear), end = el("div", "fade");
    add(end, el("p", "sign", T.from + (D.from || "")), btn("btn soft", T.again, function () { location.href = location.pathname; }));
    add(s, el("h2", "h", T.couponT), cp, hint, end);
    stub.setAttribute("role", "button"); stub.tabIndex = 0; stub.setAttribute("aria-label", T.tear);
    var sy = 0, down = false, torn = false, dist = 0;
    function tear() {
      if (torn) return; torn = true; sfx.tear(); stub.style.transform = ""; stub.classList.add("torn"); hint.style.visibility = "hidden";
      setTimeout(function () { stamp.classList.add("in"); sfx.stamp(); var c = center(main); burst(c[0], c[1], 70); sfx.yay(); end.classList.add("in"); }, reduce ? 50 : 650);
    }
    stub.addEventListener("pointerdown", function (e) { down = true; dist = 0; sy = e.clientY; stub.setPointerCapture(e.pointerId); });
    stub.addEventListener("pointermove", function (e) { if (!down || torn) return; dist = Math.max(0, e.clientY - sy); stub.style.transform = "rotate(" + (rtl ? -1 : 1) * dist * .12 + "deg)"; if (dist > 70) tear(); });
    stub.addEventListener("pointerup", function () { if (!down) return; down = false; if (dist < 6) tear(); else if (!torn) stub.style.transform = ""; });
    stub.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tear(); } });
  });

  var origGo = go;
  go = function (i) { if (screens[cur] && screens[cur]._leave) screens[cur]._leave(); origGo(i); };
  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
