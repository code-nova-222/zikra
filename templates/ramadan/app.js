/* Ramadan. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { light: "المس الفانوس عشان تنوّره", toMaghrib: "استنى المغرب 🌅", fire: "المس المدفع", toInvite: "وكمان..", d: "يوم", h: "ساعة", m: "دقيقة",
      map: "افتح الخريطة", name: "اسمك", reply: "رد علينا على واتساب", again: "من الأول", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت" },
    en: { light: "Tap the lantern to light it", toMaghrib: "Wait for maghrib 🌅", fire: "Tap the cannon", toInvite: "And one more thing..", d: "Days", h: "Hours", m: "Min",
      map: "Open in Maps", name: "Your name", reply: "Reply on WhatsApp", again: "Start over", soundOn: "Sound on", soundOff: "Mute" }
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
    [[1, .1, 2.4], [2.76, .03, 1.3], [5.4, .015, .7]].forEach(function (p) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * p[0]; env(g, t, p[1] * (vol || 1), .006, p[2]); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + p[2] + .1); });
  }
  function noiseBuf(c) { if (!S.nb) { S.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); var x = S.nb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } return S.nb; }
  var sfx = {
    strike: function () {        // a match catching
      var c = ac(); if (!c) return; var t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = noiseBuf(c); f.type = "bandpass"; f.frequency.setValueAtTime(2500, t); f.frequency.exponentialRampToValueAtTime(900, t + .4); f.Q.value = .8;
      env(g, t, .14, .02, .45); s.connect(f); f.connect(g); g.connect(S.master); s.start(t); s.stop(t + .6);
    },
    boom: function () {          // the iftar cannon
      var c = ac(); if (!c) return; var t = c.currentTime;
      var o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(32, t + 1.2); env(g, t, .7, .005, 1.4); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + 1.6);
      var s = c.createBufferSource(), f = c.createBiquadFilter(), ng = c.createGain(); s.buffer = noiseBuf(c); f.type = "lowpass"; f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(120, t + 1.5);
      env(ng, t, .6, .004, 1.6); s.connect(f); f.connect(ng); ng.connect(S.master); s.start(t); s.stop(t + 1.8);
    }
  };
  var NOTES = [587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];

  /* ---------- scenery ---------- */
  var MINI = '<svg viewBox="0 0 22 60"><line x1="11" y1="0" x2="11" y2="24" stroke="#C9823A" stroke-width="1"/><path d="M5 30 L11 24 L17 30Z" fill="#C9823A"/>' +
    '<path d="M4 31 H18 L20 40 L18 50 H4 L2 40Z" fill="#2B2F5E" stroke="#C9823A" stroke-width="1"/><path class="lite" d="M5 33 H17 L18.5 40 L17 48 H5 L3.5 40Z" fill="#FFCF7A"/>' +
    '<path d="M6 50 H16 L13 55 H9Z" fill="#C9823A"/></svg>';
  var minis = [];
  (function () {
    var st = document.getElementById("string"), n = 7;
    var rope = document.createElementNS("http://www.w3.org/2000/svg", "svg"); rope.setAttribute("class", "rope"); rope.setAttribute("viewBox", "0 0 100 60"); rope.setAttribute("preserveAspectRatio", "none");
    rope.innerHTML = '<path d="M-2 4 Q50 44 102 4" stroke="#C9823A" stroke-width=".5" fill="none"/>'; st.appendChild(rope);
    for (var i = 0; i < n; i++) {
      var x = 8 + i * (84 / (n - 1)), y = 4 + 40 * (1 - Math.pow((x - 50) / 52, 2)) * .5;
      var m = el("div", "mini"); m.innerHTML = MINI; m.style.left = "calc(" + x + "% - 11px)"; m.style.top = y + "px"; m.style.animationDelay = (-i * .5) + "s"; st.appendChild(m); minis.push(m);
    }
    var street = document.getElementById("street");
    street.innerHTML = '<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice"><g fill="#0A0C22">' +
      '<path d="M0 150 V92 H34 V80 Q50 58 66 80 V92 H92 V70 h6 V40 Q102 24 106 40 V70 h6 V92 H140 V84 Q170 46 200 84 V92 H220 V76 H262 V92 H284 V86 Q300 66 316 86 V92 H336 V64 h4 V30 Q344 12 348 30 V64 h4 V92 H400 V150 Z"/>' +
      '<path d="M164 84 h72 v6 h-72z"/></g>' +
      '<g fill="#F2B65C" opacity=".55"><path d="M44 100 h10 v14 h-10z M70 104 h8 v10 h-8z M150 100 a6 6 0 0 1 12 0 v12 h-12z M178 100 a6 6 0 0 1 12 0 v12 h-12z M232 96 h8 v12 h-8z M296 102 h8 v10 h-8z M360 98 h10 v14 h-10z"/></g></svg>';
  })();
  function lightString(delay) { minis.forEach(function (m, k) { setTimeout(function () { m.classList.add("on"); bell(NOTES[k % NOTES.length] * 2, 0, .25); }, delay + k * (reduce ? 0 : 180)); }); }

  /* ---------- screens ---------- */
  var app = document.getElementById("app"), screens = [], onShow = [], cur = -1;
  function screen(cls, build, show) { var s = el("section", "screen " + (cls || "")); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); }
  function go(i) { if (i === cur || !screens[i]) return; if (cur >= 0) screens[cur].classList.remove("on"); cur = i; screens[i].classList.add("on"); if (onShow[i]) onShow[i](); }

  /* 0. light the fanous */
  screen("", function (s) {
    var f = el("button", "fanous"); f.type = "button"; f.setAttribute("aria-label", T.light);
    f.innerHTML = '<svg viewBox="0 0 140 250"><defs><radialGradient id="glass-lit" cx="50%" cy="60%" r="65%"><stop offset="0" stop-color="#FFF1C2"/><stop offset=".55" stop-color="#FFC266"/><stop offset="1" stop-color="#D97A2B"/></radialGradient>' +
      '<radialGradient id="halo"><stop offset="0" stop-color="#FFC266" stop-opacity=".55"/><stop offset="1" stop-color="#FFC266" stop-opacity="0"/></radialGradient></defs>' +
      '<circle class="halo" cx="70" cy="150" r="120" fill="url(#halo)"/>' +
      '<line x1="70" y1="0" x2="70" y2="26" stroke="#C9823A" stroke-width="2"/><circle cx="70" cy="32" r="7" fill="none" stroke="#C9823A" stroke-width="3"/>' +
      '<path d="M40 64 Q70 30 100 64 Z" fill="#C9823A"/><path d="M34 64 H106 V74 H34Z" fill="#A8672A"/>' +
      '<path class="panes" d="M36 74 H104 L118 140 L104 200 H36 L22 140Z" fill="#2B2F5E"/>' +
      '<g class="flame"><path d="M70 120 C62 132 62 146 70 152 C78 146 78 132 70 120Z" fill="#FFF6D8"/><path d="M70 130 C66 138 66 146 70 150 C74 146 74 138 70 130Z" fill="#FFB347"/></g>' +
      '<g fill="none" stroke="#C9823A" stroke-width="2.4"><path d="M36 74 H104 L118 140 L104 200 H36 L22 140Z"/><path d="M70 74 V200 M22 140 H118 M53 74 L46 140 L53 200 M87 74 L94 140 L87 200"/></g>' +
      '<g fill="none" stroke="#C9823A" stroke-width="1.2" opacity=".8"><path d="M40 92 q15 -12 30 0 q15 -12 30 0 M40 182 q15 12 30 0 q15 12 30 0"/><circle cx="70" cy="108" r="5"/><circle cx="70" cy="172" r="5"/></g>' +
      '<path d="M36 200 H104 L96 214 H44Z" fill="#A8672A"/><path d="M54 214 H86 L78 228 H62Z" fill="#C9823A"/><line x1="70" y1="228" x2="70" y2="242" stroke="#C9823A" stroke-width="3"/></svg>';
    var hint = el("p", "hint", T.light), greet = el("div", "fade");
    add(greet, el("p", "display greet", D.greeting), el("p", "display who", (L === "ar" ? "يا " : "") + D.to), el("p", "muted", D.wish), btn("btn", T.toMaghrib, function () { go(1); }));
    add(s, f, hint, greet);
    var lit = false;
    f.onclick = function () {
      if (lit) return; lit = true; sfx.strike(); f.classList.add("lit"); document.body.classList.add("glow"); hint.style.display = "none";
      bell(NOTES[0], .3, .9); lightString(reduce ? 0 : 700); setTimeout(function () { greet.classList.add("in"); }, reduce ? 50 : 900);
    };
  }, function () { document.body.classList.remove("maghrib"); });

  /* 1. maghrib: fire the iftar cannon */
  screen("", function (s) {
    var cn = el("button", "cannon"); cn.type = "button"; cn.setAttribute("aria-label", T.fire);
    cn.innerHTML = '<svg viewBox="0 0 210 120"><g class="barrel"><path d="M30 46 L176 18 Q186 16 188 26 L190 38 Q191 48 181 50 L40 80 Z" fill="#2E2A3A" stroke="#14121C" stroke-width="2"/>' +
      '<rect x="178" y="14" width="14" height="40" rx="5" fill="#3D384B" stroke="#14121C" stroke-width="2"/><path d="M70 40 L76 70 M110 32 L116 62" stroke="#575069" stroke-width="3"/></g>' +
      '<circle cx="62" cy="88" r="28" fill="#5B3A22" stroke="#14121C" stroke-width="3"/><circle cx="62" cy="88" r="6" fill="#14121C"/>' +
      '<path d="M62 64 V112 M38 88 H86 M45 71 L79 105 M79 71 L45 105" stroke="#3A2414" stroke-width="3"/>' +
      '<path d="M10 118 H160" stroke="#14121C" stroke-width="4" stroke-linecap="round"/></svg>';
    [["-60px", "-40px"], ["-90px", "-10px"], ["-40px", "-70px"]].forEach(function (p) { var pf = el("i", "puff"); pf.style.setProperty("--px", L === "ar" ? p[0].replace("-", "") : p[0]); pf.style.setProperty("--py", p[1]); pf.style[L === "ar" ? "left" : "right"] = "-6px"; cn.appendChild(pf); });
    var flash = el("div", "flash"); document.body.appendChild(flash);
    var intro = el("div"); add(intro, el("p", "display", D.cannonLine), cn, el("p", "hint", T.fire));
    var table = el("div", "fade"), card = el("div", "table"), chips = el("div", "chips");
    (D.table || []).forEach(function (t) { chips.appendChild(el("span", null, t)); });
    add(card, el("p", "display", D.iftarTitle), chips, el("p", "duaa", D.duaa));
    add(table, card, btn("btn", L === "ar" ? "يلا نلعب لحد الفطار 🎮" : "A quick game before iftar 🎮", function () { go(2); }));
    add(s, intro, table);
    var fired = false;
    cn.onclick = function () {
      if (fired) return; fired = true; cn.classList.add("fire"); flash.classList.add("go"); document.body.classList.add("shake"); sfx.boom();
      setTimeout(function () { document.body.classList.remove("shake", "maghrib"); }, 600);
      setTimeout(function () {
        intro.style.display = "none"; table.classList.add("in");
        chips.querySelectorAll("span").forEach(function (c, k) { setTimeout(function () { c.classList.add("in"); }, 200 + k * (reduce ? 0 : 160)); });
        bell(NOTES[2], .2, .6);
      }, reduce ? 100 : 1500);
    };
    s._fired = function () { return fired; };
  }, function () { if (!screens[1]._fired()) document.body.classList.add("maghrib"); document.body.classList.add("glow"); minis.forEach(function (m) { m.classList.add("on"); }); });

  /* 2. a game while we wait for the guests: match the Ramadan pairs */
  screen("", function (s) {
    var P = (D.pairs && D.pairs.length ? D.pairs : ["🏮", "🌙", "🌴", "🥁", "🍲", "🕌"]).slice(0, 6), grid = el("div", "pairs"), open = [], found = 0, moves = 0;
    var info = el("p", "muted"), done = el("div", "fade");
    function knock(f) { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .5, t + .08); env(g, t, .12, .003, .09); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + .15); }
    function setInfo() { info.textContent = (L === "ar" ? "الأزواج: " : "Pairs: ") + found + " / " + P.length; }
    P.concat(P).map(function (v) { return { v: v, r: Math.random() }; }).sort(function (a, b) { return a.r - b.r; }).forEach(function (c) {
      var b = btn("pc", null, function () {
        if (b.classList.contains("up") || open.length === 2) return; b.classList.add("up"); knock(700); open.push(b);
        if (open.length === 2) {
          moves++;
          if (open[0]._v === open[1]._v) { open.forEach(function (x) { x.classList.add("ok"); }); open = []; found++; bell(NOTES[found % NOTES.length], 0, .5); setInfo();
            if (found === P.length) setTimeout(function () { done.classList.add("in"); }, 500); }
          else setTimeout(function () { open.forEach(function (x) { x.classList.remove("up"); }); open = []; knock(300); }, 800);
        }
      });
      b._v = c.v; add(b, el("span", "pf", "؟"), el("span", "pv", c.v)); grid.appendChild(b);
    });
    setInfo();
    add(done, el("p", "display", L === "ar" ? "برافو! لقيتهم كلهم 🌙" : "Well done! You found them all 🌙"), btn("btn", T.toInvite, function () { go(3); }));
    add(s, el("p", "display", L === "ar" ? "طابق الصور على ما الأكل يجهز" : "Match the pairs while iftar gets ready"), info, grid, done);
  });

  /* 3. the iftar invitation */
  var tick = null;
  screen("scroll", function (s) {
    var I = D.invite || {}, card = el("div", "invite");
    var clock = el("div", "clock"), cells = ["d", "h", "m"].map(function (k) { var c = el("div"), b = el("b", null, "-"); add(c, b, el("small", null, T[k])); clock.appendChild(c); return b; });
    add(card, el("p", "display", I.title), el("p", null, I.dateText), clock, el("p", "muted", I.place));
    if (I.map) { var a = el("a", "maplink", T.map); a.href = I.map; a.target = "_blank"; a.rel = "noopener"; card.appendChild(a); }
    var R = D.rsvp || {};
    if (R.whatsapp) {
      var name = el("input", "field"); name.placeholder = T.name; name.maxLength = 40; name.autocomplete = "name";
      var send = btn("btn", T.reply, function () {
        var who = name.value.trim();
        if (!who) { name.classList.remove("shake2"); void name.offsetWidth; name.classList.add("shake2"); name.focus(); return; }
        var l = el("a"); l.href = "https://wa.me/" + R.whatsapp + "?text=" + encodeURIComponent((R.message || "").replace(/\{name\}/g, who)); l.target = "_blank"; l.rel = "noopener";
        document.body.appendChild(l); l.click(); l.remove(); bell(NOTES[4], 0, .7);
      });
      add(card, name, send);
    }
    add(card, el("p", "from", D.from));
    add(s, card, btn("btn ghost", T.again, function () { location.href = location.pathname; }));
    var target = new Date(I.date).getTime();
    s._tick = function () { var left = Math.max(0, target - Date.now()); [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60].forEach(function (v, k) { cells[k].textContent = num(v); }); };
  }, function () { document.body.classList.remove("maghrib"); document.body.classList.add("glow"); minis.forEach(function (m) { m.classList.add("on"); }); var s = screens[2]; s._tick(); clearInterval(tick); tick = setInterval(s._tick, 15000); });

  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); ac(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
