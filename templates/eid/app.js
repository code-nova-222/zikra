/* Eid. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { pull: "اسحبي اليافطة لتحت أو المسيها", toKahk: "الكحك وصل 🍪", kahkT: "طبق كحك العيد", kahkSub: "كُلي كحكة، كل كحكة فيها أمنية", toEidiya: "فين العيدية؟ 💸",
      shake: "هزّي الظرف (المسيه ٣ مرات)", name: "اسمك", reply: "رُدّي على واتساب", again: "من الأول", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت", tag: "عيديتك" },
    en: { pull: "Pull the banner down or tap it", toKahk: "Kahk time 🍪", kahkT: "The Eid kahk plate", kahkSub: "Eat a kahk, each one hides a wish", toEidiya: "Where's my eidiya? 💸",
      shake: "Shake the envelope (tap it 3 times)", name: "Your name", reply: "Reply on WhatsApp", again: "Start over", soundOn: "Sound on", soundOff: "Mute", tag: "Eidiya" }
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
  function noise(t, f, q, peak, a, d, to) {
    var c = S.ctx; if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; fl.type = "bandpass"; fl.Q.value = q; fl.frequency.setValueAtTime(f, t);
    if (to) fl.frequency.exponentialRampToValueAtTime(to, t + a + d); env(g, t, peak, a, d); s.connect(fl); fl.connect(g); g.connect(S.master); s.start(t, Math.random() * .5); s.stop(t + a + d + .05);
  }
  var sfx = {
    unroll: function () { var c = ac(); if (!c) return; noise(c.currentTime, 500, .6, .1, .2, .8, 2200); },
    crunch: function () { var c = ac(); if (!c) return; var t = c.currentTime; for (var i = 0; i < 7; i++) noise(t + i * .025 + Math.random() * .02, 1800 + Math.random() * 2500, 1.2, .14, .003, .035); },
    rustle: function () { var c = ac(); if (!c) return; noise(c.currentTime, 2400, .7, .1, .03, .2); },
    coins: function () { var c = ac(); if (!c) return; var t = c.currentTime; for (var i = 0; i < 9; i++) { var f = 2400 + Math.random() * 1800, st = t + i * .06 + Math.random() * .04; tone(f, st, .05, .25); tone(f * 1.48, st, .025, .18); } },
    yay: function () { var c = ac(); if (!c) return; var t = c.currentTime; [659, 784, 988, 1319].forEach(function (f, k) { tone(f, t + k * .08, .06, .4, "triangle"); }); }
  };

  /* ---------- the morning scene ---------- */
  (function () {
    var sc = document.getElementById("scene");
    add(sc, el("div", "sun"));
    var m = el("div", "mosque");
    m.innerHTML = '<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice"><g style="fill:var(--mint)" opacity=".35"><path d="M0 150 V110 Q30 96 60 110 V150Z M330 150 V104 Q365 88 400 104 V150Z"/></g>' +
      '<g style="fill:color-mix(in srgb,var(--mint) 70%,#000)"><path d="M120 150 V100 H140 V92 Q200 30 260 92 V100 H280 V150Z"/><path d="M196 44 V30 h8 V44Z"/><circle cx="200" cy="26" r="5" style="fill:var(--gold)"/>' +
      '<path d="M90 150 V60 h6 V36 Q100 22 104 36 V60 h6 V150Z M290 150 V60 h6 V36 Q300 22 304 36 V60 h6 V150Z"/></g>' +
      '<g fill="#FFF0D3" opacity=".7"><path d="M188 120 a12 12 0 0 1 24 0 v30 h-24z M150 118 a8 8 0 0 1 16 0 v14 h-16z M234 118 a8 8 0 0 1 16 0 v14 h-16z"/></g></svg>';
    sc.appendChild(m);
    var shapes = ['<svg viewBox="0 0 26 60"><line x1="13" y1="0" x2="13" y2="30" stroke="#B67E1F" stroke-width="1"/><path d="M20 32 a12 12 0 1 0 0 22 a9 9 0 1 1 0 -22z" style="fill:var(--gold)"/></svg>',
      '<svg viewBox="0 0 26 60"><line x1="13" y1="0" x2="13" y2="34" stroke="#B67E1F" stroke-width="1"/><path d="M13 34 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" style="fill:var(--gold2)" stroke="#B67E1F" stroke-width=".8"/></svg>'];
    for (var i = 0; i < 7; i++) { var h = el("div", "hang"); h.innerHTML = shapes[i % 2]; h.style.left = (6 + i * 14) + "%"; h.style.transform = "scale(" + (.8 + (i % 3) * .15) + ")"; h.style.animationDelay = (-i * .5) + "s"; h.firstChild.style.height = (40 + (i % 3) * 18) + "px"; sc.appendChild(h); }
  })();

  /* ---------- particles: confetti, crumbs, coins ---------- */
  var cv = document.getElementById("fx"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; } fit(); addEventListener("resize", fit);
  function spray(x, y, n, kind) {
    if (reduce) return;
    var cols = kind === "crumb" ? ["#E9C99A", "#D9B27C", "#FFFFFF"] : kind === "coin" ? ["#FFD873", "#E7A93B"] : ["#2BB39A", "#F2789A", "#E7A93B", "#FFD873", "#7FD1F0"];
    for (var i = 0; i < n; i++) {
      var a = kind === "crumb" ? Math.random() * 6.28 : -Math.PI / 2 + (Math.random() - .5) * 2.2, v = kind === "crumb" ? 2 + Math.random() * 3 : 6 + Math.random() * 9;
      bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: kind === "crumb" ? 1.5 + Math.random() * 2.5 : kind === "coin" ? 6 + Math.random() * 3 : 4 + Math.random() * 4, c: cols[i % cols.length], k: kind, rot: Math.random() * 6 });
    }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) {
      b.vy += .32; b.vx *= .985; b.x += b.vx; b.y += b.vy; b.rot += .15;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot); cx.fillStyle = b.c;
      if (b.k === "coin") { cx.beginPath(); cx.ellipse(0, 0, b.r, b.r * Math.abs(Math.cos(b.rot)) + 1, 0, 0, 7); cx.fill(); cx.strokeStyle = "#B67E1F"; cx.lineWidth = 1.2; cx.stroke(); }
      else if (b.k === "crumb") { cx.beginPath(); cx.arc(0, 0, b.r, 0, 7); cx.fill(); }
      else cx.fillRect(-b.r, -b.r / 2, b.r * 2, b.r);
      cx.restore();
    });
    bits = bits.filter(function (b) { return b.y < innerHeight + 30; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(cls, build, show) { var s = el("section", "screen " + (cls || "")); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }

  /* 0. pull down the Eid banner */
  screen("", function (s) {
    var b = el("div", "banner"), cloth = el("div", "cloth"); add(cloth, el("p", null, D.banner));
    add(b, el("div", "strings"), el("div", "rod"), cloth, el("div", "roll"));
    b.setAttribute("role", "button"); b.tabIndex = 0; b.setAttribute("aria-label", T.pull);
    var hint = el("p", "hint", T.pull), after = el("div", "fade");
    add(after, el("p", "greet", D.greeting), btn("btn", T.toKahk, function () { go(1); }));
    add(s, b, hint, after);
    var open = false, sy = 0, down = false;
    function unroll() {
      if (open) return; open = true; b.classList.add("open"); hint.style.display = "none"; sfx.unroll();
      setTimeout(function () { var c = center(b); spray(c[0], c[1], 80); sfx.yay(); after.classList.add("in"); }, reduce ? 50 : 900);
    }
    b.addEventListener("pointerdown", function (e) { down = true; sy = e.clientY; b.setPointerCapture(e.pointerId); });
    b.addEventListener("pointermove", function (e) { if (down && e.clientY - sy > 30) unroll(); });
    b.addEventListener("pointerup", function (e) { if (down && Math.abs(e.clientY - sy) < 8) unroll(); down = false; });
    b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); unroll(); } });
  });

  /* 1. the kahk plate */
  screen("", function (s) {
    var plate = el("div", "plate"), wishes = D.kahk || [], n = wishes.length, eaten = 0, wb = el("div", "wishbox"), next = el("div", "fade");
    wishes.forEach(function (w, k) {
      var a = k / n * Math.PI * 2 - Math.PI / 2, r = n > 1 ? 31 : 0;
      var c = btn("kahk", null, function () {
        if (c.classList.contains("bit")) return;
        c.style.setProperty("--r", (k * 57 % 360) + "deg"); c.classList.add("bit"); sfx.crunch(); var p = center(c); spray(p[0], p[1], 14, "crumb");
        wb.innerHTML = ""; wb.appendChild(el("span", null, w)); eaten++; if (eaten >= Math.min(3, n)) next.classList.add("in");
      });
      c.style.left = (50 + Math.cos(a) * r) + "%"; c.style.top = (50 + Math.sin(a) * r) + "%"; c.setAttribute("aria-label", "🍪 " + (k + 1));
      plate.appendChild(c);
    });
    add(next, btn("btn gold", L === "ar" ? "يلا نلعب 🎮" : "Let's play 🎮", function () { go(2); }));
    add(s, el("h2", "h", T.kahkT), el("p", "muted", T.kahkSub), plate, wb, next);
  });

  /* 2. a game: watch the Eid things light up, then touch them in the same order (3 rounds) */
  screen("", function (s) {
    var ITEMS = ["🎈", "🍪", "🎁", "🐑"], pads = el("div", "simon"), msg = el("p", "greet"), seq = [], step = 0, round = 0, ROUNDS = [3, 4, 5], busy = true;
    var after = el("div", "fade"), startB = btn("btn", L === "ar" ? "ابدأ" : "Start", function () { startB.style.display = "none"; nextRound(); });
    function knock(f) { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .55, t + .09); env(g, t, .13, .003, .1); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + .15); }
    var P = ITEMS.map(function (it, k) {
      var b = btn("pad", it, function () {
        if (busy) return; flash(k); knock(500);
        if (k !== seq[step]) { busy = true; msg.textContent = L === "ar" ? "لأ، نتفرج تاني 👀" : "Oops, watch again 👀"; setTimeout(function () { play(); }, 900); return; }
        if (++step === seq.length) { busy = true; round++;
          if (round === ROUNDS.length) { msg.textContent = L === "ar" ? "ذاكرة حديد! 🧠🎉" : "Memory of steel! 🧠🎉"; sfx.yay(); after.classList.add("in"); }
          else { msg.textContent = L === "ar" ? "برافو! الجولة اللي بعدها" : "Nice! Next round"; setTimeout(nextRound, 900); } }
      });
      pads.appendChild(b); return b;
    });
    function flash(k) { var b = P[k]; b.classList.remove("lit"); void b.offsetWidth; b.classList.add("lit"); }
    function nextRound() { seq = []; for (var i = 0; i < ROUNDS[round]; i++) seq.push(Math.floor(Math.random() * 4)); play(); }
    function play() { busy = true; step = 0; msg.textContent = L === "ar" ? "اتفرج كويس…" : "Watch…"; seq.forEach(function (k, j) { setTimeout(function () { flash(k); knock(350); }, 500 + j * 650); });
      setTimeout(function () { busy = false; msg.textContent = L === "ar" ? "دورك! (" + (round + 1) + "/" + ROUNDS.length + ")" : "Your turn! (" + (round + 1) + "/" + ROUNDS.length + ")"; }, 500 + seq.length * 650); }
    add(after, btn("btn gold", T.toEidiya, function () { go(3); }));
    add(s, el("p", "greet", L === "ar" ? "لعبة العيد: افتكر الترتيب" : "Eid game: remember the order"), pads, msg, startB, after);
  });

  /* 3. the eidiya envelope */
  screen("scroll", function (s) {
    var E = D.eidiya || {}, env = el("div", "env"), bills = el("div", "bills");
    for (var i = 0; i < 5; i++) bills.appendChild(el("div", "bill", T.tag));
    add(env, el("div", "back"), bills, el("div", "front"), el("div", "flap"), el("span", "tag", T.tag));
    env.setAttribute("role", "button"); env.tabIndex = 0; env.setAttribute("aria-label", T.shake);
    var hint = el("p", "hint", T.shake), amount = el("p", "amount"), after = el("div", "fade");
    add(after, amount, el("p", "note", E.note));
    var G = D.gathering || {};
    if (G.text) {
      var g = el("div", "gather"); add(g, el("p", null, G.text));
      if (G.whatsapp) {
        var name = el("input", "field"); name.placeholder = T.name; name.maxLength = 40; name.autocomplete = "name";
        add(g, name, btn("btn", T.reply, function () {
          var who = name.value.trim(); if (!who) { name.classList.remove("shake"); void name.offsetWidth; name.classList.add("shake"); name.focus(); return; }
          var l = el("a"); l.href = "https://wa.me/" + G.whatsapp + "?text=" + encodeURIComponent((G.message || "").replace(/\{name\}/g, who)); l.target = "_blank"; l.rel = "noopener"; document.body.appendChild(l); l.click(); l.remove();
        }));
      }
      after.appendChild(g);
    }
    add(after, el("p", "from", D.from), btn("btn gold", T.again, function () { location.href = location.pathname; }));
    add(s, env, hint, after);
    var taps = 0, opened = false;
    function tap() {
      if (opened) return; taps++; env.classList.remove("wiggle"); void env.offsetWidth; env.classList.add("wiggle"); sfx.rustle();
      if (taps >= 3) {
        opened = true; env.classList.add("open"); hint.style.display = "none"; sfx.coins();
        setTimeout(function () {
          var c = center(env); spray(c[0], c[1] - 40, 26, "coin"); spray(c[0], c[1] - 40, 60); sfx.yay(); after.classList.add("in");
          var goal = E.amount || 0, t0 = performance.now(), dur = reduce ? 1 : 1400;
          (function count(now) { var p = Math.min(1, (now - t0) / dur), v = Math.round(goal * (1 - Math.pow(1 - p, 3))); amount.textContent = num(v) + " " + (E.currency || ""); if (p < 1) requestAnimationFrame(count); })(t0);
        }, reduce ? 50 : 700);
      }
    }
    env.addEventListener("click", tap);
    env.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(); } });
  });

  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
