// ====== EDIT ONLY THIS FILE FOR EACH CUSTOMER ======
// Mother's Day: tap to grow a bouquet, one flower per "thank you" -> a letter from the kids -> a cup of tea and a gift.
// English: set lang:"en", dir:"ltr" and write the texts in English.
window.EVENT = {
  look: "linen",                 // linen | lavender | peach | sky  (colours and fonts; ?look= previews another)
  lang: "ar", dir: "rtl",
  title: "لأحلى ماما 🌷",
  sounds: true,                    // soft chimes as flowers bloom (no music). false = silent
  audio: "",                       // optional: "track.mp3" in this folder

  mama: "ماما",
  opening: "باقة صغيرة.. كل وردة فيها شكر على حاجة",

  // one flower per line
  thanks: [
    "على كل سحور صحيتي فيه قبلنا",
    "على صبرك علينا وإحنا صغيرين ومستفزين",
    "على دعواتك اللي بتسبقنا في كل مكان",
    "على أكلك اللي ملوش زي",
    "على حضنك اللي بيحل أي مشكلة",
    "على إنك علّمتينا نحب بعض"
  ],
  bouquetDone: "الباقة كملت.. زيك بالظبط 💐",

  letter: "يا ماما، كل حاجة حلوة فينا أصلها منك. يمكن مش بنقولها كتير، بس إحنا شايفين كل تعبك، وحاسين بكل حاجة بتعمليها من غير ما تستني شكر. ربنا يخليكي لينا وتفضلي نور البيت.",
  from: ["سارة", "عمر", "ليلى"],

  gift: {
    title: "وهدية صغيرة",
    text: "يوم سبا كامل يوم الجمعة، وإحنا اللي هنطبخ الغدا (ادعيلنا 😅)"
  }
};
