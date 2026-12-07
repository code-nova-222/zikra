/* Sebou'. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { knock: "دُق الهون ٧ دقات عشان تعرف الاسم", toCard: "اتعرّف عليه 👣", stamp: "اختم رجليه", day: "اتولد يوم", time: "الساعة", weight: "الوزن", length: "الطول",
      toBag: "شنطة السبوع 🍬", openBag: "افتح الشنطة", d: "يوم", h: "ساعة", m: "دقيقة", map: "افتح الخريطة", name: "اسمك", reply: "أكّد الحضور على واتساب",
      again: "من الأول", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت", guests: "عدد الأفراد" },
    en: { knock: "Knock the mortar 7 times to hear the name", toCard: "Meet the baby 👣", stamp: "Stamp the little feet", day: "Born on", time: "At", weight: "Weight", length: "Length",
      toBag: "The sebou bag 🍬", openBag: "Open the bag", d: "Days", h: "Hours", m: "Min", map: "Open in Maps", name: "Your name", reply: "Confirm on WhatsApp",
      again: "Start over", soundOn: "Sound on", soundOff: "Mute", guests: "Guests" }
  };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || "";
  if (D.gender === "girl") document.body.classList.add("girl");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, txt, fn) { var b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function num(n) { return L === "ar" ? Number(n).toLocaleString("ar-EG", { useGrouping: false }) : String(n); }
  function center(n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  function css(v) { return getComputedStyle(document.body).getPropertyValue(v).trim(); }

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
  function tone(f, t, peak, d, type) { var c = S.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; env(g, t, peak, .004, d); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + d + .05); }
  function noise(t, f, q, peak, a, d, type) {
    var c = S.ctx; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; fl.type = type || "bandpass"; fl.Q.value = q; fl.frequency.value = f;
    env(g, t, peak, a, d); s.connect(fl); fl.connect(g); g.connect(S.master); s.start(t, Math.random() * .5); s.stop(t + a + d + .05);
  }
  var sfx = {
    brass: function (k) {          // a brass mortar knock: inharmonic partials, slightly higher each time
      var c = ac(); if (!c) return; var t = c.currentTime, f = 420 * Math.pow(1.04, k);
      noise(t, 900, .8, .25, .001, .05, "lowpass");
      [[1, .12, 1.6], [2.32, .07, 1.1], [3.9, .04, .7], [5.6, .02, .4]].forEach(function (p) { tone(f * p[0], t, p[1], p[2]); });
    },
    reveal: function () { var c = ac(); if (!c) return; var t = c.currentTime; [784, 988, 1175, 1568].forEach(function (f, k) { tone(f, t + k * .09, .06, 1.2); tone(f * 2, t + k * .09, .015, .6); }); },
    stamp: function () { var c = ac(); if (!c) return; noise(c.currentTime, 500, .7, .25, .002, .09, "lowpass"); },
    rustle: function () { var c = ac(); if (!c) return; var t = c.currentTime; for (var i = 0; i < 3; i++) noise(t + i * .07, 2800, .7, .07, .02, .12); },
    pop: function () { var c = ac(); if (!c) return; var t = c.currentTime; for (var i = 0; i < 6; i++) tone(600 + Math.random() * 900, t + i * .05, .05, .1, "triangle"); }
  };

  /* ---------- sky: clouds + twinkles ---------- */
  (function () {
    var sky = document.getElementById("sky");
    [[12, 90, 46], [30, 130, 64], [64, 110, 52], [82, 80, 38]].forEach(function (c, k) { var d = el("div", "cloud"); d.style.top = c[0] + "%"; d.style.width = c[1] + "px"; d.style.animationDuration = c[2] + "s"; d.style.animationDelay = (-k * 13) + "s"; sky.appendChild(d); });
    for (var i = 0; i < 9; i++) { var s = el("span", "twinkle", "✦"); s.style.left = (6 + i * 11) + "%"; s.style.top = (8 + (i * 37) % 80) + "%"; s.style.animationDelay = (-i * .4) + "s"; sky.appendChild(s); }
  })();

  /* ---------- particles: sparkles and sweets ---------- */
  var cv = document.getElementById("fx"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; } fit(); addEventListener("resize", fit);
  function spray(x, y, n, kind) {
    if (reduce) return;
    var cols = kind === "candy" ? ["#F28CB1", "#7DB9E8", "#9ED8C6", "#F5C451", "#C39BE8"] : ["#FFFFFF", css("--c1"), "#E8CB7E"];
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * (kind === "candy" ? 1.8 : 6.2), v = kind === "candy" ? 7 + Math.random() * 7 : 2 + Math.random() * 5;
      bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: kind === "candy" ? 7 + Math.random() * 3 : 2 + Math.random() * 3, c: cols[i % cols.length], k: kind, rot: Math.random() * 6, life: 1 }); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) {
      if (b.k === "candy") { b.vy += .3; } else { b.vy += .04; b.life -= .012; }
      b.x += b.vx; b.y += b.vy; b.vx *= .985; b.rot += .1;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot); cx.globalAlpha = Math.max(0, b.life); cx.fillStyle = b.c;
      if (b.k === "candy") {
        cx.beginPath(); cx.ellipse(0, 0, b.r, b.r * .7, 0, 0, 7); cx.fill();
        cx.beginPath(); cx.moveTo(b.r - 1, 0); cx.lineTo(b.r + 7, -5); cx.lineTo(b.r + 7, 5); cx.closePath(); cx.moveTo(-b.r + 1, 0); cx.lineTo(-b.r - 7, -5); cx.lineTo(-b.r - 7, 5); cx.closePath(); cx.fill();
        cx.fillStyle = "rgba(255,255,255,.5)"; cx.fillRect(-2, -b.r * .7, 3, b.r * 1.4);
      } else { cx.beginPath(); for (var i = 0; i < 4; i++) { var a = i * Math.PI / 2; cx.lineTo(Math.cos(a) * b.r * 2, Math.sin(a) * b.r * 2); cx.lineTo(Math.cos(a + .78) * b.r * .5, Math.sin(a + .78) * b.r * .5); } cx.fill(); }
      cx.restore();
    });
    bits = bits.filter(function (b) { return b.life > 0 && b.y < innerHeight + 30; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(cls, build, show) { var s = el("section", "screen " + (cls || "")); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }

  /* 0. knock the mortar seven times */
  screen("", function (s) {
    var m = el("div", "mortar");
    m.innerHTML = '<svg viewBox="0 0 200 210"><defs><linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#A57E2E"/><stop offset=".45" stop-color="#F1D78F"/><stop offset="1" stop-color="#B08A38"/></linearGradient></defs>' +
      '<ellipse cx="100" cy="200" rx="62" ry="7" fill="rgba(58,110,158,.18)"/>' +
      '<g class="bowl"><path d="M38 108 H162 Q160 160 126 176 L132 196 H68 L74 176 Q40 160 38 108Z" fill="url(#br)" stroke="#8A6A24" stroke-width="2"/>' +
      '<ellipse cx="100" cy="108" rx="62" ry="12" fill="#8A6A24"/><ellipse cx="100" cy="106" rx="56" ry="8" fill="#5E4718"/>' +
      '<path d="M52 132 Q100 146 148 132" fill="none" stroke="#FFF1C4" stroke-width="3" opacity=".6"/><path d="M60 150 Q100 162 140 150" fill="none" stroke="#8A6A24" stroke-width="2" opacity=".6"/></g>' +
      '<g class="pestle"><rect x="104" y="18" width="18" height="104" rx="9" fill="url(#br)" stroke="#8A6A24" stroke-width="2" transform="rotate(24 113 70)"/>' +
      '<circle cx="146" cy="34" r="14" fill="url(#br)" stroke="#8A6A24" stroke-width="2"/></g></svg>';
    m.setAttribute("role", "button"); m.tabIndex = 0; m.setAttribute("aria-label", T.knock);
    var dots = el("div", "knocks"), ds = []; for (var i = 0; i < 7; i++) { var d = el("i"); dots.appendChild(d); ds.push(d); }
    var top = el("p", "h", D.intro), hint = el("p", "hint", T.knock), name = el("p", "bigname"), after = el("div", "fade");
    name.appendChild(el("span", null, D.name));  // one span: Arabic letters must stay joined
    add(after, el("p", "muted", D.parents), el("p", "meaning", D.meaning), btn("btn", T.toCard, function () { go(1); }));
    var wrap = el("div"); add(wrap, m, dots, hint);
    add(s, top, wrap, name, after);
    var n = 0;
    function knock() {
      if (n >= 7) return; sfx.brass(n); ds[n].classList.add("on"); n++;
      m.classList.remove("knock"); void m.offsetWidth; m.classList.add("knock");
      var r = el("i", "ring"); m.appendChild(r); setTimeout(function () { r.remove(); }, 900);
      var c = center(m); spray(c[0], c[1] + 20, 6);
      if (n === 7) setTimeout(function () {
        wrap.style.display = "none"; top.style.display = "none"; name.classList.add("in"); sfx.reveal();
        var c2 = center(name); spray(c2[0], c2[1], 60); setTimeout(function () { after.classList.add("in"); }, reduce ? 50 : 900);
      }, reduce ? 50 : 500);
    }
    m.addEventListener("click", knock);
    m.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); knock(); } });
  });

  /* 1. the birth card: stamp the footprints */
  var FOOT = '<svg viewBox="0 0 44 84"><path d="M22 30 C36 30 40 44 38 58 C36 74 28 82 20 82 C10 82 6 72 8 60 C10 46 8 30 22 30Z" fill="currentColor"/>' +
    '<ellipse cx="9" cy="22" rx="5" ry="6" fill="currentColor"/><ellipse cx="18" cy="14" rx="4.5" ry="5.5" fill="currentColor"/><ellipse cx="27" cy="12" rx="4" ry="5" fill="currentColor"/><ellipse cx="34" cy="15" rx="3.5" ry="4.5" fill="currentColor"/><ellipse cx="39" cy="21" rx="3" ry="4" fill="currentColor"/></svg>';
  screen("", function (s) {
    var B = D.born || {}, card = el("div", "bcard"), feet = el("div", "feet"), facts = el("div", "facts"), items = [];
    feet.innerHTML = FOOT + FOOT; var fs = feet.querySelectorAll("svg");
    fs[0].style.setProperty("--r", "-10deg"); fs[0].style.color = "var(--deep)";
    fs[1].style.setProperty("--r", "10deg"); fs[1].style.color = "var(--deep)"; fs[1].style.scale = "-1 1";
    [["day", B.day], ["time", B.time], ["weight", B.weight], ["length", B.length]].forEach(function (f) { if (!f[1]) return; var d = el("div"); add(d, el("small", null, T[f[0]]), el("b", null, f[1])); facts.appendChild(d); items.push(d); });
    add(card, el("p", "h", D.name), feet, facts);
    var pad = btn("pad", T.stamp, null), after = el("div", "fade");
    add(after, el("p", "duaa", D.duaa), btn("btn", T.toBag, function () { go(2); }));
    add(s, card, pad, after);
    var done = false;
    pad.onclick = function () {
      if (done) return; done = true; pad.style.visibility = "hidden";
      [0, 1].forEach(function (k) { setTimeout(function () { fs[k].classList.add("in"); sfx.stamp(); }, k * (reduce ? 0 : 380)); });
      setTimeout(function () { var c = center(feet); spray(c[0], c[1], 30); after.classList.add("in"); }, reduce ? 100 : 1500);
    };
    s._show = function () { items.forEach(function (d, k) { setTimeout(function () { d.classList.add("in"); }, 300 + k * (reduce ? 0 : 150)); }); };
  }, function () { screens[1]._show(); });

  /* 2. the sebou bag, then the invitation */
  var tick = null;
  screen("scroll", function (s) {
    var bag = el("div", "bag");
    bag.innerHTML = '<svg viewBox="0 0 150 180"><path d="M48 50 Q48 14 75 14 Q102 14 102 50" fill="none" stroke="var(--deep)" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M22 50 H128 L138 172 H12Z" fill="var(--c1)"/><path d="M22 50 H128 L130 70 H20Z" fill="var(--c2)"/>' +
      '<g fill="#fff" opacity=".55"><circle cx="40" cy="96" r="4"/><circle cx="74" cy="118" r="4"/><circle cx="108" cy="94" r="4"/><circle cx="52" cy="146" r="4"/><circle cx="98" cy="150" r="4"/></g>' +
      '<text x="75" y="128" text-anchor="middle" font-size="30">🧿</text>' +
      '<g class="bow"><path d="M75 56 C55 36 40 50 52 62 C60 70 70 62 75 56Z M75 56 C95 36 110 50 98 62 C90 70 80 62 75 56Z" fill="#F5C451" stroke="#C9A14A" stroke-width="1.5"/><circle cx="75" cy="58" r="6" fill="#C9A14A"/></g></svg>';
    bag.setAttribute("role", "button"); bag.tabIndex = 0; bag.setAttribute("aria-label", T.openBag);
    var hint = el("p", "hint", T.openBag), after = el("div", "fade"), I = D.invite || {}, card = el("div", "invite");
    var clock = el("div", "clock"), cells = ["d", "h", "m"].map(function (k) { var c = el("div"), b = el("b", null, "-"); add(c, b, el("small", null, T[k])); clock.appendChild(c); return b; });
    add(card, el("p", "h", I.title), el("p", null, I.dateText), clock, el("p", "muted", I.place));
    if (I.map) { var a = el("a", "maplink", T.map); a.href = I.map; a.target = "_blank"; a.rel = "noopener"; card.appendChild(a); }
    var R = D.rsvp || {};
    if (R.whatsapp) {
      var name = el("input", "field"); name.placeholder = T.name; name.maxLength = 40; name.autocomplete = "name";
      var count = 1, max = R.max || 8, cb = el("b", null, num(1)), st = el("div", "stepper");
      add(st, btn(null, "−", function () { count = Math.max(1, count - 1); cb.textContent = num(count); }), cb, btn(null, "+", function () { count = Math.min(max, count + 1); cb.textContent = num(count); }));
      st.setAttribute("aria-label", T.guests);
      add(card, name, el("p", "muted", T.guests), st, btn("btn", T.reply, function () {
        var who = name.value.trim(); if (!who) { name.classList.remove("shake"); void name.offsetWidth; name.classList.add("shake"); name.focus(); return; }
        var l = el("a"); l.href = "https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent((R.message || "").replace(/\{name\}/g, who).replace(/\{n\}/g, count)); l.target = "_blank"; l.rel = "noopener";
        document.body.appendChild(l); l.click(); l.remove(); sfx.pop();
      }));
    }
    add(card, el("p", "from", D.from));
    add(after, card, btn("btn ghost", T.again, function () { location.href = location.pathname; }));
    add(s, bag, hint, after);
    var opened = false;
    function open() {
      if (opened) return; opened = true; bag.classList.add("open", "wig"); hint.style.display = "none"; sfx.rustle();
      setTimeout(function () { var c = center(bag); spray(c[0], c[1] - 50, 26, "candy"); sfx.pop(); }, reduce ? 0 : 350);
      setTimeout(function () { bag.style.display = "none"; after.classList.add("in"); }, reduce ? 100 : 1300);
    }
    bag.addEventListener("click", open);
    bag.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    var target = new Date(I.date).getTime();
    s._tick = function () { var left = Math.max(0, target - Date.now()); [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60].forEach(function (v, k) { cells[k].textContent = num(v); }); };
  }, function () { var s = screens[2]; s._tick(); clearInterval(tick); tick = setInterval(s._tick, 15000); });

  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
