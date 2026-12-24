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
    const lower = ' ' + topic.toLowerCase() + ' ';
    for (const p of PROFILES) {
      for (const k of p.keys) {
        if (lower.includes(k)) return p;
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
    const T = `«${escapeHtml(topic)}»`;
    const caps = cap(topic);
    const known = !!detectProfile(topic);

    const openers = [
      `Siz bugun ${T} haqida gapirayotgan edingiz. So'ng hamma narsa jim bo'ldi.`,
      `${T} bilan bog'liq o'sha voqea sizni yana bir bor topib keldi.`,
      `Kecha siz ${T}ni oddiy narsa deb o'ylagandingiz. Bu tong esa allaqachon kech edi.`,
      `${T}... Bu so'zni o'ylaganingizda xona sovib ketdi.`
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

    const textFor = (part) => {
      if (known) return part;
      return part + `\n\nSiz yana ${T} haqida o'yladingiz. Bu mavzu endi oddiy so'z emas edi.`;
    };

    const scenes = {
      start: {
        kicker: 'I bob',
        title: 'Boshlanish',
        icon: profile.icon,
        text: textFor(
          `${open}\n\nSiz ${profile.place} ichida turibsiz. Havo og'ir, chiroqlar miltillaydi. Qayerdadir ${profile.sound} eshitiladi.\n\nStol yonida ${profile.object} bor. Uni ko'rganingizda yuragingiz tez urdi — chunki u sizga tegishli ekanini bilasiz, lekin qachon qoldirganingizni eslay olmaysiz.`
        ),
        choices: [
          { text: `${cap(profile.object)}ni qo'limga olaman.`, next: 'threshold', set: { noticed: true } },
          { text: `${cap(profile.sound)} tomonga boraman.`, next: 'witness', set: { sawFigure: true } },
          { text: 'Hech narsaga tegmay, chiqish yo\'lini qidiraman.', next: 'corridor', set: { fled: true } }
        ]
      },

      threshold: {
        kicker: 'II bob',
        title: 'Chegara',
        icon: '◐',
        text: textFor(
          `${cap(profile.object)} sovuq edi. Uni ko'targaningizda xona o'zgardi: devorlar biroz yaqinlashdi, ${profile.sound} esa endi aniqroq eshitildi.\n\nOynada ${profile.figure} ko'rindi. U sizga qarab turardi, lekin harakati bir soniya kechroq edi.\n\nDevor yonida ${profile.clue} yotardi.`
        ),
        choices: [
          { text: `${cap(profile.clue)}ni tekshiraman.`, next: 'evidence', set: { foundClue: true } },
          { text: 'Ovozga quloq solaman.', next: 'whisper', set: { heardVoice: true } },
          { text: 'Oynadagi shaklga yaqinlashaman.', next: 'witness', set: { sawFigure: true } }
        ]
      },

      evidence: {
        kicker: 'II bob',
        title: 'Dalil',
        icon: '▤',
        text: textFor(
          `${cap(profile.clue)}ni ochganingizda ichida sizning ismingiz bor edi. Yonida esa siz aytmagan bir jumla yozilgan:\n\n«${T} seni o'ziga chaqirdi. Qaytish uchun esla.»\n\nXona jim bo'ldi. Siz bu yozuvni ilgari ham ko'rgandek bo'ldingiz — xuddi boshqa bir kechada.`
        ),
        choices: [
          { text: 'Yozuvning orqasini ham tekshiraman.', next: 'hidden', set: { foundProof: true } },
          { text: 'Shaklga qarab: «Sen kimsan?» deyman.', next: 'witness' },
          { text: 'Hammasini tashlab, darhol chiqaman.', next: 'reversal', set: { realized: true } }
        ]
      },

      whisper: {
        kicker: 'III bob',
        title: 'Tanish ovoz',
        icon: '◉',
        text: textFor(
          `${cap(profile.sound)} orasidan ovoz ajraldi. Bu sizning ovozingiz edi — lekin siz gapirmagansiz.\n\n«Qo'rqma,» dedi u. «Men faqat ${T}ni eslatish uchun keldim. Uni ochma. Ochilsa, o'rnimni egallaysan.»\n\nShu payt eshik ortida qadam tovushi eshitildi. Sekin. O'lchab.`
        ),
        choices: [
          { text: 'Ovoz aytgan yozuvni qidiraman.', next: 'hidden', set: { foundProof: true } },
          { text: 'Eshik tomon yuguraman.', next: 'corridor', set: { fled: true } },
          { text: '«Hammasi yolg\'on!» deb baqiraman.', next: 'reversal', set: { realized: true } }
        ]
      },

      witness: {
        kicker: 'III bob',
        title: 'Qarshi tomondagi men',
        icon: '◈',
        text: textFor(
          `${cap(profile.figure)} yaqinlashdi. Uning yuzi sizniki edi. Ko'zlari esa sizda yo'q bo'lgan bir xil charchoq bilan to'la.\n\n«Siz ${T}ni tanlagandingiz,» dedi u xotirjam. «Men esa qolgan qismini kutdim.»\n\nSiz orqangizga o'girildingiz. O'sha paytda xonada ikkita nafas bor edi.`
        ),
        choices: [
          { text: 'Bolalikdagi eski xotirani eslayman.', next: 'memory', set: { remembered: true } },
          { text: 'Devor ortidagi yashirin yozuvni qidiraman.', next: 'hidden', set: { foundProof: true } },
          { text: 'Savol bermay, yakuniy eshikka boraman.', next: 'final' }
        ]
      },

      hidden: {
        kicker: 'IV bob',
        title: 'Yashirin haqiqat',
        icon: '✦',
        text: textFor(
          `Devor bo'shlig'ida kichik qog'oz topdingiz. Unda ${profile.secret} yozilgan edi.\n\nTagida qo'shimcha: «Agar buni o'qiyotgan bo'lsang, demak siz hali ham tanlov qila olasiz. ${T} sizni majburlamaydi — faqat eslatadi.»\n\nQog'ozni cho'ntagingizga soldingiz. Orqangizdagi nafas yaqinlashdi.`
        ),
        choices: [
          { text: 'Hammasini tushunib, oxirgi eshikka boraman.', next: 'reversal', set: { realized: true } },
          { text: 'To\'g\'ridan-to\'g\'ri yakuniy tanlovga o\'taman.', next: 'final' }
        ]
      },

      memory: {
        kicker: 'IV bob',
        title: 'Eslash',
        icon: '◷',
        text: textFor(
          `Siz ko'zingizni yumdingiz va o'sha eski kunni ko'rdingiz: ${profile.place}, ${profile.sound}, va orqangizda qolgan kichik bir narsa.\n\nSiz o'shanda qaytib qaramagansiz. Yillar o'tib, ${T} sizni yana shu joyga olib keldi.\n\n«Endi esladingiz,» dedi qarshingizdagi o'zingiz. «Qolgani sizning qo'lingizda.»`
        ),
        choices: [
          { text: 'Qo\'limni uzataman.', next: 'final', set: { tookHand: true } },
          { text: 'Xotirani ortga qaytarib, eshikka yuraman.', next: 'reversal', set: { realized: true } }
        ]
      },

      reversal: {
        kicker: 'IV bob',
        title: 'Burilish',
        icon: '☍',
        text: (flags) => {
          let t = `Siz to'xtadingiz. ${cap(profile.figure)} ham to'xtadi. Ikkalangiz bir xil qadam, bir xil nafas bilan harakat qilayotganingizni sezdingiz.\n\n`;
          if (flags.foundProof) t += `Cho'ntagingizdagi yozuv yodingizga keldi: ${profile.secret}.\n\n`;
          else if (flags.heardVoice) t += `O'sha tanish ovoz yana pichirladi: «Qaytish uchun esla.»\n\n`;
          else t += `Siz ${T} haqida birinchi marta o'ylagan lahzangizni esladingiz.\n\n`;
          return t + `Oldingizda oxirgi eshik ochildi. Undan tashqarida ${profile.twist} kutib turardi.`;
        },
        choices: [
          { text: 'Haqiqatni qabul qilib, eshikdan o\'taman.', next: 'final' },
          { text: 'Yana bir bor orqamga qaramay yuguraman.', next: 'corridor', set: { fled: true } }
        ]
      },

      corridor: {
        kicker: 'III bob',
        title: 'Tor yo\'lak',
        icon: '▮',
        text: textFor(
          `Siz chiqishga yurdingiz. Lekin yo'lak har qadamda biroz torayardi. Devorlarda bir xil eshiklar, hammasida ${T} so'zi yozilgan.\n\nOxirgi eshik oldida to'xtadingiz. Oynada aksingiz sizdan oldin qo'lini ko'tardi — bu safar siz emas, u birinchi bo'ldi.\n\n«Tanlov hali sizniki,» dedi u.`
        ),
        choices: [
          { text: 'Eshikni ochaman.', next: 'final' },
          { text: 'Aks bilan yuzma-yuz gaplashaman.', next: 'memory', set: { remembered: true } }
        ]
      },

      final: {
        kicker: 'V bob',
        title: 'Oxirgi tanlov',
        icon: '✦',
        text: (flags) => {
          let t = `Hammasi jim. Oldingizda ${profile.object} va bitta ochiq eshik turibdi. ${cap(profile.figure)} sizga qaraydi — endi na qo'rqinchli, na begona.\n\n`;
          if (flags.foundProof) t += `Topgan yozuvingiz haqiqatni tasdiqlaydi: ${profile.twist}.\n\n`;
          else if (flags.tookHand) t += `Siz allaqachon qo'lini ushlab ulgurgansiz. U qo'limni qo'yib yubormadi.\n\n`;
          else if (flags.fled) t += `Siz qochishga urindingiz, lekin eshik sizni yana shu yerga qaytardi.\n\n`;
          else t += `Siz ${T} bilan bog'liq hamma narsani endi o'z ko'zingiz bilan ko'rdingiz.\n\n`;
          return t + `「Bir eshik — qaytish. Bir eshik — qolish. Uchinchisi — eslash.」`;
        },
        choices: [
          { text: 'Dalilni ko\'rsatib, haqiqatni qabul qilaman va chiqaman.', next: 'ending_good', requires: { foundProof: true } },
          { text: 'Qo\'limni uzatib, o\'tmishimni o\'zim bilan olib ketaman.', next: 'ending_good', requires: { tookHand: true }, requiresNot: { foundProof: true } },
          { text: 'Eshikdan chiqib, hech narsani o\'zgartirmayman.', next: 'ending_neutral' },
          { text: 'O\'rnimda qolaman va kutishni davom ettiraman.', next: 'ending_bad' }
        ]
      },

      ending_good: {
        kicker: 'Yakun',
        title: 'Yorug\' qaytish',
        icon: '☀',
        isEnding: true,
        endingId: 'ai_good',
        endingType: 'good',
        endingTitle: 'Tushunilgan sir',
        choices: [],
        endingText: (() => `Siz ${T} ortida yashiringan haqiqatni qabul qildingiz: ${profile.twist}.\n\nEshik ochildi. Tashqarida tong yorishayotgan edi. ${cap(profile.sound)} endi faqat oddiy tong shovqiniga aylandi.\n\nSiz qaytib keldingiz. Lekin bu safar orqangizda hech kim qolmagan edi.`)()
      },

      ending_neutral: {
        kicker: 'Yakun',
        title: 'Jim javob',
        icon: '◐',
        isEnding: true,
        endingId: 'ai_neutral',
        endingType: 'neutral',
        endingTitle: 'Yarim eslangan tun',
        choices: [],
        endingText: (() => `Siz chiqib ketdingiz. ${T} haqidagi voqea xotirangizda xira iz qoldirdi.\n\nErtasi kuni hamma narsa oddiy edi. Faqat bir detal: qayerdadir ${profile.sound} eshitilganda, yuragingiz bir soniya to'xtab qolardi.\n\nSiz tirik qoldingiz. Ba'zi savollar esa javobsiz qolishni tanladi.`)()
      },

      ending_bad: {
        kicker: 'Yakun',
        title: 'Qolgan qism',
        icon: '●',
        isEnding: true,
        endingId: 'ai_bad',
        endingType: 'bad',
        endingTitle: 'Kutuvchi aks',
        choices: [],
        endingText: (() => `Siz qoldingiz. Eshik sekin yopildi va ${T} o'z o'rniga qaytdi.\n\nKeyingi kuni boshqa bir odam ${profile.place}ga kiradi. U ${profile.object}ni ko'radi va ${profile.sound}ni eshitadi.\n\nSiz esa uning orqasida, oynaning ichidan jim kutib turasiz — xuddi sizni kutishgandek.`)()
      }
    };

    return {
      id,
      title,
      tagline: `${T} asosida yaratilgan shaxsiy qo'rqinchli hikoya`,
      description: `${caps} mavzusida sintez qilingan interaktiv hikoya: ${profile.place}, yashirin dalillar va uch xil yakun.`,
      duration: '6–8 daqiqa',
      intensity: 'Yuqori',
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
