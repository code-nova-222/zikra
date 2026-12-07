/* Custom. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { wishes: "كلام من القلب", open: "المس الكارت عشان يتفتح", next: "كمّل", swipe: "اسحب يمين وشمال ↔", tapGift: "🎁 المس هنا", reply: "رُد على واتساب", again: "من الأول", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت" },
    en: { wishes: "From the heart", open: "Tap the card to open it", next: "Continue", swipe: "Swipe sideways ↔", tapGift: "🎁 Tap here", reply: "Reply on WhatsApp", again: "Start over", soundOn: "Sound on", soundOff: "Mute" }
  };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || "";
  if (/^(sunset|ocean|lilac)$/.test(D.palette || "")) document.body.classList.add(D.palette);
  if (D.accent) document.body.style.setProperty("--accent", D.accent);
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
  function tone(f, t, peak, d, type, to) { var c = S.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type || "sine"; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); env(g, t, peak, .004, d); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + d + .05); }
  function noise(t, f, q, peak, a, d) {
    var c = S.ctx; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; fl.type = "bandpass"; fl.Q.value = q; fl.frequency.value = f;
    env(g, t, peak, a, d); s.connect(fl); fl.connect(g); g.connect(S.master); s.start(t, Math.random() * .5); s.stop(t + a + d + .05);
  }
  var sfx = {
    paper: function () { var c = ac(); if (!c) return; var t = c.currentTime; noise(t, 1800, .7, .09, .05, .3); noise(t + .15, 3200, 1, .05, .02, .15); },
    pop: function () { var c = ac(); if (!c) return; tone(320, c.currentTime + .7, .14, .18, "sine", 900); },
    chime: function () { var c = ac(); if (!c) return; var t = c.currentTime; [659.25, 880, 1046.5].forEach(function (f, k) { tone(f, t + k * .1, .06, 1.1); }); }
  };

  /* ---------- soft confetti in the palette ---------- */
  var cv = document.getElementById("fx"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; } fit(); addEventListener("resize", fit);
  function burst(x, y, n) {
    if (reduce) return; var cs = getComputedStyle(document.body), cols = [cs.getPropertyValue("--accent").trim(), cs.getPropertyValue("--soft").trim(), "#FFFFFF", "#F5C451"];
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = 5 + Math.random() * 9; bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 3 + Math.random() * 4, c: cols[i % cols.length], rot: Math.random() * 6 }); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) { b.vy += .22; b.vx *= .985; b.x += b.vx; b.y += b.vy; b.rot += .1; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot); cx.fillStyle = b.c; cx.beginPath(); cx.ellipse(0, 0, b.r, b.r * .55, 0, 0, 7); cx.fill(); cx.restore(); });
    bits = bits.filter(function (b) { return b.y < innerHeight + 30; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- screens (each optional moment is skipped when its data is empty) ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(cls, build, show) { var s = el("section", "screen " + (cls || "")); app.appendChild(s); build(s, screens.length); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); screens[i].scrollTop = 0; if (onShow[i]) onShow[i](); }
  function nextBtn(i) { return btn("btn", T.next, function () { go(i + 1); }); }

  /* 0. the pop-up card (always) */
  screen("", function (s, i) {
    var C = D.card || {}, card = el("div", "pcard"), base = el("div", "base"), cover = el("div", "cover");
    add(base, el("p", "t", C.title), el("p", "x", C.text));
    add(cover, el("div", "front", C.cover), el("div", "back"));
    add(card, base, cover, el("div", "pop", C.pop));
    card.setAttribute("role", "button"); card.tabIndex = 0; card.setAttribute("aria-label", T.open);
    var hint = el("p", "hint", T.open), after = el("div", "fade");
    add(s, card, hint, after);
    var open = false;
    function openCard() {
      if (open) return; open = true; card.classList.add("open"); hint.style.display = "none"; sfx.paper(); sfx.pop();
      setTimeout(function () { var c = center(card); burst(c[0], c[1] - 120, 50); after.classList.add("in"); }, reduce ? 50 : 1300);
    }
    card.addEventListener("click", openCard);
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCard(); } });
    s._after = after;
  });

  /* 1. open-when envelopes (optional) */
  if ((D.notes || []).length) screen("scroll", function (s, i) {
    var list = el("div", "envs");
    D.notes.forEach(function (n) {
      var ev = el("div", "ev"), lbl = btn("lbl", n.label, function () { var o = ev.classList.toggle("open"); lbl.setAttribute("aria-expanded", o); if (o) sfx.paper(); });
      lbl.setAttribute("aria-expanded", "false"); add(ev, lbl, el("div", "body", n.text)); list.appendChild(ev);
    });
    add(s, el("p", "h", D.notesTitle), list, nextBtn(i));
  });

  /* 2. photos (optional) */
  if ((D.photos || []).length) screen("", function (s, i) {
    var strip = el("div", "strip");
    D.photos.forEach(function (p, k) {
      var c = el("div", "ph"), im = el("div", "img"); c.style.setProperty("--r", (k % 2 ? 2 : -2) + "deg");
      if (p.photo) { var img = el("img"); img.src = p.photo; img.alt = p.caption || ""; img.loading = "lazy"; im.appendChild(img); } else im.textContent = p.emoji || "📷";
      add(c, im, el("p", null, p.caption)); strip.appendChild(c);
    });
    add(s, el("p", "h", D.photosTitle), strip, D.photos.length > 1 ? el("p", "swipe", T.swipe) : null, nextBtn(i));
  });

  /* 3. wishes, the surprise and a reply (always last) */
  screen("scroll", function (s) {
    var list = el("div", "wishes"), items = [];
    (D.wishes || []).forEach(function (w) { var d = el("div", "wish"); add(d, el("b", null, w.from), el("span", null, w.text)); list.appendChild(d); items.push(d); });
    add(s, el("p", "h", D.wishesTitle || T.wishes), list);
    var G = D.surprise;
    if (G && G.text) {
      var g = el("div", "gift"), cov = el("div", "cov", T.tapGift), rev = el("div", "rev"); add(rev, el("p", "h", G.title), el("p", null, G.text)); add(g, cov, rev);
      g.setAttribute("role", "button"); g.tabIndex = 0;
      var openG = function () { if (g.classList.contains("open")) return; g.classList.add("open"); sfx.chime(); var c = center(g); burst(c[0], c[1], 70); };
      g.addEventListener("click", openG); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openG(); } });
      s.appendChild(g);
    }
    var R = D.reply || {};
    if (R.whatsapp) { var a = el("a", "btn", T.reply); a.href = "https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent(R.message || ""); a.target = "_blank"; a.rel = "noopener"; s.appendChild(a); }
    add(s, el("p", "from", D.from), btn("btn ghost", T.again, function () { location.href = location.pathname; }));
    s._show = function () { items.forEach(function (d, k) { d.classList.remove("in"); setTimeout(function () { d.classList.add("in"); }, 200 + k * (reduce ? 0 : 250)); }); };
  }, function () { screens[screens.length - 1]._show(); });

  screens[0]._after.appendChild(nextBtn(0));
  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
