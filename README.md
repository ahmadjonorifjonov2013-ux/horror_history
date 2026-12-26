# Horror Story

**Horror Story** — brauzerda ishlaydigan interaktiv psixologik qo'rqinchli hikoya o'yini. Sirli hikoyalarni o'qiysiz, tanlov qilasiz, yashirin dalillarni topasiz va turli yakunlarni ochasiz.

## Xususiyatlar

- **10 ta to'liq interaktiv hikoya** (har birida 3 xil yakun, jami 30 ta yakun):
  1. **Tungi Mehmon** — yarim tunda eshik qo'ng'irog'i
  2. **Tashlandiq Uy** — xaritada yo'q uy va yashirin xona
  3. **So'nggi Poyezd** — oxirgi vagon, boshqaruv xonasi
  4. **Qora Qo'ng'iroq** — o'z raqamingizdan kelgan qo'ng'iroq
  5. **313-Xona** — mehmonxona, qaytalanuvchi kecha
  6. **Ko'zgudagi Qo'shni** — aks bir soniya kechroq harakat qiladi
  7. **Eski Magnitofon** — yozuvda siz aytmagan ovoz
  8. **0-Qavat** — lift pastda mavjud bo'lmagan qavatga tushadi
  9. **4-Palata** — uch kun oldin vafot etgan bemorning karti
  10. **Qorli Yo'l** — chiroq ostida kutayotgan bolalik xotirasi
- **✦ AI Hikoya Yaratuvchisi**: istalgan mavzuni yozing (masalan, `eski maktab`, `suv osti`, `to'ylar`) — sayt o'sha mavzu asosida to'liq tarmoqlanuvchi hikoya, dalillar va 3 ta yakunni darhol sintez qilib beradi. Yaratilgan hikoyalar LocalStorage'da saqlanadi, ularni o'ynash yoki o'chirish mumkin. Cheksiz sonli hikoya yaratish mumkin.
- Tanlovlar keyingi voqealarga ta'sir qiladi (bayroqlar / holat tizimi)
- Yozuv mashinkasi (typewriter) effekti — bosib o'tkazib yuborish mumkin
- **Qo'rqitish effekti**: uzun sochli arvoh ayol, sovuq shivirlagan ogohlantirish va mahalliy qichqiriq ovozi o'yin davomida paydo bo'ladi; sozlamalardan o'chirish mumkin
- **Burchakdagi qo'llanma**: o'ng pastki burchakdagi `?` tugmasi orqali o'yin bo'yicha yo'riqnoma
- LocalStorage orqali saqlash:
  - hikoya jarayoni
  - ochilgan yakunlar
  - yaratilgan AI hikoyalari
  - ovoz, matn tezligi va qo'rqitish sozlamalari
- Yakunlar kolleksiyasi ekrani
- Atmosferik fon ovozlari (ixtiyoriy, sukut bo'yicha o'chiq)
- Mobil va desktop uchun moslashuvchan dizayn
- `prefers-reduced-motion` qo'llab-quvvatlanadi

## Texnologiyalar

- HTML5, CSS3, Vanilla JavaScript, LocalStorage
- Hech qanday backend, baza, API kaliti yoki tashqi kutubxona talab qilinmaydi — AI hikoya yaratuvchisi butunlay brauzer ichida ishlaydi.

## Loyihani ishga tushirish

### 1-usul: Faylni to'g'ridan-to'g'ri ochish
`index.html` faylini brauzerda oching (Chrome, Edge, Firefox, Safari).

### 2-usul: Lokal server bilan (tavsiya etiladi)
```bash
cd "/home/ubuntu/Desktop/Horror Story"
python3 -m http.server 8080
```
Keyin brauzerda oching: `http://localhost:8080`

## Papka tuzilmasi

```text
Horror Story/
├── index.html       # Ekranlar, modallar, qo'llanma, jumpscare
├── style.css        # Atmosferik dizayn va animatsiyalar
├── stories.js       # 10 ta tayyor hikoya (STORIES massivi)
├── ai-stories.js    # AI hikoya sintezatorchi (HorrorStoryAI)
├── dread.js         # Qo'rquv qatlami: har sahna va yakunga qo'shimcha vahima matnlari
├── script.js        # O'yin dvigateli, saqlash, ovoz, modallar
├── README.md
└── assets/
    ├── images/
    └── sounds/
```

## Eslatmalar

- Ovozlar sukut bo'yicha o'chiq. Ularni sozlamalar orqali yoki bosh sahifadagi ovoz tugmasi orqali yoqish mumkin.
- Barcha ovoz fayllari (`assets/sounds/`) mahalliy: yomg'ir, shamol, qadam, taqillatish, shivirlash va ayol qichqirig'i internetsiz ham ishlaydi. Arvoh ayol CSS bilan chizilgan, tashqi video talab qilmaydi.
- Fon rasmlari tashqi (Unsplash) manbadan olinadi, yuklanmasa gradient fallback ko'rinadi.
- Yangi tayyor hikoya qo'shish uchun `stories.js` ichidagi `STORIES` massiviga obyekt qo'shing.

## Yangi hikoya qo'shish formati (qisqa)

```js
{
  id: "story-id",
  title: "Hikoya nomi",
  description: "Qisqa tavsif",
  duration: "8-10 daqiqa",
  intensity: "O'rtacha",
  cover: "https://...",
  startScene: "start",
  endings: [
    { id: "ending_id", title: "Yakun nomi", type: "good" }
  ],
  scenes: {
    start: {
      kicker: "I bob",
      title: "Sahna",
      icon: "☾",
      text: "Matn...",
      choices: [
        { text: "Tanlov", next: "next_scene", set: { flagName: true } }
      ]
    }
  }
}
```
