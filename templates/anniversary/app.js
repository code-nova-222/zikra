/* Anniversary. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { day: "يوم", h: "ساعة", m: "دقيقة", s: "ثانية", toSky: "شوفي سماءنا", skyT: "كل نجمة ذكرى", skyHint: "المسي النجوم", left: "نجوم فاضلة",
      done: "كانوا من الأول بيرسموا قلب ✨", toLetter: "كلمتين", toLantern: "وعد أخير", lanternHint: "اسحبي الفانوس لفوق أو المسيه", again: "من الأول",
      soundOn: "تشغيل الصوت", soundOff: "كتم الصوت" },
    en: { day: "days", h: "hours", m: "min", s: "sec", toSky: "See our sky", skyT: "Every star is a memory", skyHint: "Tap the stars", left: "stars left",
      done: "They were drawing a heart all along ✨", toLetter: "A few words", toLantern: "One last promise", lanternHint: "Swipe the lantern up or tap it", again: "Start over",
      soundOn: "Sound on", soundOff: "Mute" }
  };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || "";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, txt, fn) { var b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function num(n) { return L === "ar" ? Number(n).toLocaleString("ar-EG") : Number(n).toLocaleString("en-US"); }
  function pad(n) { return L === "ar" ? (n < 10 ? "٠" : "") + num(n) : (n < 10 ? "0" : "") + n; }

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
  function bell(f, delay, vol) {
    var c = ac(); if (!c) return; var t = c.currentTime + (delay || 0);
    [[1, .1, 2.6], [2.76, .03, 1.4], [5.4, .015, .8]].forEach(function (p) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * p[0]; env(g, t, p[1] * (vol || 1), .006, p[2]); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + p[2] + .1); });
  }
  function whoosh() {
    var c = ac(); if (!c) return; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; f.type = "bandpass"; f.Q.value = .6;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(1800, t + 1.6); env(g, t, .07, .5, 1.3); s.connect(f); f.connect(g); g.connect(S.master); s.start(t); s.stop(t + 2);
  }
  var SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];

  /* ---------- starfield with shooting stars ---------- */
  var cv = document.getElementById("sky"), cx = cv.getContext("2d"), W, H, stars = [], shoots = [];
  function fit() { W = cv.width = innerWidth; H = cv.height = innerHeight; stars = []; for (var i = 0; i < Math.round(W * H / 2600); i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .2, p: Math.random() * 6, s: .01 + Math.random() * .03 }); }
  fit(); addEventListener("resize", fit);
  function shoot() { shoots.push({ x: W * (.2 + Math.random() * .7), y: H * Math.random() * .35, vx: -(6 + Math.random() * 4), vy: 3 + Math.random() * 2, life: 1 }); }
  function draw() {
    cx.clearRect(0, 0, W, H);
    stars.forEach(function (s) { s.p += s.s; cx.globalAlpha = .35 + Math.sin(s.p) * .3 + .3; cx.fillStyle = "#E6E9FA"; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); });
    shoots.forEach(function (s) {
      s.x += s.vx; s.y += s.vy; s.life -= .02; cx.globalAlpha = Math.max(0, s.life);
      var g = cx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12); g.addColorStop(0, "#FFF6DA"); g.addColorStop(1, "rgba(255,246,218,0)");
      cx.strokeStyle = g; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12); cx.stroke();
    });
    shoots = shoots.filter(function (s) { return s.life > 0; }); cx.globalAlpha = 1;
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();
  if (!reduce) setInterval(function () { if (Math.random() < .5) shoot(); }, 6000);

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(build, show) { var s = el("section", "screen"); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }

  /* 0. every second together */
  var tick = null;
  screen(function (s) {
    var big = el("p", "big", "0"), ticks = el("div", "ticks");
    var cells = ["h", "m", "s"].map(function (k) { var d = el("div"), b = el("b", null, "00"); add(d, b, el("small", null, T[k])); ticks.appendChild(d); return b; });
    add(s, el("p", "names", D.her + " & " + D.him), el("p", "muted", D.sinceText), big, el("p", "unit", T.day), ticks, el("p", "muted", D.counterLine),
      btn("btn", T.toSky + " ✨", function () { ac(); bell(SCALE[0], 0, .6); go(1); }));
    var start = new Date(D.since).getTime();
    s._tick = function () {
      var t = Math.max(0, Date.now() - start);
      big.textContent = num(Math.floor(t / 864e5));
      cells[0].textContent = pad(Math.floor(t / 36e5) % 24); cells[1].textContent = pad(Math.floor(t / 6e4) % 60); cells[2].textContent = pad(Math.floor(t / 1e3) % 60);
    };
  }, function () { var s = screens[0]; s._tick(); clearInterval(tick); tick = setInterval(s._tick, 1000); });

  /* 1. a constellation of memories that turns out to be a heart */
  screen(function (s) {
    var mem = D.memories || [], N = mem.length, M = Math.max(14, N * 2);
    var field = el("div", "field"), ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 100 95"); svg.setAttribute("preserveAspectRatio", "none"); field.appendChild(svg);
    // points on a heart curve, top dip first, going round
    var pts = [];
    for (var i = 0; i < M; i++) {
      var t = i / M * Math.PI * 2, x = 16 * Math.pow(Math.sin(t), 3), y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      pts.push([50 + x * 2.75, 40 - y * 2.75]);
    }
    var memAt = {}; mem.forEach(function (m, k) { memAt[Math.round(1 + k * (M - 1) / N) % M] = k; });
    var lit = {}, lines = [], dots = [];
    pts.forEach(function (p, i) {
      var j = (i + 1) % M, ln = document.createElementNS(ns, "line");
      ln.setAttribute("x1", p[0]); ln.setAttribute("y1", p[1]); ln.setAttribute("x2", pts[j][0]); ln.setAttribute("y2", pts[j][1]); svg.appendChild(ln); lines.push(ln);
      var st = el(i in memAt ? "button" : "span", "star"); st.style.left = p[0] + "%"; st.style.top = (p[1] / 95 * 100) + "%"; add(st, el("i"));
      if (i in memAt) { st.type = "button"; st.setAttribute("aria-label", mem[memAt[i]].when); st.onclick = function () { light(i); }; }
      else { st.style.pointerEvents = "none"; st.firstChild.style.opacity = ".35"; }
      field.appendChild(st); dots.push(st);
    });
    var memory = el("div", "memory"), count = el("p", "count"), next = el("div", "fade");
    add(next, btn("btn", T.toLetter, function () { go(2); }));
    add(s, el("h2", "h", T.skyT), el("p", "muted", T.skyHint), field, memory, count, next);
    var litCount = 0;
    function prevMem(i) { for (var k = 0; k < M; k++) { var x = (i - k + M) % M; if (x in memAt) return x; } }
    function nextMem(i) { for (var k = 0; k < M; k++) { var x = (i + k) % M; if (x in memAt) return x; } }
    function update() {
      lines.forEach(function (ln, i) {
        var a = prevMem(i), b = nextMem((i + 1) % M);
        if (lit[a] && lit[b] && !ln.classList.contains("on")) { ln.classList.add("on"); dots[i].classList.add("lit"); dots[(i + 1) % M].classList.add("lit"); }
      });
    }
    function light(i) {
      if (lit[i]) { show(i); return; }
      lit[i] = true; litCount++; dots[i].classList.add("lit"); bell(SCALE[(litCount - 1) % SCALE.length], 0, .8); show(i); update();
      count.textContent = litCount < N ? num(N - litCount) + " " + T.left : "";
      if (litCount === N) setTimeout(function () {
        field.classList.add("full"); memory.innerHTML = ""; add(memory, el("p", "h gold", T.done));
        [0, .15, .3, .45].forEach(function (d, k) { bell(SCALE[k * 2 % SCALE.length] * 2, d, .5); }); shoot(); shoot(); next.classList.add("in");
      }, 1200);
    }
    function show(i) { var m = mem[memAt[i]]; memory.innerHTML = ""; add(memory, el("b", null, m.when), el("p", null, m.text)); }
    count.textContent = num(N) + " " + T.left;
  });

  /* 2. the letter */
  screen(function (s) {
    var letter = el("p", "letter"), parts = (D.letter || "").match(/[^.،!؟?]+[.،!؟?]?/g) || [];
    var spans = parts.map(function (p) { var sp = el("span", null, p + " "); letter.appendChild(sp); return sp; });
    var next = el("div", "fade"); add(next, el("p", "sign", "— " + D.sign), btn("btn", T.toLantern, function () { go(3); }));
    add(s, el("p", "years", D.years), letter, next);
    s._play = function () {
      if (s._played) return; s._played = true;
      spans.forEach(function (sp, k) { setTimeout(function () { sp.classList.add("in"); }, 600 + k * (reduce ? 0 : 1400)); });
      setTimeout(function () { next.classList.add("in"); }, 600 + spans.length * (reduce ? 0 : 1400) + 400);
    };
  }, function () { screens[2]._play(); });

  /* 3. a sky lantern carries the promise up */
  screen(function (s) {
    var stage = el("div", "stage"), lan = el("div", "lantern");
    lan.innerHTML = '<svg viewBox="0 0 92 130"><defs><radialGradient id="lg" cx="50%" cy="65%" r="60%"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".6" stop-color="#FFB45E"/><stop offset="1" stop-color="#E0723A"/></radialGradient>' +
      '<radialGradient id="halo"><stop offset="0" stop-color="#FFC978" stop-opacity=".55"/><stop offset="1" stop-color="#FFC978" stop-opacity="0"/></radialGradient></defs>' +
      '<circle class="glow" cx="46" cy="70" r="66" fill="url(#halo)"/>' +
      '<path d="M18 10 Q46 0 74 10 L84 104 Q46 116 8 104 Z" fill="url(#lg)"/>' +
      '<path d="M30 8 L24 106 M46 4 V110 M62 8 L68 106" stroke="#C9672E" stroke-width=".8" opacity=".5"/>' +
      '<path d="M10 104 Q46 116 82 104 L78 112 Q46 122 14 112 Z" fill="#B8552A"/><ellipse cx="46" cy="114" rx="10" ry="4" fill="#FFF3C4"/></svg>';
    lan.setAttribute("role", "button"); lan.tabIndex = 0; lan.setAttribute("aria-label", T.lanternHint);
    stage.appendChild(lan);
    var promise = el("p", "promise", D.lantern), hint = el("p", "hint", T.lanternHint), end = el("div", "fade"), gift = el("div", "gift");
    add(gift, el("p", "h", D.gift.title), el("p", null, D.gift.text));
    add(end, gift, btn("btn", T.again, function () { location.href = location.pathname; }));
    add(s, promise, stage, hint, end);
    var gone = false, sy = 0, down = false;
    function fly() {
      if (gone) return; gone = true; lan.classList.add("fly"); hint.style.visibility = "hidden"; whoosh();
      setTimeout(function () { promise.style.opacity = .5; bell(SCALE[5], 0, .7); bell(SCALE[7], .25, .5); shoot(); end.classList.add("in"); stage.style.height = "40px"; }, reduce ? 100 : 3200);
    }
    lan.addEventListener("pointerdown", function (e) { down = true; sy = e.clientY; lan.setPointerCapture(e.pointerId); });
    lan.addEventListener("pointermove", function (e) { if (down && sy - e.clientY > 40) fly(); });
    lan.addEventListener("pointerup", function (e) { if (down && Math.abs(sy - e.clientY) < 8) fly(); down = false; });
    lan.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fly(); } });
  });

  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
