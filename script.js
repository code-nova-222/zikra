(function () {
  var C = window.ZIKRA;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Arabic is the page's own text (index.html). English lives here. */
  var EN = {
    brand:"Zikra", nav_features:"What you get", nav_templates:"Templates", nav_pricing:"Pricing", nav_order:"Order",
    h1a:"Your big day", h1b:"deserves its own website.",
    hero_lead:"Games, puzzles, memories and messages that unlock step by step, all behind one link you send on WhatsApp. A lovely digital gift that costs little.",
    cta_order:"Order yours", cta_see:"Try the templates",
    fact1:"From 150 EGP", fact2:"Ready in 48 hours", fact3:"One link, share anywhere",
    c1:"🎮 Games", c2:"🧩 Puzzles", c3:"📸 Memories", c4:"💌 Letters", try:"The game is live, give it a go",
    ft_h:"What's inside?", ft_p:"Every site is a small journey: they play, remember and get surprised, until they reach the gift.",
    b1h:"Puzzles and games", b1p:"A quiz about them, a memory game, words to arrange, a secret code and a card to scratch.",
    b2h:"Your memories", b2p:"Photos and short captions you flip through like an album.",
    b3h:"A handwritten letter", b3p:"A message that types itself out, letter by letter.",
    b4h:"Live countdown", b4p:"Ticking down to the event, second by second.",
    b5h:"RSVP", b5p:"For weddings: guests reply to you on WhatsApp in one tap.",
    b6h:"A gift at the end", b6p:"After the last challenge, your surprise opens with a celebration, plus a button to play again.",
    tpl_h:"Pick a journey", tpl_p:"Seasons, love, family or no reason at all. The look, questions, photos and puzzles all change to match you. Tap a phone and start playing.",
    tab_all:"All", tab_seasons:"Seasons", tab_love:"Love", tab_family:"Family", tab_milestones:"Milestones", tab_surprise:"🎲 Surprise me",
    how_h:"From idea to link in 48 hours",
    s1h:"Fill in the form", s1p:"Tell us about the event and the people, and the questions and puzzles you like.",
    s2h:"Pay with InstaPay", s2p:"Use our payment link, then send us the transfer screenshot and your photos on WhatsApp.",
    s3h:"We build it", s3p:"Once payment is confirmed the clock starts: 48 hours, or 24 with fast delivery.",
    s4h:"Share the link", s4p:"A link that opens on any phone. Send it, post it, or turn it into a QR code.",
    pr_h:"Simple prices", pr_p:"One price per website. No subscriptions, no surprises.",
    pl1:"Standard", pl1d:"Delivered within 48 hours", f1:"Any template with your content and photos", f2:"Games and puzzles your way", f3:"Your own shareable link", f4:"One round of edits",
    pl2:"Fast", pl2d:"Delivered within 24 hours", f5:"Everything in Standard", f6:"Your order goes first in line", f7:"Perfect for last-minute events",
    or_h:"Tell us about your event", or_p:"Takes about two minutes. You'll pay on the next step, then send us your photos on WhatsApp.",
    l_name:"Your name", l_phone:"Your WhatsApp number", l_tpl:"Template", l_who:"Who is it for?", l_date:"Event date",
    l_custom:"Name of your event", ph_custom:"e.g. surgery, promotion, trip",
    l_story:"Your story and messages", l_story_h:"Memories, inside jokes, a message from you, guest names. Write as much as you like.",
    l_puz:"Puzzles and questions (optional)", l_puz_h:"For example: a question about them with answers, a secret code you like (a year or number), or a sentence to unscramble. Leave it empty and we'll suggest some.",
    l_music:"Favorite colors or song (optional)", l_speed:"Delivery", sp1:"48 hours", sp2:"24 hours", total:"Total",
    err:"Please fill in your name, WhatsApp number, who it's for and the event date.", submit:"Continue to payment",
    faq_h:"Questions", q1:"When does the 48 hours start?", a1:"When we confirm your InstaPay payment. We reply on WhatsApp as soon as we see it.",
    q2:"Can I change something after I get the link?", a2:"Yes. One round of edits is included. Send us what to change and we update the same link.",
    q3:"Who writes the puzzles and questions?", a3:"You tell us the ideas and answers and we write and polish them. If you have no ideas, we'll suggest some.",
    q4:"How do I send photos?", a4:"After you submit the form, WhatsApp opens with your order. Send your photos in that same chat.",
    q5:"Does the link work on every phone?", a5:"Yes. It's a normal web page, so it opens in any browser with no app to install.",
    foot:"Made with love, one memory at a time.", rights:"All rights reserved.",
    pay_h:"Almost done", pay_p:"Pay", pay_p2:"with InstaPay, then send us the screenshot.",
    pay_1:"Open the payment link and pay.", pay_2:"Come back and tap \"Send order on WhatsApp\".", pay_3:"Attach the payment screenshot and your photos.",
    pay_btn:"Pay with InstaPay", wa_btn:"Send order on WhatsApp", close:"Close",
    open_tpl:"Open full size", use_tpl:"Choose this"
  };

  var CATS = ["seasons", "love", "family", "milestones"];
  var CATNAME = { ar: { all:"الكل", seasons:"مواسم", love:"حب", family:"عيلة", milestones:"إنجازات" }, en: { all:"All", seasons:"Seasons", love:"Love", family:"Family", milestones:"Milestones" } };
  var TPL = {
    ramadan:    { e:"🌙", cat:"seasons",    ar:["رمضان","فانوس تلمسه، ألغاز رمضانية، وعزومة إفطار."], en:["Ramadan","A lantern to tap, Ramadan puzzles and an iftar invitation."] },
    eid:        { e:"🎉", cat:"seasons",    ar:["عيد","عيدية تتكشط، ألعاب العيد، ولمّة العيلة."], en:["Eid","A scratch-off eidiya, Eid games and a family gathering."] },
    birthday:   { e:"🎂", cat:"family",     ar:["عيد ميلاد","10 تحديات، شمعة تنفخها، ومفاجأة في الآخر."], en:["Birthday","10 challenges, a candle to blow out and a surprise at the end."] },
    engagement: { e:"💍", cat:"love",       ar:["خطوبة","عدّاد تنازلي، لعبة تعارف، وتأكيد حضور المعازيم."], en:["Engagement","A countdown, a quiz about you two and guest RSVP."] },
    wedding:    { e:"👰", cat:"love",       ar:["فرح","عدّ تنازلي، حكايتكم، ولعبة وتأكيد حضور."], en:["Wedding","A countdown, your story, a game and an RSVP."] },
    anniversary:{ e:"💞", cat:"love",       ar:["ذكرى سنوية","سنين حبكم في رحلة: خط زمني وألعاب وجواب."], en:["Anniversary","Your years together as a journey: timeline, games and a letter."] },
    justbecause:{ e:"💗", cat:"love",       ar:["من غير مناسبة","مظاريف فيها ليه بحبك، من غير أي سبب."], en:["Just because","Envelopes full of reasons you love them, for no reason at all."] },
    sorry:      { e:"🥺", cat:"love",       ar:["اعتذار","جواب صادق، وزرار \"سامحيني\" مفيش غيره."], en:["Sorry","A sincere letter and a forgive-me button with no other choice."] },
    mothersday: { e:"🌷", cat:"family",     ar:["عيد الأم","أسئلة عن ماما، ألعاب، وجواب من القلب."], en:["Mother's Day","Questions about mom, games and a letter from the heart."] },
    sebou:      { e:"👶", cat:"family",     ar:["سبوع","اسم المولود مفاجأة، ودعوات وتأكيد حضور."], en:["Newborn (Sebou')","The baby's name is a surprise, plus wishes and RSVP."] },
    graduation: { e:"🎓", cat:"milestones", ar:["تخرج","رحلتك، كارت يتكشط، وكلمة شكر."], en:["Graduation","The journey, a scratch card and a thank-you note."] },
    thanaweya:  { e:"🏆", cat:"milestones", ar:["نتيجة الثانوية العامة","كارت النتيجة بيتكشط، ودعوات الأهل."], en:["Thanaweya Amma results","A scratch-off result card and family wishes."] },
    custom:     { e:"✨", cat:"milestones", ar:["مناسبة مخصصة","عملية، ترقية، سفر، أي حاجة. قولنا وإحنا نصمّمها."], en:["Custom event","Surgery, promotion, a trip, anything. Tell us and we design it."] }
  };
  var AR = { open_tpl:"افتح بحجم كامل", use_tpl:"اختار القالب" };
  var CUR = { ar:"جنيه", en:"EGP" };
  var lang = "ar", cat = "all";
  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (n) { AR[n.getAttribute("data-i18n")] = n.textContent; });
  AR.ph_custom = "مثلاً: عملية، ترقية، سفر"; AR.tab_surprise = "🎲 فاجئني";
  function t(k) { return (lang === "ar" ? AR : EN)[k]; }
  function tname(id) { return TPL[id][lang][0]; }

  /* ---------- hero: word reveal + marquee + parallax ---------- */
  function splitWords() {
    document.querySelectorAll(".hero h1 [data-i18n]").forEach(function (sp) {
      var words = sp.textContent.trim().split(/\s+/), i = 0;
      sp.classList.add("sp"); sp.textContent = "";
      var base = sp.getAttribute("data-base") ? +sp.getAttribute("data-base") : (sp.getAttribute("data-i18n") === "h1b" ? 3 : 0);
      words.forEach(function (w, k) {
        var o = document.createElement("span"); o.className = "w"; o.style.setProperty("--i", base + k);
        var inner = document.createElement("span"); inner.textContent = w; o.appendChild(inner); sp.appendChild(o);
        if (k < words.length - 1) sp.appendChild(document.createTextNode(" "));
      });
    });
  }
  function buildMarquee() {
    var m = document.getElementById("marquee"); m.innerHTML = "";
    var html = "";
    C.templates.forEach(function (tp) { html += '<span class="occ"><i>' + TPL[tp.id].e + "</i>" + tname(tp.id) + "</span>"; });
    m.innerHTML = html + html;
  }
  var hero = document.querySelector(".hero");
  if (!reduce && matchMedia("(hover:hover)").matches) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    hero.addEventListener("pointerleave", function () { hero.style.setProperty("--mx", 0); hero.style.setProperty("--my", 0); });
  }

  /* ---------- phones ---------- */
  function fitPhones() {
    document.querySelectorAll(".screen").forEach(function (s) {
      var f = s.querySelector("iframe"); if (!f) return;
      var sc = s.clientWidth / 390; if (!sc) return;
      f.style.transform = "scale(" + sc + ")"; f.style.height = (s.clientHeight / sc) + "px";
    });
  }
  function loadFrame(f) { if (f && f.hasAttribute("data-src")) { f.src = f.getAttribute("data-src"); f.removeAttribute("data-src"); } }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { loadFrame(e.target.querySelector("iframe")); io.unobserve(e.target); } });
  }, { rootMargin: "300px" }) : null;

  /* ---------- gallery ---------- */
  function buildTabs() {
    var tb = document.getElementById("tabs"); tb.innerHTML = "";
    ["all"].concat(CATS).forEach(function (k) {
      var b = document.createElement("button"); b.type = "button"; b.className = "tab" + (k === cat ? " on" : ""); b.textContent = CATNAME[lang][k];
      b.setAttribute("role", "tab"); b.setAttribute("aria-selected", k === cat); b.setAttribute("data-cat", k); tb.appendChild(b);
    });
    var s = document.createElement("button"); s.type = "button"; s.className = "tab surprise"; s.id = "surprise"; s.textContent = t("tab_surprise"); tb.appendChild(s);
  }
  function buildGallery() {
    var g = document.getElementById("gallery"); g.innerHTML = "";
    C.templates.forEach(function (tp) {
      var d = TPL[tp.id]; if (cat !== "all" && d.cat !== cat) return;
      var el = document.createElement("div"); el.className = "tpl"; el.id = "tpl-" + tp.id;
      el.innerHTML =
        '<div class="phone"><div class="screen"><iframe data-src="' + tp.path + '" title="' + d[lang][0] + '"></iframe></div></div>' +
        "<h3>" + d.e + " " + d[lang][0] + "</h3><p>" + d[lang][1] + "</p>" +
        '<div class="acts"><a class="open" href="' + tp.path + '" target="_blank" rel="noopener">' + t("open_tpl") + "</a>" +
        '<button class="btn pick" type="button" data-pick="' + tp.id + '">' + t("use_tpl") + "</button></div>";
      g.appendChild(el);
      if (io) io.observe(el.querySelector(".phone")); else loadFrame(el.querySelector("iframe"));
    });
    fitPhones();
  }
  document.getElementById("tabs").addEventListener("click", function (e) {
    var b = e.target.closest(".tab"); if (!b) return;
    if (b.id === "surprise") {
      var pool = C.templates.filter(function (tp) { return cat === "all" || TPL[tp.id].cat === cat; });
      var pick = pool[Math.floor(Math.random() * pool.length)];
      var card = document.getElementById("tpl-" + pick.id); if (!card) return;
      document.querySelectorAll(".tpl.hl").forEach(function (x) { x.classList.remove("hl"); });
      card.classList.add("hl"); loadFrame(card.querySelector("iframe"));
      card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      return;
    }
    cat = b.getAttribute("data-cat"); buildTabs(); buildGallery();
  });

  /* ---------- order form ---------- */
  function buildSelect() {
    var sel = document.getElementById("tplSelect"), cur = sel.value; sel.innerHTML = "";
    C.templates.forEach(function (tp) { var o = document.createElement("option"); o.value = tp.id; o.textContent = TPL[tp.id].e + " " + tname(tp.id); sel.appendChild(o); });
    if (cur) sel.value = cur;
    toggleCustom();
  }
  function toggleCustom() {
    var isC = document.getElementById("tplSelect").value === "custom";
    document.getElementById("customWrap").hidden = !isC;
  }
  document.getElementById("tplSelect").addEventListener("change", toggleCustom);

  function prices() {
    document.querySelectorAll(".p-standard").forEach(function (e) { e.textContent = C.prices.standard; });
    document.querySelectorAll(".p-fast").forEach(function (e) { e.textContent = C.prices.fast; });
    document.querySelectorAll(".cur").forEach(function (e) { e.textContent = CUR[lang]; });
    updateTotal();
  }
  function updateTotal() {
    var sp = document.querySelector('input[name="speed"]:checked').value;
    document.getElementById("totalNum").textContent = C.prices[sp];
  }

  /* ---------- language ---------- */
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l; document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    nodes.forEach(function (n) { var v = (l === "ar" ? AR : EN)[n.getAttribute("data-i18n")]; if (v != null) n.textContent = v; });
    document.querySelector('[data-i18n="fact1"]').textContent = (l === "ar" ? "من " : "From ") + C.prices.standard + " " + CUR[l];
    document.querySelector('[name="custom"]').placeholder = t("ph_custom");
    document.getElementById("langBtn").textContent = l === "ar" ? "English" : "العربية";
    document.title = l === "ar" ? "ذكرى – موقع خاص لمناسبتك" : "Zikra – a website for your big day";
    try { localStorage.setItem("zikra-lang", l); } catch (e) {}
    splitWords(); buildMarquee(); buildTabs(); buildGallery(); buildSelect(); prices();
  }
  document.getElementById("langBtn").addEventListener("click", function () { setLang(lang === "ar" ? "en" : "ar"); });
  document.querySelectorAll('input[name="speed"]').forEach(function (r) { r.addEventListener("change", updateTotal); });
  addEventListener("resize", fitPhones);

  document.getElementById("gallery").addEventListener("click", function (e) {
    var b = e.target.closest("[data-pick]"); if (!b) return;
    document.getElementById("tplSelect").value = b.getAttribute("data-pick"); toggleCustom();
    document.getElementById("order").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  var form = document.getElementById("orderForm"), dlg = document.getElementById("payDlg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(form), err = document.getElementById("err");
    var ok = ["name", "phone", "who", "date"].every(function (k) { return String(f.get(k) || "").trim(); });
    err.style.display = ok ? "none" : "block";
    if (!ok) return;
    var sp = f.get("speed"), amount = C.prices[sp];
    var ref = "ZK" + Date.now().toString(36).toUpperCase().slice(-5);
    var lines = [
      "*Zikra order " + ref + "*",
      "Name: " + f.get("name"), "Phone: " + f.get("phone"),
      "Template: " + f.get("template") + " (" + TPL[f.get("template")].en[0] + ")"
    ];
    if (f.get("template") === "custom") lines.push("Custom event: " + (f.get("custom") || "-"));
    lines = lines.concat([
      "For: " + f.get("who"), "Date: " + f.get("date"),
      "Delivery: " + (sp === "fast" ? "24 hours" : "48 hours") + " - " + amount + " EGP",
      "Story: " + (f.get("story") || "-"),
      "Puzzles/questions: " + (f.get("puzzles") || "-"),
      "Colors/song: " + (f.get("extra") || "-"), "",
      "I will attach the InstaPay screenshot and my photos."
    ]);
    document.getElementById("waLink").href = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
    document.getElementById("payLink").href = C.instapayLink;
    document.getElementById("payAmt").textContent = amount;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  });
  document.getElementById("closeDlg").addEventListener("click", function () { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); });

  document.getElementById("year").textContent = new Date().getFullYear();

  var saved = null; try { saved = localStorage.getItem("zikra-lang"); } catch (e) {}
  if (saved === "en") setLang("en");
  else {
    document.querySelector('[data-i18n="fact1"]').textContent = "من " + C.prices.standard + " " + CUR.ar;
    splitWords(); buildMarquee(); buildTabs(); buildGallery(); buildSelect(); prices();
  }
  fitPhones(); loadFrame(document.querySelector(".hero iframe"));
  addEventListener("load", fitPhones);
})();
