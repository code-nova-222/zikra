/* Birthday. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { flip: "دوسي على الزرار", cake: "التورتة جاهزة 🎂", blow: "المسي الشمع أو امسحي عليه بصباعك", balloons: "بالونات الأمنيات", popThem: "فرقعي البالونات واقري الأمنيات",
      left: "فاضل", toGift: "فين الهدية؟ 🎁", giftT: "حاجة صغيرة ليكي", pull: "اسحبي الفيونكة أو المسيها", again: "من الأول", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت" },
    en: { flip: "Flip the switch", cake: "Cake time 🎂", blow: "Tap the candles or swipe across them", balloons: "Wish balloons", popThem: "Pop the balloons to read the wishes",
      left: "left", toGift: "Where's my gift? 🎁", giftT: "A little something", pull: "Pull or tap the bow", again: "Start over", soundOn: "Sound on", soundOff: "Mute" }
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
  function center(n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  var CS = getComputedStyle(document.documentElement);   // the balloon and bunting colours follow the look (look.js)
  var COLORS = ["--pink", "--orange", "--yellow", "--teal", "--violet"].map(function (v, k) { return CS.getPropertyValue(v).trim() || ["#FF5DA2", "#FF9F43", "#FFD93D", "#2BD9C8", "#8B5CF6"][k]; }).concat(["#4DA3FF"]);
  function balloonSVG(c) {
    return '<svg viewBox="0 0 60 110"><path d="M30 76 C 28 86, 36 92, 30 108" stroke="#2B1745" stroke-width="1.4" fill="none"/>' +
      '<path d="M30 2 C 48 2, 58 18, 58 34 C 58 54, 42 72, 30 74 C 18 72, 2 54, 2 34 C 2 18, 12 2, 30 2 Z" fill="' + c + '" stroke="#2B1745" stroke-width="2.5"/>' +
      '<path d="M25 74 L35 74 L32 80 L28 80 Z" fill="' + c + '" stroke="#2B1745" stroke-width="2"/><ellipse cx="18" cy="22" rx="5" ry="9" fill="#fff" opacity=".45" transform="rotate(20 18 22)"/></svg>';
  }

  /* ---------- sound: effects only ---------- */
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
    }
    if (S.ctx.state === "suspended") S.ctx.resume();
    return S.ctx;
  }
  function music() { if (D.audio && !S.file && ac()) { S.file = new Audio(D.audio); S.file.loop = true; S.file.volume = S.on ? .5 : 0; var p = S.file.play(); if (p && p.catch) p.catch(function () {}); } }
  function paint() { S.b.innerHTML = S.on ? SP_ON : SP_OFF; S.b.setAttribute("aria-label", S.on ? T.soundOff : T.soundOn); }
  function env(g, t, peak, a, d) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  function tone(f, t, peak, d, type, to) { var c = S.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type || "sine"; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); env(g, t, peak, .005, d); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + d + .05); }
  function noise(t, f, q, peak, a, d, to, type) {
    var c = S.ctx; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; fl.type = type || "bandpass"; fl.Q.value = q; fl.frequency.setValueAtTime(f, t);
    if (to) fl.frequency.exponentialRampToValueAtTime(to, t + a + d); env(g, t, peak, a, d); s.connect(fl); fl.connect(g); g.connect(S.master); s.start(t, Math.random() * .5); s.stop(t + a + d + .05);
  }
  var sfx = {
    click: function () { var c = ac(); if (!c) return; var t = c.currentTime; noise(t, 3500, 3, .3, .002, .03); tone(180, t, .15, .06, "square", 90); },
    popper: function () { var c = ac(); if (!c) return; var t = c.currentTime; noise(t, 900, .7, .5, .003, .25, 200, "lowpass"); noise(t + .02, 4000, .6, .2, .01, .5, 8000); },
    puff: function () { var c = ac(); if (!c) return; noise(c.currentTime, 700, .6, .25, .03, .3, 300); },
    pop: function () { var c = ac(); if (!c) return; var t = c.currentTime; noise(t, 1500, .5, .6, .002, .08, null, "highpass"); tone(300, t, .12, .08, "sine", 80); },
    cheer: function () { var c = ac(); if (!c) return; var t = c.currentTime; [523, 659, 784, 1047, 1319].forEach(function (f, k) { tone(f, t + k * .07, .07, .35, "triangle"); }); },
    rip: function () { var c = ac(); if (!c) return; var t = c.currentTime; for (var i = 0; i < 10; i++) noise(t + i * .035, 2000 + Math.random() * 2500, 1.4, .12, .004, .05); }
  };

  /* ---------- confetti ---------- */
  var cv = document.getElementById("confetti"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; } fit(); addEventListener("resize", fit);
  function confetti(x, y, n, up) {
    if (reduce) return;
    for (var i = 0; i < (n || 120); i++) {
      var a = up ? -Math.PI / 2 + (Math.random() - .5) * 1.6 : Math.random() * 6.28, v = (up ? 12 : 5) + Math.random() * (up ? 10 : 8);
      bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, c: COLORS[i % 6], r: Math.random() * 6, vr: (Math.random() - .5) * .4 });
    }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) { b.vy += .3; b.vx *= .985; if (b.vy > 5) b.vy = 5; b.x += b.vx + Math.sin(b.r) * .6; b.y += b.vy; b.r += b.vr; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c; cx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h * Math.abs(Math.cos(b.r * 1.3))); cx.restore(); });
    bits = bits.filter(function (b) { return b.y < innerHeight + 30; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- party decorations (shown once the lights are on) ---------- */
  (function () {
    var p = document.getElementById("party"), tri = "";
    for (var i = 0; i < 14; i++) { var x = i * 30; tri += '<path d="M' + x + ' ' + (10 + Math.sin(i / 13 * Math.PI) * 18) + ' l30 0 l-15 34 z" fill="' + COLORS[i % 6] + '" stroke="#2B1745" stroke-width="2" stroke-linejoin="round"/>'; }
    var b = el("div", "bunting"); b.innerHTML = '<svg viewBox="0 0 420 70" preserveAspectRatio="none" width="100%" height="70"><path d="M0 10 Q 210 50 420 10" stroke="#2B1745" stroke-width="2.5" fill="none"/>' + tri + "</svg>";
    p.appendChild(b);
    if (!reduce) for (var k = 0; k < 7; k++) { var d = el("div", "deco"); d.innerHTML = balloonSVG(COLORS[k % 6]); d.style.cssText = "left:" + (k * 15 + Math.random() * 6) + "%;animation-duration:" + (9 + Math.random() * 7) + "s;animation-delay:" + (-Math.random() * 14) + "s;opacity:.85"; p.appendChild(d); }
  })();

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(build, show) { var s = el("section", "screen"); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }
  function lightsOn() { document.body.classList.add("lit"); document.querySelector('meta[name="theme-color"]').content = COLORS[0]; }

  /* 0. dark room -> surprise */
  screen(function (s) {
    var dark = el("div"), plate = el("button", "plate"); plate.type = "button"; plate.setAttribute("aria-label", T.flip); add(plate, el("span", "toggle"));
    add(dark, el("p", "dark-line", D.dark), plate, el("p", "hint", T.flip));
    var party = el("div", "fade"); party.style.display = "none";
    add(party, el("p", "yay", D.surprise), el("p", "wishline", D.wish), btn("btn", T.cake, function () { go(1); }));
    add(s, dark, party);
    var on = false;
    plate.onclick = function () {
      if (on) return; on = true; plate.classList.add("on"); sfx.click();
      setTimeout(function () {
        document.body.classList.add("flash"); lightsOn(); sfx.popper(); music();
        dark.style.display = "none"; party.style.display = ""; void party.offsetWidth; party.classList.add("in");
        confetti(innerWidth * .15, innerHeight, 90, true); confetti(innerWidth * .85, innerHeight, 90, true);
        setTimeout(function () { document.body.classList.remove("flash"); }, 600);
      }, reduce ? 50 : 350);
    };
  });

  /* 1. the cake: blow out the candles */
  screen(function (s) {
    var cake = el("div", "cake"), candles = el("div", "candles"), flames = [];
    var digits = String(D.age || "").replace(/\D/g, "") || "♥";
    digits.split("").forEach(function (d) {
      var c = el("span", "numc", L === "ar" && d !== "♥" ? num(d) : d), w = el("i", "wick"), f = el("i", "flame");
      add(c, w, f); candles.appendChild(c); flames.push(f);
    });
    var spr = "";
    for (var i = 0; i < 26; i++) spr += '<rect x="' + (40 + (i * 53 % 220)) + '" y="' + (120 + (i * 29 % 60)) + '" width="9" height="3.5" rx="1.75" fill="' + COLORS[i % 6] + '" transform="rotate(' + (i * 37 % 180) + ' ' + (44 + (i * 53 % 220)) + ' ' + (122 + (i * 29 % 60)) + ')"/>';
    var body = el("div"); body.innerHTML = '<svg class="body" viewBox="0 0 300 215" stroke="#2B1745" stroke-width="3" stroke-linejoin="round">' +
      '<ellipse cx="150" cy="200" rx="140" ry="13" fill="#E6DDF5"/>' +
      '<rect x="30" y="108" width="240" height="88" rx="14" fill="#FFF0D6"/>' + spr +
      '<path d="M30 122 Q30 108 44 108 H256 Q270 108 270 122 V128 ' + new Array(13).join('a10 13 0 0 1 -20 0 ') + 'Z" fill="#FF7AB6"/>' +
      '<rect x="72" y="52" width="156" height="60" rx="12" fill="#B79CFF"/>' +
      '<path d="M72 64 Q72 52 84 52 H216 Q228 52 228 64 V68 ' + new Array(14).join('a6 9 0 0 1 -12 0 ') + 'Z" fill="#FFFDF7"/>' +
      '<circle cx="150" cy="80" r="6" fill="#FF5DA2"/><circle cx="110" cy="90" r="5" fill="#FFD93D"/><circle cx="190" cy="90" r="5" fill="#2BD9C8"/></svg>';
    add(cake, candles, body.firstChild);
    var line = el("p", "cakeline", D.cakeLine), hint = el("p", "hint", T.blow), next = el("div", "fade");
    add(next, btn("btn", T.balloons + " 🎈", function () { go(2); }));
    add(s, el("h2", "h", D.name + " " + num(D.age || "")), cake, line, hint, next);
    var left = flames.length, down = false;
    function blow(f) {
      if (f.classList.contains("out")) return;
      f.classList.add("out"); sfx.puff(); var sm = el("i", "smoke"); f.parentNode.appendChild(sm); setTimeout(function () { sm.remove(); }, 1700);
      if (--left === 0) setTimeout(function () { line.textContent = D.wishDone; hint.style.visibility = "hidden"; sfx.cheer(); var c = center(cake); confetti(c[0], c[1] - 60, 140); next.classList.add("in"); }, 500);
    }
    function at(e) { var t = document.elementFromPoint(e.clientX, e.clientY); var n = t && t.closest ? t.closest(".numc") : null; if (n) blow(n.querySelector(".flame")); }
    cake.addEventListener("pointerdown", function (e) { down = true; at(e); });
    cake.addEventListener("pointermove", function (e) { if (down) at(e); });
    addEventListener("pointerup", function () { down = false; });
  }, function () { lightsOn(); });

  /* 2. wish balloons */
  screen(function (s) {
    var sky = el("div", "sky"), list = D.balloons || [], left = list.length, tally = el("p", "tally"), next = el("div", "fade"), veil = el("div", "veil"), card = null;
    var spots = [[4, 6], [56, 2], [30, 30], [70, 40], [8, 56], [46, 62], [74, 76], [20, 82]];
    list.forEach(function (w, k) {
      var b = btn("bal", null, function () { pop(b, w); }); b.innerHTML = balloonSVG(COLORS[k % 6]); add(b, el("span", null, w.from));
      var p = spots[k % spots.length]; b.style.left = p[0] + "%"; b.style.top = p[1] + "%"; b.style.animationDelay = (-k * .6) + "s";
      b.setAttribute("aria-label", w.from); sky.appendChild(b);
    });
    function upd() { tally.textContent = left ? num(left) + " " + T.left : ""; }
    upd();
    add(next, btn("btn", T.toGift, function () { go(3); }));
    add(s, el("h2", "h", T.balloons), el("p", "sub", T.popThem), sky, tally, next);
    document.body.appendChild(veil);
    function close() { if (!card) return; var c = card; card = null; c.classList.add("out"); veil.classList.remove("on"); setTimeout(function () { c.remove(); }, 260); }
    veil.onclick = close;
    function pop(b, w) {
      if (b.classList.contains("popped")) return;
      var c = center(b); b.classList.add("popped"); sfx.pop(); confetti(c[0], c[1] - 20, 30);
      left--; upd(); if (left <= Math.max(0, list.length - 2)) next.classList.add("in");
      card = el("div", "card"); add(card, el("b", null, w.from), el("p", null, w.text)); card.onclick = close;
      document.body.appendChild(card); veil.classList.add("on");
    }
    s._leave = close;
  }, function () { lightsOn(); });

  /* 3. the gift */
  screen(function (s) {
    var g = el("div", "gift"), bow = el("div", "bow");
    bow.innerHTML = '<svg viewBox="0 0 110 56" stroke="#2B1745" stroke-width="3" stroke-linejoin="round"><path d="M55 40 C 30 0, 0 10, 10 34 C 18 50, 40 46, 55 40 Z" fill="#FF5DA2"/><path d="M55 40 C 80 0, 110 10, 100 34 C 92 50, 70 46, 55 40 Z" fill="#FF5DA2"/><path d="M50 40 l-14 16 M60 40 l14 16" fill="none"/><circle cx="55" cy="40" r="9" fill="#FF7AB6"/></svg>';
    add(g, el("i", "glow"), el("div", "base"), el("i", "rv"), el("div", "lid"), bow);
    g.setAttribute("role", "button"); g.tabIndex = 0; g.setAttribute("aria-label", T.pull);
    var hint = el("p", "hint", T.pull), rev = el("div", "fade"), card = el("div", "reveal");
    add(card, el("p", "h", D.gift.title), el("p", null, D.gift.text));
    add(rev, card, el("p", "from", D.from), btn("btn", T.again, function () { location.href = location.pathname; }));
    add(s, el("h2", "h", T.giftT), g, hint, rev);
    var opened = false, sy = 0, down = false;
    function open() {
      if (opened) return; opened = true; g.classList.add("open"); hint.style.display = "none"; sfx.rip();
      setTimeout(function () { sfx.popper(); sfx.cheer(); var c = center(g); confetti(c[0], c[1], 160); rev.classList.add("in"); }, reduce ? 50 : 500);
    }
    bow.addEventListener("pointerdown", function (e) { down = true; sy = e.clientY; bow.setPointerCapture(e.pointerId); });
    bow.addEventListener("pointermove", function (e) { if (down && Math.abs(e.clientY - sy) > 40) open(); });
    g.addEventListener("click", open);
    g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  }, function () { lightsOn(); });

  var origGo = go;
  go = function (i) { if (screens[cur] && screens[cur]._leave) screens[cur]._leave(); origGo(i); };
  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
