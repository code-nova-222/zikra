/* Mother's Day. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { grow: "المسي الفازة عشان الورد يطلع", thanks: "شكراً", toLetter: "جواب صغير", toGift: "حاجة كمان", tapCup: "المسي الكوباية", again: "من الأول",
      soundOn: "تشغيل الصوت", soundOff: "كتم الصوت" },
    en: { grow: "Tap the vase to grow a flower", thanks: "Thank you", toLetter: "A little letter", toGift: "One more thing", tapCup: "Tap the cup", again: "Start over",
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
  var NS = "http://www.w3.org/2000/svg";
  function sv(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  var COLS = ["#F2B5B0", "#D9707A", "#F6D28B", "#C9B6E4", "#F8C8A8", "#E89AB0", "#FFFFFF"];

  /* ---------- sound: soft chimes only ---------- */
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
    [[1, .09, 2.2], [2, .025, 1.2], [3.01, .012, .7]].forEach(function (p) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * p[0]; env(g, t, p[1] * (vol || 1), .01, p[2]); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + p[2] + .1); });
  }
  function swish() {
    var c = ac(); if (!c) return; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; f.type = "bandpass"; f.Q.value = .7;
    f.frequency.setValueAtTime(800, t); f.frequency.exponentialRampToValueAtTime(3500, t + .5); env(g, t, .06, .15, .4); s.connect(f); f.connect(g); g.connect(S.master); s.start(t); s.stop(t + .7);
  }
  var NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];

  /* ---------- drifting petals ---------- */
  if (!reduce) {
    var pb = document.getElementById("petals");
    for (var i = 0; i < 9; i++) { var p = el("i", "pt"); p.style.cssText = "left:" + Math.random() * 100 + "%;background:" + COLS[i % 6] + ";animation-duration:" + (12 + Math.random() * 10) + "s;animation-delay:" + (-Math.random() * 20) + "s"; pb.appendChild(p); }
  }

  /* ---------- flowers ---------- */
  function flower(g, kind, x, y, c) {
    var w = sv("g", { transform: "translate(" + x + " " + y + ") scale(1.55) translate(" + (-x) + " " + (-y) + ")" }, g);
    var b = sv("g", { "class": "bloom" }, w);
    if (kind === 0) {             // daisy
      for (var k = 0; k < 10; k++) sv("ellipse", { cx: x, cy: y - 11, rx: 4.2, ry: 11, fill: c, stroke: "rgba(74,53,48,.18)", transform: "rotate(" + k * 36 + " " + x + " " + y + ")" }, b);
      sv("circle", { cx: x, cy: y, r: 6.5, fill: "#E8B04C" }, b);
    } else if (kind === 1) {      // tulip
      sv("path", { d: "M" + (x - 12) + " " + (y + 2) + " Q" + (x - 14) + " " + (y - 15) + " " + (x - 6) + " " + (y - 19) + " L" + x + " " + (y - 10) + " L" + (x + 6) + " " + (y - 19) + " Q" + (x + 14) + " " + (y - 15) + " " + (x + 12) + " " + (y + 2) + " Q" + x + " " + (y + 12) + " " + (x - 12) + " " + (y + 2) + "Z", fill: c, stroke: "rgba(74,53,48,.25)" }, b);
      sv("path", { d: "M" + x + " " + (y - 10) + " Q" + (x - 2) + " " + (y - 2) + " " + x + " " + (y + 6), stroke: "rgba(74,53,48,.2)", fill: "none" }, b);
    } else {                      // rose
      sv("circle", { cx: x, cy: y, r: 13, fill: c, stroke: "rgba(74,53,48,.22)" }, b);
      sv("path", { d: "M" + (x - 6) + " " + y + " a6 6 0 1 1 6 6 a4 4 0 1 1 -4 -4 a2 2 0 1 1 2 2", stroke: "rgba(74,53,48,.35)", "stroke-width": 1.4, fill: "none" }, b);
    }
  }

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(build, show) { var s = el("section", "screen"); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }

  /* 0. grow the bouquet */
  screen(function (s) {
    var list = D.thanks || [], n = list.length;
    var box = el("div", "vasebox"); box.setAttribute("role", "button"); box.tabIndex = 0; box.setAttribute("aria-label", T.grow);
    var svg = sv("svg", { viewBox: "0 0 300 370" }); box.appendChild(svg);
    var fl = sv("g", { "class": "flowers" }, svg);
    var groups = list.map(function (t, k) {
      var a = (n === 1 ? 0 : -58 + k * 116 / (n - 1)) * Math.PI / 180, r = 150 + (k % 2) * 34;
      var x = 150 + Math.sin(a) * r * .95, y = 268 - Math.cos(a) * r;
      var g = sv("g", null, fl);
      var path = sv("path", { "class": "stem", d: "M150 272 Q" + (150 + (x - 150) * .15) + " " + ((272 + y) / 2) + " " + x + " " + (y + 10) }, g);
      var mx = (150 + x) / 2 + (x - 150) * .05, my = (272 + y) / 2 + 10;
      sv("ellipse", { "class": "leaf", cx: mx + 9, cy: my, rx: 10, ry: 4.5, transform: "rotate(" + (x > 150 ? -30 : 30) + " " + mx + " " + my + ")" }, g);
      flower(g, k % 3, x, y, COLS[k % COLS.length]);
      return { g: g, path: path };
    });
    // vase + ribbon
    sv("path", { d: "M112 262 H188 Q192 262 190 270 L184 288 Q214 318 204 348 Q198 366 170 366 H130 Q102 366 96 348 Q86 318 116 288 L110 270 Q108 262 112 262 Z", fill: "#F7D9CF", stroke: "#4A3530", "stroke-width": 2.5 }, svg);
    sv("path", { d: "M104 330 Q150 344 196 330", stroke: "#D9707A", "stroke-width": 3, fill: "none", opacity: .6 }, svg);
    var rb = sv("g", { "class": "ribbon" }, svg);
    sv("path", { d: "M150 282 C130 262 112 276 124 290 C132 298 146 290 150 282 Z M150 282 C170 262 188 276 176 290 C168 298 154 290 150 282 Z", fill: "#D9707A", stroke: "#4A3530", "stroke-width": 1.6 }, rb);
    sv("path", { d: "M146 284 L136 312 M154 284 L166 310", stroke: "#D9707A", "stroke-width": 4, "stroke-linecap": "round" }, rb);
    sv("circle", { cx: 150, cy: 283, r: 5, fill: "#B95560" }, rb);

    var thank = el("p", "thank"), dots = el("div", "dots"), hint = el("p", "hint", T.grow), next = el("div", "fade");
    list.forEach(function () { dots.appendChild(el("i")); });
    add(next, btn("btn", T.toLetter + " 💌", function () { go(1); }));
    add(s, el("p", "display mama", D.mama), el("p", "muted", D.opening), box, thank, dots, hint, next);

    var k = 0;
    requestAnimationFrame(function () { groups.forEach(function (o) { var len = o.path.getTotalLength(); o.path.style.setProperty("--len", len); }); });
    function grow() {
      if (k >= n) return;
      var o = groups[k]; o.path.style.setProperty("--len", o.path.getTotalLength()); void o.path.getBoundingClientRect(); o.g.classList.add("grown");
      thank.innerHTML = ""; add(thank, el("b", null, T.thanks), document.createTextNode(list[k])); dots.children[k].classList.add("on");
      bell(NOTES[k % NOTES.length], reduce ? 0 : .8, .8); k++;
      if (k === n) setTimeout(function () { svg.parentNode.classList.add("tied", "sway"); svg.classList.add("tied"); swish(); hint.style.display = "none"; thank.textContent = D.bouquetDone; next.classList.add("in"); }, reduce ? 50 : 1900);
    }
    box.addEventListener("click", function () { ac(); grow(); });
    box.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ac(); grow(); } });
  });

  /* 1. the letter */
  screen(function (s) {
    var card = el("div", "card"), pressed = el("span", "pressed");
    pressed.innerHTML = '<svg viewBox="0 0 60 80"><path d="M30 78 Q28 50 30 30" stroke="#6E8F6A" stroke-width="2.4" fill="none"/><ellipse cx="22" cy="54" rx="8" ry="3.5" fill="#8FAE8B" transform="rotate(30 22 54)"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return '<ellipse cx="30" cy="12" rx="4.5" ry="11" fill="#F2B5B0" stroke="rgba(74,53,48,.2)" transform="rotate(' + k * 45 + ' 30 22)"/>'; }).join("") + '<circle cx="30" cy="22" r="5" fill="#E8B04C"/></svg>';
    var sigs = el("div", "sigs"); (D.from || []).forEach(function (f) { sigs.appendChild(el("span", null, f)); });
    add(card, pressed, el("p", "txt", D.letter), sigs);
    add(s, card, btn("btn", T.toGift + " ☕", function () { go(2); }));
  });

  /* 2. a cup of tea and the gift */
  screen(function (s) {
    var cup = el("button", "cup"); cup.type = "button"; cup.setAttribute("aria-label", T.tapCup);
    cup.innerHTML = '<span class="steam"><i>♥</i><i>♥</i><i>♥</i></span><svg viewBox="0 0 170 130"><ellipse cx="80" cy="120" rx="70" ry="9" fill="#EAD8C8"/>' +
      '<path d="M128 52 q30 -2 28 22 q-2 22 -32 22" fill="none" stroke="#4A3530" stroke-width="3"/>' +
      '<path d="M22 40 H138 Q140 40 138 50 Q132 104 98 112 H62 Q28 104 22 50 Q20 40 22 40 Z" fill="#FFFAF3" stroke="#4A3530" stroke-width="3"/>' +
      '<ellipse cx="80" cy="44" rx="56" ry="7" fill="#C98B5B"/><path d="M50 72 q8 -10 16 0 q8 10 16 0 q8 -10 16 0" stroke="#D9707A" stroke-width="3" fill="none"/></svg>';
    var end = el("div", "fade"), gift = el("div", "gift");
    add(gift, el("p", "display", D.gift.title), el("p", null, D.gift.text));
    add(end, gift, btn("btn light", T.again, function () { location.href = location.pathname; }));
    var hint = el("p", "hint", T.tapCup);
    add(s, cup, hint, end);
    cup.onclick = function () { if (cup.classList.contains("hot")) return; cup.classList.add("hot"); hint.style.display = "none"; [0, .2, .4].forEach(function (d, k) { bell(NOTES[k * 2 + 1], d, .7); }); end.classList.add("in"); };
  });

  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
