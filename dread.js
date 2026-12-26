/**
 * Horror Story - Qo'rquv qatlami (dread layer)
 * Har bir sahna va yakunga psixologik vahima, sovuq tafsilot va
 * kutilmagan burilish qo'shadi. Matnlar xavfsiz: shafqatsizlik yo'q,
 * asosiy kuch — noaniqlik, o'zlik yo'qotilishi va kuzatilish hissi.
 */
(function () {
  const EARLY = [
    "Xonadagi havo birdan sovuqlashdi — xuddi bir kim eshikni yopib qo'yganidek. Lekin barcha derazalar mahkam. Nafasingiz endi oqarib ko'rinadi.",
    "Ortangizdan, deyarli qulog'ingiz yonida bir nafas eshitildi. Siz aylanganingizda hech kim yo'q. Faqat devordagi soyangiz bir lazim kechikib qimirlaganini sezasingiz.",
    "Bir narsa hidlanmoqda: ho'l soch, nam devor va eski temir. Bu hid siz bilan birga xonaga kirgan, lekin siz uni hech qayerda ko'rmadingiz.",
    "Devordagi soat yurmayapti. Lekin sekundlar o'tayotganini yuragingiz bilan his qilasiz… xuddi kimdir ularni sanagandek.",
    "Qorong'ida ko'zlaringiz moslashganda, xonaning chetida odam bo'yida bir siluet paydo bo'ldi. U qimirlamaydi. Ko'zni yumib ochganingizda esa bir qadam yaqinroqda turadi.",
    "Devor ortidan juda nozik tirnalish keldi. U to'xtaganda, siz ham nafas olishni to'xtatdingiz. Keyin tirnalish yana boshlandi — endi siz bilan bir vaqtda."
  ];

  const MID = [
    "Telefon ekrani o'z-o'zidan yondi. Kamera oldindan emas, orqangizdan suratga olyapti. Ekranda sizning ensangiz va… ortingizda uzun sochli bir ayolning rangi paydo bo'ldi.",
    "Ovozingizni eshitdingiz — lekin lablaringiz qimirlamadi. U xonaning narigi burchagidan, juda sekin: «Nega qaramading?» dedi.",
    "Oynadagi aksingiz endi sizdan yarim soniya kechikib harakat qiladi. Siz qo'lingizni tushirdingiz. U hali ham ko'tarilgan holda, sizga tikilib turibdi.",
    "Yerdagi izlar siznikiga o'xshaydi, faqat ular siz yurgan tomonga emas, aynan siz turgan joyga qarab kelgan. Va ular hali qurimagan.",
    "Shiftdan to'xtovsiz mayin shivirlash keldi. So'zlarni ajratib bo'lmaydi, lekin ohangi sizning ismingizni qayta-qayta takrorlayotgandek.",
    "Biror narsa sizning xotirangizni o'g'irlashga urinmoqda: bu xonaga ilgari ham kelganmisiz? Javobni bilasiz, lekin qachonligini eslay olmaysiz.",
    "Chiroq bir marta o'chdi. Qayta yonganda, stulda siz o'tirmagansiz — unda sizning kiyimingiz o'tirardi, siz tomonga sekin burilgan."
  ];

  const LATE = [
    "Endi ishonchingizga qolgan yagona narsa — devorlar. Lekin ular ham nafas olayotgandek, sekin ichkariga egilib kelyapti.",
    "Yuragingiz quloqlaringizda emas, devorlar ichida urmoqda. U allaqachon sizning ichingizda emas, siz uning ichidasiz.",
    "Orqangizdagi nafas endi siznikiga teng bo'lib qoldi. Bir nafas. Ikkita emas. Siz nafas olishni unutdingiz, lekin baribir kimdir olib turibdi.",
    "Hammasi jim bo'ldi. Juda jim. Va shu jimlik ichidan, aniq sizning ovozingiz bilan bir jumla keldi: «Men tashqariga chiqdim. Sen esa hanuz ichkaridasan.»",
    "Siz orqaga qaramaslikka qaror qildingiz. Lekin soyangiz devorda allaqachon burilib bo'lgan va u sizdan oldinroq qaragan edi.",
    "Eshik qulfi o'z-o'zidan shiqilladi — ichkaridan emas, tashqaridan. Kimdir sizni kiritish uchun emas, sizni ichkarida ushlab turish uchun kelyapti."
  ];

  const ENDING_CHILLS = {
    bad: [
      "Ertalab xonada hech kim yo'q edi. Faqat oynada bitta qo'shimcha aks qolgan — u hanuz sizni kutmoqda.",
      "Tong keldi. Lekin sizning soyangiz devorda qolishni tanladi va endi u sizsiz ham harakat qiladi.",
      "Shu kundan boshlab har safar chiroqni o'chirsangiz, qorong'ida sizga o'xshash bir sovuq nafas javob beradi.",
      "Siz bu yerdan chiqdingiz, deb o'ylaysiz. Lekin eshik ortida sizning ismingiz yozilgan yana bir xona ochilishini kutmoqda."
    ],
    neutral: [
      "Siz chiqib koldingiz, lekin ortingizga qarashga jur'at etmadingiz. To'g'ri qildingiz.",
      "Hammasi tugadi, deysiz. Lekin telefoningizdagi soat hali ham o'sha tunda qotib qolgan.",
      "Yorug'likka chiqdingiz. Shunda ham qulog'ingizda u mayin shivirlash tinchimadi.",
      "Siz nafas oldingiz. Lekin qayerdandir yana bir odam xuddi shu nafasni siz bilan birga oldi."
    ],
    good: [
      "Tong yorug'i yuzingizga tegdi. Shunda ham oynaga qaraganingizda orqangizda bir sovuq shabada sezdingiz.",
      "Siz qutuldingiz. Lekin eshik yopilayotganda ichkaridan ismingiz bir marta mehr bilan chaqirildi.",
      "Endi tinchlik. Faqat ko'zguga uzoq qaramang — u hali sizni eslab turibdi."
    ]
  };

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function pick(pool, seed) {
    return pool[hash(seed) % pool.length];
  }

  function sceneText(storyId, scene, count, flags) {
    const base = typeof scene.text === 'function' ? scene.text(flags || {}) : (scene.text || '');
    const stage = count <= 1 ? EARLY : count <= 3 ? MID : LATE;
    const extra = pick(stage, storyId + '|' + (scene.title || '') + '|' + count + '|' + Math.floor(hash(storyId) / 7));
    return String(base).trim() + '\n\n' + extra;
  }

  function endingText(scene, storyId) {
    const base = scene.endingText || scene.text || '';
    const pool = ENDING_CHILLS[scene.endingType] || ENDING_CHILLS.neutral;
    const extra = pick(pool, storyId + '|' + (scene.endingId || scene.endingTitle || ''));
    return String(base).trim() + '\n\n' + extra;
  }

  window.HorrorDread = { sceneText, endingText };
})();
