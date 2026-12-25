/**
 * Horror Story - AI Hikoya Yaratuvchisi
 * Foydalanuvchi kiritgan mavzu asosida to'liq, o'ynaladigan
 * tarmoqlanuvchi qo'rqinchli hikoya sintez qiladi (client-side, API talab qilmaydi).
 */
(() => {
  'use strict';

  const COVERS = [
    'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1520986606214-8b456906c813?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1200&q=80'
  ];

  // Mavzu profillari: kalit so'zlar -> atmosfera detallari
  const PROFILES = [
    {
      keys: ['maktab', 'sinf', 'dars', 'o\'quvchi', 'muallim', 'ustoz', 'imtihon', 'ta\'lim'],
      place: 'bo\'sh maktab binosi', object: 'doskaga yozilgan ism', sound: 'bo\'sh sinfdagi qo\'ng\'iroq',
      figure: 'forma kiygan jim o\'quvchi', clue: 'sinf jurnalidagi o\'chirilgan qator',
      secret: 'bu maktab yillar oldin yopilgan, lekin qo\'ng\'iroq hali ham chalindi',
      twist: 'siz o\'sha kuni sinfdan chiqmaganingizni bildingiz', icon: '✎', accent: '#7a1c1c'
    },
    {
      keys: ['shifoxona', 'kasalxona', 'doktor', 'hamshira', 'palata', 'bemor', 'dori', 'operatsiya'],
      place: 'tungi shifoxona', object: 'yotoq boshidagi karta', sound: 'monitorning tekis «bip» ovozi',
      figure: 'oq xalatli soyali shakl', clue: 'sizning ismingiz yozilgan o\'lim varaqasi',
      secret: 'bu palatadan hech kim chiqmagan, faqat navbat almashgan',
      twist: 'siz o\'z nafasingizni boshqa birovning monitoriga topshirgansiz', icon: '✚', accent: '#6d1c1c'
    },
    {
      keys: ['uy', 'kvartira', 'xona', 'eshik', 'deraza', 'oshxona', 'podval', 'zina', 'mehmonxona'],
      place: 'siz yashayotgan qorong\'i uy', object: 'eski kalit', sound: 'yog\'och polning g\'ichirlashi',
      figure: 'yo\'lak oxiridagi tanish siluet', clue: 'devorga tirnoq bilan yozilgan ogohlantirish',
      secret: 'uy siz kirmasidan oldin ham sizni kutayotgan edi',
      twist: 'bu uyda eshiklar chiqish uchun emas, almashtirish uchun ochiladi', icon: '⌂', accent: '#7d1b1b'
    },
    {
      keys: ['poezd', 'vagon', 'bekati', 'metro', 'yo\'lovchi', 'temir yo\'l', 'bilet', 'chipta'],
      place: 'tungi so\'nggi poyezd', object: 'orqasiga yozilgan chipta', sound: 'relsarning uzluksiz tak-tuki',
      figure: 'derazaga tikilgan jim yo\'lovchi', clue: 'xaritada yo\'q bekat nomi',
      secret: 'bu poyezd manzilga emas, eslashga boradi',
      twist: 'siz tushmoqchi bo\'lgan bekatni o\'zingiz o\'ylab chiqargansiz', icon: '◉', accent: '#6b1f1f'
    },
    {
      keys: ['o\'rmon', 'daraxt', 'ov', 'qor', 'tog\'', 'yo\'l', 'mashina', 'avtomobil', 'haydovchi', 'chiroq'],
      place: 'qorli o\'rmon yo\'li', object: 'yo\'l chetidagi yorug\' chiroq', sound: 'shamol va qor shovqini',
      figure: 'chiroq ostida qo\'l ko\'targan kichik siluet', clue: 'yo\'l belgisidagi o\'zgargan masofa',
      secret: 'siz bu yo\'ldan bolaligingizda bir marta o\'tgan va orqada birovni qoldirgansiz',
      twist: 'kutayotgan kishi sizning o\'tmishingiz edi', icon: '❄', accent: '#6e2222'
    },
    {
      keys: ['dengiz', 'ko\'l', 'suv', 'qayiq', 'mayoq', 'baliq', 'sohil', 'suv osti'],
      place: 'tumanli sohil bo\'yi', object: 'nam qog\'ozdagi xaritacha', sound: 'to\'lqinlarning sekin urilishi',
      figure: 'suv sirtidan qarab turgan soyali yuz', clue: 'mayoq chirog\'ining to\'xtab qolgan aylanishi',
      secret: 'suv sizga qaytarib bergan narsa hech qachon yo\'qolmagan',
      twist: 'siz qirg\'oqqa emas, xotirangiz tubiga cho\'kayotgansiz', icon: '≈', accent: '#5a2020'
    },
    {
      keys: ['qabriston', 'qabr', 'o\'lik', 'vafot', 'dafn', 'ruh', 'arvoh', 'o\'tmish'],
      place: 'tungi qabriston', object: 'toshga o\'yilgan eski ism', sound: 'daraxt shoxlarining sharpasi',
      figure: 'qabr orasida jim turgan tanish qiyofa', clue: 'gul qo\'yilmagan bitta tosh',
      secret: 'bu toshdagi ism siznikiga o\'xshash, lekin siz hali tiriksiz',
      twist: 'siz o\'zingizni eslab, o\'zingizni qayta yotqizgansiz', icon: '☾', accent: '#6d1414'
    },
    {
      keys: ['telefon', 'qo\'ng\'iroq', 'xabar', 'sms', 'raqam', 'ovoz', 'magnitofon', 'radio', 'yozuv', 'lenta'],
      place: 'yoniq ekranli qorong\'i xona', object: 'o\'z raqamingizdan kelgan xabar', sound: 'qo\'ng\'iroqning takroriy jiringlashi',
      figure: 'telefon oynasidagi tanish aks', clue: 'eski ovozli xabarning oxirgi soniyasi',
      secret: 'ovoz siznikiga o\'xshaydi, lekin siz hali bu gaplarni aytmagansiz',
      twist: 'qo\'ng\'iroq tashqaridan emas, sizning ichingizdan kelardi', icon: '☎', accent: '#7a1010'
    },
    {
      keys: ['ko\'zgu', 'aks', 'nusxa', 'oyna', 'qo\'shni', 'ikki', 'almashtirish'],
      place: 'oynalar bilan to\'la jim xona', object: 'bug\'langan oyna yuzasi', sound: 'shisha ortidagi mayin nafas',
      figure: 'sizdan bir soniya kechroq harakat qiladigan aks', clue: 'oyna ortidagi boshqa xona',
      secret: 'aks sizni emas, siz aksni kuzatib kelsiz',
      twist: 'qaysi tomonda ekaningizni faqat qo\'rquv biladi', icon: '◈', accent: '#781a1a'
    },
    {
      keys: ['lift', 'qavat', 'bino', 'ofis', 'ish', 'zindon', 'shaxta', '0'],
      place: 'kechqurun bo\'sh bino', object: 'panelidagi qo\'shimcha tugma', sound: 'liftning pastga sekin tushishi',
      figure: 'ko\'zguda orqangizda turgan siluet', clue: 'bino sxemasida o\'chirilgan qator',
      secret: 'bu qavat xaritada yo\'q, lekin har kecha kimdir undan qaytadi',
      twist: 'yuqoriga chiqish tugmasi pastda yashiringan edi', icon: '⇣', accent: '#781818'
    },
    {
      keys: ['bola', 'bolalar', 'maktabgacha', 'o\'g\'il', 'qiz', 'oila', 'ona', 'ota', 'opa', 'aka', 'uka', 'uyga'],
      place: 'bolalik xotiralari bilan to\'la eski hovli', object: 'eski bolalar surati', sound: 'uzoqdan eshitilgan bolalar qo\'shig\'i',
      figure: 'eski kiyimdagi kichik bola', clue: 'surat orqasidagi qo\'lda yozilgan sana',
      secret: 'siz o\'sha kuni yolg\'iz qaytganingizni o\'ylagansiz',
      twist: 'siz orqangizga qaramaganingiz uchun u hali ham kutib turardi', icon: '☾', accent: '#7a2222'
    },
    {
      keys: ['it', 'mushuk', 'hayvon', 'qush', 'qo\'g\'irchoq', 'oyinchoq'],
      place: 'jim va sovuq eski hovli', object: 'yerdagi eski oyinchoq', sound: 'uzoqdan kelgan tanish chaqiriq',
      figure: 'qorong\'uda ko\'zlari porlab turgan jim mavjudot', clue: 'devordagi tirnoq izlari',
      secret: 'u sizni yillab tanib, har kecha shu joyga qaytgan',
      twist: 'siz uni tashlab ketmaganingiz, u sizni kuzatib kelgansiz', icon: '◐', accent: '#6e1c1c'
    },
    {
      keys: ['kitob', 'kutubxona', 'qog\'oz', 'xat', 'kundalik', 'rasm', 'surat', 'chizma', 'rassom'],
      place: 'chang bosgan xona', object: 'ochiq qolgan eski daftar', sound: 'sahifalarning sekin shitirlashi',
      figure: 'javon ortidagi qorong\'u soyali o\'tirgan odam', clue: 'keyingi sahifada sizning yozuvingiz',
      secret: 'bu sahifalar siz yozmagan bo\'lsa-da, hammasi siz haqingizda',
      twist: 'kitobni siz emas, kitob sizni o\'qiyotgan ekan', icon: '▤', accent: '#6b1a1a'
    },
    {
      keys: ['vaqt', 'soat', 'tush', 'orzu', 'kecha', 'tong', 'yomg\'ir', 'tun', 'qorong\'u', 'zulmat'],
      place: 'vaqt to\'xtab qolgan qorong\'i xona', object: 'yurmay qolgan devor soati', sound: 'yomg\'irning tinimsiz shovqini',
      figure: 'soya ichida qotib qolgan tanish qiyofa', clue: 'soat ko\'rsatgan g\'alati vaqt',
      secret: 'bu kecha bir marta emas, bir necha bor takrorlangan',
      twist: 'siz chiqishni emas, shu lahzani takrorlashni tanlagansiz', icon: '◷', accent: '#701c1c'
    }
  ];

  const DEFAULT_PROFILE = {
    place: 'notanish, lekin g\'alati tanish qorong\'i joy',
    object: 'eski, chang bosgan buyum',
    sound: 'devor ortidagi mayin shivirlash',
    figure: 'sizga tanish tuyuladigan jim siluet',
    clue: 'kimdir yashirib qo\'ygan kichik yozuv',
    secret: 'bu voqea siz o\'ylagandingizdan ancha oldin boshlangan',
    twist: 'hamma narsa sizning o\'z tanlovingiz bilan bog\'liq edi',
    icon: '☾', accent: '#7d1b1b'
  };

  // Deterministic hash / PRNG
  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeRng(seed) {
    let s = seed || 1;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length) % arr.length];
  }

  function slug(str) {
    return str.toLowerCase().replace(/[^a-z0-9а-яё\'']+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 28) || 'sir';
  }

  function cap(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : str;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function detectProfile(topic) {
    const lower = topic.toLowerCase();
    for (const p of PROFILES) {
      for (const k of p.keys) {
        if (k.length <= 3) {
          // short keys: require word-ish boundary to avoid false matches like 'qor' in 'qorovul'
          const re = new RegExp('(^|[^a-z0-9\\u0400-\\u04FF\'\\u2019])' + k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + '([^a-z0-9\\u0400-\\u04FF\'\\u2019]|$)', 'i');
          if (re.test(lower)) return p;
        } else {
          if (lower.includes(k)) return p;
        }
      }
    }
    return null;
  }

  function generate(rawTopic) {
    const topic = String(rawTopic || '').trim().replace(/\s+/g, ' ').slice(0, 80);
    if (topic.length < 2) return null;

    const seed = hashString(topic.toLowerCase());
    const rng = makeRng(seed);
    const profile = detectProfile(topic) || DEFAULT_PROFILE;
    const T = `«${topic}»`;
    const caps = cap(topic);
    const known = !!detectProfile(topic);
    const topicWord = topic.toLowerCase();

    // Extra mood details derived from seed so same-profile topics differ
    const moods = ['sovuq nafas', 'eski chang hidi', 'nam qorong\'ilik', 'qalin jimjitlik', 'metall ta\'mli qo\'rquv'];
    const times = ['soat 00:17 da', 'yarim tunda', 'tong sariq chog\'ida', 'tun oxirida', 'soat 03:03 da'];
    const senses = ['teri uchida sovuq yugurdi', 'yurak urishi quloqqa urildi', 'nafas olish qiyinlashdi', 'til uchida achchiq ta\'m qoldi', 'oyoqlar yerga yopishib qolgandek bo\'ldi'];
    const objects2 = ['yorilgan oyna parchasi', 'ho\'l iz', 'eski tugma', 'soch tolasi', 'qora dog\''];
    const mood = pick(rng, moods);
    const timeStr = pick(rng, times);
    const sense = pick(rng, senses);
    const extraObj = pick(rng, objects2);

    const openers = [
      `${T} haqida o'ylaganingizda hammasi oddiy tuyulardi. Ammo ${timeStr} bu so'z boshqa ma'no oldi.`,
      `Siz ${T}ni unutdingiz deb o'ylagandingiz. Lekin ${timeStr} u sizni qayta topdi.`,
      `Hammasi ${T} bilan boshlandi. Avval shubha, keyin ${mood}, so'ng esa qochib bo'lmaydigan haqiqat.`,
      `${T} — bu shunchaki mavzu emas edi. ${cap(timeStr)} siz buning narxini ko'rdingiz.`
    ];
    const open = pick(rng, openers);

    const lowerTopic = topic.toLowerCase();
    const titleVariants = [
      `${caps} Sirri`,
      `${caps}: Yopiq Eshik`,
      `Oxirgi ${topic}`,
      `${caps} Ortidagi Ovoz`
    ];
    if (!lowerTopic.includes('vaqt')) titleVariants.push(`${caps} Vaqtida`);
    const title = pick(rng, titleVariants);
    const id = 'ai-' + slug(topic) + '-' + seed.toString(36).slice(0, 4);

    // Topic-specific sentence used to make every custom topic feel personal
    const personal = known
      ? `Bu yerda hammasi ${T} bilan bog'liq edi.`
      : `Siz ${T} haqida ko'p o'ylagansiz. Endi ${T} siz haqingizda o'ylay boshladi.`;

    const startTexts = [
      `${open}\n\nSiz ${profile.place} ichida turibsiz. Atrofda ${mood} his qilinadi. Qayerdadir ${profile.sound} eshitiladi.\n\nStol yonida ${profile.object} bor. Uni ko'rganingizda ${sense} — chunki u sizning ${T} bilan bog'liq xotirangizga tegib ketdi. ${personal}`,
      `${open}\n\n${cap(profile.place)} sizni jim kutib oldi. ${cap(profile.sound)} har bir qadamni kuzatardi.\n\nKo'zingiz ${profile.object}ga tushdi. Yonida ${extraObj} ham bor edi. ${personal} Siz bu joyga tasodifan kelmaganingizni sezdingiz.`
    ];

    const thresholdTexts = [
      `${cap(profile.object)} sovuq edi. Uni qo'lingizga olgan zahoti ${mood} kuchaydi. ${cap(profile.sound)} endi aniqroq eshitildi.\n\nOynada ${profile.figure} paydo bo'ldi. U ${T}ni aytgandek lablarini qimirlatdi, lekin ovoz chiqmadi.\n\nDevor yonida ${profile.clue} yotardi. ${personal}`,
      `Qo'lingizdagi ${profile.object} sizni oldinga tortdi. ${cap(profile.place)} ichida havo og'irlashdi, ${sense}.\n\n${cap(profile.figure)} uzoqdan qarab turardi. Uning qarashida ${T} haqida bilgan hamma narsangiz bor edi.\n\nPastroqda ${profile.clue} ko'rindi. Bu dalil tasodif emas edi.`
    ];

    const evidenceTexts = [
      `${cap(profile.clue)}ni ochdingiz. Ichida sizning ismingiz va ${T} haqida yozilgan satr bor edi:\n\n«Bu yerga kirgan kishi ${T}ni tanlaydi. Ammo ${T} ham uni tanlaydi.»\n\nYozuvning tagida ${extraObj} izi bor edi. ${cap(sense)}.`,
      `${cap(profile.clue)} siz kutmagandek aniq gapirdi. Unda ${T} bilan bog'liq sana va sizning imzongiz bor edi.\n\nOrqa tarafda yana bir jumla: «Eslasang — chiqasan. Inkor etsang — qolasan.»\n\n${cap(profile.sound)} to'xtab qoldi. Bu sukut javobning o'zi edi.`
    ];

    const whisperTexts = [
      `${cap(profile.sound)} orasidan ovoz ajraldi. Bu sizning ovozingiz edi, lekin u ${T} haqida siz aytmagan gaplarni aytdi.\n\n«Men seni ogohlantirdim,» dedi ovoz. «${caps} seni bu yerga olib keldi. Endi yolg'on gapirma.»\n\nEshik ortida qadam tovushi yaqinlashdi. ${cap(sense)}.`,
      `Jimlikda bir narsa shitirladi. So'ng ${profile.sound} ichidan tanish ovoz chiqdi: «${T}ni esla...»\n\nBu ovoz sizni ayblamadi, sizni chaqirdi. Lekin chaqiriqning oxirida boshqa bir nafas ham bor edi.\n\n${cap(profile.figure)} eshik soyasida qotib qoldi.`
    ];

    const witnessTexts = [
      `${cap(profile.figure)} yaqinlashdi. Uning yuzi sizniki, lekin qarashi begona edi.\n\n«Siz ${T}ni qidirib keldingiz,» dedi u. «Men esa shu qidiruv ichida qolib ketganman.»\n\nYorug'lik miltilladi. Ikki siluet — bir xona. ${personal}`,
      `Qorong'idan ${profile.figure} chiqdi. U qo'lida ${profile.object}ni ushlab turardi.\n\n«${caps} seni ham shu yerga olib keldi,» dedi u sekin. «Farqi yo'q: sen qochasanmi yoki eslaysanmi.»\n\nSiz orqaga chekindingiz, lekin ${sense}.`
    ];

    const hiddenTexts = [
      `Yashirin joydan ${extraObj} va buklangan qog'oz topdingiz. Qog'ozda yozilgan edi: ${profile.secret}.\n\nPastki qatorda yana bitta gap bor: «${T} — kalit ham, eshik ham.»\n\nEndi bu voqea tasodif emasligini bildingiz. ${cap(profile.place)} sizni sinayotgan edi.`,
      `Devor ortida kichik bo'shliq bor edi. Ichida ${profile.clue} va eski yozuv topildi.\n\nYozuvda shunday deyilgan: «${caps} bilan bog'liq haqiqat yashirilmaydi. U faqat kechiktiriladi.»\n\nSiz qog'ozni buklab oldingiz. ${cap(sense)}.`
    ];

    const memoryTexts = [
      `Ko'zingizni yumdingiz. Esingizga ${T} bilan bog'liq eski lahza keldi: ${profile.place}, ${profile.sound}, va siz e'tibor bermagan bir signal.\n\nO'shanda siz jim ketgansiz. Shuning uchun bu voqea tugamagan.\n\n${cap(profile.figure)} sizga qaradi: «Endi qaytib qarading. Bu allaqachon jasorat.»`,
      `Xotira to'satdan yorildi. Siz ${T} haqida birinchi marta qachon o'ylaganingizni esladingiz.\n\nO'sha paytda ham ${profile.sound} bor edi. O'sha paytda ham nimadir sizni ogohlantirgan.\n\n«Sen unutding, men kutdim,» dedi ichki ovoz. ${personal}`
    ];

    const reversalTexts = [
      `Siz to'xtadingiz. Endi tushundingiz: ${profile.twist}.\n\n${cap(profile.figure)} ham to'xtadi. U sizning dushmaningiz emas, siz tashlab ketgan tomoningiz edi.\n\nOldingizda ikkita yo'l bor: ${T}ni inkor qilish yoki haqiqatni olib chiqish.`,
      `Hammasi joyiga tushdi. ${cap(profile.secret)}.\n\n${T} sizni qo'rqitish uchun emas, eslatish uchun qaytgan edi. ${cap(sense)}.\n\nEshik oldida turgan soya sizdan javob kutardi.`
    ];

    const corridorTexts = [
      `Siz yugurdingiz. Koridor uzayib bordi. Har bir eshikda ${T} degan yozuv bor edi.\n\n${cap(profile.sound)} orqadan ergashdi. Qochish oson emas ekan — bu joy sizning ichingizda qurilganga o'xshaydi.\n\nOxirgi burilishda ${profile.object} yana paydo bo'ldi.`,
      `Chiqish yo'lini qidirdingiz, lekin ${profile.place} sizni qaytaraverdi. Devorda ${extraObj} izi, polga ${profile.object} soyasi tushgan.\n\n${T} sizni qo'yib yubormasligini his qildingiz. Lekin bu qo'rquv ichida ham tanlov bor edi.`
    ];

    const finalTexts = [
      `Hammasi jim. Oldingizda ${profile.object} va bitta ochiq eshik turibdi. ${cap(profile.figure)} uzoqdan qaraydi.\n\n${cap(T)} haqidagi haqiqat endi yashirin emas: ${profile.twist}.\n\nEndi qarorni siz berasiz — qochasizmi, qolasizmi yoki eslab olasizmi?`,
      `So'nggi xona. ${cap(profile.sound)} butunlay to'xtadi. Faqat siz va ${T} qoldi.\n\n${cap(profile.secret)}. Shu gap hammasini tushuntirdi.\n\nEshik ochiq. Lekin qaysi «siz» chiqishini hal qilish kerak.`
    ];

    const scenes = {
      start: {
        kicker: 'I bob',
        title: pick(rng, ['Boshlanish', 'Birinchi signal', 'Kutilmagan chaqiriq']),
        icon: profile.icon,
        text: pick(rng, startTexts),
        choices: [
          { text: `${cap(profile.object)}ni tekshiraman.`, next: 'threshold', set: { noticed: true } },
          { text: `${cap(profile.sound)} tomonga boraman.`, next: 'witness', set: { sawFigure: true } },
          { text: 'Chiqish yo\'lini qidiraman, lekin ortimga qarayman.', next: 'corridor', set: { fled: true } }
        ]
      },

      threshold: {
        kicker: 'II bob',
        title: pick(rng, ['Chegara', 'Xavfli iz', 'Noaniq belgi']),
        icon: '◐',
        text: pick(rng, thresholdTexts),
        choices: [
          { text: `${cap(profile.clue)}ni o'qiyman.`, next: 'evidence', set: { foundClue: true } },
          { text: 'Ovozni diqqat bilan tinglayman.', next: 'whisper', set: { heardVoice: true } },
          { text: 'Shaklga yaqinlashaman.', next: 'witness', set: { sawFigure: true } }
        ]
      },

      evidence: {
        kicker: 'II bob',
        title: pick(rng, ['Dalil', 'Yozuv', 'Imzo']),
        icon: '▤',
        text: pick(rng, evidenceTexts),
        choices: [
          { text: 'Yashirin joyni ham tekshiraman.', next: 'hidden', set: { foundProof: true } },
          { text: 'Shaklga yuzlanib gaplashaman.', next: 'witness' },
          { text: 'Dalilni olib, haqiqatni tan olaman.', next: 'reversal', set: { realized: true } }
        ]
      },

      whisper: {
        kicker: 'III bob',
        title: pick(rng, ['Tanish ovoz', 'Pichirlash', 'Ichkaridagi chaqiriq']),
        icon: '◉',
        text: pick(rng, whisperTexts),
        choices: [
          { text: 'Ovoz aytgan narsani qidiraman.', next: 'hidden', set: { foundProof: true } },
          { text: 'Qochishga harakat qilaman.', next: 'corridor', set: { fled: true } },
          { text: 'Ovozga qarshi turaman.', next: 'reversal', set: { realized: true } }
        ]
      },

      witness: {
        kicker: 'III bob',
        title: pick(rng, ['Qarshi tomondagi men', 'Soyali yuz', 'Ikkinchi qadam']),
        icon: '◈',
        text: pick(rng, witnessTexts),
        choices: [
          { text: 'Eski xotirani eslayman.', next: 'memory', set: { remembered: true } },
          { text: 'Yashirin dalilni qidiraman.', next: 'hidden', set: { foundProof: true } },
          { text: 'To\'g\'ridan-to\'g\'ri oxirgi eshikka boraman.', next: 'final' }
        ]
      },

      hidden: {
        kicker: 'IV bob',
        title: pick(rng, ['Yashirin haqiqat', 'Topilgan qog\'oz', 'Yopiq bo\'shliq']),
        icon: '✦',
        text: pick(rng, hiddenTexts),
        choices: [
          { text: 'Bu haqiqatni o\'zim bilan olib, oldinga boraman.', next: 'reversal', set: { realized: true } },
          { text: 'Darhol yakuniy tanlovga o\'taman.', next: 'final' }
        ]
      },

      memory: {
        kicker: 'IV bob',
        title: pick(rng, ['Eslash', 'Qaytgan xotira', 'Unutilgan lahza']),
        icon: '◷',
        text: pick(rng, memoryTexts),
        choices: [
          { text: 'Qo\'limni uzataman va yuzlashaman.', next: 'final', set: { tookHand: true } },
          { text: 'Haqiqatni tan olib, eshikka yuraman.', next: 'reversal', set: { realized: true } }
        ]
      },

      reversal: {
        kicker: 'IV bob',
        title: pick(rng, ['Burilish', 'Tushuncha', 'Haqiqat lahzasi']),
        icon: '☍',
        text: (flags) => {
          const base = pick({ ...rng, _:0, valueOf(){return 0;} }, reversalTexts); // fallback
          // deterministic per flags: choose by seed+flags
          const fseed = hashString(topic + '|' + (flags.foundProof?'1':'0') + (flags.heardVoice?'1':'0') + (flags.tookHand?'1':'0'));
          const r2 = makeRng(fseed);
          let t = pick(r2, reversalTexts) + "\n\n";
          if (flags.foundProof) t += `Topgan dalilingiz buni tasdiqladi: ${profile.secret}.`;
          else if (flags.heardVoice) t += `Ovozingizdagi ogohlantirish endi mantiqqa sig'di.`;
          else if (flags.tookHand) t += `Uzatilgan qo'l sizni qo'rqitmadı — u sizni tanidi.`;
          else t += `Endi ${T} siz uchun noma'lum emas.`;
          return t;
        },
        choices: [
          { text: 'Haqiqatni qabul qilib, eshikdan o\'taman.', next: 'final' },
          { text: 'Yana qochishga urinamay, ortimga qaytaman.', next: 'corridor', set: { fled: true } }
        ]
      },

      corridor: {
        kicker: 'III bob',
        title: pick(rng, ['Tor yo\'lak', 'Qaytish yo\'li', 'Yopiq koridor']),
        icon: '▮',
        text: pick(rng, corridorTexts),
        choices: [
          { text: 'Oxirgi eshikni ochaman.', next: 'final' },
          { text: 'To\'xtab, xotiram bilan yuzlashaman.', next: 'memory', set: { remembered: true } }
        ]
      },

      final: {
        kicker: 'V bob',
        title: pick(rng, ['Oxirgi tanlov', 'Yakuniy eshik', 'So\'nggi qaror']),
        icon: '✦',
        text: (flags) => {
          const fseed = hashString(topic + '|final|' + (flags.foundProof?'p':'') + (flags.tookHand?'h':'') + (flags.fled?'f':'') + (flags.realized?'r':''));
          const r2 = makeRng(fseed);
          let t = pick(r2, finalTexts) + "\n\n";
          if (flags.foundProof) t += `Qo'lingizdagi dalil jim turibdi, lekin hammasini aytib bo'lgan: ${profile.secret}.`;
          else if (flags.tookHand) t += `Siz qo'rqmagan qo'lni qo'yib yubormadingiz. Bu tanlov allaqachon jasorat edi.`;
          else if (flags.fled) t += `Qochish ham javob bo'ldi — lekin u sizni aynan shu eshikka qaytardi.`;
          else t += `${cap(T)} haqidagi savol endi tashqarida emas, sizning ichingizda.`;
          return t;
        },
        choices: [
          { text: 'Dalilni tan olib, haqiqat bilan chiqaman.', next: 'ending_good', requires: { foundProof: true } },
          { text: 'Qo\'lni ushlab, o\'tmishimni o\'zim bilan olib ketaman.', next: 'ending_good', requires: { tookHand: true }, requiresNot: { foundProof: true } },
          { text: 'Eshikdan chiqaman, lekin hammasini unutmayman.', next: 'ending_neutral' },
          { text: 'Shu yerda qolib, qo\'rquvga taslim bo\'laman.', next: 'ending_bad' }
        ]
      },

      ending_good: {
        kicker: 'Yakun',
        title: pick(rng, ['Yorug\' qaytish', 'Erkin nafas', 'Ochiq eshik']),
        icon: '☀',
        isEnding: true,
        endingId: 'ai_good',
        endingType: 'good',
        endingTitle: 'Tushunilgan sir',
        choices: [],
        endingText: pick(rng, [
          `Siz ${T} ortidagi haqiqatni qabul qildingiz: ${profile.twist}.\n\n${cap(profile.place)} ortda qoldi. ${cap(profile.sound)} endi oddiy xotiraga aylandi. Siz chiqdingiz — bu safar yolg'iz emas, o'zingiz bilan.`,
          `Haqiqat og'ir edi, lekin yolg'ondan yengilroq chiqdi. ${T} sizni sindirmadi, aksincha uyg'otdi.\n\nEshik ortida tong bor edi. ${cap(profile.figure)} ham endi sizga qarshi emasdi. Siz ozod bo'ldingiz.`
        ])
      },

      ending_neutral: {
        kicker: 'Yakun',
        title: pick(rng, ['Jim javob', 'Yopilmagan eshik', 'Xira xotira']),
        icon: '◐',
        isEnding: true,
        endingId: 'ai_neutral',
        endingType: 'neutral',
        endingTitle: 'Yarim eslangan tun',
        choices: [],
        endingText: pick(rng, [
          `Siz chiqib ketdingiz. ${T} haqidagi voqea butunlay tushunilmadi, lekin iz qoldirdi.\n\nBa'zan ${profile.sound} eshitilganda yuragingiz sekinlashadi. Siz tirik qoldingiz — ammo savol ham tirik.`,
          `Siz eshikdan o'tdingiz, lekin ${T}ning bir qismi ichingizda qoldi.\n\nHayot davom etdi. Faqat ayrim tunlarda ${profile.place} tushingizga kiradi va siz uyg'onib ketasiz.`
        ])
      },

      ending_bad: {
        kicker: 'Yakun',
        title: pick(rng, ['Qolgan qism', 'Qaytish', 'Sukut']),
        icon: '●',
        isEnding: true,
        endingId: 'ai_bad',
        endingType: 'bad',
        endingTitle: 'Kutuvchi aks',
        choices: [],
        endingText: pick(rng, [
          `Siz qoldingiz. ${cap(profile.place)} eshikni yopdi va ${T} sizning nomingizni o'z ro'yxatiga yozdi.\n\nKeyingi safar kimdir bu yerga kirsa, ${profile.sound}ni eshitadi va qorong'uda sizning soyangizni ko'radi.`,
          `Tanlov qilishdan voz kechdingiz. ${T} esa sizdan voz kechmadi.\n\nEndi ${profile.figure} sizning o'rningizda yuradi, siz esa uning joyida kutasiz. Aylana yopildi.`
        ])
      }
    };

    return {
      id,
      title,
      tagline: pick(rng, [
        `${T} siz o'ylaganchalik oddiy emas.`,
        `${T} bilan bog'liq bir sir ochilmoqda.`,
        `${T} ortida yashiringan qo'rquv sizni kutmoqda.`
      ]),
      description: `${caps} mavzusida yaratilgan shaxsiy hikoya: ${profile.place}, yashirin dalillar va 3 ta yakun.`,
      duration: '6–8 daqiqa',
      intensity: pick(rng, ['Yuqori', 'Juda yuqori', 'O\'rtacha']),
      intensityLevel: 3,
      cover: COVERS[seed % COVERS.length],
      coverAlt: `${topic} mavzusidagi atmosferik ko'rinish`,
      icon: profile.icon,
      accent: profile.accent,
      startScene: 'start',
      isAIGenerated: true,
      topic,
      endings: [
        { id: 'ai_good', title: 'Tushunilgan sir', type: 'good' },
        { id: 'ai_neutral', title: 'Yarim eslangan tun', type: 'neutral' },
        { id: 'ai_bad', title: 'Kutuvchi aks', type: 'bad' }
      ],
      scenes
    };
  }

  window.HorrorStoryAI = { generate };
})();
