/**
 * Horror Story - Hikoyalar ma'lumotlari
 * Har bir hikoya: scenes, choices, flags, endings.
 * 
 * Scene tuzilishi:
 * - kicker: bob/bo'lim matni
 * - title: sahna nomi
 * - icon: dekorativ belgi
 * - text: hikoya matni (string yoki function(flags))
 * - choices: [{ text, next, set, requires, requiresNot }]
 * - isEnding: true bo'lsa yakun sahnasi
 * - endingId, endingType ('good'|'neutral'|'bad'), endingTitle, endingText, endingHint
 */

const STORIES = [
  /* ==========================================================
   *  1. TUNGI MEHMON
   * ========================================================== */
  {
    id: "midnight-visitor",
    title: "Tungi Mehmon",
    tagline: "O'z raqamingizdan kelgan xabar hayotingizni saqlab qolishi mumkin.",
    description: "Yarim tunda eshik taqillaydi. Telefonda esa o'z raqamingizdan kelgan bitta ogohlantirish: \"Eshikni ochma.\"",
    duration: "8–10 daqiqa",
    intensity: "Yuqori",
    intensityLevel: 3,
    cover: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Qorong'i yo'lak va sirli eshik",
    icon: "☾",
    accent: "#8b1a1a",
    startScene: "start",
    endings: [
      { id: "mv_good", title: "Tongi yorug'lik", type: "good" },
      { id: "mv_neutral", title: "Yopiq eshik", type: "neutral" },
      { id: "mv_bad", title: "O'rin almashish", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Uch marta taqillatish",
        icon: "☾",
        text: "Soat 00:00. Shaharda yomg'ir tinimsiz yog'adi. Siz yolg'iz xonadoningizda chiroqni o'chirib, uxlamoqchi bo'lganingizda eshik uch marta taqilladi. Qattiq. Aniq. Ataylab.\n\nYuragingiz tez urishni boshlaydi. Bu vaqtda hech kim kelmaydi. Siz telefonni oldingiz — ekran yonib, bildirishnoma tushdi. Xabar o'z raqamingizdan kelgan edi.\n\n\"Eshikni ochma. Bu men emas.\"",
        choices: [
          { text: "Eshikni ochaman — kimligini bilishim kerak.", next: "open_door", set: { doorOpened: true } },
          { text: "Derazadan sekin qarayman.", next: "window", set: { sawDouble: true } },
          { text: "Xabarga javob yozaman: \"Sen kimsan?\"", next: "reply", set: { knowsTruth: true } }
        ]
      },

      open_door: {
        kicker: "II bob",
        title: "Bo'sh ostonada",
        icon: "🚪",
        text: "Zanjirni tushirib, eshikni ochdingiz. Yo'lak bo'm-bo'sh. Faqat yomg'ir shovqini va sovuq shamol. Pastga qarasangiz — pol ustida nam loy izlari bor. Ular tashqaridan emas, ichkariga qarab ketgan.\n\nIzlar sizning yotoqxonangiz tomon yo'nalgan. Orqangizdan telefon yana chinqirdi: \"Kech qolding. Endi jim yur. U ovozni yaxshi ko'radi.\"\n\nQorong'i uy ichida nimadir nafas olayotgandek tuyuladi.",
        choices: [
          { text: "Izlarni kuzatib, yotoqxonaga boraman.", next: "bedroom" },
          { text: "Darhol eshikni yopib, oshxonaga yashirinaman.", next: "kitchen_hide" }
        ]
      },

      window: {
        kicker: "II bob",
        title: "Derazadagi yuz",
        icon: "◐",
        text: "Pardani millimetrma-millimetr surdingiz. Ko'cha chirog'ining xira nuri ostida, yomg'ir ostida kimdir turardi. U siz tomonga qarab turardi.\n\nNafasingiz to'xtadi. Tashqaridagi odam... sizning yuzingizga ega edi. Xuddi siz. Lekin uning ko'zlari bo'sh, yuzida esa siz hech qachon qilmaydigan sovuq jilmayish bor edi.\n\nU sekin boshini chayqadi — go'yo \"chiqma\" demoqchi. Keyin lablarini qimirlatdi. Deraza oynasi orqali bo'g'iq ovoz keldi: \"U allaqachon ichkarida.\"",
        choices: [
          { text: "Orqaga sakrab, xonadan chiqib ketaman.", next: "hallway" },
          { text: "Telefonni olib, o'sha \"o'zimga\" xabar yozaman.", next: "reply", set: { knowsTruth: true } }
        ]
      },

      reply: {
        kicker: "II bob",
        title: "Noma'lum suhbat",
        icon: "✉",
        text: "Qo'llaringiz qaltirab, xabar yozdingiz: \"Sen kimsan?\"\n\nJavob darhol keldi: \"Men — sening ogohligingman. Buni tushuntirishga vaqt yo'q. Uyingga kirgan narsa mening qiyofamda yuradi. U seni oynadan ko'rsin desang — hammasi tugaydi.\"\n\nYana bir xabar: \"Esdalik rasmi bor. Mehmonxonadagi eski surat. Uni ol. Faqat oynaga qaramagin.\"\n\nUy ichidan, aniq pastki qavatdan, biror narsa tushib ketgan ovoz keldi.",
        choices: [
          { text: "Mehmonxonaga tushib, eski suratni qidiraman.", next: "living_room", set: { tookPhoto: true } },
          { text: "Ovozdan qochib, yashirinaman.", next: "kitchen_hide" }
        ]
      },

      kitchen_hide: {
        kicker: "III bob",
        title: "Jimjitlik panasi",
        icon: "◦",
        text: "Oshxona stolining tagiga yashirindingiz. Yurak urishingiz quloqlaringizda aks sado bermoqda. Bir necha daqiqa hech narsa bo'lmadi. So'ng zinapoyada sekin qadamlar eshitildi.\n\nKimdir yuqoriga ko'tarilmoqda. Qadamlar tanish — aynan sizning yurishingiz. U to'xtadi. Nafas oldi. Va sizning ovozingiz bilan pichirladi: \"Qayerdasan? Men faqat yordam bermoqchiman.\"\n\nBu yolg'on ekanini his qilasiz. Lekin oshxonadan chiqish uchun boshqa yo'l ham bor — podvalga tushadigan eski eshik.",
        choices: [
          { text: "Podval eshigini ochib, pastga tushaman.", next: "basement" },
          { text: "Jim yotaman va uning ketishini kutaman.", next: "hallway" }
        ]
      },

      living_room: {
        kicker: "III bob",
        title: "Eski surat",
        icon: "▣",
        text: "Mehmonxonaga kirganingizda chiroq o'zi miltillab yondi. Kamin ustidagi devorda oilaviy suratlar osilgan. Siz ulardan birini tanidingiz — bolalikdagi suratingiz.\n\nLekin suratda nimadir g'alati. Suratdagi siz yonida yana bitta bola turibdi. Siz bilan bir xil yuz. Bir xil kiyim. Lekin siz bunday egizaklaringiz borligini hech qachon bilmagan edingiz.\n\nSuratning orqasida qo'lda yozilgan yozuv bor edi: \"Ikki kishi kiradi. Bitta chiqadi. Oynaga ishonma.\" Siz suratni cho'ntagingizga soldi.",
        choices: [
          { text: "Podvalga tushaman — javob pastda bo'lishi mumkin.", next: "basement" },
          { text: "Yuqoriga, yotoqxonaga boraman — izlar u yerga ketgan edi.", next: "bedroom" }
        ]
      },

      bedroom: {
        kicker: "III bob",
        title: "Ochiq shkaf",
        icon: "⌂",
        text: "Yotoqxona eshigi ochiq edi. Shkaf ham. Ichida kiyimlaringiz orasida nimadir qimirlayotgandek bo'ldi. Yaqinlashdingiz.\n\nShkafning ichki devorida tirnoq bilan yozilgan so'zlar bor: \"U meni o'z o'rnimga qo'ydi.\"\n\nTo'satdan oyna oldida soyangiz paydo bo'ldi. Lekin siz harakatlanmadingiz. Soyangiz o'zi burildi va sizga qaradi. Uning lablari qimirladi: \"Suratni topdingmi?\"",
        choices: [
          { text: "Suratni olib, unga ko'rsataman.", next: "final_confrontation", requires: { tookPhoto: true } },
          { text: "Ko'zlarimni yumib, orqaga qadam tashlayman.", next: "final_confrontation", requiresNot: { tookPhoto: true } },
          { text: "Oynaga qarab, \"Sen kimsan?\" deyman.", next: "ending_bad_mirror" }
        ]
      },

      hallway: {
        kicker: "III bob",
        title: "Tor yo'lak",
        icon: "▮",
        text: () => {
          return "Yo'lakda har qadam og'ir. Devorlardagi rasmlar qiyshayib ketgan. Siz yurayotganingizda ularning ko'zlari sizni kuzatayotgandek tuyuladi.\n\nUy oxiridagi katta oyna oldidan o'tishingiz kerak. Oynaga yaqinlashganingizda aksingiz sizdan bir soniya kechroq harakatlanayotganini sezasiz. Bu tasodif emas.\n\nTelefoningizda oxirgi xabar yonadi: \"Oynaga qaramagin. Pastga tush. Haqiqat podvalda.\"";
        },
        choices: [
          { text: "Xabarni eshitib, podvalga tushaman.", next: "basement" },
          { text: "Oynaga yuzlanib, aksimga qarayman.", next: "ending_bad_mirror" }
        ]
      },

      basement: {
        kicker: "IV bob",
        title: "Podvaldagi haqiqat",
        icon: "◉",
        text: () => {
          return "Podval nam va sovuq. Bitta eski lampochka miltillab turibdi. Devor yonida chang bosgan quti bor. Ichida ikkita narsa: sizning bolalik kundaligingiz va eski kamera.\n\nKundalikda bunday yozuv bor: \"Bugun onam menga sen yolg'iz emassan dedi. Ko'zguda ko'ringan bola — u ham sensan. Faqat u tashqarida qolib ketgan.\"\n\nKamerani yoqsangiz, unda bitta video bor: siz uxlayotganingiz, lekin soyangiz o'rnidan turib, sizga qarab turibdi. Video yozuvi: 3 yil avval.";
        },
        choices: [
          { text: "Kundalik va kamerani olib, yuqoriga qaytaman.", next: "final_confrontation", set: { hasEvidence: true } },
          { text: "Hammasini tashlab, uydan qochishga harakat qilaman.", next: "ending_neutral_escape" }
        ]
      },

      final_confrontation: {
        kicker: "V bob",
        title: "Yuzma-yuz",
        icon: "☍",
        text: (flags) => {
          let base = "Mehmonxona o'rtasida u turardi. Sizga o'xshagan, lekin ko'zlari qorong'u, chuqur va begona. U sekin gapirdi: \"Sen uzoq vaqt meni bu yerda qoldirding. Endi almashtiramiz.\"\n\n";
          if (flags.tookPhoto && flags.hasEvidence) {
            base += "Qo'lingizdagi surat va kamerani ko'tardingiz. Uning yuzi o'zgardi. \"Sen hammasini bilib oldingmi?\" dedi u past ovozda. Siz kundalikdagi yozuvni o'qidingiz: \"Oynaga ishonma.\" Bu gap uni emas, sizni himoya qilardi.";
          } else if (flags.tookPhoto) {
            base += "Cho'ntagingizdagi eski suratni siqib turdingiz. Suratdagi ikki bola — ikkalasi ham siz edingiz. U buni ko'rdi va bir qadam chekinndi.";
          } else if (flags.hasEvidence) {
            base += "Qo'lingizdagi kamerani unga ko'rsatdingiz. U yuzini burdi. \"Sen hammasini ko'rding demak,\" dedi u. Lekin uning ovozida g'azab emas, charchoq bor edi.";
          } else {
            base += "Qo'llaringiz bo'sh edi. Lekin siz haqiqatni his qilardingiz: bu sizning bir qismingiz. U qo'rquvdan tug'ilgan soyangiz edi.";
          }
          return base;
        },
        choices: [
          { text: "Suratni va dalillarni unga ko'rsatib, haqiqatni tan olaman.", next: "ending_good", requires: { tookPhoto: true, hasEvidence: true } },
          { text: "Suratni ko'rsatib: \"Biz bir edik,\" deyman.", next: "ending_good", requires: { tookPhoto: true }, requiresNot: { hasEvidence: true } },
          { text: "Dalillarni ko'rsatib, undan ketishini talab qilaman.", next: "ending_neutral_escape", requires: { hasEvidence: true }, requiresNot: { tookPhoto: true } },
          { text: "Qochishga urinaman.", next: "ending_neutral_escape", requiresNot: { tookPhoto: true, hasEvidence: true } },
          { text: "Unga yaqinlashib, qo'limni uzataman.", next: "ending_good_accept", requiresNot: { tookPhoto: true } }
        ]
      },

      ending_bad_mirror: {
        kicker: "Yakun",
        title: "Oyna ichida",
        icon: "◈",
        isEnding: true,
        endingId: "mv_bad",
        endingType: "bad",
        endingTitle: "O'rin almashish",
        endingText: "Oynaga qaraganingizda dunyo jimirlab ketdi. Sizning aksingiz jilmaydi — bu safar chinakam jilmayish edi. U qo'lini uzatdi va sizning qo'lingiz oynaning sovuq yuzasiga tegdi.\n\nBir lahzada hammasi almashdi. Endi siz oynaning ichidan qarayapsiz. Tashqarida esa u — sizning qiyofangizdagi begona — telefonni cho'ntagiga soldi, chiroqni o'chirdi va bemalol eshikdan chiqib ketdi.\n\nOrqangizda faqat cheksiz qorong'u va boshqa tomonda yurayotgan o'zingizning qadamlari qoldi.",
        endingHint: "Ba'zan haqiqatni ko'rish uchun oynaga emas, o'tmishga qarash kerak.",
        choices: []
      },

      ending_neutral_escape: {
        kicker: "Yakun",
        title: "Ochiq eshik",
        icon: "☁",
        isEnding: true,
        endingId: "mv_neutral",
        endingType: "neutral",
        endingTitle: "Yopiq eshik",
        endingText: "Siz orqaga qaramay uydan chiqib ketdingiz. Yomg'ir yuzingizga urildi, lekin siz to'xtamadingiz. Ko'chada chiroqlar yonardi, odamlar bor edi — hayot davom etardi.\n\nErtalab qaytib kelganingizda uy jim edi. Hech qanday iz yo'q. Telefoningizda esa o'chmaydigan bitta xabar qoldi: \"Sen qochding. Lekin men hali ham shu yerdaman. Keyingi yomg'irda ko'rishamiz.\"\n\nSiz tirik qoldingiz. Lekin ba'zi eshiklar endi hech qachon to'liq yopilmaydi.",
        endingHint: "Qochish — bu ham tanlov. Ammo hamma sirlar javobsiz qoladi.",
        choices: []
      },

      ending_good: {
        kicker: "Yakun",
        title: "Haqiqat nuri",
        icon: "☀",
        isEnding: true,
        endingId: "mv_good",
        endingType: "good",
        endingTitle: "Tongi yorug'lik",
        endingText: "Siz suratni ko'tarib, sekin dedingiz: \"Men seni unutganman. Lekin sen meni tark etmagansan.\"\n\nXona jimirladi. Soyangiz ko'zlaridagi qorong'ulik sekin yo'qoldi. U endi qo'rqinchli emas, balki charchagan va yolg'iz ko'rinardi. \"Meni eslading,\" dedi u.\n\nTong otguncha siz o'sha stolda o'tirib, bolalik kundaligingizni o'qidingiz. Quyosh chiqqanda uy yana oddiy uyga aylandi. Telefonda oxirgi xabar paydo bo'ldi: \"Rahmat. Endi butunmiz.\"\n\nBa'zi qo'rquvlar yengilmaydi. Ular tushuniladi.",
        endingHint: "Siz eng to'liq yakunni topdingiz — haqiqatni yuzma-yuz qabul qilish orqali.",
        choices: []
      },

      ending_good_accept: {
        kicker: "Yakun",
        title: "Qabul qilish",
        icon: "☀",
        isEnding: true,
        endingId: "mv_good",
        endingType: "good",
        endingTitle: "Tongi yorug'lik",
        endingText: "Siz qo'rqmadingiz. Qo'lingizni uzatdingiz. \"Kim bo'lishingdan qat'i nazar, sen mening bir qismimsan,\" dedingiz.\n\nUning sovuq qo'li siznikiga tegdi. Bir zumda uning qiyofasi yumshadi. Qorong'u ko'zlarida yoshdek narsa porladi. \"Hech kim meni shunchaki qabul qilmagan,\" dedi u.\n\nTong yorishganda u yo'qoldi. Lekin bu safar yo'qolish dahshatli emas edi. Ichingizda g'alati tinchlik bor edi. Xuddi uzoq yillar davomida yo'qolgan bir bo'lak nihoyat joyiga qaytgandek.\n\nTelefonda oxirgi xabar: \"Rahmat. Endi butunmiz.\"",
        endingHint: "Siz jasorat va mehr bilan eng yorug' yakunni ochdingiz.",
        choices: []
      }
    }
  },
  /* ==========================================================
   *  2. TASHLANDIQ UY
   * ========================================================== */
  {
    id: "abandoned-house",
    title: "Tashlandiq Uy",
    tagline: "Har bir ochilgan eshik sizni boshqa haqiqatga olib kiradi.",
    description: "Sayohatchi yomg'irdan qochib tashlandiq uyga kiradi. Ammo bu uyda xonalar har safar o'zgaradi — va uy mehmonini qo'yib yuborishni xohlamaydi.",
    duration: "10–12 daqiqa",
    intensity: "O'rtacha",
    intensityLevel: 2,
    cover: "https://images.unsplash.com/photo-1520986606214-8b456906c813?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Tashlandiq qorong'i uy",
    icon: "⌂",
    accent: "#7a2e2e",
    startScene: "start",
    endings: [
      { id: "ah_good", title: "Erkin chiqish", type: "good" },
      { id: "ah_neutral", title: "Yangi qo'riqchi", type: "neutral" },
      { id: "ah_bad", title: "Uyning bir qismi", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Yomg'irdagi panoh",
        icon: "⌂",
        text: "Tog' yo'lida yomg'ir to'satdan kuchaydi. Mashinangiz loyga botdi, telefon esa aloqa olmayapti. Oldinda, daraxtlar orasida, eski ikki qavatli uy ko'rinadi. Derazalari singan, lekin tomi butun.\n\nIchkariga kirganingizda eshik o'zi yopilib qoldi. Shamol emas — xuddi kimdir orqangizdan itargandek. Zalda chang bosgan stol ustida bitta fonar va eski kalit yotardi.\n\nDevorlarga qarasangiz, bu yerda odamlar yashaganga o'xshaydi. Lekin hamma narsa birdan to'xtab qolgandek: stolda choy, kursida ochiq kitob, devorda yarim osilgan surat.",
        choices: [
          { text: "Fonarni va kalitni olaman.", next: "corridor", set: { hasKey: true, hasLantern: true } },
          { text: "Faqat fonarni olaman, tezroq yo'l topaman.", next: "corridor", set: { hasLantern: true } },
          { text: "Hech narsaga tegmay, darhol boshqa eshik qidiraman.", next: "corridor" }
        ]
      },

      corridor: {
        kicker: "II bob",
        title: "O'zgaruvchi yo'lak",
        icon: "▮",
        text: "Uzun yo'lakka chiqqaningizda hayron qoldingiz. Siz kirgan eshik ortingizda yo'q edi. Uning o'rnida g'isht devor turardi.\n\nYo'lakning ikki tomonida uchta eshik bor: chapda kutubxona, o'ngda oshxona, to'g'rida esa yuqoriga chiqadigan zinapoya. Fonar yorug'ida devordagi yozuvni ko'rdingiz: \"Uy seni sinaydi. To'g'ri eshik — yurak tanlagan eshik.\"\n\nPastdan sekin yog'och g'ichirlashi eshitildi. Go'yo uy nafasi o'zgardi.",
        choices: [
          { text: "Kutubxonaga kiraman.", next: "library" },
          { text: "Oshxonani tekshiraman.", next: "kitchen" },
          { text: "Zinapoyadan yuqoriga chiqaman.", next: "upstairs" }
        ]
      },

      library: {
        kicker: "II bob",
        title: "Jim kutubxona",
        icon: "▤",
        text: "Kutubxona chang va eskilik hidiga to'la. Kitob javonlari shiftgacha yetadi. Stol ustida ochiq kundalik bor. Uni o'qisangiz, qo'l yozuvi titroq:\n\n\"Bu uy oddiy uy emas. U yo'qolganlarni yig'adi. Men chiqish yo'lini topdim — oynali xonadagi soatni orqaga burish kerak. Lekin uy meni eshitmoqda...\"\n\nYozuv shu yerda tugagan. Kundalikning keyingi sahifalari yirtilib tashlangan. Javon ortidan mayin shivirlash eshitiladi.",
        choices: [
          { text: "Shivirlash tomonga boraman.", next: "secret_room", set: { heardWhisper: true } },
          { text: "Kundalikni olib, zinapoyaga qaytaman.", next: "upstairs", set: { hasDiary: true } }
        ]
      },

      kitchen: {
        kicker: "II bob",
        title: "Sovuq oshxona",
        icon: "◔",
        text: "Oshxonada vaqt to'xtab qolgandek. Stolda yangi pishgandek non, lekin u toshday qotib qolgan. Deraza oldida bitta stul — unga qaralsa, kimdir uzoq vaqt tashqariga qarab o'tirgan.\n\nTokchaning ustida chang bosgan oila surati turibdi. Suratda to'rt kishi: ota, ona, qizaloq va kichik bola. Bolaning yuzi tirnoq bilan chizib tashlangan.\n\nStul ostidan metall narsa yaltirodi. Bu eski kumush kalitga o'xshash, lekin sizdagi kalitdan farqli.",
        choices: [
          { text: "Ikkinchi kalitni olaman.", next: "upstairs", set: { hasSecondKey: true } },
          { text: "Suratni diqqat bilan tekshiraman.", next: "secret_room", set: { sawPhoto: true } }
        ]
      },

      upstairs: {
        kicker: "III bob",
        title: "Yuqori qavat",
        icon: "△",
        text: (flags) => {
          let t = "Yuqori qavatda uzun yo'lak va uchta eshik. Lekin siz pastda ko'rgan uchta eshik bilan bir xil emas edi. Bu uy haqiqatan ham o'zgarayapti.\n\nBirinchi eshik ortidan suv tomchilashi eshitiladi. Ikkinchisi butunlay jim. Uchinchi eshikning ostidan esa xira yorug'lik chiqmoqda.\n\n";
          if (flags.hasDiary) {
            t += "Kundalikdagi yozuv yodingizga tushdi: \"Oynali xonadagi soatni orqaga burish kerak.\" Yorug'lik chiqayotgan xonadan soat tiktogi eshitiladimi?";
          } else {
            t += "Devorlarda bolalar rasmlari osilgan. Har bir rasmda bitta yuz xira qilib o'chirilgan.";
          }
          return t;
        },
        choices: [
          { text: "Yorug'lik chiqayotgan eshikni ochaman.", next: "clock_room" },
          { text: "Jim eshikni tanlayman.", next: "secret_room" },
          { text: "Suv tovushi kelayotgan eshikni ochaman.", next: "bathroom" }
        ]
      },

      bathroom: {
        kicker: "III bob",
        title: "Qorong'i hammom",
        icon: "◌",
        text: "Hammom oynasi bug'langan. Kran o'zi ochilib, sovuq suv oqmoqda. Bug'langan oynada barmoq bilan yozilgan yozuv bor: \"ORQANGGA QARAMA\".\n\nYuragingiz duk-duk ura boshladi. Siz oynadagi aksingizga qaradingiz — aksingiz orqangizga qarab turardi. U sizga emas, sizning orqangizdagi nimadirga tikilardi.\n\nOrqangizdan mayin bolakay ovozi eshitildi: \"Siz ham bizga qo'shilasizmi?\"",
        choices: [
          { text: "Orqamga o'girilib qarayman.", next: "ending_bad_trapped" },
          { text: "Ko'zlarimni yumib, eshik tomon yuguraman.", next: "clock_room", set: { heardWhisper: true } }
        ]
      },

      secret_room: {
        kicker: "IV bob",
        title: "Yashirin xona",
        icon: "◈",
        text: (flags) => {
          let t = "Javon ortidagi yashirin eshik sizni kichik xonaga olib kirdi. Bu xona boshqa joylardan farqli — bu yerda chang yo'q, sham yonib turibdi. Kimdir bu yerga yaqinda kelgan.\n\nXona o'rtasida stol, stolda esa katta daftar. Daftarda uyga kirgan odamlarning ismlari yozilgan. Ro'yxat uzun. Oxirgi qatorda bo'sh joy bor.\n\n";
          if (flags.sawPhoto) {
            t += "Siz oshxonada ko'rgan suratni esladingiz. Ro'yxatdagi ismlardan biri surat orqasida yozilgan ism bilan bir xil. Bu uy odamlarni shunchaki qo'rqitmaydi — ularni saqlab qoladi.";
          } else {
            t += "Daftarning birinchi sahifasida yozuv bor: \"Uy himoya qiladi. Lekin har himoyaning narxi bor.\"";
          }
          return t;
        },
        choices: [
          { text: "Ro'yxatdagi bo'sh joyga ismimni yozaman.", next: "ending_neutral_guardian" },
          { text: "Daftardan bir varaq yirtib, dalil sifatida olaman va chiqaman.", next: "clock_room", set: { hasEvidence: true } },
          { text: "Xonadan tez chiqib, boshqa yo'l qidiraman.", next: "clock_room" }
        ]
      },

      clock_room: {
        kicker: "IV bob",
        title: "Soatlar xonasi",
        icon: "◷",
        text: (flags) => {
          let t = "Xona devorlariga o'nlab soatlar osilgan. Hammasi turli vaqtni ko'rsatadi, lekin hech biri yurmaydi. Xona o'rtasida katta mayatnikli soat turibdi. Uning oldida oynali shkaf bor.\n\n";
          if (flags.hasDiary || flags.heardWhisper) {
            t += "Kundalik va shivirlashlar yodingizga keldi. Bu o'sha xona. Chiqish yo'li shu yerda. Siz katta soatning orqasida kichik kalit teshigi borligini ko'rdingiz.";
          } else {
            t += "Oynali shkaf ichida yana bitta eshik ko'rinadi, lekin u qulflangan. Katta soatning tebranishi to'xtagan — xuddi nimanidir kutayotgandek.";
          }
          t += "\n\nUy birdan larzaga keldi. Derazalar taqirladi. Qayerdadir pastda eshiklar birin-ketin yopila boshladi. Vaqt kam.";
          return t;
        },
        choices: [
          { text: "Kalitni soatga qo'yib, orqaga buraman.", next: "final_door", requires: { hasKey: true } },
          { text: "Ikkinchi kalitni sinab ko'raman.", next: "final_door", requires: { hasSecondKey: true }, requiresNot: { hasKey: true } },
          { text: "Soatni kuch bilan orqaga burishga harakat qilaman.", next: "final_door", requiresNot: { hasKey: true, hasSecondKey: true } }
        ]
      },

      final_door: {
        kicker: "V bob",
        title: "Oxirgi eshik",
        icon: "✦",
        text: (flags) => {
          if (flags.hasKey && (flags.hasDiary || flags.heardWhisper)) {
            return "Kalit mos tushdi. Soat millari orqaga harakatlandi. Tik-tik-tik — birinchi marta ovoz. Oynali shkaf ochildi va uning ortida haqiqiy chiqish eshigi paydo bo'ldi.\n\nEshik ortidan toza havo va yomg'ir hidi keldi. Lekin orqangizda uyning ovozi eshitildi — bu safar g'azab emas, balki xayrlashuvdek: \"Ket. Lekin esla.\"\n\nSiz oldinga qadam qo'ydingiz.";
          } else if (flags.hasKey || flags.hasSecondKey) {
            return "Kalit zo'rg'a mos keldi. Soat g'ichirlab orqaga burildi. Oynali shkaf yarim ochildi. Chiqish yo'li ko'rindi, lekin uy buni oson qo'ymoqchi emas.\n\nDevorlar qimirladi, pol ostidan qo'llarga o'xshash soyalar chiqdi. Siz teshikdan o'tishga ulgurdingiz, lekin orqangizdan nimadir sizning ismingizni pichirladi.";
          }
          return "Kalitsiz soatni burish qiyin bo'ldi. Siz butun kuchingizni ishlatdingiz. Soat sindi, oynali shkaf yoriq ochildi.\n\nYoriqdan o'tish mumkin, lekin juda tor. Uy esa sizni qo'yib yuborishni istamayapti. Devorlar yaqinlashayotgandek tuyuldi.";
        },
        choices: [
          { text: "Kalit va kundalikdagi sir bilan eshikni ochaman.", next: "ending_good", requires: { hasKey: true, hasDiary: true } },
          { text: "Shivirlash eshitganimni eslab, kalitni buraman va chiqaman.", next: "ending_good", requires: { hasKey: true, heardWhisper: true }, requiresNot: { hasDiary: true } },
          { text: "Mavjud kalit bilan eshikni ochib, tashqariga chiqaman.", next: "ending_good", requires: { hasKey: true }, requiresNot: { hasDiary: true, heardWhisper: true } },
          { text: "Ikkinchi kalitni sinab, yo'lni ochaman.", next: "ending_good", requires: { hasSecondKey: true }, requiresNot: { hasKey: true } },
          { text: "Tor yoriqdan zo'rg'a o'taman.", next: "ending_neutral_guardian", requiresNot: { hasKey: true, hasSecondKey: true } }
        ]
      },

      ending_good: {
        kicker: "Yakun",
        title: "Erkinlik",
        icon: "☀",
        isEnding: true,
        endingId: "ah_good",
        endingType: "good",
        endingTitle: "Erkin chiqish",
        endingText: "Siz tashqariga chiqdingiz. Yomg'ir to'xtagan, tong yorishayotgan edi. Orqangizga o'girilib qarasangiz — uy joyida turardi, lekin derazalari qorong'i va jim edi.\n\nCho'ntagingizda o'sha uydan olib chiqqan narsa bor edi — dalil. Bu shunchaki tush emasligini bilardingiz.\n\nYo'l bo'yida ketayotganingizda, uzoqdan bir mashina chiroqlari ko'rindi. Hayot sizni qaytardi. Ammo ba'zan tunda, jimjitlikda, yog'och g'ichirlashini eslasangiz, yuragingiz sekin urishni boshlaydi.",
        endingHint: "To'g'ri kalit va to'g'ri ma'lumot sizni ozod qildi.",
        choices: []
      },

      ending_neutral_guardian: {
        kicker: "Yakun",
        title: "Qolish",
        icon: "◑",
        isEnding: true,
        endingId: "ah_neutral",
        endingType: "neutral",
        endingTitle: "Yangi qo'riqchi",
        endingText: "Siz uydan chiqa olmadingiz. Lekin uy sizga zarar ham bermadi. Soatlar sekin yurishni boshladi. Shamlar yonib turdi. Stol ustidagi daftar sizga ochiq turardi.\n\nKunlar o'tdi — yoki yillar. Tashqaridan ba'zan yangi odamlar kelardi. Siz ularga yo'l ko'rsatishga harakat qilardingiz. Ba'zilariga yordam berdingiz, ba'zilari eshitmadi.\n\nEndi bu uy sizni qo'rqitmaydi. Chunki siz uning bir bo'lagiga aylandingiz. Himoyachi. Lekin baribir, har kecha eshik tomon qaraysiz — ehtimol, kimdir sizni ham ozod qilar.",
        endingHint: "Uy hamma mehmonni yutmaydi. Ba'zilarini u saqlab qoladi.",
        choices: []
      },

      ending_bad_trapped: {
        kicker: "Yakun",
        title: "Devorlar ichida",
        icon: "●",
        isEnding: true,
        endingId: "ah_bad",
        endingType: "bad",
        endingTitle: "Uyning bir qismi",
        endingText: "Orqangizga o'girildingiz. Hammomdagi bug' tarqaldi va siz ko'rdingiz — yo'q. U yerda hech kim yo'q edi. Lekin eshik yopildi.\n\nSiz qichqirdingiz, lekin ovozingiz devorlarga singib ketdi. Oynadagi yuzingiz asta-sekin xiralashdi, avval ko'zlar, keyin lablar... so'ng butun yuz.\n\nEndi siz ham shu uyning ovozlaridan birisiz. Yangi mehmon kelganida, devor ortidan pichirlaysiz. Ogohlantirasiz. Yordam berasiz. Lekin hech kim eshitmaydi — xuddi siz avval eshitmaganingizdek.",
        endingHint: "Ba'zi ogohlantirishlarni e'tiborsiz qoldirishning og'ir narxi bor.",
        choices: []
      }
    }
  },
  /* ==========================================================
   *  3. SO'NGGI POYEZD
   * ========================================================== */
  {
    id: "last-train",
    title: "So'nggi Poyezd",
    tagline: "Bu bekatlar xaritada yo'q. Lekin poyezd to'xtamaydi.",
    description: "Tungi so'nggi poyezdga chiqqan yo'lovchi g'alati narsani sezadi: yo'lovchilar jim, bekatlar notanish, va chipta orqasida bitta yozuv bor.",
    duration: "8–10 daqiqa",
    intensity: "Yuqori",
    intensityLevel: 3,
    cover: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Tungi temir yo'l va poyezd",
    icon: "◉",
    accent: "#6d1f1f",
    startScene: "start",
    endings: [
      { id: "lt_good", title: "Tongi bekat", type: "good" },
      { id: "lt_neutral", title: "Cheksiz yo'l", type: "neutral" },
      { id: "lt_bad", title: "Oxirgi bekat", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Bo'sh platforma",
        icon: "◉",
        text: "Soat 23:47. Siz oxirgi poyezdni qo'lga kiritdingiz. Platforma deyarli bo'sh, faqat siz va uzoqdagi bitta soyali figura. Poyezd kelganda g'alati jimlik hukm surardi — na signal, na e'lon, na shovqin.\n\nVagonga kirganingizda issiq, eski chiroq nuri kutib oldi. Vagon deyarli to'la, lekin hamma yo'lovchi bir xil holatda: jim, harakatsiz, derazaga qarab o'tirgan.\n\nQo'lingizdagi chiptani tekshirdingiz. Orqa tomonida qo'lda yozilgan yozuv bor edi: \"Agar siz bu yozuvni o'qiyotgan bo'lsangiz, noto'g'ri poyezdga chiqdiz. Tushmang. Hozircha.\"",
        choices: [
          { text: "Chiptadagi yozuvni jiddiy qabul qilaman va joyimga o'tiraman.", next: "wagon", set: { hasTicket: true } },
          { text: "Darhol vagondan tushishga harakat qilaman.", next: "door_try" },
          { text: "Old vagonga borib, mashinistni topaman.", next: "conductor_compartment" }
        ]
      },

      door_try: {
        kicker: "II bob",
        title: "Yopiq eshiklar",
        icon: "▮",
        text: "Eshik tomon yugurdingiz, lekin eshiklar allaqachon yopilgan edi. Tugmani bosdingiz — hech narsa. Poyezd sekin harakatga keldi. Tashqaridagi platforma xiralashdi va qorong'uga singdi.\n\nOynadan qarasangiz, shahar chiroqlari birin-ketin o'chayotgandek ko'rinardi. Yo'lovchilardan biri sekin sizga burildi. Uning yuzi juda oqarib ketgan, ko'zlari esa qizargan edi.\n\n\"O'tiring,\" dedi u xotirjam ovozda. \"Hali vaqtingiz bor.\"",
        choices: [
          { text: "Uning yoniga o'tiraman va savol beraman.", next: "old_passenger", set: { metPassenger: true } },
          { text: "Undan uzoqlashib, boshqa vagonga o'taman.", next: "wagon" }
        ]
      },

      wagon: {
        kicker: "II bob",
        title: "Sokin vagon",
        icon: "◔",
        text: "Vagon bo'ylab yurdingiz. Yo'lovchilar har xil: yosh, qari, ish kiyimidagi, maktab sumkali. Hammasi jim. Hammasining ko'zi derazada. Ammo derazada shahar emas — faqat qorong'u va tuman.\n\nBir o'rindiqda eski xarita qoldirilgan. Uni ochsangiz, temir yo'l chizig'i bor, lekin bekat nomlari g'alati: \"Xotira\", \"Afsus\", \"Unutilgan ko'cha\", \"Oxirgi qaror\". Bu joylar hech qaysi xaritada yo'q.\n\nVagon oxirida konduktor xonasiga o'xshash eshik bor.",
        choices: [
          { text: "Xaritani olib, konduktor xonasiga boraman.", next: "conductor_compartment", set: { sawMap: true } },
          { text: "Yaqin atrofdagi yo'lovchidan so'rayman.", next: "old_passenger" }
        ]
      },

      old_passenger: {
        kicker: "III bob",
        title: "Jim yo'lovchi",
        icon: "◑",
        text: "Yonidagi keksaroq odam sekin sizga qaradi. Uning ko'zlari charchagan, lekin mehrli edi.\n\n\"Bu poyezd odamlarni olib ketadi,\" dedi u ohista. \"Lekin hammasi bir joyga emas. Ba'zilar uyiga qaytadi. Ba'zilar... qoladi.\"\n\nU sizga kichik metall token uzatdi. \"Bu mening bekatim uchun edi. Endi menga kerak emas. To'g'ri vaqtda konduktorga ko'rsating. U hamma narsani tushunadi.\"\n\nU yana derazaga qaradi va boshqa gapirmadi.",
        choices: [
          { text: "Tokenni olib, konduktor xonasiga boraman.", next: "conductor_compartment", set: { hasToken: true } },
          { text: "Tokenni olib, xaritani qidiraman.", next: "map_room", set: { hasToken: true } }
        ]
      },

      conductor_compartment: {
        kicker: "III bob",
        title: "Konduktor",
        icon: "▣",
        text: (flags) => {
          let t = "Konduktor xonasi tor va dim. Stolda fonus, eski daftar va choynak bor. Konduktor qora palto kiygan, yuzini soyabon ostida yashirgan odam edi.\n\n\"Chipta bormi?\" dedi u boshini ko'tarmay.\n\n";
          if (flags.hasTicket) {
            t += "Siz chiptani uzatdingiz. U orqasidagi yozuvni ko'rdi va boshini qimirlatdi. \"Demak, ogohlantirishni o'qibsiz. Yaxshi. Sizda hali tanlov bor.\"";
          } else {
            t += "Siz chipta haqida o'ylab qoldingiz. Konduktor sekin qaradi: \"Chipta sizda. Har doim bo'lgan. Siz shunchaki eslamaysiz.\"";
          }
          return t;
        },
        choices: [
          { text: "\"Bu poyezd qayerga ketayapti?\" deb so'rayman.", next: "map_room", set: { talkedConductor: true } },
          { text: "\"Meni tushirib qo'ying,\" deyman.", next: "control_room", set: { talkedConductor: true } }
        ]
      },

      map_room: {
        kicker: "IV bob",
        title: "Xarita xonasi",
        icon: "✦",
        text: (flags) => {
          let t = "Poyezdning old qismida kichik xona bor edi. Devoriga katta xarita osilgan. Xaritada chiziqlar doimo o'zgarib turardi — xuddi tirikdek.\n\nSiz o'z shaharingiz nomini qidirdingiz. Topdingiz. Lekin u juda uzoqda, xiraning chekkasida edi. U yerga borish uchun bitta yo'l bor: \"Xotira\" bekatidan o'tish kerak.\n\n";
          if (flags.sawMap) {
            t += "Siz ilgari ko'rgan xaritadagi \"Oxirgi qaror\" bekati endi yaqinlashayotganini ko'rdingiz. Chiroqlar miltilladi.";
          }
          if (flags.hasToken) {
            t += "\n\nCho'ntagingizdagi token isinib ketdi. Demak, u ishlaydi.";
          }
          return t;
        },
        choices: [
          { text: "\"Xotira\" bekatida tushishga qaror qilaman.", next: "station_platform", set: { choseMemory: true } },
          { text: "Poyezd boshqaruv xonasiga kiraman.", next: "control_room" }
        ]
      },

      control_room: {
        kicker: "IV bob",
        title: "Boshqaruv xonasi",
        icon: "◉",
        text: "Boshqaruv xonasida hech kim yo'q edi. Poyezd o'zi yurardi. Paneldagi oynada yozuv paydo bo'ldi: \"Keyingi bekat: OXIRGI QAROR.\"\n\nOld oynadan qarasangiz, temir yo'l qorong'uda ikki tomonga ajralardi. Chap tomon — yorug' bekat, u yerda odam siluetlari bor. O'ng tomon — tuman ichida yo'qolib ketadigan cheksiz yo'l.\n\nPanelda bitta tugma bor: \"Yo'nalishni almashtirish\".",
        choices: [
          { text: "Konduktor so'zlarini eslab, yorug' bekat tomon buraman.", next: "ending_good", requires: { talkedConductor: true } },
          { text: "Tokenni panelga qo'yib, yorug' bekat tomon buraman.", next: "ending_good", requires: { hasToken: true }, requiresNot: { talkedConductor: true } },
          { text: "Tugmani bosaman — qayerga olib borishini bilmayman.", next: "ending_neutral" },
          { text: "Hech narsaga tegmay, poyezd o'zi hal qilsin.", next: "ending_bad" }
        ]
      },

      station_platform: {
        kicker: "V bob",
        title: "Xotira bekati",
        icon: "☁",
        text: "Poyezd sekin to'xtadi. Tashqarida kichik, sokin bekat. Chiroqlar iliq nur taratardi. Bu yerda tanish hid bor edi — bolalikdagi yomg'ir hidi, onangiz pishirgan non hidi.\n\nPlatformada sizni kutayotgan odam bor edi. Uning yuzini aniq ko'rolmadingiz, lekin yuragingiz uni tanidi. \"Qaytishingiz kerak,\" dedi u mayin ovozda. \"Hali erta.\"\n\nPoyezd ortingizda signal berdi. Qolish yoki ketish vaqti keldi.",
        choices: [
          { text: "Poyezddan tushib, yorug'lik tomon boraman.", next: "ending_good" },
          { text: "Poyezdda qolaman. Bu yo'l hali tugamagan.", next: "ending_neutral" }
        ]
      },

      ending_good: {
        kicker: "Yakun",
        title: "Tongi bekat",
        icon: "☀",
        isEnding: true,
        endingId: "lt_good",
        endingType: "good",
        endingTitle: "Tongi bekat",
        endingText: "Poyezd yorug' bekatda to'xtadi. Eshiklar ochildi. Siz qadam qo'yganingizda iliq tong havosi yuzingizga tegdi. Bu oddiy, oddiy bekat edi — o'zingiz bilgan shahar.\n\nOrqangizga o'girilib qaradingiz. Poyezd yo'q edi. Platformada faqat siz turgandingiz. Qo'lingizda esa bitta chipta bor edi: \"Bir tomonlama emas. Kerak bo'lsa, qaytasan.\"\n\nSiz uyga qaytdingiz. Hayot davom etdi. Lekin siz endi har bir bekatni, har bir yo'lni boshqacha ko'rasiz. Chunki ba'zi yo'llar faqat xaritada emas, insonning o'zida ham bo'ladi.",
        endingHint: "To'g'ri qaror va yordam sizni uyga qaytardi.",
        choices: []
      },

      ending_neutral: {
        kicker: "Yakun",
        title: "Harakat davom etadi",
        icon: "◐",
        isEnding: true,
        endingId: "lt_neutral",
        endingType: "neutral",
        endingTitle: "Cheksiz yo'l",
        endingText: "Poyezd yana harakatlandi. Siz o'rindig'ingizga o'tirdingiz. Tashqaridagi tuman qalinlashdi, lekin bu qo'rquv emas edi. Bu sukut edi.\n\nBoshqa yo'lovchilar ham jim o'tirishardi. Ba'zan yangi bekatlarda kimdir tushardi, kimdir chiqardi. Siz esa hali o'z bekatingizni topmadingiz.\n\nBalki keyingi bekat. Balki undan keyingisi. Poyezd yuradi, va siz uchun vaqt hozircha to'xtab turibdi.",
        endingHint: "Siz tirik qoldingiz, lekin javob topilmadi. Boshqa yo'l ham bor edi.",
        choices: []
      },

      ending_bad: {
        kicker: "Yakun",
        title: "Oxirgi manzil",
        icon: "●",
        isEnding: true,
        endingId: "lt_bad",
        endingType: "bad",
        endingTitle: "Oxirgi bekat",
        endingText: "Poyezd to'xtamadi. Yorug' bekat orqada qoldi. Tuman qalinlashdi, vagon chiroqlari birin-ketin o'chdi.\n\nSiz harakatlana olmadingiz. O'rindiq qo'llaringizni ushlab turgandek edi. Yo'lovchilar yo'qolib bordi — avval soyalar, keyin jimlik.\n\nEkranda oxirgi yozuv paydo bo'ldi: \"Siz bekatni tanlamadingiz. Shuning uchun bekat sizni tanladi.\"\n\nPoyezd qorong'u tunnelga kirdi. Va u yerdan hech qachon chiqmagan.",
        endingHint: "Tanlov qilmaslik ham — bu tanlov. Va uning ham narxi bor.",
        choices: []
      }
    }
  },

  /* ==========================================================
   *  4. QORA QO'NG'IROQ
   * ========================================================== */
  {
    id: "black-call",
    title: "Qora Qo'ng'iroq",
    tagline: "O'lgan odam qo'ng'iroq qilmaydi. Odatda.",
    description: "Siz bir hafta oldin vafot etgan do'stingizning raqamidan qo'ng'iroq qabul qilasiz. Uning ovozi sizdan faqat bitta narsani so'raydi: yordam.",
    duration: "8–10 daqiqa",
    intensity: "Juda yuqori",
    intensityLevel: 3,
    cover: "https://images.unsplash.com/photo-1512446816042-444d641267d4?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Qorong'ida yonib turgan eski telefon",
    icon: "☎",
    accent: "#7a1010",
    startScene: "start",
    endings: [
      { id: "bc_good", title: "Uzlgan aloqa", type: "good" },
      { id: "bc_neutral", title: "Jim qo'ng'iroq", type: "neutral" },
      { id: "bc_bad", title: "Oxirgi javob", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Notanish raqam emas",
        icon: "☎",
        text: "Tun soat 02:13. Telefoningiz tebranib uyg'ondi. Ekranda ism yonib turardi: **Sardor**.\n\nMuammo shunda ediki, Sardor bir hafta oldin avtohalokatda vafot etgan edi. Siz uning dafnida bo'lgansiz. Siz uning qabri ustiga gul qo'ygansiz.\n\nTelefon jiringlashi to'xtamadi. Xona soviy boshladi. Deraza yopiq, lekin parda ichkariga qarab qimirladi. Ekrondagi ism o'chmadi.",
        choices: [
          { text: "Qo'ng'iroqni ko'taraman.", next: "answer", set: { answered: true } },
          { text: "Qo'ng'iroqni rad etaman, lekin yozuvni o'qiyman.", next: "voicemail" },
          { text: "Telefonni o'chirib qo'yaman.", next: "phone_off" }
        ]
      },

      answer: {
        kicker: "II bob",
        title: "Sardorning ovozi",
        icon: "◉",
        text: "\"Salom...\" Ovozi xuddi Sardorniki. Biroq ichida suvoq bor, go'yo uzoq quvur ichidan gapirayotgandek.\n\n\"Menga yordam ber. Men noto'g'ri joydaman. Ular meni qo'yib yubormayapti. Eshik ortida turibdi.\"\n\nSizning tomog'ingiz quridi. \"Sardor, bu qanday hazil?\" deb pichirladingiz.\n\nUning ovozi keskin o'zgardi: \"Hazil emas. Orqangga qaramagin. Hozir u sening xonangda.\" Shu zahoti telefon uzildi.",
        choices: [
          { text: "Sekin orqamga o'girilaman.", next: "behind_you" },
          { text: "Qaramayman va chiroqni yoqaman.", next: "lights_on", set: { stayedCalm: true } }
        ]
      },

      voicemail: {
        kicker: "II bob",
        title: "Ovozli xabar",
        icon: "✉",
        text: "Qo'ng'iroq to'xtadi. Bir soniya jimlik. Keyin ovozli xabar keldi.\n\nSiz play tugmasini bosdingiz. Avval faqat shovqin. So'ng Sardorning ovozi: \"Sen eshityapsanmi? Yaxshi... gapiraman. Men halokatda yolg'iz emas edim. Mashinada yana kimdir bor edi. U hozir seni kuzatyapti.\"\n\nXabar oxirida boshqa bir ovoz qo'shildi — past, xirillagan ovoz: \"Navbat seniki.\"",
        choices: [
          { text: "Xabarni qayta-qayta tinglab, fonni aniqlayman.", next: "analyze", set: { hasClue: true } },
          { text: "Qo'rqib, darhol do'stimning onasiga qo'ng'iroq qilaman.", next: "call_mother" }
        ]
      },

      phone_off: {
        kicker: "II bob",
        title: "O'chgan ekran",
        icon: "◌",
        text: "Siz telefonni o'chirdingiz. Xona jim. Juda jim.\n\nLekin bir daqiqadan keyin o'chgan telefoningiz yana jiringladi. Ekran qora, lekin qo'ng'iroq ovozi xuddi shu. Jiringlash bilan birga devorga soyalar tushdi — xonada sizdan boshqa hech kim yo'q edi.\n\nTelefon o'z-o'zidan yondi. Ekranda bitta SMS: \"O'chirish bilan qutulmaysan. Eshikni qulflagin.\"",
        choices: [
          { text: "Eshikni qulflayman.", next: "lights_on", set: { lockedDoor: true } },
          { text: "Uydan chiqib ketaman.", next: "hallway_escape" }
        ]
      },

      behind_you: {
        kicker: "III bob",
        title: "Orqangizda",
        icon: "◐",
        text: "Siz sekin o'girildingiz.\n\nXona bo'sh edi. Lekin devordagi soyangiz... u siz bilan bir vaqtda o'girilmagan. Soyangiz hali ham sizga qarab turardi. Uning boshi g'ayritabiiy burchakka egilgan.\n\nSoyangizning og'zidan sizning ovozingiz chiqdi: \"Nega javob berding? Endi u yo'l topdi.\"",
        choices: [
          { text: "Chiroqni yoqaman va soyadan uzoqlashaman.", next: "lights_on" },
          { text: "Soyaga: \"Sardor, senmisan?\" deb so'rayman.", next: "ending_bad" }
        ]
      },

      analyze: {
        kicker: "III bob",
        title: "Xabardagi iz",
        icon: "▣",
        text: "Quloqchin taqib, xabarni yana tingladingiz. Bu safar shovqin ichidan bir narsani ajratdingiz: mayoq ovozi. Dengiz yaqinidagi eski mayoq.\n\nSardor halokatdan oldin qayerga ketayotganini aytgandi: \"Eski mayoq tomon boraman, bir ish bor.\" Siz buni eslamagandingiz.\n\nYana bir detal: xabar fonida shivirlash bor edi. \"Eshikni ochma... ochma... ochma...\" Bu Sardorning ovozi emas edi. Bu sizning ovozingizga o'xshardi.",
        choices: [
          { text: "Bu dalil bilan politsiyaga qo'ng'iroq qilaman.", next: "ending_good" },
          { text: "Yolg'iz o'zim eski mayoq tomon boraman.", next: "lighthouse" }
        ]
      },

      call_mother: {
        kicker: "III bob",
        title: "Boshqa tomondagi jimlik",
        icon: "☁",
        text: "Sardorning onasiga qo'ng'iroq qildingiz. U uzoq chalindan keyin ko'tardi. Ovozi yig'idan bo'g'iq edi.\n\n\"Iltimos, meni bezovta qilmang,\" dedi u. \"Bugun tunda... uning telefoni yana yonib ketdi. Men o'zim ham qo'ng'iroqni eshitdim.\"\n\nU sizga faqat bitta gap aytdi: \"Agar u yana qo'ng'iroq qilsa, javob berma. U allaqachon Sardor emas.\"",
        choices: [
          { text: "Maslahatga quloq solib, uyda qolaman va eshikni qulflayman.", next: "lights_on", set: { stayedCalm: true } },
          { text: "Hammasini bilish uchun mayoq tomon boraman.", next: "lighthouse" }
        ]
      },

      lights_on: {
        kicker: "IV bob",
        title: "Yorug'likdagi haqiqat",
        icon: "◷",
        text: "Chiroqni yoqdingiz. Xona yana oddiy ko'rindi. Nafasingizni rostlab, stulga o'tirdingiz.\n\nTelefon yana tebrandi. Bu safar qo'ng'iroq emas. Video xabar. Ochib ko'rdingiz: qorong'i yo'lak, titroq kamera. Videoda sizning eshigingiz ko'rinardi. Video hozir yozilayotgandek edi.\n\nKamera sekin yuqoriga ko'tarildi va ekran qorayib ketdi. SMS keldi: \"Men kirishga ruxsat kutyapman.\"",
        choices: [
          { text: "Hech qachon ruxsat bermayman. Telefonni sindirib tashlayman.", next: "ending_good", requires: { stayedCalm: true } },
          { text: "Qo'rquvdan: \"Kim bo'lsang ham ket!\" deb baqiraman.", next: "ending_neutral" },
          { text: "Eshikni ochib: \"Ko'rsat o'zingni!\" deyman.", next: "ending_bad" }
        ]
      },

      hallway_escape: {
        kicker: "IV bob",
        title: "Qochish",
        icon: "▮",
        text: "Siz koridor bo'ylab yugurdingiz. Zinapoya, lift, tashqaridagi tun. Ko'cha bo'm-bo'sh.\n\nOrqangizdan telefoningizda yana Sardorning ovozi baland chiqdi — siz telefonni o'chirgan edingizku! \"Qochish foydasiz. Men signalman. Men simlardaman.\"\n\nKo'cha chirog'i miltilladi. Qarshingizdagi oynada o'zingizning aksingiz yonida ikkinchi siluet paydo bo'ldi.",
        choices: [
          { text: "Odamlar bor joyga, 24/7 do'konga yuguraman.", next: "ending_neutral" },
          { text: "Oynaga qarab, siluet bilan gaplashaman.", next: "ending_bad" }
        ]
      },

      lighthouse: {
        kicker: "IV bob",
        title: "Eski mayoq",
        icon: "▲",
        text: "Mayoq yo'li sovuq va tumanli edi. Eski darvoza ochiq turardi. Ichkarida chang, tuz hidi va singan oynalar.\n\nYuqoriga ko'tarilganingizda, mayoq fonari yonida Sardorning telefonini topdingiz. Ekran yorqin edi. Unda yozilgan matn bor edi: \"Agar buni topding bo'lsa, demak u seni ham chaqirdi.\"\n\nOrqangizdan zinapoyada qadam tovushi eshitildi. Sekin. Og'ir. Nam.",
        choices: [
          { text: "Telefonni dalil sifatida olib, yashirinaman.", next: "ending_good", set: { hasClue: true } },
          { text: "Qadam tovushi tomon yuraman.", next: "ending_bad" }
        ]
      },

      ending_good: {
        kicker: "Yakun",
        title: "Aloqa uzildi",
        icon: "☀",
        isEnding: true,
        endingId: "bc_good",
        endingType: "good",
        endingTitle: "Uzlgan aloqa",
        endingText: "Siz qo'rquvga taslim bo'lmadingiz. Dalillarni saqladingiz, eshikni ochmadingiz va haqiqatni yuzaga chiqardingiz.\n\nErtalab politsiya eski mayoqdan Sardorning telefonini va boshqa topilmalarni olib ketdi. Tergov boshlandi. Ba'zi sirlar qorong'uda qolmadi.\n\nShundan keyin tunda telefon jiringlasa, yuragingiz tez uradi. Lekin endi bilasiz: har bir ovozga javob berish shart emas. Ba'zi qo'ng'iroqlar — faqat tuzoq.",
        endingHint: "Siz sovuqqonlikni saqlab, eng xavfsiz yakunni topdingiz.",
        choices: []
      },

      ending_neutral: {
        kicker: "Yakun",
        title: "Tinch emas tun",
        icon: "◐",
        isEnding: true,
        endingId: "bc_neutral",
        endingType: "neutral",
        endingTitle: "Jim qo'ng'iroq",
        endingText: "O'sha tun hech nima bo'lmadi. Hech kim eshikni buzmadi. Hech kim ichkariga kirmadi.\n\nLekin ertalab telefoningizda 13 ta o'tkazib yuborilgan qo'ng'iroq bor edi. Hammasi Sardordan. Oxirgi SMS esa juda qisqa edi: \"Yaxshi. Bugun emas.\"\n\nSiz tirik qoldingiz. Ammo har kecha soat 02:13 da telefoningizga qarab qo'yasiz. Va u tebranishini kutasiz.",
        endingHint: "Siz qutuldingiz, lekin qo'rquv butunlay ketmadi.",
        choices: []
      },

      ending_bad: {
        kicker: "Yakun",
        title: "Javob",
        icon: "●",
        isEnding: true,
        endingId: "bc_bad",
        endingType: "bad",
        endingTitle: "Oxirgi javob",
        endingText: "Siz javob berdingiz. Siz eshik ochdingiz. Siz qadam qo'ydingiz.\n\nQorong'ulik sekin ichkariga kirdi — sovuq, nam va og'ir. Telefoningiz qulab tushdi, ekran yorug'ida oxirgi marta o'zingizning yuzingizni ko'rdingiz.\n\nErtasi kuni qo'shnilar hech qanday shovqin eshitmaganini aytishdi. Faqat bitta narsa bor edi: telefoningiz soat 02:13 da o'z-o'zidan qo'ng'iroq qila boshlagan. Va u endi hech qachon to'xtamagan.",
        endingHint: "Ba'zi ovozlar yordam so'ramaydi. Ular faqat eshik izlaydi.",
        choices: []
      }
    }
  },

  /* ==========================================================
   *  5. 313-XONA
   * ========================================================== */
  {
    id: "room-313",
    title: "313-Xona",
    tagline: "Bu xonaga kirganlar ro'yxatda bor. Chiqganlar esa yo'q.",
    description: "Kech qolgan mehmon eski mehmonxonadagi yagona bo'sh xona — 313-xonaga joylashadi. Tunda xona devorlari uning sirlarini ayta boshlaydi.",
    duration: "9–12 daqiqa",
    intensity: "Juda yuqori",
    intensityLevel: 3,
    cover: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Qorong'i eski mehmonxona yo'lagi",
    icon: "▣",
    accent: "#6b1414",
    startScene: "start",
    endings: [
      { id: "r313_good", title: "Tongdagi chiqish", type: "good" },
      { id: "r313_neutral", title: "Mehmon ro'yxati", type: "neutral" },
      { id: "r313_bad", title: "To'rtinchi devor", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Yagona bo'sh xona",
        icon: "▣",
        text: "Tungi yomg'ir yo'lni yopib qo'ydi. Oldingizda faqat eski \"Luna\" mehmonxonasi bor edi. Administrator — oqarib ketgan yuzli, jim odam — sizga bitta kalit uzatdi.\n\n\"313-xona. Boshqa joy yo'q,\" dedi u ko'zlaringizga qaramay.\n\nLift ishlamasdi. Siz zinapoya bilan uchinchi qavatga chiqqandingiz, yo'lakdagi hamma eshiklar yangi ko'rinardi. Faqat 313-xonaning eshigi eski, tirnoq izlari bor va ostidan sovuq shamol chiqib turardi.",
        choices: [
          { text: "Kalitni burab, ichkariga kiraman.", next: "inside" },
          { text: "Avval yo'lak oxiridagi derazadan tashqarini tekshiraman.", next: "hall_window", set: { sawWindow: true } }
        ]
      },

      hall_window: {
        kicker: "II bob",
        title: "Yo'lak oynasi",
        icon: "◐",
        text: "Yo'lak oxiridagi deraza loyqa edi. Siz artib ko'rganingizda pastdagi mashinalar to'xtash joyini ko'rdingiz. Sizning mashinangiz yolg'iz turardi.\n\nLekin deraza aksida orqangizda turgan yo'lakda bir narsa bor edi. Uzoqdagi 313-xona eshigi ochiq. Eshik oldida uzun, qorong'i siluet.\n\nSiz orqangizga o'girildingiz — yo'lak bo'sh. 313-xona yopiq. Ammo kalit teshigidan qora suyuqlikdek soya oqib chiqayotganini ko'rdingiz.",
        choices: [
          { text: "Xonaga kiraman. Bu shunchaki charchoq deb o'ylayman.", next: "inside" },
          { text: "Administratorga qaytib, boshqa xona so'rayman.", next: "admin" }
        ]
      },

      admin: {
        kicker: "II bob",
        title: "Bo'sh resepsiya",
        icon: "◌",
        text: "Pastga tushdingiz. Resepsiya bo'sh edi. Administrator yo'q. Qo'ng'iroqni bosdingiz — hech kim kelmadi.\n\nMehmonlar daftarini varaqladingiz. 313-xonada oxirgi mehmon 1998-yilda qayd etilgan. Ismi: sizning ismingiz.\n\nQorong'uda yuqori qavatdan qadam tovushi eshitildi. Kimdir 313-xona tomon yurardi. So'ng sizning ovozingiz bilan pichirladi: \"Kutib turibman.\"",
        choices: [
          { text: "Qochib chiqishga harakat qilaman.", next: "exit_try" },
          { text: "Jasorat yig'ib, 313-xonaga qaytaman.", next: "inside", set: { knowsRegister: true } }
        ]
      },

      inside: {
        kicker: "II bob",
        title: "Xona ichi",
        icon: "☾",
        text: "Xona sovuq va nam. Karavot ustida eski ko'rpa. Devorlarda yoriqlar. Burchakda katta oyna.\n\nEshik ortingizdan yopildi. Qulfning ichidan hech qanday ovoz chiqmadi, lekin eshik endi ochilmadi.\n\nOynada aksingiz ko'rindi. Siz charchagansiz, ko'zlaringiz bo'sh. Lekin aksingiz sizga qarab jilmaydi. Aksingiz sizdan oldin harakatlanadi.",
        choices: [
          { text: "Oynani tekshiraman.", next: "mirror", set: { lookedMirror: true } },
          { text: "Oynaga qaramay, hammomni tekshiraman.", next: "bathroom" },
          { text: "Derazani sindirib chiqishga urinaman.", next: "window_escape" }
        ]
      },

      bathroom: {
        kicker: "III bob",
        title: "Hammomdagi yozuv",
        icon: "◔",
        text: "Hammom devorida qizil rang bilan yozilgan so'zlar bor edi. Qon emas — eski bo'yoq. Lekin yozuvlar sizni muzlatdi:\n\n\"Oynaga qarama. U seni takrorlaydi. U seni almashtiradi.\"\n\nLavaboda sovuq suv oqardi. Suv ichida soch tolalari aylanardi. Yuqoriga qarasangiz, shift ventilatsiyasidan nimadir nafas olayotgandek shovqin keldi.\n\nBirdan xonadan oynaning sinish tovushi eshitildi.",
        choices: [
          { text: "Xonaga yugurib chiqaman.", next: "mirror" },
          { text: "Hammom eshigini ichkaridan qulflayman.", next: "locked_bathroom", set: { hidInBath: true } }
        ]
      },

      locked_bathroom: {
        kicker: "III bob",
        title: "Qulflangan joy",
        icon: "▮",
        text: "Siz hammomga qamaldingiz. Tashqarida qadamlar yaqinlashdi. Sekin. O'lchab. Har qadamda pol yog'ochi ingradi.\n\nEshik ortidan yumshoq ovoz keldi: \"Nega yashirinyapsan? Men sendan yomon emasman. Men — sening charchagan qismingman.\"\n\nEshik tutqichi sekin burila boshladi. Qulf titradi.",
        choices: [
          { text: "Tutqichni ushlab, bor kuchim bilan tortaman.", next: "final_room", set: { resisted: true } },
          { text: "Qo'limni bo'shataman... va eshik ochiladi.", next: "ending_bad" }
        ]
      },

      mirror: {
        kicker: "III bob",
        title: "Siniq oyna",
        icon: "◈",
        text: "Oyna oldida turdingiz. Aksingiz ham turardi. Lekin uning orqasida xona boshqacha edi: devorlar chirigan, karavotda qora siluet o'tirgan, va shift tomchilanardi.\n\nAksingiz lablarini qimirlatdi: \"Sen bu xonaga tasodifan kelmading. Ro'yxatda isming bor edi.\"\n\nOyna yuzasida tirnoq izi paydo bo'ldi — ichkaridan chizilgandek. Siz o'zingizga qaradingiz... va aksingiz ko'z yumdi. Siz yumgansiz yo'q.",
        choices: [
          { text: "Oynani sindiraman.", next: "final_room", set: { brokeMirror: true } },
          { text: "Ko'zlarimni yumib, orqaga chekinaman.", next: "window_escape" },
          { text: "Aksimga gapiraman: \"Nima istaysan?\"", next: "ending_bad" }
        ]
      },

      window_escape: {
        kicker: "IV bob",
        title: "Deraza",
        icon: "☁",
        text: "Deraza tomon yugurdingiz. Tashqarida yomg'ir, pastda bo'r. Qochish mumkin, lekin xavfli.\n\nOrqangizda xona qorayib bordi. Oyna ichidan aksingiz sizni kuzatardi. U sizga qarab bosh chayqadi — bu safar xayrlashuv emas, balki masxara edi.\n\nDeraza qulfi zanglagan. Uni ochish uchun kuch kerak.",
        choices: [
          { text: "Qulfni majburan ochib, pastga tushaman.", next: "ending_neutral" },
          { text: "To'xtab, oxirgi marta xonani tekshiraman.", next: "final_room" }
        ]
      },

      exit_try: {
        kicker: "III bob",
        title: "Yopiq chiqish",
        icon: "▮",
        text: "Mehmonxonaning asosiy eshigi yopiq edi. Zanjir ham, qulf ham tashqaridan emas, ichkaridan qo'yilgandek edi.\n\nOrqangizda resepsiya stolida telefon jiringladi. Ko'tarib qo'ydingiz.\n\n\"313-xonaga qayting,\" dedi administratorning ovozi. \"Siz hali ro'yxatdan chiqmagansiz.\" Telefon uzildi. Lekin go'shakdan sizning o'zingizning nafasi eshitildi.",
        choices: [
          { text: "Majbur bo'lib 313-xonaga qaytaman.", next: "inside" },
          { text: "Favqulodda chiqish eshigini qidiraman.", next: "ending_neutral" }
        ]
      },

      final_room: {
        kicker: "V bob",
        title: "Ro'yxatdan chiqish",
        icon: "✦",
        text: (flags) => {
          let t = "Xona endi butunlay o'zgardi. Devorlar yopishdi, shift pastladi. Karavot ustidagi daftar ochildi. Unda bitta yozuv bor: \"Chiqish uchun o'z nomingni o'chir.\"\n\n";
          if (flags.knowsRegister) {
            t += "Pastdagi mehmonlar daftarini esladingiz. Bu xona sizni oldinroq \"tanlagan\" edi. Lekin tanlov sizniki.";
          }
          if (flags.brokeMirror) {
            t += "\n\nSiniq oyna ortida kichik kalit bor edi. U favqulodda chiqish eshigiga tegishli edi.";
          } else if (flags.resisted) {
            t += "\n\nSiz qarshilik ko'rsatdingiz. Xona bu holatni yoqtirmadi — devorlardagi shovqin kuchaydi, lekin eshik yorilib ochildi.";
          } else {
            t += "\n\nXona sizni sinamoqda. Qaysi yo'lni tanlashingiz hammasini hal qiladi.";
          }
          return t;
        },
        choices: [
          { text: "Kalitni olib, favqulodda chiqishdan qochaman.", next: "ending_good", requires: { brokeMirror: true } },
          { text: "Eshikni shoulder bilan urib ochaman va yuguraman.", next: "ending_good", requires: { resisted: true }, requiresNot: { brokeMirror: true } },
          { text: "Daftardan nomimni o'chiraman.", next: "ending_good", requires: { knowsRegister: true }, requiresNot: { brokeMirror: true, resisted: true } },
          { text: "Charchab, karavotga o'tiraman.", next: "ending_bad" },
          { text: "Deraza tomon yuguraman.", next: "ending_neutral", requiresNot: { brokeMirror: true, resisted: true, knowsRegister: true } }
        ]
      },

      ending_good: {
        kicker: "Yakun",
        title: "Erkin nafas",
        icon: "☀",
        isEnding: true,
        endingId: "r313_good",
        endingType: "good",
        endingTitle: "Tongdagi chiqish",
        endingText: "Siz chiqishga erishdingiz. Yomg'ir to'xtagan, tong oqarayotgan edi. Mehmonxona ortda qoldi — sokin, eski va go'yo hech narsa bo'lmagandek.\n\nYo'lda to'xtab orqangizga qaradingiz. 313-xonaning derazasida chiroq bir lahza yondi va o'chdi.\n\nDaftarda endi sizning ismingiz yo'q edi. Siz chiqib ketdingiz. Bu safar haqiqatan ham.",
        endingHint: "Siz to'g'ri dalil va qat'iyat bilan qutuldingiz.",
        choices: []
      },

      ending_neutral: {
        kicker: "Yakun",
        title: "Tirik, lekin...",
        icon: "◐",
        isEnding: true,
        endingId: "r313_neutral",
        endingType: "neutral",
        endingTitle: "Mehmon ro'yxati",
        endingText: "Siz mehmonxonadan chiqib ketdingiz. Tanangiz tirik, lekin ichingizda sovuq qoldi.\n\nBir necha kundan keyin pochta orqali kichik konvert keldi. Ichida \"Luna\" mehmonxonasi kvitansiyasi bor edi. Unda yozilgan: \"313-xona. To'lov kutilmoqda. Qaytishingizni kutamiz.\"\n\nSiz kvitansiyani yirtib tashladingiz. Lekin o'sha kecha tushingizda yana o'sha yo'lakni ko'rdingiz.",
        endingHint: "Siz qochdingiz, ammo hikoya butunlay yopilmadi.",
        choices: []
      },

      ending_bad: {
        kicker: "Yakun",
        title: "Qolgan mehmon",
        icon: "●",
        isEnding: true,
        endingId: "r313_bad",
        endingType: "bad",
        endingTitle: "To'rtinchi devor",
        endingText: "Xona sizni qabul qildi. Chiroq o'chdi. Ovozingiz devorlarga singdi.\n\nErtalab administrator mehmonlar daftariga yangi yozuv qo'shdi. Xuddi har doimgidek, xotirjam qo'l bilan.\n\n313-xona yana bo'sh ko'rinardi. Lekin oyna ichida kimdir har doim turardi — yangi mehmonlarni kutib.",
        endingHint: "Ba'zi xonalar mehmon emas, yangi egasi izlaydi.",
        choices: []
      }
    }
  },

  /* ==========================================================
   *  6. KO'ZGUDAGI QO'SHNI
   * ========================================================== */
  {
    id: "mirror-neighbor",
    title: "Ko'zgudagi Qo'shni",
    tagline: "Qarshi derazadagi odam sizning harakatingizni takrorlaydi... deyarli doim.",
    description: "Kechqurun qarshi binodagi yorug' derazada o'zingizga o'xshagan bir kishini ko'rasiz. Lekin u binoda bunday xona yo'qligini keyinroq bilasiz.",
    duration: "9–11 daqiqa",
    intensity: "Juda yuqori",
    intensityLevel: 3,
    cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Tundagi yorug' derazalar",
    icon: "◫",
    accent: "#7d1b1b",
    startScene: "start",
    endings: [
      { id: "mn_good", title: "Yorug' devor", type: "good" },
      { id: "mn_neutral", title: "Bo'sh xona", type: "neutral" },
      { id: "mn_bad", title: "Aks olish", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Qarshi deraza",
        icon: "◫",
        text: "Soat 23:40. Yomg'ir derazaga mayin uriladi. Qarshi binoning to'rtinchi qavatida bitta yorug' deraza bor — oddiy narsa emas edi.\n\nUndagi odam xuddi siz kiyingan kiyimni kiygan, xuddi sizdek stulda o'tiradi. Siz qo'lingizni ko'tardingiz. U ham ko'tardi... lekin bir soniya kechroq.\n\nYuragingiz muzlab qoldi. Siz bu binoda hech kimni tanimaysiz.",
        choices: [
          { text: "Qo'limni yana ko'tarib, unga ishora qilaman.", next: "window_watch", set: { waved: true } },
          { text: "Derazani yopaman va chiroqni o'chiraman.", next: "dark_room" },
          { text: "Qarshi binoning podeziga tushaman.", next: "hallway", set: { wentDown: true } }
        ]
      },

      window_watch: {
        kicker: "II bob",
        title: "Kechikkan aks",
        icon: "◐",
        text: "Siz qo'lingizni qimirlatdingiz. U xuddi shunday qildi. Siz boshningizni chayqadingiz — u ham.\n\nKeyin siz hech qilmaydigan bir narsani qildi: u birdan orqasini o'girdi. Deraza ichida uning yuzi yo'qoldi, faqat qora sochlar va egilgan yelka qoldi.\n\nBir soniyadan keyin u yana sizga qaradi. Bu safar jilmayayotgan edi. Siz esa jilmaymagan edingiz.",
        choices: [
          { text: "Pod'ezga tushib, o'sha xonani topaman.", next: "hallway" },
          { text: "Chiroqni o'chirib, hech narsa ko'rmaslikka harakat qilaman.", next: "dark_room" }
        ]
      },

      dark_room: {
        kicker: "II bob",
        title: "O'chirilgan chiroq",
        icon: "☾",
        text: "Xonani qorong'uga cho'mdirdingiz. Lekin qarshi deraza hali ham yonib turardi. U sizga qarab o'tiraverdi.\n\nOrqangizdagi devorda nimadir qimirladi. Yalang'och oyoq yoki qo'ldek narsa devorga tegdi. Chiroqni qayta yoqqaningizda devorda sizning kaft izingiz bor edi — lekin siz devorga tegmagansiz.",
        choices: [
          { text: "Hammom oynasiga qarayman.", next: "mirror_check", set: { lookedMirror: true } },
          { text: "Qarshi binoga boraman.", next: "hallway" }
        ]
      },

      hallway: {
        kicker: "II bob",
        title: "4-xonadon, 7-qavat",
        icon: "▮",
        text: "Pod'ezd eski, chiroqlar miltillaydi. Zinapoya devorida kvartiralar ro'yxati osilgan: 71, 72, 73... va 75. 74-xona yo'q.\n\nLekin to'rtinchi qavatda — siz ko'rgan yorug' deraza aynan shu joyda — 74-raqamli eshik turardi. Bo'yoq ustidan yangi raqam yopishtirilgandek, cheti ko'tarilib turibdi.",
        choices: [
          { text: "Boshqaruv xonasiga kirib, eski ro'yxatni tekshiraman.", next: "registry", set: { sawRegistry: true } },
          { text: "To'g'ridan-to'g'ri 74-eshik oldiga boraman.", next: "neighbor_door" }
        ]
      },

      registry: {
        kicker: "III bob",
        title: "O'chirilgan xona",
        icon: "▣",
        text: "Chang bosgan daftarni ochdingiz. 1996-yilda 74-xona ro'yxatdan chiqarilgan. Sabab ustida qisqa yozuv bor: \"Aholi yo'q. Oyna qolgan.\"\n\nKeyingi sahifada, xuddi o'sha yilning o'zida, boshqa bir qator bor edi. Unda sizning ismingiz va sizning uy manzilingiz yozilgan. Siz bu binoda hech qachon yashamagansiz.",
        choices: [
          { text: "74-eshik oldiga boraman.", next: "neighbor_door" },
          { text: "Uyingizga qaytib, oynani tekshiraman.", next: "mirror_check" }
        ]
      },

      mirror_check: {
        kicker: "III bob",
        title: "Oynadagi mehmon",
        icon: "◈",
        text: "Hammom oynasi oldida to'xtadingiz. Oynada qarshi binoning yorug' derazasi aks etardi... lekin o'zingiz yo'q edingiz.\n\nO'rnida u turardi. Sizning yuzingiz, sizning kiyimingiz, lekin ko'zlari sovuq va begona. U lablarini sekin qimirlattirdi: \"Men seni almashtirish uchun keldim. Qarshingdagi men emas, men bu yerdaman.\"\n\nSiz orqangizga o'girildingiz — orqangizda hech kim yo'q.",
        choices: [
          { text: "Oynaga qo'limni qo'yaman.", next: "final_confrontation", set: { touchedMirror: true } },
          { text: "Oynani mato bilan yopib qo'yaman.", next: "ending_neutral" },
          { text: "Yana oynaga tikilib: \"Biz kimmiz?\" deyman.", next: "ending_bad" }
        ]
      },

      neighbor_door: {
        kicker: "III bob",
        title: "74-eshiq",
        icon: "🚪",
        text: "Eshik ostidan sizning uyingizdagi chiroqning sariq nuri chiqib turardi. Qo'ng'iroq tugmasini bossangiz, ichkaridan sizning ovozingiz eshitildi:\n\n\"Kir. Nega kutib turibsan?\"\n\nQo'lingiz cho'ntagingizdagi o'z kalitingizga tegdi. U eshikka yaqinlashganda qulf o'z-o'zidan qulflandi.",
        choices: [
          { text: "Eshikni ochaman.", next: "apartment_inside" },
          { text: "O'z kalitimni sinab ko'raman.", next: "apartment_inside", set: { keyMatched: true } },
          { text: "Qo'rqib, orqamga chekinaman.", next: "ending_neutral" }
        ]
      },

      apartment_inside: {
        kicker: "IV bob",
        title: "Nusxa xona",
        icon: "⌂",
        text: (flags) => {
          let t = "Eshik ochildi. Ichkari aynan sizning xonangiz edi. Bir xil stul, bir xil kitob, stolda siz yozgan xat, devorda siz osgan palto.\n\nKaravot chetida bir kishi o'tirardi — siz. U ko'tarilib sizga qaradi. Siz ham u yerdasiz, ham shu yerda turibsiz.\n\n";
          if (flags.keyMatched) {
            t += "Kalit eshikni ochdi. Bu tasodif emas: bu xona sizniki ekanini tan olgandek edi.";
          } else {
            t += "Uning qo'lida sizning telefoningiz bor edi. Ekranda sizning raqamingiz yonib turardi.";
          }
          return t;
        },
        choices: [
          { text: "\"Biz ikkalamizmi?\" deb so'rayman.", next: "final_confrontation" },
          { text: "O'z raqamimga qo'ng'iroq qilaman.", next: "final_confrontation" },
          { text: "Xonaning aynasiga qarayman.", next: "final_confrontation" },
          { text: "Yugurib chiqib ketaman.", next: "ending_neutral" }
        ]
      },

      final_confrontation: {
        kicker: "V bob",
        title: "Haqiqiy aks",
        icon: "✦",
        text: (flags) => {
          let t = "U o'rnidan turdi. Har ikkalangiz bir xil edingiz — nafasingiz, yurishingiz, hatto qo'rquvingiz.\n\n\"Biri chiqadi, biri qoladi,\" dedi u xotirjam. \"Bu qoida hech o'zgarmagan. Faqat kim ekanini siz hal qilasiz.\"\n\n";
          if (flags.sawRegistry) {
            t += "Ro'yxatdagi yozuv yodingizga keldi: 74-xona 1996-yilda o'chirilgan, lekin sizning ismingiz unda bor. Demak, bu xona sizni oldindan tanlagan.";
          } else if (flags.touchedMirror) {
            t += "Oynadagi sovuqlik hali ham kaftingizda. U oynaning ichidan chiqqan, siz esa tashqaridasingiz. Yoki aksincha?";
          } else {
            t += "Siz qarshi derazadagi odamni esladingiz. U ham siz edi. Nusxalar soni ikkitadan ko'p bo'lishi mumkinmi?";
          }
          return t;
        },
        choices: [
          { text: "Ro'yxatni ko'rsatib: \"Bu xona menga tegishli emas, ket!\" deyman.", next: "ending_good", requires: { sawRegistry: true } },
          { text: "Qo'limni uzatib: \"Sen meni eslatding, men seni esladim,\" deyman.", next: "ending_good", requires: { touchedMirror: true }, requiresNot: { sawRegistry: true } },
          { text: "Chiqish eshigini ochib, yorug'likka yuguraman.", next: "ending_neutral" },
          { text: "Jim o'tirib, uning o'rnini egallayman.", next: "ending_bad" }
        ]
      },

      ending_good: {
        kicker: "Yakun",
        title: "Tiniq devor",
        icon: "☀",
        isEnding: true,
        endingId: "mn_good",
        endingType: "good",
        endingTitle: "Yorug' devor",
        endingText: "Siz qoidani rad etdingiz. \"Men hech kimning nusxasi emasman,\" dedingiz.\n\nXona jim bo'ldi. Qarshi deraza o'chdi, oynadagi yuz yumshab, asta-sekin yo'qoldi. Tong otganda 74-xona eshigi yana devorga aylandi — na raqam, na yoriq, na nur.\n\nUyingizga qaytganingizda oynaga qaradingiz. Bu safar aksingiz siz bilan bir vaqtda harakatlandi. Birinchi marta.",
        endingHint: "O'zingizni boshqaning aksi deb qabul qilmaslik — eng kuchli chiqish yo'li.",
        choices: []
      },

      ending_neutral: {
        kicker: "Yakun",
        title: "Bo'sh deraza",
        icon: "◐",
        isEnding: true,
        endingId: "mn_neutral",
        endingType: "neutral",
        endingTitle: "Bo'sh xona",
        endingText: "Siz yugurib chiqdingiz. Orqangizga qaramadingiz. Ertalab qarshi bino derazasi butunlay qorong'i edi.\n\nLekin bir haftadan keyin, yana shu soatda, o'zingizning hammom oynangizda qarshi binoning yorug' derazasi paydo bo'ldi. Bu safar unda hech kim yo'q edi.\n\nFaqat stul bor edi. Bo'sh stul. Sizni kutib.",
        endingHint: "Qochish vaqtincha ish berdi, lekin oyna o'z o'rnida qoldi.",
        choices: []
      },

      ending_bad: {
        kicker: "Yakun",
        title: "Almashish",
        icon: "●",
        isEnding: true,
        endingId: "mn_bad",
        endingType: "bad",
        endingTitle: "Aks olish",
        endingText: "Siz o'rnida o'tirdingiz. Hech narsa dedingiz. U esa o'rnindan turib, eshik tomon yurdi.\n\nEshik yopilganda siz qarshi derazaga qaradingiz. Undagi odam endi sizning qiyofangizda emas edi. U sizning o'zingiz — lekin bir soniya kechroq harakatlanadi.\n\nSiz qo'lingizni ko'tardingiz. U bir soniya keyin ko'tardi. Va bu safar qoidani siz kutib turibsiz.",
        endingHint: "Ba'zan jim qolish ham imzo qo'yish bilan barobar.",
        choices: []
      }
    }
  },

  /* ==========================================================
   *  7. ESKI MAGNITOFON
   * ========================================================== */
  {
    id: "old-tape",
    title: "Eski Magnitofon",
    tagline: "Lenta sizning ovozingizda gapiradi. Va u hali sodir bo'lmagan narsalarni biladi.",
    description: "Arzon ijara xonada topilgan eski magnitofon sizning kelajakdagi qadamlaringizni oldindan yozib qo'ygan. Uni o'chirishga urinsangiz ham, yozuv davom etadi.",
    duration: "9–12 daqiqa",
    intensity: "Yuqori",
    intensityLevel: 3,
    cover: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Qorong'i xonadagi eski yozib olish qurilmasi",
    icon: "◷",
    accent: "#6e1a1a",
    startScene: "start",
    endings: [
      { id: "ot_good", title: "To'xtatilgan lenta", type: "good" },
      { id: "ot_neutral", title: "Bo'sh lenta", type: "neutral" },
      { id: "ot_bad", title: "Yozib olingan ovoz", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Ijaradagi qurilma",
        icon: "◷",
        text: "Kvartira arzon edi, shuning uchun savollar bermadingiz. Stolda chang bosgan magnitofon turardi. Lenta ichida allaqachon yozilgan bor ekan — egasi olib ketishni unutgan.\n\nSiz tugmani bosdingiz. Qisqa shovqindan keyin sizning ovozingiz eshitildi. Xuddi sizniki. Lekin siz hali bu gaplarni aytmagansiz.",
        choices: [
          { text: "Lentani boshidan oxirigacha tinglayman.", next: "tape_first", set: { listened: true } },
          { text: "O'chirish tugmasini bosib, o'z ovozimni yozaman.", next: "erase", set: { erased: true } },
          { text: "Magnitofonni olib, axlatxonaga tashlab kelaman.", next: "hallway_trash" }
        ]
      },

      tape_first: {
        kicker: "II bob",
        title: "Kelajak ovozi",
        icon: "◉",
        text: "\"Hozir stuldan turib, oshxonaga borasan,\" dedi lenta. \"Muzlatgich yonida to'xtaysan. Keyin devorni tinglaysan.\"\n\nSiz turdingiz. Yurdingiz. Aynan shu tartibda. Yuragingiz quloqlaringizda urardi.\n\nOvoz davom etdi: \"Lekin bu safar eshikni ochma. U allaqachon yozilgan.\" Lenta to'xtadi.",
        choices: [
          { text: "Aytganidek oshxonaga boraman.", next: "kitchen", set: { followedTape: true } },
          { text: "Qasddan o'tirib qolaman — unga bo'ysunmayman.", next: "resist", set: { resisted: true } },
          { text: "Lentani orqaga qaytarib, yana tinglayman.", next: "rewind" }
        ]
      },

      rewind: {
        kicker: "II bob",
        title: "Ikkinchi versiya",
        icon: "↺",
        text: "Lentani orqaga qaytardingiz. Bu safar ovoz boshqacha edi:\n\n\"Agar buni eshitayotgan bo'lsang, demak birinchi yozuv yolg'on edi. Oshxonaga borma. Devor ichini tingla. U yerda kimdir seni kutib yozmoqda.\"\n\nSo'ng qisqa jimlik. Va yana sizning ovozingiz, lekin juda yaqindan pichirlab: \"Tezroq... u tugatishini kutma.\"",
        choices: [
          { text: "Devorga quloq qo'yaman.", next: "wall", set: { heardWall: true } },
          { text: "Lentani butunlay o'chirib tashlayman.", next: "erase", set: { erased: true } }
        ]
      },

      erase: {
        kicker: "II bob",
        title: "O'chmaydigan yozuv",
        icon: "◌",
        text: "O'chirish tugmasini bosdingiz. G'ildiraklar aylandi, lekin ovoz to'xtamadi.\n\n\"O'chirish ham yozilgan edi,\" dedi lenta sizning ovozingizda. \"Sen hozir qo'rqib, shnurni sug'urmoqchisan. Keyin qo'shnining eshigiga qoqilasan.\"\n\nMagnitofon sekin isinib, kaftingizni kuydira boshladi.",
        choices: [
          { text: "Shnurni sug'uraman.", next: "kitchen" },
          { text: "Lentani butunlay sug'urib, yirtib tashlayman.", next: "tape_tear", set: { toreTape: true } }
        ]
      },

      hallway_trash: {
        kicker: "II bob",
        title: "Qaytgan ovoz",
        icon: "▮",
        text: "Magnitofonni axlat qutisiga tashladingiz va xonaga qaytdingiz. Lekin koridorda u yana jiringladi.\n\nTitroq, tanish Ohang. Siz axlat qutisiga qaradingiz — quti bo'sh. Ovoz esa xonangizdan, stol ustidan kelardi. Uni tashlab ketmagansiz.",
        choices: [
          { text: "Qayta kirib, lentani tinglayman.", next: "tape_first", set: { listened: true } },
          { text: "Qo'shni xonaning eshigiga qoqilaman.", next: "neighbor_check" }
        ]
      },

      neighbor_check: {
        kicker: "III bob",
        title: "Yana bir qurilma",
        icon: "▣",
        text: "Qo'shni eshik o'z-o'zidan ochildi. Xona bo'sh, faqat stolda yana bitta magnitofon bor edi.\n\nTugmani bosishingiz bilan ovoz keldi: \"Qo'rqma. Men faqat seni himoya qilaman. Uning yozuvi sening ovozingda gapiradi, meniki esa sening fikringda.\"\n\nBu ovoz ham sizniki edi. Lekin tinchroq.",
        choices: [
          { text: "Bu ikkinchi magnitofonni olib ketaman.", next: "rewind", set: { hasSecondTape: true } },
          { text: "Eshikni yopib, o'z xonamga qaytaman.", next: "kitchen" }
        ]
      },

      kitchen: {
        kicker: "III bob",
        title: "Muzlatgich orti",
        icon: "◔",
        text: "Oshxonada muzlatgich g'udurraydi. Orqasidan sizning ovozingiz eshitildi:\n\n\"Yaxshi, kelib yetding. Endi devorni tingla.\"\n\nDevorda eski ventilyatsiya panjarasi bor. Uning orqasidan juda yumshoq, uzluksiz nafas eshitiladi. Xuddi kimdir mikrofon oldida gapirishga tayyorlanayotgandek.",
        choices: [
          { text: "Panjarani ochaman.", next: "wall", set: { openedVent: true } },
          { text: "Xonaga qaytib, magnitofonni tekshiraman.", next: "tape_tear" }
        ]
      },

      resist: {
        kicker: "III bob",
        title: "Yozilmagan qadam",
        icon: "✕",
        text: "Siz o'rningizdan qo'zg'almadingiz. Lenta bir necha soniya jim qoldi.\n\nSo'ng boshqa ovoz keldi — sizniki emas, past va qo'pol: \"U turmadi. Rejani o'zgartirish kerak.\"\n\nNafas ovozi sizning orqangizdan, juda yaqindan keldi. Siz nafas olmagingizni bilasiz.",
        choices: [
          { text: "Sekin orqamga o'girilaman.", next: "final_room" },
          { text: "O'rnimdan sakrab, devor tomonga yuguraman.", next: "wall" }
        ]
      },

      wall: {
        kicker: "IV bob",
        title: "Devor ichidagi odam",
        icon: "◈",
        text: "Panjara ortidan tor, yorug' xona ko'rindi. Unda eski stul, mikrofon va bir odam o'tirardi. U sizning yuzingizga ega, lekin ko'zlari pastga qaragan — faqat lentani tinglaydi, sizni ko'rmaydi.\n\nU gapiradi, sizning ovozingiz chiqadi. Sizning kelajagingiz shu yerda yozilmoqda.",
        choices: [
          { text: "Mikrofonning shnurini uzaman.", next: "final_room", set: { cutMic: true } },
          { text: "Uning yelkasiga qo'limni qo'yaman.", next: "ending_bad" },
          { text: "Jim chekinib, xonadan chiqaman.", next: "ending_neutral" }
        ]
      },

      tape_tear: {
        kicker: "IV bob",
        title: "Uzilgan lenta",
        icon: "✂",
        text: "Lentani yirtganingizda ovoz ikkiga ajraldi. Biri sizniki. Ikkinchisi ham sizniki — lekin yarim soniya kechroq.\n\nIkkalasi bir vaqtda bir xil gapni aytdi: \"Endi men qolaman.\"\n\nStolda ikkita uzilgan uch qoldi. Ulardan biri hali ham aylanayapti.",
        choices: [
          { text: "Ikkala uchini qayta ulayman.", next: "final_room", set: { rejoined: true } },
          { text: "Bir uchini olovda kuydiraman.", next: "ending_good", requires: { toreTape: true } },
          { text: "Hech narsa qilmay, nima bo'lishini kutaman.", next: "ending_bad" }
        ]
      },

      final_room: {
        kicker: "V bob",
        title: "Oxirgi yozuv",
        icon: "✦",
        text: (flags) => {
          let t = "Hammasi jim. Siz oxirgi tugma oldidasiz. Lenta sizning nafasingizni, yurak urishingizni, hatto shu qarorni ham yozib olayotgandek.\n\n";
          if (flags.cutMic) {
            t += "Uzilgan mikrofon shnuri qo'lingizda. Endi hech qanday ovoz tashqariga chiqmaydi.";
          } else if (flags.rejoined) {
            t += "Qayta ulangan lenta endi bitta ovoz chiqaryapti. Lekin qaysi biri siz ekanini bilolmaysiz.";
          } else if (flags.hasSecondTape) {
            t += "Cho'ntagingizdagi ikkinchi lenta sizga tinchgina qarshi turadi — go'yo sizni eslatib turgandek.";
          } else {
            t += "Yozuv tugashiga bir necha soniya qoldi. Ovoz sizning keyingi so'zingizni kutmoqda.";
          }
          return t;
        },
        choices: [
          { text: "Ovozni butunlay to'xtataman va magnitofonni sindiraman.", next: "ending_good", requires: { cutMic: true } },
          { text: "Lentani qayta yirtib, ovozni o'zimda ushlab qolaman.", next: "ending_good", requires: { rejoined: true }, requiresNot: { cutMic: true } },
          { text: "Eshikni ochib, hech qaytmay chiqib ketaman.", next: "ending_neutral" },
          { text: "Mikrofonga yaqinlashib: \"Men tayyorman,\" deyman.", next: "ending_bad" }
        ]
      },

      ending_good: {
        kicker: "Yakun",
        title: "Jimlik",
        icon: "☀",
        isEnding: true,
        endingId: "ot_good",
        endingType: "good",
        endingTitle: "To'xtatilgan lenta",
        endingText: "Ovoz to'xtadi. Kvartira birinchi marta chin dildan jim bo'ldi.\n\nErtalab magnitofon stolda turardi, lekin lentasi bo'sh edi. Siz uni olib chiqib tashladingiz va hech qachon qaytib kelmadingiz.\n\nBa'zan tunda biror xona eshigidan o'tayotganda ichkaridan o'z ovozingizni eshitgandek bo'lasiz. Lekin endi bilasiz: bu faqat sizning xotirangiz. Va siz uni o'zingiz boshqarasiz.",
        endingHint: "Yozuvga bo'ysunmaslik, hatto o'z ovozingizga ham, eng kuchli javob bo'ldi.",
        choices: []
      },

      ending_neutral: {
        kicker: "Yakun",
        title: "Bo'sh quti",
        icon: "◐",
        isEnding: true,
        endingId: "ot_neutral",
        endingType: "neutral",
        endingTitle: "Bo'sh lenta",
        endingText: "Siz chiqib ketdingiz. Ijara shartnomasi tugadi, kalitni topshirdingiz.\n\nBir necha oy o'tib pochtangizga kichik paket keldi. Ichida magnitofonning eski qutisi bor edi. Bo'sh quti. Ichida esa bir qog'oz: \"Yozuv davom etmoqda. Siz tinglamasligingiz mumkin.\"\n\nSiz qutini javonga qo'ydingiz. U hali ham u yerda.",
        endingHint: "Siz qutuldingiz, lekin lenta hech qachon butunlay o'chmagan.",
        choices: []
      },

      ending_bad: {
        kicker: "Yakun",
        title: "Oxirgi qator",
        icon: "●",
        isEnding: true,
        endingId: "ot_bad",
        endingType: "bad",
        endingTitle: "Yozib olingan ovoz",
        endingText: "\"Men tayyorman,\" dedingiz.\n\nLenta sizning so'zingizni qabul qildi va bir soniyadan keyin uni qaytarib berdi. Xuddi siz yana bir bor aytgandek. So'ng yana bir marta. Yana bir marta.\n\nErtalab kvartirada yangi ijarachi ko'chib kirdi. Stolda magnitofon turardi. Tugmani bosganida, undan sizning ovozingiz eshitildi: \"Men tayyorman...\"",
        endingHint: "Ba'zi javoblar bir marta aytiladi va abadiy takrorlanadi.",
        choices: []
      }
    }
  },

  /* ==========================================================
   *  8. 0-QAVAT
   * ========================================================== */
  {
    id: "floor-zero",
    title: "0-Qavat",
    tagline: "Binoda bunday qavat yo'q. Lekin lift har kecha u yerga tushadi.",
    description: "Kechqurun ofisdan chiqayotganda lift panelida hech qachon bo'lmagan «0» tugmasi paydo bo'ladi. Bino sxemasida esa bu qavat chizib tashlangan.",
    duration: "9–11 daqiqa",
    intensity: "Yuqori",
    intensityLevel: 3,
    cover: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Tungi ofis binosi va lift",
    icon: "⇣",
    accent: "#781818",
    startScene: "start",
    endings: [
      { id: "fz_good", title: "Yer yuzi", type: "good" },
      { id: "fz_neutral", title: "Ko'tarilish", type: "neutral" },
      { id: "fz_bad", title: "Pastga", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Qo'shimcha tugma",
        icon: "⇣",
        text: "Soat 23:50. Ofis chiroqlarini o'chirib, liftga kirdingiz. Panel o'nlab yillar eski, tugmalar sarg'aygan. Lekin 1 va 2 orasida yangi bir tugma yonib turardi: «0».\n\nBu binoda 0-qavat yo'q. Siz bu yilda uch yildan beri ishlaysiz.\n\nLift eshigi o'z-o'zidan yopildi. Hech kimni chaqirmagansiz.",
        choices: [
          { text: "0 tugmasini bosaman.", next: "descend", set: { pressedZero: true } },
          { text: "1-qavatga chiqib, tezroq binodan ketaman.", next: "lobby", set: { stayedGround: true } },
          { text: "Avval panelni diqqat bilan tekshiraman.", next: "panel_inspect" }
        ]
      },

      panel_inspect: {
        kicker: "II bob",
        title: "Barmoq izlari",
        icon: "◷",
        text: "«0» tugmasi boshqalardan silliqroq — xuddi yillar davomida bosib-kelgandek. Yonida kichik, tirnoq bilan chizilgan yozuv bor: «Pastga faqat qaytish uchun.»\n\nLift birdan silkinib, pastga tusha boshladi. Ekranda raqamlar emas, faqat bitta belgi yondi: 0.",
        choices: [
          { text: "0 tugmasini qayta bosaman.", next: "descend", set: { pressedZero: true } },
          { text: "Eshik yopilishini kutib, yuqoriga chiqaman.", next: "lobby", set: { stayedGround: true } }
        ]
      },

      descend: {
        kicker: "II bob",
        title: "Tushish",
        icon: "⇣",
        text: "Lift juda sekin tushadi. Kabina chirog'i bir marta o'chib, qayta yonadi. Oynaga qarasangiz — aksingiz yo'q. Faqat orqangizdagi tugmalar aks etadi.\n\nQayerdadir pastdan metall eshikning ochilish ovozi eshitiladi. Bu ovoz liftnikiga o'xshamaydi.",
        choices: [
          { text: "Eshik ochilishi bilan chiqaman.", next: "floor0" },
          { text: "Barcha tugmalarni bir vaqtning o'zida bosaman.", next: "panel_panic", set: { panic: true } }
        ]
      },

      panel_panic: {
        kicker: "III bob",
        title: "Bekor urinish",
        icon: "✕",
        text: "Barcha tugmalar bir zumda yonib, so'ng hammasi o'chdi. Lift to'xtamadi.\n\nKabina dinamigidan past ovoz keldi: «0-qavatda hamma qaytadi. Ba'zilar boshqacha qaytadi.»\n\nOyoqlaringiz ostida pol bir oz qimirladi.",
        choices: [
          { text: "Eshikni kutaman.", next: "floor0" },
          { text: "Lift devorini qo'llarim bilan itaraman.", next: "shaft" }
        ]
      },

      floor0: {
        kicker: "III bob",
        title: "Mavjud bo'lmagan qavat",
        icon: "▮",
        text: "Eshik ochildi. Oldingizda uzun, oqish yo'lak. Hamma eshiklarda bir xil raqam: 0. Gilam nam, devorlarda sovuq suv tomchilari.\n\nYo'lak boshida binoning eski sxemasi osilgan. Unda 0-qavat «texnik qavat» deb belgilangan, lekin butun qator qalin qora chiziq bilan o'chirilgan.",
        choices: [
          { text: "Sxemani diqqat bilan o'qiyman.", next: "scheme", set: { sawScheme: true } },
          { text: "Birinchi eshikni ochaman.", next: "office0" },
          { text: "Yo'lak oxiriga boraman.", next: "corridor_end" }
        ]
      },

      lobby: {
        kicker: "III bob",
        title: "Yer yuzi",
        icon: "◐",
        text: "Siz 1-qavatga chiqdingiz. Lekin tashqarida tong emas — hali ham o'sha tun, o'sha yomg'ir.\n\nOrqangizdagi lift yana jiringladi. Devordagi bino sxemasiga qaradingiz: 0-qavat endi qo'shib chizilgan, xuddi doim shu yerda bo'lgandek.",
        choices: [
          { text: "Liftga qayta kirib, 0 ni bosaman.", next: "descend", set: { pressedZero: true } },
          { text: "Qorovul xonasiga kirib, jurnalni tekshiraman.", next: "guard", set: { sawScheme: true } },
          { text: "Binodan chiqib ketaman.", next: "ending_neutral" }
        ]
      },

      guard: {
        kicker: "IV bob",
        title: "Qorovul jurnali",
        icon: "▤",
        text: "Qorovul xonasida chiroq yonib turibdi, lekin qorovul yo'q. Stolda ochiq jurnal.\n\nHar kecha soat 23:50 da lift 0-qavatga tushadi. Qaytib esa... «bir narsa» ko'tariladi. Yozuvlar yillar davomida uzluksiz. Oxirgi qator bugungi sana bilan yozilgan, lekin natijasi bo'sh qoldirilgan.",
        choices: [
          { text: "Jurnalni olib, liftga qaytaman.", next: "descend" },
          { text: "Sxemani eslab, binodan chiqib ketaman.", next: "ending_good", requires: { sawScheme: true } },
          { text: "Jurnalni yopib, yo'lak bo'ylab kutaman.", next: "ending_neutral" }
        ]
      },

      scheme: {
        kicker: "IV bob",
        title: "Chizib tashlangan qavat",
        icon: "✦",
        text: "Sxemaga yaqinroq qaradingiz. 0-qavatga kirish yo'li faqat lift orqali. Chiqish yo'li esa... umuman chizilmagan.\n\nBurchakda xira qo'l yozuvi bor: «Chiqish uchun tugmani qayta bosma. Chiqishni unut.»",
        choices: [
          { text: "Eshiklardan birini ochaman.", next: "office0" },
          { text: "Yo'lak oxiriga yuraman.", next: "corridor_end" }
        ]
      },

      office0: {
        kicker: "IV bob",
        title: "0-xona",
        icon: "▣",
        text: "Eshik ortida aynan sizning ofisingiz bor edi. Kompyuter yoniq, ekranda shu kecha yozgan hujjatingiz ochiq.\n\nLekin oxirgi qator o'zgargan: «Ertaga hech kim kelmaydi.»\n\nOrqangizdan lift signali eshitildi — kimdir pastga chaqirayotgandek.",
        choices: [
          { text: "O'sha qatorni o'chiraman.", next: "corridor_end", set: { deletedDoc: true } },
          { text: "Ekranga o'z ismimni yozaman.", next: "ending_bad" },
          { text: "Xonadan chiqib, liftga qaytaman.", next: "final_lift" }
        ]
      },

      corridor_end: {
        kicker: "IV bob",
        title: "0/0 eshigi",
        icon: "🚪",
        text: "Yo'lak oxirida bitta eshik turardi. Unda «0/0» deb yozilgan.\n\nEshik yonidagi oynadan yuqoriga qarasangiz, o'zingizning ofisingiz derazasini ko'rasiz — juda uzoqda, deyarli erishilmas.\n\nEshik ortidan ovoz keldi: «Tanlov qil. Pastga yoki yuqoriga.»",
        choices: [
          { text: "Eshikni ochaman.", next: "final_lift" },
          { text: "Eshikka quloq solaman.", next: "shaft" }
        ]
      },

      shaft: {
        kicker: "V bob",
        title: "Shaxtadagi zinapoya",
        icon: "▲",
        text: "Lift devori yorilib, ichkaridan qora shaxta ko'rindi. Lekin shaxtada eski, zanglagan zinapoya bor — yuqoriga chiqish mumkin edi.\n\nPastidan shamol va sizning ovozingiz ko'tarildi, xuddi aynan shu lahzada aytgandek: «Pastga... pastga...»",
        choices: [
          { text: "Zinapoya bilan yuqoriga chiqaman.", next: "ending_good" },
          { text: "Pastga qaramay, liftga qaytaman.", next: "final_lift" }
        ]
      },

      final_lift: {
        kicker: "V bob",
        title: "Oxirgi tugma",
        icon: "◉",
        text: "Lift ichida panel yana oldingizda. «0» tugmasi yonib turibdi. Uning yonida esa yangi bir tugma paydo bo'lgan: «↑».\n\nOvoz xotirjam: «Birini tanla. Ikkinchisi abadiy qoladi.»",
        choices: [
          { text: "«↑» tugmasini bosaman.", next: "ending_good" },
          { text: "«0» tugmasini yana bosaman.", next: "ending_bad" },
          { text: "Hech narsa bosmay, eshik yopilishini kutaman.", next: "ending_neutral" }
        ]
      },

      ending_good: {
        kicker: "Yakun",
        title: "Yer yuzi",
        icon: "☀",
        isEnding: true,
        endingId: "fz_good",
        endingType: "good",
        endingTitle: "Yer yuzi",
        endingText: "Lift yuqoriga ko'tarildi. Eshik ochilganda tong yorishayotgan edi. Ko'cha jim, havo toza, bino oddiy bino.\n\nDevordagi sxemada 0-qavat yana o'chirilgan — lekin bu safar chiziq xira, xuddi kimdir uni qayta chizib qo'yganidek.\n\nSiz ishga keldingiz. Hech kim hech narsa demadi. Faqat lift tugmalari panelida endi «0» yo'q edi.",
        endingHint: "Pastga emas, yuqoriga tanlash — bu safar eng to'g'ri yo'l bo'ldi.",
        choices: []
      },

      ending_neutral: {
        kicker: "Yakun",
        title: "Har kecha",
        icon: "◐",
        isEnding: true,
        endingId: "fz_neutral",
        endingType: "neutral",
        endingTitle: "Ko'tarilish",
        endingText: "Siz binodan chiqib ketdingiz. Ertasi kuni ishga keldingiz. Hamma narsa oddiy edi.\n\nLekin har kecha soat 23:50 da, ofis chiroqlari o'chgan paytda, lift yonoq pastga tushadi. Va siz uning signalini eshitganingizda, qo'lingizni tugmalar paneliga yaqinlashtirmaslikka tirishasiz.\n\nU hali ham sizni kutadi.",
        endingHint: "Siz chiqdingiz, lekin lift jadvali o'zgarmadi.",
        choices: []
      },

      ending_bad: {
        kicker: "Yakun",
        title: "Qaytish",
        icon: "●",
        isEnding: true,
        endingId: "fz_bad",
        endingType: "bad",
        endingTitle: "Pastga",
        endingText: "«0» tugmasi bosildi.\n\nLift tushdi. Eshik ochildi. Yo'lakdagi barcha eshiklar bir vaqtda ochildi, hammasida bir xil raqam: 0.\n\nErtalab qorovul jurnaliga yangi qator qo'shildi: «23:50 — ko'tarildi. Kim: siz.»\n\nVa yuqori qavatdagi ofisda, kompyuter yonida, bir kishi o'tiribdi. U sizga o'xshaydi. U hech qachon chiqmaydi.",
        endingHint: "Ba'zi eshiklar faqat bir tomonga ochiladi.",
        choices: []
      }
    }
  },

  /* ==========================================================
   *  9. 4-PALATA
   * ========================================================== */
  {
    id: "ward-four",
    title: "4-Palata",
    tagline: "Siz uyg'ondingiz. Lekin bu yerdagi hujjatda siz uch kun oldin vafot etgansiz.",
    description: "Tungi shifoxonada hech kim yo'q. Faqat monitrning yurak urishi, eshik ortidan kelgan hamshira ovozi va yotoq boshidagi sizning o'lim varaqangiz.",
    duration: "9–11 daqiqa",
    intensity: "Juda yuqori",
    intensityLevel: 3,
    cover: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Bo'sh tungi shifoxona koridori",
    icon: "✚",
    accent: "#6d1c1c",
    startScene: "start",
    endings: [
      { id: "w4_good", title: "Chiqa olgan nafas", type: "good" },
      { id: "w4_neutral", title: "Navbatdagi bemor", type: "neutral" },
      { id: "w4_bad", title: "To'rtinchi palata", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Uyg'onish",
        icon: "✚",
        text: "Siz ko'zingizni ochdingiz. Shift, sariq chiroq, tomizma. Tungi soat 02:40.\n\nPalatada boshqa hech kim yo'q. Yotoq boshida monitor tinimsiz «bip» qiladi — sizning yuragingiz barqaror. Lekin devorga osilgan kartochkada sizning ismingiz va qizil muhr bor: «Vafot etgan: uch kun oldin».\n\nEshik ortidan yumshoq ovoz keldi: \"Uyg'ondingizmi? Iltimos, turmang. Sizni kutib turibman.\"",
        choices: [
          { text: "Kartochkani batafsil o'qiyman.", next: "chart", set: { readChart: true } },
          { text: "Monitorga qarab, chiroqni chaqiraman.", next: "call_nurse" },
          { text: "Eshikni ochib, koridorga chiqaman.", next: "corridor" }
        ]
      },

      chart: {
        kicker: "II bob",
        title: "O'lim varaqasi",
        icon: "▤",
        text: "Qog'oz sovuq. Satrlar taniş: ism, tug'ilgan yil, qabul qilingan sana... va chiqarilgan sana — bugundan uch kun oldin.\n\nOxirgi qator shifokor imzosi o'rnida sizning imzongiz bilan yozilgan: «Tasdiqlayman: bemor chiqib ketdi.»\n\nSiz bu yerga hech qachon yotqizilmaganingizni bilasiz. Monitor esa hali ham «bip» qilmoqda — xuddi sizning o'rningizda birov nafas olayotgandek.",
        choices: [
          { text: "Yotoq ostiga qarayman.", next: "under_bed", set: { checkedBed: true } },
          { text: "Ovozga javob beraman: \"Men kirmayman.\"", next: "call_nurse" }
        ]
      },

      call_nurse: {
        kicker: "II bob",
        title: "Hamshira ovozi",
        icon: "◉",
        text: "Eshikdagi qo'ng'iroq tugmasini bosdingiz. Dinamikdan nafas ovozi keldi.\n\n\"Men kirishim mumkinmi?\" dedi ovoz. \"Siz meni tanimaysiz, lekin men sizni uch kundan beri kutaman.\"\n\n\"Siz kim?\" dedingiz.\n\nU jim bo'ldi. So'ng: \"Men navbatdagi palata. Siz chiqmaguningizcha, men kira olmayman.\"\n\nKoridorda qadamlar yaqinlashdi. To'xtadi. Eshik tutqichi siltandi.",
        choices: [
          { text: "Eshikni ichkaridan qulflayman.", next: "locked_door", set: { locked: true } },
          { text: "Eshikni o'zim ochaman.", next: "corridor" }
        ]
      },

      corridor: {
        kicker: "II bob",
        title: "To'rtinchi qavat",
        icon: "▮",
        text: "Koridor uzoq va bo'sh. Chiroqlar har besh qadamda biri yonib, biri o'chadi. Har bir eshikda bir xil yozuv: «4-PALATA».\n\nDevorlarda bemorlar ro'yxati osilgan. Hammasi o'chirilgan, faqat bitta ism qolgan — sizniki. Uning yonida esa yangi qator qo'shilayotgandek, ho'l siyoh bilan.\n\nOxirida lift bor. Ekranda: «0».",
        choices: [
          { text: "Liftga kiraman.", next: "elevator" },
          { text: "Yangi yozilayotgan ismni o'qiyman.", next: "registry", set: { sawName: true } },
          { text: "Yotoq palatasiga qaytaman.", next: "under_bed" }
        ]
      },

      locked_door: {
        kicker: "III bob",
        title: "Qulflangan eshik",
        icon: "▮",
        text: "Siz qulfni burdingiz. Tashqarida qadamlar bir necha soniya to'xtadi.\n\nKeyin eshik ortidan sizning ovozingiz eshitildi — lekin siz gapirmagansiz: \"Nega qulflading? Men seni olib ketishga keldim.\"\n\nYotoq yonidagi monitor bir zum to'xtadi. «Bip» o'rnida uzun, yagona signal chizig'i paydo bo'ldi.",
        choices: [
          { text: "Monitorning shnurini sug'uraman.", next: "under_bed", set: { cutMonitor: true } },
          { text: "Yashirin dori xonasiga o'taman.", next: "storage" },
          { text: "Eshikni ochaman.", next: "corridor" }
        ]
      },

      under_bed: {
        kicker: "III bob",
        title: "Yotoq osti",
        icon: "◌",
        text: "Siz egilib yotoq ostiga qaradingiz. U yerda boshqa bir odam yotardi — siz bilan bir xil kiyimda, ko'zlari ochiq, jim.\n\nU sekin lablarini qimirlatdi: \"Men uch kun oldin chiqib ketdim. Lekin ular meni qaytarib olib kelishdi. Navbat endi senga.\"\n\nSizning yuragingiz «bip» qilishni davom ettirmoqda. Ikkita yurak.",
        choices: [
          { text: "Uning qo'lini ushlab turaman.", next: "storage", set: { touchedDouble: true } },
          { text: "Orqaga chekinib, palatadan chiqaman.", next: "corridor" }
        ]
      },

      registry: {
        kicker: "III bob",
        title: "Yangi qator",
        icon: "▤",
        text: "Siyoh hali yozilayotganda ko'rdingiz. Yangi qatorda sizning ismingiz, keyin esa qo'shimcha: «Kirish: 02:40. Chiqish: kutilmoqda.»\n\nPastroqda eski yozuvlar bor. Har bir ism bir kun oldin yozilgan, har biri bugun o'chirilgan. Oxirgi o'chirilgan ism siznikiga o'xshash, lekin boshqa odamnikidek.\n\nOrqangizdan eshik ochildi.",
        choices: [
          { text: "Orqamga o'girilaman.", next: "storage" },
          { text: "Lift tomonga yuguraman.", next: "elevator" }
        ]
      },

      storage: {
        kicker: "IV bob",
        title: "Yashirin xona",
        icon: "◈",
        text: "Dori xonasi tor, sovuq. Tokchada shisha idishlar, lekin hammasida bitta yorliq: « unforgotten / unutilgan ».\n\nBurchakda eski kundalik bor. Unda shifokor yozgan: \"4-palatadan hech kim chiqmaydi. Chiqqan odam faqat keyingi bemor bo'lib qaytadi. Bu zig'ir emas — bu eshik.\"\n\nKundalikning oxirgi sahifasida sizning ismingiz va qo'lda yozilgan maslahat: \"Monitorni o'chir. Keyin eshikni tanla.\"",
        choices: [
          { text: "Kundalikni olib, palataga qaytaman.", next: "final_choice", set: { hasDiary: true } },
          { text: "Idishlardan birini sindiraman.", next: "elevator" },
          { text: "Eshik ortidagi ovozga quloq solaman.", next: "final_choice" }
        ]
      },

      elevator: {
        kicker: "IV bob",
        title: "Lift kutib turibdi",
        icon: "⇣",
        text: "Lift eshigi ochiq, ichi yorug'. Panelda faqat bitta tugma bor: «↓ 0».\n\nLekin ko'zguda — liftning orqa devoridagi aynada — siz yolg'iz emassiz. Orqangizda uzun bo'yli, oq kiyimli siluet turibdi. U sizning qadamingizni kuzatadi.\n\nOvoz: \"Chiqish tugmasi yo'q, chunki chiqish bu yerda emas.\"",
        choices: [
          { text: "Liftga kirib, pastga tushaman.", next: "final_choice" },
          { text: "Aynaga o'girilib qarayman.", next: "ending_bad" },
          { text: "Koridorga qaytib, yorug' darchani izlayman.", next: "final_choice", set: { soughtLight: true } }
        ]
      },

      final_choice: {
        kicker: "V bob",
        title: "Chiqish varaqasi",
        icon: "✦",
        text: (flags) => {
          let t = "Siz yana 4-palata oldidasiz. Eshik yarim ochiq. Yotoqda siz bilan bir xil odam hali ham yotibdi. Monitor «bip» qilmoqda.\n\nStolda chiqish varaqasi yotibdi. Unda faqat bitta bo'sh joy: «Bemor chiqdi: ______».\n\n";
          if (flags.hasDiary) t += "Kundalikdagi maslahat yodingizda: avval monitorni o'chirish, keyin eshikni tanlash.\n\n";
          else if (flags.cutMonitor) t += "Monitor shnuri qo'lingizda uzilgan. Yurak ovozi endi faqat sizning ichingizda.\n\n";
          else if (flags.touchedDouble) t += "Yotoqdagi odamning qo'li hali ham kaftingizda qolganga o'xshaydi.\n\n";
          return t;
        },
        choices: [
          { text: "Monitorni o'chirib, varaqaga o'z ismimni yozaman va chiqaman.", next: "ending_good", requires: { hasDiary: true } },
          { text: "Varaqani yirtib, o'zimni bu yerdan o'chiraman.", next: "ending_good", requires: { cutMonitor: true }, requiresNot: { hasDiary: true } },
          { text: "Varaqani to'ldirib, navbatdagi bemorga yo'l beraman.", next: "ending_neutral" },
          { text: "Yotoqqa yotib, monitor ovozini tinglayman.", next: "ending_bad" }
        ]
      },

      ending_good: {
        kicker: "Yakun",
        title: "Tongdagi nafas",
        icon: "☀",
        isEnding: true,
        endingId: "w4_good",
        endingType: "good",
        endingTitle: "Chiqa olgan nafas",
        endingText: "Monitor jim bo'ldi. Siz chiqish eshigidan o'tdingiz.\n\nTashqarida tong, shifoxona hovlisi, tirik odamlar. Sizning ismingiz ro'yxatdan o'chirilgan edi — na vafot, na navbat.\n\nOrqangizga o'girilib qaradingiz: 4-palata derazasi qorong'i. Ammo bilasizki, kimdir hali ham u yerda, yana bir kecha uyg'onishni kutib. Siz esa endi chiqib keta olasiz.",
        endingHint: "O'z ovozingizni boshqa birovning nafasiga topshirmaslik — eng muhim qadam bo'ldi.",
        choices: []
      },

      ending_neutral: {
        kicker: "Yakun",
        title: "Navbat",
        icon: "◐",
        isEnding: true,
        endingId: "w4_neutral",
        endingType: "neutral",
        endingTitle: "Navbatdagi bemor",
        endingText: "Siz varaqani to'ldirdingiz. Eshik ochildi, lekin tashqarida yana bir uzun koridor va yana bir 4-palata bor edi.\n\nYotoqda yangi odam uyg'ondi. U sizga o'xshab hayron qaradi. Siz eshikni yopib, keyingi xonaga o'tdingiz.\n\nHamshira ovozi yana eshitildi: \"Rahmat. Navbatdavom etmoqda.\"",
        endingHint: "Siz chiqdingiz, ammo palata o'z odamini topaveradi.",
        choices: []
      },

      ending_bad: {
        kicker: "Yakun",
        title: "Bip",
        icon: "●",
        isEnding: true,
        endingId: "w4_bad",
        endingType: "bad",
        endingTitle: "To'rtinchi palata",
        endingText: "Siz yotoqqa yottingiz. Ko'rpa sizga tanish edi — uch kun oldin ham shunday sovuq edi.\n\nMonitor barqaror «bip» qiladi. Kartochkadagi muhr endi yangilangan: «Vafot etgan: bugun».\n\nEshik ortidan ovoz keldi: \"Xavotir olmang. Ertaga yana uyg'onasiz.\"",
        endingHint: "Ba'zi eshiklar chiqish emas, qaytish uchun ochiladi.",
        choices: []
      }
    }
  },

  /* ==========================================================
   *  10. QORLI YO'L
   * ========================================================== */
  {
    id: "snowy-road",
    title: "Qorli Yo'l",
    tagline: "O'rmon ichidagi yagona chiroq sizni uyingizga emas, bolaligingizga chaqiradi.",
    description: "Qor bo'ronida adashgan haydovchi yo'l chetidagi yorug' chiroqqa yaqinlashadi. Chiroq ostida turgan bola uning ismini biladi.",
    duration: "9–11 daqiqa",
    intensity: "O'rtacha",
    intensityLevel: 2,
    cover: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1200&q=80",
    coverAlt: "Qorli tungi o'rmon yo'li",
    icon: "❄",
    accent: "#6e2222",
    startScene: "start",
    endings: [
      { id: "sr_good", title: "Uyga qaytish", type: "good" },
      { id: "sr_neutral", title: "Qor ichidagi iz", type: "neutral" },
      { id: "sr_bad", title: "Bola kutib turibdi", type: "bad" }
    ],
    scenes: {
      start: {
        kicker: "I bob",
        title: "Yo'l chetidagi chiroq",
        icon: "❄",
        text: "Qor bo'roni yo'lni o'chirdi. Navigatsiya ishlamaydi, radio faqat shovqin. Mashinangizni to'xtatib, old oynadan qarasangiz — daraxtlar orasida bitta sariq chiroq yonib turibdi.\n\nChiroq ostida kichik bola qor ustida tik turardi. U shamolga qaramay, siz tomonga qarab qo'lini ko'tardi.\n\nSiz eshikni ochdingiz. Sovuq havo yuzingizga urildi.",
        choices: [
          { text: "Mashinada qolib, chiroqqa yoritgichni qarataman.", next: "beam" },
          { text: "Mashinadan tushib, bolaga yaqinlashaman.", next: "approach", set: { approached: true } },
          { text: "Orqaga burilib, yo'lni topishga harakat qilaman.", next: "backtrack" }
        ]
      },

      beam: {
        kicker: "II bob",
        title: "Nur ichidagi siluet",
        icon: "◐",
        text: "Yoritgich nuri bolaga yetdi. Lekin u kattalashmadi — aksincha, qor ustidagi soyasi nurdan uzunroq va boshqacha shaklda edi.\n\nBola lablarini qimirlatdi. Oynaning bug'langan qismida bir so'z paydo bo'ldi: «KECH QOLDING».\n\nSiz faralarini o'chirib, biroz kutib qoldingiz. Bola hali ham shunday turardi. Qor uning ustiga yomg'irdek to'planardi, lekin u erimaydi.",
        choices: [
          { text: "Mashinadan tushaman.", next: "approach", set: { approached: true } },
          { text: "Radio tugmasini qayta-qayta aylantiraman.", next: "radio" },
          { text: "Orqaga burilaman.", next: "backtrack" }
        ]
      },

      radio: {
        kicker: "II bob",
        title: "Bolalar qo'shig'i",
        icon: "◉",
        text: "Shovqin orasidan mayin kurovchi ovoz chiqdi. Bolalar qo'shig'i — siz bolaligingizda onangiz kuylagan qo'shiq.\n\nSo'zlar noto'g'ri edi: «Uyga qayt, uyga qayt, eshik seni kutib turibdi...»\n\nRadioda keyin sizning ovozingiz eshitildi, kichik bolaniki: «Men u yerda qolganman. Kelib meni olib ket.»",
        choices: [
          { text: "Radioni o'chirib, chiroqqa boraman.", next: "approach", set: { heardSong: true, approached: true } },
          { text: "Qo'shiqni oxirigacha tinglayman.", next: "radio2", set: { heardSong: true } }
        ]
      },

      approach: {
        kicker: "II bob",
        title: "Tanish yuz",
        icon: "◌",
        text: "Qor shovqini ostida yurdingiz. Bola yaqinlashganda uning yuzini ko'rdingiz.\n\nBu siz edingiz. Bolalikdagi siz. Xuddi o'sha eski suratdagi kiyim, xuddi o'sha soch.\n\n\"Seni topdim,\" dedi u jimjimavor. \"Lekin sen meni uyda qoldirgansan. Esimdami?\" Siz o'sha kuni qorli yo'ldan yolg'iz qaytganingizni esladingiz... yoki shunday deb o'ylagansiz.",
        choices: [
          { text: "Uning oldiga tizlanib: \"Men qaytdim,\" deyman.", next: "lamp_post", set: { apologized: true } },
          { text: "Savol bermay, mashinaga qaytaman.", next: "backtrack" },
          { text: "Chiroq ustidagi eski taxtacha o'qiyman.", next: "sign", set: { readSign: true } }
        ]
      },

      backtrack: {
        kicker: "III bob",
        title: "Aylanma yo'l",
        icon: "↺",
        text: "Siz orqaga qaytdingiz. Mashina aynan oldingi joyda turardi. Lekin yo'l belgisi o'zgargan: avval «QISHLOQ 4 KM» yozilgan bo'lsa, endi «UY 0 KM».\n\nMashina ichida qor yo'q, ammo OEM qo'lingizda muzlak qolgan. Old oynada yana o'sha sariq chiroq ko'rindi — endi u ikki barobar yaqinroq.",
        choices: [
          { text: "Chiroq tomon yuraman.", next: "lamp_post" },
          { text: "Yo'l belgisini suratga olaman va yo'lda davom etaman.", next: "ending_neutral" }
        ]
      },

      sign: {
        kicker: "III bob",
        title: "Eski taxtacha",
        icon: "▤",
        text: "Chiroq ustidagi taxtacha qor bilan qoplangan. Uni artib ko'rdingiz:\n\n«BU YERDA BIR BOLA QOLGAN. U KATTALARNI KUTADI. QAYTISH YO'LI — ESLAB QOLISH.»\n\nTagida sizning ismingiz va yil yozilgan. Yil siz tug'ilgan yildan ikki yil keyin.\n\nBola orqangizdan sekin qo'shildi: \"Endi esladingmi?\"",
        choices: [
          { text: "\"Ha, esladim. Keling, birga qaytamiz,\" deyman.", next: "lamp_post" },
          { text: "Taxtachani sindiraman.", next: "final_crossroad" }
        ]
      },

      lamp_post: {
        kicker: "III bob",
        title: "Chiroq ostida",
        icon: "☼",
        text: "Chiroq tagida eski kiyim va kichik ryukzak yotardi. Qor ularni o'rab olgan, lekin erimagan.\n\nBola chiroqqa yaqinroq keldi. \"Men yolg'iz qolishdan qo'rqdim,\" dedi u. \"Shuning uchun har qishda shu yerga chiroq qo'yib keldim. Sen kattalar yo'lini tanladingiz, men esa kutdim.\"\n\nDaraxtlar orasidan ikkinchi chiroq yondi — uzoqda, uy tomonga o'xshash.",
        choices: [
          { text: "Ryukzakni olib, bolani qo'limdan yetaklayman.", next: "final_crossroad", set: { tookHand: true } },
          { text: "Uzoqdagi ikkinchi chiroqqa yuguraman.", next: "final_crossroad" },
          { text: "Chiroqni o'chiraman.", next: "ending_bad" }
        ]
      },

      radio2: {
        kicker: "III bob",
        title: "Xotira",
        icon: "◷",
        text: "Qo'shiq sizni o'sha kunga olib bordi: qor, yo'l, orqangizda qolgan kichik qadam tovushlari. Siz qaytib qaramagansiz. O'shandan beri har qishda bir xil tush ko'rardingiz.\n\nBola endi qo'rqmaysiz degan ko'z bilan qaraydi. \"Endi qaytib qarading,\" deydi u.",
        choices: [
          { text: "Qo'limni uzataman.", next: "final_crossroad", set: { tookHand: true } },
          { text: "Mashinaga qaytib, ketaman.", next: "ending_neutral" }
        ]
      },

      final_crossroad: {
        kicker: "IV bob",
        title: "Ikki chiroq",
        icon: "✦",
        text: (flags) => {
          let t = "Qor to'xtadi. Oldingizda ikki yo'l ochildi. Birining oxirida qishloq chiroqlari ko'rinadi. Ikkinchisida — o'sha sariq chiroq va bola.\n\n";
          if (flags.tookHand) t += "Bolaning kichik qo'li hali ham kaftingizda. U endi sovuq emas.\n\n";
          else if (flags.readSign) t += "Taxtachadagi yozuv yodingizda: qaytish yo'li — eslab qolish.\n\n";
          else if (flags.apologized) t += "Siz kechirim so'ragansiz. Bola boshini qimirlatgan edi.\n\n";
          else t += "Siz hali nima bo'lganini to'liq tushunmadingiz, lekin tanlov qilishingiz kerak.\n\n";
          return t;
        },
        choices: [
          { text: "Bolani olib, qishloq chiroqlari tomon yuraman.", next: "ending_good", requires: { tookHand: true } },
          { text: "Eslab, ryukzakni ko'tarib uyga qaytaman.", next: "ending_good", requires: { readSign: true }, requiresNot: { tookHand: true } },
          { text: "Yolg'iz qishloq tomonga ketaman.", next: "ending_neutral" },
          { text: "Sariq chiroq yoniga qaytaman.", next: "ending_bad" }
        ]
      },

      ending_good: {
        kicker: "Yakun",
        title: "Birga qaytish",
        icon: "☀",
        isEnding: true,
        endingId: "sr_good",
        endingType: "good",
        endingTitle: "Uyga qaytish",
        endingText: "Siz qorli yo'ldan birga qaytdingiz. Qishloq chiroqlari yaqinlashdi, uyda choy qaynayotgan edi.\n\nErtalab quyosh chiqdi. Ryukzak eshik yonida turardi, lekin chiroq yo'q edi. Siz o'sha bolalik qorini nihoyat o'zingiz bilan olib keldingiz.\n\nShundan keyin har qishda, birinchi qor yog'ganda, deraza oldida bir lahza to'xtab qolasiz. Endi qo'rqmaysiz — chunki orqangizda hech kim qolmagan.",
        endingHint: "O'tmishni tashlab ketish emas, uni olib qaytish eng insoniy tanlov edi.",
        choices: []
      },

      ending_neutral: {
        kicker: "Yakun",
        title: "Iz",
        icon: "◐",
        isEnding: true,
        endingId: "sr_neutral",
        endingType: "neutral",
        endingTitle: "Qor ichidagi iz",
        endingText: "Siz qishloqqa yetib keldingiz. Mashina topildi, yo'l ochildi, hayot davom etdi.\n\nAmmo har qorli kechada yo'l chetida bitta sariq chiroq yonib turardi. Siz undan uzoqroq o'tib ketasiz.\n\nBir kuni ertalab qorda kichik oyoq izlari ko'rindi — eshigingizgacha kelib, to'xtab qolgan.",
        endingHint: "Siz qaytdingiz, lekin kutayotgan kishi hanuz o'z o'rnida.",
        choices: []
      },

      ending_bad: {
        kicker: "Yakun",
        title: "Kutish",
        icon: "●",
        isEnding: true,
        endingId: "sr_bad",
        endingType: "bad",
        endingTitle: "Bola kutib turibdi",
        endingText: "Chiroq o'chdi. Qor yana boshlandi.\n\nSiz yo'l chetida turib qoldingiz. Bola endi kattalashgan — sizning yoshingizga yetgan — lekin ko'zlari hali ham bolaniki.\n\n\"Endi sen kutasan,\" dedi u. \"Men qaytib keldim.\"\n\nKeyingi mashina kelganida, chiroq yana yondi. Va yana bir kishi qor orasidan qo'lini ko'tardi.",
        endingHint: "Ba'zi kutishlar almashib yuradi.",
        choices: []
      }
    }
  }
];
