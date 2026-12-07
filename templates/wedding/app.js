/* Wedding invitation. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang === "en" ? "en" : "ar";
  var UI = {
    ar: { tapSeal: "اضغط على الختم لفتح الدعوة", wedding: "دعوة زفاف", next: "تفاصيل الفرح", verseKicker: "وأجمل ما يُقال",
      duaaTitle: "ادعُ للعروسين", amen: "اللهم آمين 🤍", toDay: "التالي", theDay: "موعدنا",
      d: "يوم", h: "ساعة", m: "دقيقة", s: "ثانية", today: "النهارده اليوم الموعود 🤍",
      at: "في", map: "افتح الخريطة", dress: "الزي:", rsvpTitle: "هتشرّفونا؟", rsvpSub: "ردّكم ودعوتكم هيوصلونا على واتساب بضغطة",
      name: "اسمك", guests: "عدد الأفراد", yes: "هحضر بإذن الله", no: "معتذر مش هقدر",
      seeYou: "نشوفكم على خير", sorry: "هنفتقدكم، ودعواتكم وصلت 🤍", calendar: "أضف للتقويم", again: "افتح الدعوة من الأول",
      soundOn: "تشغيل الأصوات", soundOff: "كتم الأصوات" },
    en: { tapSeal: "Tap the seal to open your invitation", wedding: "Wedding invitation", next: "The details", verseKicker: "In His words",
      duaaTitle: "A prayer for the couple", amen: "Ameen 🤍", toDay: "Continue", theDay: "The day",
      d: "Days", h: "Hours", m: "Min", s: "Sec", today: "Today is the day 🤍",
      at: "at", map: "Open in Maps", dress: "Attire:", rsvpTitle: "Will you join us?", rsvpSub: "Your reply and your prayer reach us on WhatsApp",
      name: "Your name", guests: "Guests", yes: "Joyfully accept", no: "Regretfully decline",
      seeYou: "See you there", sorry: "We'll miss you. Your prayer reached us 🤍", calendar: "Add to calendar", again: "Open the invitation again",
      soundOn: "Sound on", soundOff: "Mute" }
  };
  var T = Object.assign({}, UI[L], D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || (D.bride + " & " + D.groom);
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(cls, txt, fn) { var b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; }
  function svg(html, cls) { var s = el("span", cls); s.innerHTML = html; return s; }
  function num(n) { return L === "ar" ? Number(n).toLocaleString("ar-EG", { useGrouping: false }) : String(n); }
  function pad(n) { return (n < 10 ? num(0) : "") + num(n); }
  // eight-pointed star (khatam), drawn in currentColor
  var STAR = '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="9" y="9" width="22" height="22"/><rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)"/><circle cx="20" cy="20" r="3.2" fill="currentColor" stroke="none"/></svg>';
  var ROSETTE = '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width=".8">' +
    [0, 15, 30, 45, 60, 75].map(function (a) { return '<rect x="22" y="22" width="56" height="56" transform="rotate(' + a + ' 50 50)"/>'; }).join("") +
    '<circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="49" stroke-width=".4"/></svg>';
  var LANTERN = '<svg viewBox="0 0 40 120"><defs><radialGradient id="halo"><stop offset="0" stop-color="#FFD98A" stop-opacity=".75"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient></defs>' +
    '<circle class="halo" cx="20" cy="86" r="38"/>' +
    '<line x1="20" y1="0" x2="20" y2="50" stroke="#B8914A" stroke-width="1"/><circle cx="20" cy="53" r="3" fill="none" stroke="#B8914A" stroke-width="1.2"/>' +
    '<path d="M11 64 L20 56 L29 64 Z" fill="#B8914A"/>' +
    '<path d="M10 65 H30 L34 84 L30 104 H10 L6 84 Z" fill="#1F3A32" stroke="#B8914A" stroke-width="1.2"/>' +
    '<path class="light" d="M12 68 H28 L31 84 L28 101 H12 L9 84 Z"/>' +
    '<path d="M20 65 V104 M6 84 H34 M13 65 L10 84 L13 104 M27 65 L30 84 L27 104" stroke="#B8914A" stroke-width=".7" fill="none"/>' +
    '<path d="M12 104 H28 L24 111 H16 Z" fill="#B8914A"/><line x1="20" y1="111" x2="20" y2="118" stroke="#B8914A" stroke-width="1.2"/></svg>';
  var SPEAKER_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  var SPEAKER_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';

  /* ---------- mihrab arch frame, sized to its element ---------- */
  function archD(w, h, i) {
    var W = w - 2 * i, r = .56 * W, rise = Math.sqrt(r * r - (r - W / 2) * (r - W / 2)), base = i + rise;
    return "M" + i + "," + (h - i) + " L" + i + "," + base + " A" + r + "," + r + " 0 0 1 " + (w / 2) + "," + i +
      " A" + r + "," + r + " 0 0 1 " + (w - i) + "," + base + " L" + (w - i) + "," + (h - i) + " Z";
  }
  function arched(box) {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg");
    s.setAttribute("class", "frame"); s.setAttribute("aria-hidden", "true");
    var p = ["fill", "l1", "l2"].map(function (c) { var x = document.createElementNS(ns, "path"); x.setAttribute("class", c); s.appendChild(x); return x; });
    box.insertBefore(s, box.firstChild);
    function draw() {
      var w = box.clientWidth, h = box.clientHeight; if (!w) return;
      s.setAttribute("viewBox", "0 0 " + w + " " + h);
      p[0].setAttribute("d", archD(w, h, 0)); p[1].setAttribute("d", archD(w, h, 8)); p[2].setAttribute("d", archD(w, h, 14));
    }
    draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(box); else addEventListener("resize", draw);
    return draw;
  }

  /* ---------- sound: soft effects on each action, silence in between (no music) ----------
     data.js audio:"file.mp3" adds an optional recorded track (e.g. a nasheed) that loops softly. */
  var S = { ctx: null, on: D.sounds !== false, master: null, file: null };
  function ac() {
    if (D.sounds === false) return null;
    if (!S.ctx) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      S.ctx = new C(); S.master = S.ctx.createGain(); S.master.gain.value = S.on ? 1 : 0; S.master.connect(S.ctx.destination);
    }
    if (S.ctx.state === "suspended") S.ctx.resume();
    return S.ctx;
  }
  var white = null;
  function noise() {
    if (white) return white;
    var c = S.ctx, n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return (white = b);
  }
  function env(g, t, peak, a, dcy) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dcy); }
  function hiss(t, freq, q, peak, a, dcy, sweepTo) {
    var c = S.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noise(); f.type = "bandpass"; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + a + dcy);
    env(g, t, peak, a, dcy); s.connect(f); f.connect(g); g.connect(S.master); s.start(t, Math.random()); s.stop(t + a + dcy + .05);
  }
  var sfx = {
    crack: function () {           // wax seal snapping
      var c = ac(); if (!c) return; var t = c.currentTime;
      hiss(t, 2200, .9, .45, .003, .1); hiss(t + .05, 1500, 1.2, .3, .003, .08);
      var o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(55, t + .16);
      env(g, t, .3, .005, .18); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + .3);
    },
    paper: function (delay) {      // card sliding out of the envelope
      var c = ac(); if (!c) return; var t = c.currentTime + (delay || 0);
      hiss(t, 700, .6, .08, .2, .8, 2600);
    },
    chime: function (freq, delay, vol) {   // soft bell
      var c = ac(); if (!c) return; var t = c.currentTime + (delay || 0);
      [[1, .14, 3], [2.76, .04, 1.6], [5.4, .02, .9]].forEach(function (p) {
        var o = c.createOscillator(), g = c.createGain(); o.frequency.value = freq * p[0];
        env(g, t, p[1] * (vol || 1), .008, p[2]); o.connect(g); g.connect(S.master); o.start(t); o.stop(t + p[2] + .1);
      });
    }
  };
  var NOTES = [523.25, 659.25, 783.99, 1046.5];
  var sb = null;
  if (D.sounds !== false) {
    sb = btn("sound", null, function () {
      S.on = !S.on; ac();
      if (S.master) S.master.gain.setTargetAtTime(S.on ? 1 : 0, S.ctx.currentTime, .1);
      if (S.file) S.file.volume = S.on ? .5 : 0;
      paintSound();
    });
    sb.hidden = true; document.body.appendChild(sb);
  }
  function paintSound() { if (!sb) return; sb.innerHTML = S.on ? SPEAKER_ON : SPEAKER_OFF; sb.setAttribute("aria-label", S.on ? T.soundOff : T.soundOn); }
  function startSound() {
    if (!sb) return; sb.hidden = false; paintSound(); ac();
    if (D.audio && !S.file) { S.file = new Audio(D.audio); S.file.loop = true; S.file.volume = S.on ? .5 : 0; var p = S.file.play(); if (p && p.catch) p.catch(function () {}); }
  }

  /* ---------- screens ---------- */
  var app = document.getElementById("app");
  var screens = [], cur = -1, onShow = [];
  function screen(cls, build, show) { var s = el("section", "screen " + (cls || "")); app.appendChild(s); build(s); screens.push(s); onShow.push(show || null); return s; }
  function go(i) {
    if (i === cur || !screens[i]) return;
    if (cur >= 0) screens[cur].classList.remove("on");
    cur = i; screens[i].classList.add("on"); screens[i].scrollTop = 0;
    if (onShow[i]) onShow[i]();
  }

  /* ---------- ambient gold stars ---------- */
  if (!reduce) {
    var dust = document.getElementById("dust");
    for (var p = 0; p < 10; p++) {
      var m = svg(STAR, "mote"), sz = 8 + Math.random() * 10;
      m.style.left = (Math.random() * 100) + "%"; m.style.width = m.style.height = sz + "px";
      m.style.animationDuration = (16 + Math.random() * 14) + "s"; m.style.animationDelay = (-Math.random() * 30) + "s";
      dust.appendChild(m);
    }
  }

  /* ---------- rice, petals and gold stars toss ---------- */
  var cv = document.getElementById("burst"), cx = cv.getContext("2d"), bits = [], running = false;
  function fit() { cv.width = innerWidth; cv.height = innerHeight; }
  fit(); addEventListener("resize", fit);
  function toss() {
    if (reduce) return;
    var cols = ["#F3D3D0", "#E7B7B2", "#F6EBD5", "#D9B86C", "#B8914A"];
    for (var i = 0; i < 130; i++) {
      var rice = i % 3 === 0;
      bits.push({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight + 10, vx: (Math.random() - .5) * 11, vy: -(11 + Math.random() * 9),
        r: rice ? 2.2 : 4 + Math.random() * 4, rice: rice, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: rice ? "#FFFDF6" : cols[i % cols.length] });
    }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) {
      b.vy += .28; b.vx *= .985; if (b.vy > 2.4 && !b.rice) { b.vy = 2.4; b.x += Math.sin(b.a) * 1.2; }
      b.x += b.vx; b.y += b.vy; b.a += b.va;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a); cx.fillStyle = b.c;
      cx.beginPath(); cx.ellipse(0, 0, b.r, b.rice ? b.r * 2.2 : b.r * .65, 0, 0, 7); cx.fill(); cx.restore();
    });
    bits = bits.filter(function (b) { return b.y < innerHeight + 40; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- 0. sealed envelope ---------- */
  screen("", function (s) {
    var env = el("div", "env");
    var card = el("div", "env-card");
    add(card, el("span", "mini foil", D.bride + " & " + D.groom), el("small", null, D.dateText));
    var seal = btn("seal", null, open); seal.setAttribute("aria-label", T.tapSeal);
    ["a", "b"].forEach(function (k) { var h = el("span", "seal-half " + k); h.innerHTML = STAR; add(h, el("b", null, D.initials || "")); seal.appendChild(h); });
    add(env, el("div", "env-back"), card, el("div", "env-front"), el("div", "env-flap"), seal);
    var hint = el("p", "env-hint", T.tapSeal);
    add(s, el("p", "bism", D.bismillah), el("p", "kicker", T.wedding), el("h1", "h", D.bride + " & " + D.groom), env, hint);
    var opened = false;
    function open() {
      if (opened) return; opened = true;
      startSound(); sfx.crack(); sfx.paper(1.1);
      env.classList.add("open"); hint.style.visibility = "hidden";
      setTimeout(function () { env.classList.add("gone"); sfx.chime(NOTES[0], .2, .7); go(1); }, reduce ? 600 : 2700);
    }
  });

  /* ---------- 1. invitation card (mihrab arch) ---------- */
  var redraw = [];
  screen("", function (s) {
    var c = el("div", "arched invite"), inner = el("div", "inner reveal");
    var names = el("h2", "names foil");
    add(names, document.createTextNode(D.bride), el("span", "amp", "&"), document.createTextNode(D.groom));
    var rule = el("div", "rule"); rule.innerHTML = STAR;
    add(inner, el("p", "bism", D.bismillah), D.hosts ? el("p", "hosts", D.hosts) : null, el("p", "lead", D.invite), names, rule,
      el("p", "when", D.dateText), el("p", "soft", (D.timeText || "") + (D.venue ? " · " + D.venue.name : "")));
    add(c, inner, svg(STAR, "corner-star s1"), svg(STAR, "corner-star s2"));
    add(s, c, btn("cta", T.next + (L === "ar" ? " ←" : " →"), function () { go(2); }));
    redraw.push(arched(c));
  }, function () { redraw.forEach(function (f) { f(); }); });

  /* ---------- 2. verse + duaa ---------- */
  var chosen = "";
  screen("scroll", function (s) {
    var lan = el("div", "lanterns");
    var lamps = [0, 1, 2].map(function (k) { var l = svg(LANTERN, "lantern"); l.style.marginTop = [0, -18, 6][k] + "px"; lan.appendChild(l); return l; });
    var c = el("div", "arched verse-card"), inner = el("div", "inner");
    var verse = el("p", "verse"), words = (D.verse || "").split(/\s+/).filter(Boolean).map(function (w) { var sp = el("span", null, w); verse.appendChild(sp); return sp; });
    var ref = el("p", "ref", D.verseRef ? "﴿ " + D.verseRef + " ﴾" : "");
    add(inner, el("p", "kicker", T.verseKicker), verse, ref); c.appendChild(inner);
    var du = el("div", "duaa"), opts = el("div", "opts"), amen = el("p", "amen");
    (D.duaas || []).forEach(function (txt) {
      var b = btn("opt", txt, function () {
        opts.querySelectorAll(".opt").forEach(function (o) { o.classList.toggle("sel", o === b); });
        var first = !chosen; chosen = txt; amen.textContent = T.amen;
        lamps.forEach(function (l, k) {
          setTimeout(function () { l.classList.add("lit"); }, first ? k * 350 : 0);
          if (first) sfx.chime(NOTES[k + 1], k * .35, .7);
        });
      });
      opts.appendChild(b);
    });
    add(du, el("h3", "h", T.duaaTitle), opts, amen, btn("cta solid", T.toDay, function () { go(3); }));
    add(s, lan, c, du);
    redraw.push(arched(c));
    s._play = function () {
      if (s._played) return; s._played = true;
      var step = reduce ? 0 : 170;
      words.forEach(function (w, k) { setTimeout(function () { w.classList.add("in"); }, 500 + k * step); });
      var end = 500 + words.length * step + 400;
      setTimeout(function () { ref.classList.add("in"); }, end);
      setTimeout(function () { du.classList.add("in"); }, end + 500);
    };
  }, function () { redraw.forEach(function (f) { f(); }); screens[2]._play(); });

  /* ---------- 3. the day + rsvp ---------- */
  var tick = null, replied = "yes";
  screen("scroll", function (s) {
    var top = el("div", "reveal");
    var clock = el("div", "clock");
    var cells = ["d", "h", "m", "s"].map(function (k) { var c = el("div"), b = el("b", null, "--"); add(c, b, el("small", null, T[k])); clock.appendChild(c); return b; });
    var place = null;
    if (D.venue) {
      place = el("div", "place");
      add(place, el("p", "soft", T.at), el("h3", "h", D.venue.name), el("p", "soft", D.venue.address));
      if (D.venue.map) { var a = el("a", "cta small", T.map); a.href = D.venue.map; a.target = "_blank"; a.rel = "noopener"; place.appendChild(a); }
    }
    var dress = null;
    if (D.dress) { dress = el("p", "dress"); add(dress, el("b", null, T.dress + " "), document.createTextNode(D.dress)); }
    add(top, el("p", "kicker", T.theDay), el("h2", "h", D.dateText), el("p", "soft", D.timeText), clock, place, dress);

    var name = el("input", "field"); name.placeholder = T.name; name.autocomplete = "name"; name.maxLength = 40;
    var n = 1, max = (D.rsvp && D.rsvp.max) || 6;
    var out = el("output"), minus = btn(null, "−", function () { set(n - 1); }), plus = btn(null, "+", function () { set(n + 1); });
    minus.setAttribute("aria-label", "-"); plus.setAttribute("aria-label", "+");
    function set(v) { n = Math.max(1, Math.min(max, v)); out.innerHTML = ""; add(out, el("b", null, num(n)), document.createTextNode(T.guests)); minus.disabled = n <= 1; plus.disabled = n >= max; }
    set(1);
    var stepper = el("div", "stepper"); add(stepper, minus, out, plus);
    add(s, top, el("div", "sep"), el("h2", "h", T.rsvpTitle), el("p", "soft", T.rsvpSub), name, stepper,
      btn("cta solid", T.yes, function () { send(true); }), btn("link", T.no, function () { send(false); }));
    function send(ok) {
      var who = name.value.trim();
      if (!who) { name.classList.remove("shake"); void name.offsetWidth; name.classList.add("shake"); name.focus(); return; }
      var r = D.rsvp || {}, msg = (ok ? r.yesMessage : r.noMessage) || "";
      msg = msg.replace(/\{name\}/g, who).replace(/\{n\}/g, n).replace(/\{duaa\}/g, chosen || (D.duaas && D.duaas[0]) || "");
      if (r.whatsapp) {
        var a = el("a"); a.href = "https://wa.me/" + r.whatsapp + "?text=" + encodeURIComponent(msg); a.target = "_blank"; a.rel = "noopener";
        document.body.appendChild(a); a.click(); a.remove();
      }
      replied = ok ? "yes" : "no";
      setTimeout(function () { go(4); }, 250);
    }
    var target = new Date(D.date).getTime();
    s._tick = function () {
      var left = Math.max(0, target - Date.now());
      if (!left) { clock.replaceWith(el("p", "h foil", T.today)); clearInterval(tick); return; }
      var v = [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60, Math.floor(left / 1e3) % 60];
      cells.forEach(function (c, k) { c.textContent = k ? pad(v[k]) : num(v[k]); });
    };
  }, function () { var s = screens[3]; s._tick(); clearInterval(tick); tick = setInterval(s._tick, 1000); });

  /* ---------- 4. blessing ---------- */
  screen("", function (s) {
    var w = el("div", "reveal");
    var mono = el("div", "mono"); mono.innerHTML = ROSETTE; add(mono, el("span", "foil", D.initials || ""));
    var title = el("h2", "h", T.seeYou);
    var rule = el("div", "rule"); rule.innerHTML = STAR;
    add(w, mono, title, el("p", "blessing", D.closing), rule, el("p", "when", D.dateText), el("p", "soft", (D.timeText || "") + (D.venue ? " · " + D.venue.name : "")));
    add(s, w, btn("cta", T.calendar, ics), btn("link", T.again, function () { location.href = location.pathname; }));
    s._title = title;
  }, function () {
    var s = screens[4], yes = replied === "yes";
    s._title.textContent = yes ? T.seeYou : T.sorry;
    if (yes) { toss(); NOTES.forEach(function (f, k) { sfx.chime(f, k * .18, .6); }); }
  });

  /* ---------- add to calendar (.ics) ---------- */
  function ics() {
    var st = new Date(D.date), en = new Date(st.getTime() + (D.durationHours || 4) * 36e5);
    function f(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    var t = (D.title || (D.bride + " & " + D.groom)).replace(/[,;]/g, " ");
    var loc = D.venue ? (D.venue.name + " - " + D.venue.address).replace(/[,;]/g, " ") : "";
    var body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Zikra//Wedding//EN", "BEGIN:VEVENT", "UID:" + Date.now() + "@zikra",
      "DTSTAMP:" + f(new Date()), "DTSTART:" + f(st), "DTEND:" + f(en), "SUMMARY:" + t, "LOCATION:" + loc, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    var a = el("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = "wedding.ics";
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- start (?s=N jumps to a moment while editing; sound starts on the first tap) ---------- */
  var q = parseInt(new URLSearchParams(location.search).get("s"), 10);
  if (q > 0 && q < screens.length) addEventListener("pointerdown", function once() { removeEventListener("pointerdown", once); startSound(); });
  go(q >= 0 && q < screens.length ? q : 0);
})();
