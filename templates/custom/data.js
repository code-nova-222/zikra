// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// CUSTOM TEMPLATE: use it for anything not covered (surgery, promotion, trip, new home...).
// This sample is a "get well soon" site. Change texts, stages and theme.css to fit the event.
window.EVENT = {
  lang: "ar", dir: "rtl", title: "ألف سلامة يا بابا 🌿", music: "",
  stages: [
    { type:"intro", emoji:"🌿", title:"ألف سلامة يا بابا", text:"العملية عدّت على خير، وإحنا عاملينلك شوية ألعاب تضحّكك وإنت بتتعافى.", next:"ابدأ" },
    { type:"quiz", q:"أول أكلة هتاكلها بعد ما تخف؟", options:["ملوخية","كشري","محشي","كله!"], right:"تحب نعملها لك أول ما تقوم بالسلامة! 🍲" },
    { type:"tap", q:"اشحن طاقتك! المس البطارية 5 مرات", emoji:"🔋", count:5, msg:"طاقتك بقت 100%! 💪" },
    { type:"memory", q:"لاقي الأزواج", emojis:["🍎","🍯","☕","🌿","🍲","💪"] },
    { type:"words", q:"رتّب الدعاء", words:["ألف","سلامة","عليك","ربنا","يشفيك"], msg:"اللهم آمين 🤍" },
    { type:"envelopes", title:"افتحها لما...", items:[{label:"افتح لما تحس بملل",text:"كلنا بنتصل بيك بالليل نسمع صوتك."},{label:"افتح لما تتوجع",text:"الألم ده مؤقت وبكرة تبقى أحسن. صبّرك ربنا."},{label:"افتح لما تفتقد الدنيا",text:"الدنيا مستنياك وإنت أحلى حاجة فيها."}] },
    { type:"photos", title:"أيامنا الحلوة", items:[{emoji:"🏖️",cap:"سفرية الصيف"},{emoji:"🍖",cap:"شوي يوم الجمعة"},{emoji:"⚽",cap:"ماتش العيلة"},{emoji:"📸",cap:"صورتنا كلنا"}] },
    { type:"letter", title:"رسالة ليك", text:"يا بابا، إنت اللي علّمتنا الصبر والقوة. دلوقتي دورنا نكون جنبك. خد وقتك وارتاح، والبيت كله مستنيك.", sign:"— ولادك" },
    { type:"wishes", title:"دعوات الأحباب", items:[{from:"ماما",text:"ربنا يشفيك ويقومك بالسلامة."},{from:"أحمد",text:"إنت أقوى واحد عرفته."}] },
    { type:"gift", title:"في انتظارك", hint:"المس الهدية", revealTitle:"رحلة بعد التعافي", reveal:"أول ما تقوم بالسلامة، هنسافر كلنا يومين نغيّر جو! 🌴", replay:"العب من الأول" }
  ]
};
