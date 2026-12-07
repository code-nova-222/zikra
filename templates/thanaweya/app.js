/* Thanaweya results. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { slip: "بيان نجاح", seat: "رقم الجلوس", scratch: "اكشط بصباعك عشان تشوف المجموع", reveal: "اكشف على طول", toFuture: "وهتدخل فين؟ 🎓",
      toWishes: "البيت كاتبلك حاجة 📝", wishes: "ورق ملزوق على مكتبك", tapNote: "المس الورقة عشان تشيلها", again: "من الأول", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت" },
    en: { slip: "Result slip", seat: "Seat no.", scratch: "Scratch with your finger to see the score", reveal: "Just show me", toFuture: "So where to? 🎓",
      toWishes: "The family left notes 📝", wishes: "Notes stuck on your desk", tapNote: "Tap a note to peel it off", again: "Start over", soundOn: "Sound on", soundOff: "Mute" }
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
  function pctText(v) { var s = v.toFixed(1) + "%"; return L === "ar" ? s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }).replace(".", "٫").replace("%", "٪") : s; }

  /* ---------- sound: soft effects only ---------- */
  var S = { ctx: null, on: D.sounds !== false, master: null, file: null, b: null, nb: null, last: 0 };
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
  function tone(f, t, peak, d, type) { var c = S.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; env(g, t, peak, .004, d); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + d + .05); }
  function noise(t, f, q, peak, a, d, type) {
    var c = S.ctx; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; fl.type = type || "bandpass"; fl.Q.value = q; fl.frequency.value = f;
    env(g, t, peak, a, d); s.connect(fl); fl.connect(g); g.connect(S.master); s.start(t, Math.random() * .5); s.stop(t + a + d + .05);
  }
  var sfx = {
    scratch: function () { var c = ac(); if (!c || c.currentTime - S.last < .06) return; S.last = c.currentTime; noise(c.currentTime, 3500 + Math.random() * 2000, 1, .05, .005, .06); },
    tick: function () { var c = ac(); if (!c) return; tone(1800, c.currentTime, .03, .03, "square"); },
    stamp: function () { var c = ac(); if (!c) return; var t = c.currentTime; noise(t, 300, .7, .55, .002, .13, "lowpass"); tone(80, t, .3, .14); },
    yay: function () { var c = ac(); if (!c) return; var t = c.currentTime; [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, k) { tone(f, t + k * .07, .06, .5, "triangle"); }); },
    flip: function () { var c = ac(); if (!c) return; noise(c.currentTime, 1500, .6, .1, .04, .22); },
    peel: function () { var c = ac(); if (!c) return; var t = c.currentTime; noise(t, 2400, 1.5, .08, .01, .12); noise(t + .08, 1200, .8, .06, .02, .2); }
  };

  /* ---------- confetti ---------- */
  var cv = document.getElementById("fx"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; } fit(); addEventListener("resize", fit);
  function burst(x, y, n) {
    if (reduce) return; var cols = ["#2848A8", "#FFE45C", "#D23B3B", "#2E9E6A", "#1E2A4A"];
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = 6 + Math.random() * 10; bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 5 + Math.random() * 6, c: cols[i % cols.length], rot: Math.random() * 6 }); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) { b.vy += .28; b.vx *= .985; b.x += b.vx; b.y += b.vy; b.rot += .12; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot); cx.fillStyle = b.c; cx.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2); cx.restore(); });
    bits = bits.filter(function (b) { return b.y < innerHeight + 30; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(cls, build, show) { var s = el("section", "screen " + (cls || "")); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }

  /* 0. scratch the result slip */
  screen("", function (s) {
    var slip = el("div", "slip"), top = el("div", "top");
    add(top, el("span", null, T.slip), el("span", null, T.seat + ": " + (D.seat || "")));
    var box = el("div", "box"), pct = el("p", "pct", pctText(0)), canvas = el("canvas"), stamp = el("div", "stamp", D.stamp);
    add(box, pct, el("p", "score", D.score), canvas);
    add(slip, top, el("p", "nm", D.name), el("p", "muted", D.branch), box, stamp);
    var hint = el("p", "hint", T.scratch), skip = btn("reveal fade", T.reveal, function () { done(); }), after = el("div", "fade");
    add(after, btn("btn", T.toFuture, function () { go(1); }));
    add(s, el("p", "h", D.intro), slip, hint, skip, after);

    var g = canvas.getContext("2d"), drawn = false, cleared = false, down = false, moves = 0;
    function paintCover() {
      var r = box.getBoundingClientRect(); if (!r.width) return; canvas.width = r.width; canvas.height = r.height;
      var gr = g.createLinearGradient(0, 0, r.width, r.height); gr.addColorStop(0, "#B9BFCB"); gr.addColorStop(.5, "#D9DDE5"); gr.addColorStop(1, "#A7AEBC");
      g.fillStyle = gr; g.fillRect(0, 0, r.width, r.height); g.fillStyle = "rgba(255,255,255,.35)";
      for (var i = 0; i < 260; i++) g.fillRect(Math.random() * r.width, Math.random() * r.height, 2, 2);
      g.fillStyle = "#6B7387"; g.font = "600 18px " + getComputedStyle(document.body).fontFamily; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("? ? ?", r.width / 2, r.height / 2);
      g.globalCompositeOperation = "destination-out"; drawn = true;
    }
    function rub(e) {
      var r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); sfx.scratch();
      if (++moves % 8 === 0) {
        var d = g.getImageData(0, 0, canvas.width, canvas.height).data, clear = 0, n = 0;
        for (var i = 3; i < d.length; i += 64) { n++; if (d[i] < 20) clear++; }
        if (clear / n > .5) done();
      }
    }
    canvas.addEventListener("pointerdown", function (e) { if (!drawn) paintCover(); down = true; canvas.setPointerCapture(e.pointerId); rub(e); });
    canvas.addEventListener("pointermove", function (e) { if (down) rub(e); });
    canvas.addEventListener("pointerup", function () { down = false; });
    function done() {
      if (cleared) return; cleared = true; box.classList.add("clear"); hint.style.display = "none"; skip.style.display = "none";
      var goal = +D.percent || 0, t0 = performance.now(), dur = reduce ? 1 : 1800, lastV = -1;
      (function count(now) {
        var p = Math.min(1, (now - t0) / dur), v = Math.round(goal * (1 - Math.pow(1 - p, 3)) * 10) / 10;
        pct.textContent = pctText(v); if (Math.floor(v) !== lastV) { lastV = Math.floor(v); if (lastV % 4 === 0) sfx.tick(); }
        if (p < 1) requestAnimationFrame(count);
        else setTimeout(function () {
          stamp.classList.add("in"); sfx.stamp(); slip.animate && slip.animate([{ transform: "translateY(3px)" }, { transform: "none" }], { duration: 250 });
          setTimeout(function () { var c = center(box); burst(c[0], c[1], 130); sfx.yay(); after.classList.add("in"); }, 300);
        }, 250);
      })(t0);
    }
    s._show = function () { requestAnimationFrame(paintCover); setTimeout(function () { if (!cleared) skip.classList.add("in"); }, 6000); };
  }, function () { screens[0]._show(); });

  /* 1. the future badge */
  screen("", function (s) {
    var F = D.future || {}, badge = el("div", "badge"), flip = el("div", "flip"), front = el("div", "face front"), back = el("div", "face back");
    add(front, el("span", "q", "?"));
    add(back, el("div", "photo", "🎓"), el("p", "nm", F.badge), el("span", "role", F.role), el("p", "fac", F.faculty), el("div", "bar"));
    add(flip, front, back); badge.appendChild(flip);
    badge.setAttribute("role", "button"); badge.tabIndex = 0; badge.setAttribute("aria-label", F.hint);
    var hint = el("p", "hint", F.hint), after = el("div", "fade");
    add(after, el("p", "line", F.line), btn("btn", T.toWishes, function () { go(2); }));
    add(s, badge, hint, after);
    var open = false;
    function turn() {
      if (open) return; open = true; badge.classList.add("open"); hint.style.display = "none"; sfx.flip();
      setTimeout(function () { var c = center(badge); burst(c[0], c[1] - 100, 60); sfx.yay(); after.classList.add("in"); }, reduce ? 50 : 700);
    }
    badge.addEventListener("click", turn);
    badge.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); turn(); } });
  });

  /* 2. sticky-note wishes, then the reward */
  screen("scroll", function (s) {
    var stack = el("div", "stack"), cols = ["#FFF07A", "#FFC3D4", "#BFE8FF", "#C8F2C2", "#FFD9A8"], W = D.wishes || [], left = W.length;
    var hint = el("p", "hint", T.tapNote), after = el("div", "fade"), R = D.reward || {};
    var rw = el("div", "reward"); add(rw, el("p", "h", R.title), el("p", null, R.text));
    add(after, rw, el("p", "from", D.from), btn("btn ghost", T.again, function () { location.href = location.pathname; }));
    W.slice().reverse().forEach(function (w, k) {
      var n = btn("note", null, function () {
        n.style.setProperty("--gx", (Math.random() > .5 ? 1 : -1) * (60 + Math.random() * 80) + "px"); n.classList.add("gone"); sfx.peel(); left--;
        if (!left) { stack.style.height = "0"; stack.style.marginTop = "0"; hint.style.display = "none"; setTimeout(function () { after.classList.add("in"); var c = center(rw); burst(c[0], c[1], 70); sfx.yay(); }, reduce ? 50 : 350); }
      });
      n.style.background = cols[(W.length - 1 - k) % cols.length]; n.style.setProperty("--r", ((k % 2 ? 1 : -1) * (2 + k % 3)) + "deg");
      add(n, el("span", null, w.text), el("b", null, "— " + w.from)); stack.appendChild(n);
    });
    add(s, el("p", "h", T.wishes), stack, hint, after);
  });

  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
