/* Sorry: rain, a crumpled note, a letter, one question, the sky clears. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { tapPaper: "المسي الورقة عشان تفتحيها", again: "كمان مرة", last: "خلاص، آخر مرة", tapLine: "المسي الجواب عشان تكمّلي",
      next: "كمّلي", reply: "ابعتي ردّك", changed: "غيّرت رأيي 🙂", reread: "اقري الجواب تاني", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت" },
    en: { tapPaper: "Tap the paper to open it", again: "Again", last: "One last time", tapLine: "Tap the letter to keep reading",
      next: "Continue", reply: "Send your answer", changed: "I changed my mind 🙂", reread: "Read the letter again", soundOn: "Sound on", soundOff: "Mute" }
  };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || D.to || "";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, txt, fn) { var b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function wa(text) {
    if (!D.whatsapp) return null;
    var a = el("a", "btn solid", T.reply); a.href = "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(text); a.target = "_blank"; a.rel = "noopener";
    return a;
  }

  /* ---------- rain on glass ---------- */
  var cv = document.getElementById("rain"), cx = cv.getContext("2d"), W = 0, H = 0, streaks = [], drops = [];
  var rain = { level: 1, target: 1 };
  function fit() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  fit(); addEventListener("resize", fit);
  for (var i = 0; i < 110; i++) streaks.push({ x: Math.random(), y: Math.random(), l: 10 + Math.random() * 18, v: .012 + Math.random() * .012, a: .08 + Math.random() * .14 });
  for (var j = 0; j < 26; j++) drops.push(newDrop(true));
  function newDrop(any) { return { x: Math.random(), y: any ? Math.random() : -.02, r: 1.5 + Math.random() * 3.5, v: 0, stick: 60 + Math.random() * 400, trail: [] }; }
  function draw() {
    rain.level += (rain.target - rain.level) * .006;
    cx.clearRect(0, 0, W, H);
    var lv = rain.level;
    if (lv > .01) {
      cx.lineWidth = 1; cx.lineCap = "round";
      var n = Math.floor(streaks.length * lv);
      for (var k = 0; k < n; k++) {      // far rain: thin slanted streaks
        var s = streaks[k];
        s.y += s.v; if (s.y > 1.1) { s.y = -.1; s.x = Math.random(); }
        cx.strokeStyle = "rgba(200,212,235," + s.a + ")";
        cx.beginPath(); cx.moveTo(s.x * W, s.y * H); cx.lineTo(s.x * W - s.l * .18, s.y * H + s.l); cx.stroke();
      }
      var m = lv < .03 ? 0 : Math.ceil(drops.length * lv);
      for (var q = 0; q < m; q++) {      // drops on the glass: they rest, then slide and leave a trail
        var d = drops[q];
        if (d.stick > 0) d.stick--; else { d.v = Math.min(d.v + .0009 * d.r, .6 + d.r * .5); d.y += d.v / H * 3; d.x += (Math.random() - .5) * .0006; d.trail.push([d.x, d.y]); if (d.trail.length > 26) d.trail.shift(); }
        if (d.y > 1.05) { drops[q] = newDrop(false); continue; }
        if (d.trail.length > 1) {
          cx.strokeStyle = "rgba(210,222,245,.10)"; cx.lineWidth = d.r * .9; cx.beginPath();
          d.trail.forEach(function (p, z) { if (z) cx.lineTo(p[0] * W, p[1] * H); else cx.moveTo(p[0] * W, p[1] * H); }); cx.stroke();
        }
        var x = d.x * W, y = d.y * H, g = cx.createRadialGradient(x - d.r * .3, y - d.r * .4, d.r * .1, x, y, d.r);
        g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(.5, "rgba(190,205,235,.18)"); g.addColorStop(1, "rgba(120,140,180,.35)");
        cx.fillStyle = g; cx.beginPath(); cx.ellipse(x, y, d.r, d.r * 1.15, 0, 0, 7); cx.fill();
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();
  function setRain(v) { rain.target = v; snd.rain(v); if (reduce) { rain.level = v; draw(); } }

  /* ---------- sound: rain and paper (no music) ---------- */
  var snd = (function () {
    var ctx = null, master = null, rainGain = null, on = D.sounds !== false, buf = null, button = null;
    var ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
    var OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
    function noise() {
      if (buf) return buf; var n = ctx.sampleRate * 3; buf = ctx.createBuffer(1, n, ctx.sampleRate);
      var d = buf.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return buf;
    }
    function start() {
      if (D.sounds === false || ctx) return;
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      ctx = new C(); master = ctx.createGain(); master.gain.value = on ? 1 : 0; master.connect(ctx.destination);
      // rain: filtered noise, with a softer low layer for the "room"
      var s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), low = ctx.createBiquadFilter(), lg = ctx.createGain();
      s.buffer = noise(); s.loop = true; hp.type = "highpass"; hp.frequency.value = 900; lp.type = "lowpass"; lp.frequency.value = 7000;
      low.type = "lowpass"; low.frequency.value = 500; lg.gain.value = .5;
      rainGain = ctx.createGain(); rainGain.gain.setValueAtTime(0.0001, ctx.currentTime); rainGain.gain.exponentialRampToValueAtTime(.05 * rain.target + .0001, ctx.currentTime + 3);
      s.connect(hp); hp.connect(lp); lp.connect(rainGain); s.connect(low); low.connect(lg); lg.connect(rainGain); rainGain.connect(master); s.start();
      button = btn("sound", null, toggle); document.body.appendChild(button); paint();
    }
    function toggle() { on = !on; if (master) master.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, .1); paint(); }
    function paint() { button.innerHTML = on ? ON : OFF; button.setAttribute("aria-label", on ? T.soundOff : T.soundOn); }
    return {
      start: start,
      rain: function (v) { if (rainGain) rainGain.gain.setTargetAtTime(.05 * v + .0001, ctx.currentTime, 1.6); },
      crinkle: function () {                // paper: a cluster of tiny dry crackles
        if (!ctx) return; if (ctx.state === "suspended") ctx.resume();
        for (var i = 0; i < 9; i++) {
          var t = ctx.currentTime + Math.random() * .32, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
          s.buffer = noise(); f.type = "bandpass"; f.frequency.value = 2500 + Math.random() * 3500; f.Q.value = 1.5;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(.12 + Math.random() * .12, t + .003); g.gain.exponentialRampToValueAtTime(0.0001, t + .03 + Math.random() * .05);
          s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 2); s.stop(t + .1);
        }
      },
      pen: function (dur) {                 // a faint pencil stroke while a line is written
        if (!ctx) return; var t = ctx.currentTime, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        s.buffer = noise(); f.type = "bandpass"; f.frequency.value = 4200; f.Q.value = .8;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(.022, t + .08); g.gain.setValueAtTime(.022, t + dur - .15); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + .05);
      }
    };
  })();

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(build, show) { var s = el("section", "screen"); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); return s; }
  function go(i) { if (i === cur) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }

  // a low-poly mesh of light and dark triangles: the crumples of the paper
  function facets() {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), cols = 7, rows = 9, pts = [], x, y;
    s.setAttribute("class", "facets"); s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("preserveAspectRatio", "none");
    for (y = 0; y <= rows; y++) for (x = 0; x <= cols; x++) {
      var edge = x === 0 || y === 0 || x === cols || y === rows;
      pts.push([x / cols * 100 + (edge ? 0 : (Math.random() - .5) * 11), y / rows * 100 + (edge ? 0 : (Math.random() - .5) * 9)]);
    }
    function P(i, j) { return pts[j * (cols + 1) + i]; }
    for (y = 0; y < rows; y++) for (x = 0; x < cols; x++) {
      var a = P(x, y), b = P(x + 1, y), c = P(x + 1, y + 1), d = P(x, y + 1), flip = Math.random() < .5;
      (flip ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]).forEach(function (t) {
        var poly = document.createElementNS(ns, "polygon"), l = 62 + Math.random() * 38;
        poly.setAttribute("points", t.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "));
        poly.setAttribute("fill", "hsl(38," + (10 + Math.random() * 8) + "%," + l + "%)");
        s.appendChild(poly);
      });
    }
    return s;
  }

  /* 0. a crumpled note in the rain, unfolding into the letter */
  screen(function (s) {
    var opening = el("p", "opening hand title", D.opening || "");
    var stage = el("div", "stage"), paper = el("div", "paper s0"), letter = el("div", "letter");
    paper.setAttribute("role", "button"); paper.setAttribute("aria-label", T.tapPaper); paper.tabIndex = 0;
    var lines = (D.letter || []).map(function (t) { var p = el("p", "ln", t); letter.appendChild(p); return p; });
    var sign = el("p", "sign", D.sign ? "— " + D.sign : ""); letter.appendChild(sign);
    paper.appendChild(facets()); paper.appendChild(el("div", "shade")); paper.appendChild(letter); stage.appendChild(paper);
    var hint = el("p", "hint pulse", T.tapPaper), foot = el("div", "paper-foot"), next = btn("btn solid", T.next, function () { go(1); });
    add(foot, hint, next);
    add(s, opening, stage, foot);

    var state = 0, shown = 0, busy = false;
    function tap() {
      snd.start();
      if (state < 3) {
        state++; paper.className = "paper s" + state;
        void paper.offsetWidth; paper.classList.add("crinkle"); snd.crinkle();
        hint.textContent = state === 1 ? T.again : state === 2 ? T.last : T.tapLine;
        if (state === 3) { opening.style.opacity = 0; opening.style.height = "0"; setTimeout(writeNext, 1300); }
        return;
      }
      writeNext();
    }
    function writeNext() {
      if (busy || shown >= lines.length) return;
      busy = true;
      var ln = lines[shown++], dur = reduce ? .2 : Math.min(2.2, .5 + ln.textContent.length * .035);
      ln.style.setProperty("--d", dur + "s"); ln.classList.add("in"); snd.pen(dur);
      if (ln.offsetTop + ln.offsetHeight > letter.clientHeight + letter.scrollTop - 20) letter.scrollTo({ top: ln.offsetTop - 40, behavior: "smooth" });
      setTimeout(function () {
        busy = false;
        if (shown === 1) hint.classList.remove("pulse");
        if (shown >= lines.length) { sign.classList.add("in"); hint.style.display = "none"; next.classList.add("show"); }
      }, dur * 1000);
    }
    paper.addEventListener("click", tap);
    paper.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(); } });
  });

  /* 1. one honest question */
  screen(function (s) {
    var ch = el("div", "choices");
    add(ch, btn("btn solid", D.yes, function () { end(true); }), btn("btn ghost", D.notYet, function () { end(false); }));
    add(s, el("h1", "hand question", D.question), ch);
  });

  /* 2. the ending: the sky clears, or the rain softens and he waits */
  var answer = true;
  function end(yes) { answer = yes; go(2); }
  screen(function (s) { s._box = el("div"); s.appendChild(s._box); }, function () {
    var s = screens[2], note = el("div", "note rise");
    s._box.innerHTML = "";
    if (answer) {
      document.body.classList.remove("soft"); document.body.classList.add("clear"); setRain(0);
      add(note, el("span", "flower", "🌷"), el("h2", "hand", D.gestureTitle), el("p", null, D.gesture), wa(D.replyYes));
    } else {
      document.body.classList.add("soft"); setRain(.35);
      add(note, el("span", "flower", "🤍"), el("p", "hand", D.notYetMsg), wa(D.replyNotYet),
        el("br"), btn("link", T.changed, function () { answer = true; screens[2].classList.remove("on"); cur = -1; go(2); }));
    }
    add(note, el("br"), btn("link", T.reread, function () { location.href = location.pathname; }));
    s._box.appendChild(note);
  });

  /* start (?s=N jumps to a moment while editing) */
  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  go(q >= 0 && q < screens.length ? q : 0);
})();
