/* Zikra journey engine. Do not edit per customer: edit data.js instead. */
(function () {
  "use strict";
  var D = window.EVENT, L = D.lang || "ar";
  var UI = {
    ar: { next:"التالي", check:"تأكد", reset:"من الأول", hint:"تلميح", moves:"حركات", pairs:"أزواج", step:"الخطوة", of:"من",
      wrong:"مش دي، جرّب تاني", right:"برافو!", placeholder:"اكتب هنا", again:"العب من الأول", scratch:"اكشط بصباعك",
      more:"الذكرى اللي بعدها", send:"ابعت ردّك على واتساب", name:"اسمك", guests:"عدد الأفراد",
      d:"يوم", h:"ساعة", m:"دقيقة", s:"ثانية", rsvpMsg:"تأكيد حضور: {name} - عدد الأفراد: {n}", tapTimes:"المس", noRetry:"فكّر تاني 😉", mute:"الموسيقى" },
    en: { next:"Next", check:"Check", reset:"Reset", hint:"Hint", moves:"Moves", pairs:"Pairs", step:"Step", of:"of",
      wrong:"Not quite, try again", right:"Nice!", placeholder:"Type here", again:"Play again", scratch:"Scratch with your finger",
      more:"Next memory", send:"Reply on WhatsApp", name:"Your name", guests:"Guests",
      d:"Days", h:"Hours", m:"Min", s:"Sec", rsvpMsg:"RSVP: {name} - guests: {n}", tapTimes:"Tap", noRetry:"Think again 😉", mute:"Music" }
  };
  var T = Object.assign({}, UI[L] || UI.ar, D.ui || {});
  var root = document.documentElement;
  root.lang = L; root.dir = D.dir || (L === "ar" ? "rtl" : "ltr");
  document.title = D.title || "";

  /* ---------- helpers ---------- */
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function restart(n, cls) { n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function cssvar(n) { return getComputedStyle(root).getPropertyValue(n).trim(); }
  function norm(s) {
    return String(s).trim().toLowerCase()
      .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
      .replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ");
  }
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- confetti ---------- */
  var cv = el("canvas", "confetti"), cx = cv.getContext("2d"), bits = [], running = false;
  document.body.appendChild(cv);
  function fit() { cv.width = innerWidth; cv.height = innerHeight; }
  fit(); addEventListener("resize", fit);
  function confetti(n) {
    if (reduce) return;
    var cols = [cssvar("--accent"), cssvar("--accent2"), "#ffffff", "#FFD9A0"];
    for (var i = 0; i < (n || 130); i++) bits.push({ x: innerWidth / 2, y: innerHeight * 0.55, vx: (Math.random() - 0.5) * 15, vy: -Math.random() * 15 - 4, r: 3 + Math.random() * 5, c: cols[i % cols.length], a: Math.random() * 6 });
    if (!running) loop();
  }
  function loop() {
    running = true; cx.clearRect(0, 0, cv.width, cv.height);
    bits.forEach(function (b) { b.vy += 0.3; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.a += 0.2; cx.fillStyle = b.c; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a); cx.fillRect(-b.r, -b.r / 2, b.r * 2, b.r); cx.restore(); });
    bits = bits.filter(function (b) { return b.y < innerHeight + 30; });
    if (bits.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- shell ---------- */
  var app = document.getElementById("app");
  var bg = document.getElementById("bg");
  if (!reduce) for (var k = 0; k < 16; k++) {
    var sp = el("span", "spark", "✦");
    sp.style.left = Math.random() * 100 + "%"; sp.style.top = Math.random() * 100 + "%";
    sp.style.fontSize = 10 + Math.random() * 16 + "px";
    sp.style.animationDelay = -Math.random() * 12 + "s"; sp.style.animationDuration = 8 + Math.random() * 10 + "s";
    bg.appendChild(sp);
  }
  var bar = el("div", "bar"), dots = [];
  D.stages.forEach(function () { var d = el("i"); bar.appendChild(d); dots.push(d); });
  var host = el("main", "host");
  add(app, bar, host);

  if (D.music) {
    var audio = new Audio(D.music); audio.loop = true; audio.volume = 0.5;
    var mb = el("button", "music", "♪"); mb.type = "button"; mb.setAttribute("aria-label", T.mute);
    mb.onclick = function () {
      if (audio.paused) { var p = audio.play(); if (p && p.catch) p.catch(function () {}); mb.classList.add("on"); }
      else { audio.pause(); mb.classList.remove("on"); }
    };
    app.appendChild(mb);
  }

  var leave = [];
  function show(i) {
    leave.forEach(function (f) { f(); }); leave = [];
    dots.forEach(function (d, k) { d.className = k < i ? "done" : k === i ? "on" : ""; });
    host.innerHTML = "";
    var st = D.stages[i], card = el("section", "card enter"), last = i === D.stages.length - 1;
    card.appendChild(el("p", "meta", T.step + " " + (i + 1) + " " + T.of + " " + D.stages.length));
    var body = el("div", "body"), foot = el("div", "foot");
    var nb = el("button", "btn next", st.next || T.next); nb.type = "button"; nb.onclick = function () { show(i + 1); };
    if (!last) foot.appendChild(nb);
    add(card, body, foot);
    var ctx = { body: body, done: function () { foot.classList.add("show"); }, onLeave: function (f) { leave.push(f); }, restart: function () { show(0); } };
    host.appendChild(card);
    (R[st.type] || function (s, c) { c.done(); })(st, ctx);
    window.scrollTo(0, 0);
  }

  function title(c, text, sub) { add(c.body, el("h2", "q", text)); if (sub) add(c.body, el("p", "sub", sub)); }
  function fbox() { return el("p", "fb"); }
  function say(fb, txt, good) { fb.textContent = txt; fb.className = "fb " + (good ? "good" : "bad"); restart(fb, "pop"); }

  /* ---------- stage types ---------- */
  var R = {};

  R.intro = function (s, c) {
    add(c.body, el("div", "hero-emoji", s.emoji || "✨"), el("h1", "title", s.title), s.text ? el("p", "sub", s.text) : null);
    c.done();
  };

  R.quiz = function (s, c) {
    title(c, s.q);
    var list = el("div", "opts"), fb = fbox();
    s.options.forEach(function (o, k) {
      var b = el("button", "opt", o); b.type = "button";
      b.onclick = function () {
        if (s.correct == null || k === s.correct) { b.classList.add("ok"); list.classList.add("lock"); say(fb, s.right || T.right, true); confetti(50); c.done(); }
        else { b.classList.add("bad"); b.disabled = true; restart(b, "shake"); say(fb, s.wrong || T.wrong, false); }
      };
      list.appendChild(b);
    });
    add(c.body, list, fb);
  };

  R.tap = function (s, c) {
    var n = 0, N = s.count || 3;
    title(c, s.q);
    var b = el("button", "bigtap", s.emoji || "🌙"), cnt = el("p", "count", "0 / " + N), fb = fbox();
    b.type = "button"; b.setAttribute("aria-label", T.tapTimes);
    b.onclick = function () {
      if (n >= N) return; n++; cnt.textContent = n + " / " + N; restart(b, "pop");
      if (n >= N) { say(fb, s.msg || T.right, true); confetti(); c.done(); }
    };
    add(c.body, b, cnt, fb);
  };

  R.memory = function (s, c) {
    var em = s.emojis, deck = shuffle(em.concat(em)), first = null, lock = false, moves = 0, pairs = 0;
    title(c, s.q);
    var stats = el("p", "stats"), grid = el("div", "grid");
    function upd() { stats.textContent = T.moves + ": " + moves + "   ·   " + T.pairs + ": " + pairs + " / " + em.length; }
    upd();
    deck.forEach(function (e) {
      var b = el("button", "mem"); b.type = "button"; b.dataset.e = e;
      add(b, el("span", "back", "✦"), el("span", "face", e));
      b.onclick = function () {
        if (lock || b.classList.contains("up") || b.classList.contains("match")) return;
        b.classList.add("up");
        if (!first) { first = b; return; }
        moves++;
        if (first.dataset.e === e) {
          first.classList.add("match"); b.classList.add("match"); first = null; pairs++; upd();
          if (pairs === em.length) { confetti(); c.done(); }
        } else {
          lock = true; var a = first; first = null; upd();
          var t = setTimeout(function () { a.classList.remove("up"); b.classList.remove("up"); lock = false; }, 800);
          c.onLeave(function () { clearTimeout(t); });
        }
      };
      grid.appendChild(b);
    });
    add(c.body, stats, grid);
  };

  R.code = function (s, c) {
    title(c, s.q);
    var lock = el("div", "lock-ico", "🔒"), inp = el("input", "inp"), go = el("button", "btn", T.check), fb = fbox();
    inp.placeholder = T.placeholder; inp.setAttribute("autocomplete", "off"); inp.setAttribute("enterkeyhint", "done");
    go.type = "button";
    var answers = [].concat(s.answer).map(norm), hintEl = null;
    function tryIt() {
      if (answers.indexOf(norm(inp.value)) > -1) { lock.textContent = "🔓"; restart(lock, "pop"); inp.disabled = true; go.disabled = true; say(fb, s.msg || T.right, true); confetti(60); c.done(); }
      else { restart(inp, "shake"); say(fb, s.wrong || T.wrong, false); }
    }
    go.onclick = tryIt; inp.onkeydown = function (e) { if (e.key === "Enter") tryIt(); };
    add(c.body, lock, inp, go);
    if (s.hint) {
      var hb = el("button", "btn ghost small", T.hint); hb.type = "button";
      hb.onclick = function () { if (!hintEl) { hintEl = el("p", "hintline", "💡 " + s.hint); c.body.insertBefore(hintEl, fb); hb.remove(); } };
      add(c.body, hb);
    }
    add(c.body, fb);
  };

  R.words = function (s, c) {
    var target = s.words, bank = shuffle(target.map(function (w) { return { w: w }; })), ans = [];
    title(c, s.q);
    var line = el("div", "line"), pool = el("div", "pool"), fb = fbox(), row = el("div", "row");
    var ok = el("button", "btn", T.check), rs = el("button", "btn ghost", T.reset);
    ok.type = rs.type = "button";
    function draw() {
      line.innerHTML = ""; pool.innerHTML = "";
      ans.forEach(function (t, p) { var b = el("button", "chip in", t.w); b.type = "button"; b.onclick = function () { ans.splice(p, 1); bank.push(t); draw(); }; line.appendChild(b); });
      bank.forEach(function (t) { var b = el("button", "chip", t.w); b.type = "button"; b.onclick = function () { bank.splice(bank.indexOf(t), 1); ans.push(t); draw(); }; pool.appendChild(b); });
    }
    ok.onclick = function () {
      if (ans.length === target.length && ans.every(function (t, p) { return t.w === target[p]; })) { say(fb, s.msg || T.right, true); confetti(); ok.disabled = rs.disabled = true; c.done(); }
      else { restart(line, "shake"); say(fb, s.wrong || T.wrong, false); }
    };
    rs.onclick = function () { bank = bank.concat(ans); ans = []; draw(); };
    draw(); add(row, ok, rs); add(c.body, line, pool, row, fb);
  };

  R.scratch = function (s, c) {
    title(c, s.q);
    var box = el("div", "scratch"), msg = el("div", "reveal", s.text), canvas = el("canvas");
    add(box, msg, canvas); add(c.body, box, el("p", "sub small", T.scratch));
    requestAnimationFrame(function () {
      var w = box.clientWidth, h = box.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = w * dpr; canvas.height = h * dpr;
      var x = canvas.getContext("2d"); x.scale(dpr, dpr);
      var g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, cssvar("--accent")); g.addColorStop(1, cssvar("--accent2"));
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = "rgba(20,10,8,.35)"; x.font = "700 20px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("✦  ✦  ✦", w / 2, h / 2);
      var down = false, cnt = 0, finished = false, last = null;
      x.lineWidth = 48; x.lineCap = "round"; x.lineJoin = "round";
      function pt(e) {
        var r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
        x.globalCompositeOperation = "destination-out"; x.beginPath();
        x.moveTo(last ? last[0] : px, last ? last[1] : py); x.lineTo(px, py); x.stroke(); last = [px, py];
        if (++cnt % 6 === 0 && !finished) {
          var d = x.getImageData(0, 0, canvas.width, canvas.height).data, clear = 0, tot = 0;
          for (var i = 3; i < d.length; i += 160) { tot++; if (d[i] === 0) clear++; }
          if (clear / tot > 0.5) { finished = true; canvas.classList.add("gone"); confetti(); c.done(); }
        }
      }
      canvas.addEventListener("pointerdown", function (e) { down = true; canvas.setPointerCapture(e.pointerId); pt(e); });
      canvas.addEventListener("pointermove", function (e) { if (down) pt(e); });
      canvas.addEventListener("pointerup", function () { down = false; last = null; });
    });
  };

  R.choice = function (s, c) {
    title(c, s.q);
    var zone = el("div", "zone"), yes = el("button", "btn", s.yes), no = el("button", "btn ghost", s.no), fb = fbox(), tries = 0, max = s.dodges || 4, won = false;
    yes.type = no.type = "button";
    function win() { if (won) return; won = true; say(fb, s.yesMsg || T.right, true); confetti(); yes.disabled = no.disabled = true; c.done(); }
    function dodge() {
      if (won) return;
      if (tries >= max) { no.textContent = s.yes; no.className = "btn"; no.style.transform = "none"; no.onclick = win; return; }
      tries++;
      var w = zone.clientWidth, dx = (Math.random() - 0.5) * (w - 140), dy = (Math.random() - 0.5) * 70;
      no.style.transform = "translate(" + dx + "px," + dy + "px)";
    }
    no.addEventListener("pointerdown", function (e) { if (tries < max) { e.preventDefault(); dodge(); } });
    no.addEventListener("mouseenter", dodge);
    no.onclick = function () { say(fb, s.noMsg || T.noRetry, false); dodge(); };
    yes.onclick = win;
    add(zone, yes, no); add(c.body, zone, fb);
  };

  R.photos = function (s, c) {
    title(c, s.title);
    var row = el("div", "strip");
    s.items.forEach(function (p, i) {
      var f = el("figure", "shot"), im = el("div", "ph g" + (i % 4));
      if (p.src) im.style.backgroundImage = "url('" + p.src + "')"; else im.textContent = p.emoji || "📸";
      add(f, im, el("figcaption", "", p.cap || "")); row.appendChild(f);
    });
    add(c.body, row); c.done();
  };

  R.timeline = function (s, c) {
    title(c, s.title);
    var list = el("div", "tl"), i = 0, btn = el("button", "btn ghost", T.more); btn.type = "button";
    function one() {
      var it = s.items[i++], d = el("div", "ev"); add(d, el("b", "", it.t), el("p", "", it.x)); list.appendChild(d);
      if (i >= s.items.length) { btn.remove(); c.done(); }
    }
    btn.onclick = one; add(c.body, list, btn); one();
  };

  R.letter = function (s, c) {
    title(c, s.title);
    var p = el("p", "letter"), chars = Array.from(s.text), i = 0, ended = false, t;
    add(c.body, p);
    if (s.sign) { var sg = el("p", "sign", s.sign); sg.style.opacity = 0; c.body.appendChild(sg); }
    function end() { if (ended) return; ended = true; clearInterval(t); p.textContent = s.text; p.classList.add("full"); if (sg) sg.style.opacity = 1; c.done(); }
    if (reduce) end(); else {
      t = setInterval(function () { i++; p.textContent = chars.slice(0, i).join(""); if (i >= chars.length) end(); }, s.speed || 45);
      c.onLeave(function () { clearInterval(t); });
      p.onclick = end;
    }
  };

  R.countdown = function (s, c) {
    title(c, s.title, s.text);
    var wrap = el("div", "count-row"), vals = {};
    ["d", "h", "m", "s"].forEach(function (k) { var b = el("div", "cd"), n = el("b", "", "0"); vals[k] = n; add(b, n, el("span", "", T[k])); wrap.appendChild(b); });
    function tick() {
      var ms = Math.max(0, new Date(s.date) - new Date()), x = Math.floor(ms / 1000);
      vals.d.textContent = Math.floor(x / 86400); vals.h.textContent = Math.floor(x % 86400 / 3600); vals.m.textContent = Math.floor(x % 3600 / 60); vals.s.textContent = x % 60;
    }
    tick(); var t = setInterval(tick, 1000); c.onLeave(function () { clearInterval(t); });
    add(c.body, wrap); c.done();
  };

  R.rsvp = function (s, c) {
    title(c, s.title, s.text);
    var nm = el("input", "inp"), gs = el("input", "inp"), go = el("button", "btn", s.button || T.send), fb = fbox();
    nm.placeholder = T.name; nm.setAttribute("autocomplete", "name");
    gs.type = "number"; gs.min = 1; gs.max = 10; gs.value = 1; gs.setAttribute("aria-label", T.guests);
    go.type = "button";
    go.onclick = function () {
      if (!nm.value.trim()) { restart(nm, "shake"); return; }
      var msg = (s.message || T.rsvpMsg).replace("{name}", nm.value.trim()).replace("{n}", gs.value);
      window.open("https://wa.me/" + s.whatsapp + "?text=" + encodeURIComponent(msg), "_blank");
      say(fb, s.thanks || T.right, true); confetti(); c.done();
    };
    add(c.body, nm, gs, go, fb);
  };

  R.wishes = function (s, c) {
    title(c, s.title);
    var list = el("div", "wishes");
    s.items.forEach(function (w) { var q = el("blockquote", "wish"); add(q, el("p", "", w.text), el("cite", "", w.from)); list.appendChild(q); });
    add(c.body, list); c.done();
  };

  R.envelopes = function (s, c) {
    title(c, s.title, s.sub);
    var grid = el("div", "env-grid"), box = el("div", "env-open"), opened = 0, N = s.items.length;
    s.items.forEach(function (it) {
      var b = el("button", "env"), ico = el("span", "env-ico", "✉️");
      b.type = "button"; add(b, ico, el("span", "env-lbl", it.label));
      b.onclick = function () {
        if (!b.classList.contains("read")) { b.classList.add("read"); ico.textContent = "💌"; opened++; }
        box.textContent = it.text; box.classList.add("show"); restart(box, "pop");
        if (opened >= N) { confetti(60); c.done(); }
      };
      grid.appendChild(b);
    });
    add(c.body, grid, box);
  };

  R.candle = function (s, c) {
    title(c, s.q);
    var cake = el("button", "cake"); cake.type = "button"; cake.setAttribute("aria-label", "cake");
    add(cake, el("span", "flame"), el("span", "wick"), el("span", "tier t1"), el("span", "tier t2"));
    var fb = fbox();
    cake.onclick = function () { if (cake.classList.contains("out")) return; cake.classList.add("out"); say(fb, s.msg || T.right, true); confetti(); c.done(); };
    add(c.body, cake, fb);
  };

  R.gift = function (s, c) {
    title(c, s.title, s.hint);
    var g = el("button", "gift", "🎁"), box = el("div", "revealbox");
    g.type = "button"; g.setAttribute("aria-label", "gift");
    g.onclick = function () {
      g.remove(); confetti(200); setTimeout(function () { confetti(120); }, 500);
      add(box, el("h3", "", s.revealTitle), el("p", "", s.reveal));
      var rp = el("button", "btn ghost", s.replay || T.again); rp.type = "button"; rp.onclick = function () { c.restart(); };
      add(box, rp); box.classList.add("show");
    };
    add(c.body, g, box);
  };

  var qs = new URLSearchParams(location.search), start = parseInt(qs.get("s"), 10);
  show(isNaN(start) ? 0 : Math.max(0, Math.min(D.stages.length - 1, start)));
  if (!isNaN(start)) { var f = document.querySelector(".foot"); if (f) f.classList.add("show"); }
})();
