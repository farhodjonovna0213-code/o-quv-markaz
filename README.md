# CodeLab Orbit - IT o'quv markazi landing page

Bu loyiha portfolio uchun noldan yaratilgan original IT o'quv markazi landing page saytidir. Dizayn, matnlar, tuzilma va kod hech qaysi real o'quv markaz sayti yoki tayyor templatedan ko'chirilmagan.

## Ishlatilgan texnologiyalar

- HTML5 - sahifa strukturasi va semantic sectionlar.
- CSS3 - responsive dizayn, grid, flexbox, ranglar, spacing va animatsiya.
- JavaScript - mobil menyu, FAQ ochilib-yopilishi va kontakt forma validationi.

## Loyihani ishga tushirish

1. Papkani oching.
2. `index.html` faylini browserda ishga tushiring.
3. Alohida build yoki package install kerak emas.

## Fayllar tuzilmasi

```text
.
+-- assets/
|   +-- hero-burgundy-learning-studio.png
|   +-- hero-learning-studio.png
+-- index.html
+-- styles.css
+-- script.js
+-- README.md
```

## Sectionlar tushuntirishi

### Header va navbar

`header.site-header` ichida logo, navigatsiya linklari va mobil menyu tugmasi bor. Header `position: sticky` orqali sahifa scroll qilinganda yuqorida qoladi. `backdrop-filter` header fonini zamonaviy blur ko'rinishida qiladi.

Interviewda shunday tushuntirish mumkin: "Navbar foydalanuvchini sahifadagi asosiy bo'limlarga tez olib boradi. Mobil ekranlarda linklar yashiriladi va JavaScript orqali menyu ochiladi."

### Hero section

Hero section saytning birinchi ekrani. Unda asosiy headline, qisqa tavsif, call-to-action tugmalar, statistik ko'rsatkichlar va original generativ rasm bor. Hozir ishlayotgan rasm `assets/hero-burgundy-learning-studio.png` faylida saqlangan. Eski variant `assets/hero-learning-studio.png` faylida qoldirilgan.

Interviewda: "Hero sectionda foydalanuvchi sayt nima haqida ekanini 3-5 soniyada tushunishi kerak. Shuning uchun headline aniq, tugmalar esa keyingi harakatga yo'naltiradi."

### Kurslar bo'limi

`course-grid` ichida 4 ta kurs kartasi bor: Frontend, Backend, UI/UX va Data Analytics. Har bir kartada qisqa tavsif va kurs davomida qilinadigan amaliy ishlar berilgan.

Interviewda: "Kurslar grid orqali joylashtirilgan. Desktopda 4 ustun, planshetda 2 ustun, telefonda 1 ustun bo'ladi."

### Mentorlar bo'limi

Mentorlar bo'limi qoraroq fon bilan alohida ajratilgan. Har bir mentor kartasida ism, lavozim va kuchli yo'nalishi ko'rsatilgan.

Interviewda: "Bu bo'lim ishonch uyg'otadi. O'quv markaz landing pageida mentor tajribasini ko'rsatish konversiyani oshiradi."

### Afzalliklar

Afzalliklar bo'limida code review, portfolio sprint, interview practice va flexible format kabi qiymatlar berilgan. Layout oddiy ikki ustunli list ko'rinishida.

Interviewda: "Men bu bo'limni marketing matnidan ko'ra real o'qish jarayoniga yaqin qildim. Har bir afzallik foydalanuvchiga aniq foyda beradi."

### Narxlar

Narxlar bo'limida Start, Pro va Career paketlari bor. Pro paketi `featured` class orqali vizual ajratilgan.

Interviewda: "Pricing cardlar solishtirish uchun bir xil strukturada berilgan. Featured paket foydalanuvchi e'tiborini asosiy taklifga olib boradi."

### FAQ

FAQ bo'limida savollar button sifatida yozilgan. JavaScript `nextElementSibling` orqali tegishli javobni topib, `open` classini qo'shadi yoki olib tashlaydi.

Interviewda: "FAQ foydalanuvchi shubhalarini kamaytiradi. Men uni oddiy accordion qilib yozdim, chunki bu landing page uchun yetarli va tushunarli."

### Kontakt form

Forma ism, telefon, kurs va xabar maydonlaridan iborat. JavaScript forma yuborilishidan oldin ma'lumotlarni tekshiradi:

- ism kamida 2 belgi;
- telefon `+998 90 123 45 67` formatida;
- kurs tanlangan bo'lishi kerak;
- xabar kamida 10 belgi.

Interviewda: "Men browserning default validationiga to'liq tayanmadim, chunki custom xatolik matnlarini chiqarish va foydalanuvchiga tushunarli feedback berish kerak edi."

### Footer

Footerda brend nomi, demo loyiha ekani va asosiy linklar bor. Bu sahifaning yakuniy navigatsiya nuqtasi sifatida ishlaydi.

## CSS asosiy propertylari

- `:root` - ranglar va umumiy dizayn qiymatlari variable sifatida saqlanadi. Bordo rangni almashtirish kerak bo'lsa, avvalo shu joydagi `--bg`, `--wine`, `--wine-dark`, `--rose`, `--gold` qiymatlari o'zgartiriladi.
- `background` - `body`da bordo qizil fon va yengil yorug'lik effekti berilgan. Bu saytga premium, zamonaviy kayfiyat beradi.
- `display: grid` - kurslar, mentorlar, narxlar va hero layoutini ustunlarga ajratish uchun ishlatilgan.
- `display: flex` - navbar, buttonlar va footer ichidagi elementlarni yonma-yon joylash uchun ishlatilgan.
- `position: sticky` - headerni scroll vaqtida yuqorida ushlab turadi.
- `backdrop-filter: blur()` - header foniga shaffof blur effekti beradi.
- `clamp()` - headline va section title o'lchamlarini responsive qilish uchun ishlatilgan.
- `minmax()` - grid ustunlari kichrayganda ham layout sinmasligi uchun ishlatilgan.
- `aspect-ratio` - hero rasm balandligi va kengligi nisbatini barqaror ushlab turadi.
- `object-fit: cover` - rasm konteynerni to'ldiradi va dizayn buzilmaydi.
- `box-shadow` - kartalar va hero rasmga chuqurlik beradi.
- `border-radius` - UI elementlarga yumshoq, zamonaviy burchak beradi.
- `transition` - hover holatlarini silliq qiladi.
- `@media` - planshet va mobil ekranlar uchun layoutni moslashtiradi.

## Bordo qizil fon qanday berilgan?

Asosiy fon `styles.css` faylining boshidagi `:root` va `body` qismlarida berilgan:

```css
:root {
  --bg: #6f1d2b;
  --wine: #8f2438;
  --wine-dark: #50111d;
  --rose: #c96b76;
  --gold: #d8a24a;
}

body {
  background:
    radial-gradient(circle at top left, rgba(216, 162, 74, 0.2), transparent 34rem),
    linear-gradient(180deg, #7a2031 0%, var(--bg) 42%, #4d1420 100%);
}
```

Tushuntirish: `--bg` asosiy bordo rang. `--wine` buttonlar va accentlar uchun. `--gold` qizil fon bilan chiroyli kontrast beradigan iliq aksent. `linear-gradient` fonni tepadan pastga biroz chuqurroq qiladi. `radial-gradient` esa yuqori chap tomonga yengil yorug'lik beradi.

## Shunga mos rasm qo'yish

Rasm qo'yish uchun 3 qadam bor:

1. Rasmni `assets` papkasiga joylang.
2. `index.html` ichida `img` tagining `src` qiymatini yangi rasm nomiga almashtiring.
3. `alt` matnini rasm mazmuniga mos yozing.

Hozirgi kod:

```html
<img
  src="assets/hero-burgundy-learning-studio.png"
  alt="Bordo uslubdagi zamonaviy IT dars muhiti"
/>
```

Rasm tanlash bo'yicha maslahat: bordo qizil fonda juda to'q va xira rasm ishlatmang. Krem, oq, oltin, rose yoki qora-qizil accentlari bor rasm yaxshi tushadi. Rasmda real o'quv markaz logosi, watermark yoki boshqa brend yozuvlari bo'lmasin.

## Kod qismlarining qisqa tavsifi

### `index.html`

- `<head>` - sahifa kodirovkasi, responsive meta tag, title, font va CSS ulanishi shu yerda.
- `<header>` - logo, navbar linklari va mobil menyu tugmasi joylashgan.
- `<main>` - sahifaning asosiy mazmuni: hero, kurslar, mentorlar, afzalliklar, narxlar, FAQ va kontakt.
- `<section>` - har bir katta bo'lim alohida semantic section sifatida yozilgan.
- `<article>` - kurs, mentor va narx kartalari mustaqil kontent bo'lgani uchun article qilingan.
- `<form>` - kontakt formasi. `novalidate` browser default validationini o'chirib, custom JavaScript validation ishlatish uchun qo'yilgan.
- `<footer>` - sahifaning pastki qismi, logo va qisqa linklar.

### `styles.css`

- `:root` - butun sayt ranglari va shadow qiymatlari bir joyda saqlanadi.
- `body` - umumiy font, fon rangi va text asosini belgilaydi.
- `.site-header` - sticky navbar va blur effekt beradi.
- `.hero` - birinchi ekran layouti, matn va rasmni grid orqali yonma-yon qo'yadi.
- `.button` - barcha tugmalar uchun umumiy stil.
- `.course-grid`, `.mentor-grid`, `.pricing-grid` - kartalarni responsive gridda chiqaradi.
- `.mentors-band`, `.pricing-band` - alohida qoramtir bordo section fonlari.
- `.contact-form` - forma elementlarini tartibli gridga qo'yadi.
- `@media` - telefon va planshetda ustunlarni moslashtiradi.

### `script.js`

- `navToggle` - mobil menyu tugmasini topadi.
- `navLinks` - navbar linklari konteynerini topadi.
- `faqButtons` - barcha FAQ buttonlarini oladi.
- `form` - kontakt formani oladi.
- `statusText` - muvaffaqiyat xabarini chiqaradigan element.
- `navToggle.addEventListener` - mobil menyuni ochadi yoki yopadi.
- `faqButtons.forEach` - har bir FAQ savoliga click hodisasi qo'shadi.
- `setError` - input tagiga xatolik xabarini yozadi.
- `clearError` - inputdagi xatolikni tozalaydi.
- `validatePhone` - telefon raqam `+998 90 123 45 67` formatiga mosligini regex bilan tekshiradi.
- `form.addEventListener("submit")` - form yuborilganda sahifa reload bo'lishini to'xtatadi, maydonlarni tekshiradi va natija chiqaradi.

## JavaScript tushuntirishi

`navToggle` bosilganda `.nav-links` elementiga `open` class qo'shiladi. Bu mobil menyuni ochadi.

FAQ tugmalari bosilganda javob blokiga `open` class qo'shiladi. Shu class CSSda `display: block` qilib ko'rsatadi.

Forma submit bo'lganda `event.preventDefault()` ishlatiladi. Bu sahifa qayta yuklanib ketmasligi uchun kerak. Keyin har bir input tekshiriladi. Xato bo'lsa `small` tagiga xabar yoziladi, to'g'ri bo'lsa muvaffaqiyat xabari chiqadi.

## Responsive yondashuv

Desktopda ko'p ustunli grid ishlatiladi. `920px`dan past ekranlarda navbar mobil menyuga o'tadi, hero va kontakt bo'limi bitta ustunga tushadi. `640px`dan past ekranlarda barcha kartalar bitta ustunda chiqadi va buttonlar to'liq kenglikni egallaydi.

## Portfolio himoyasida qanday tushuntirish kerak

"Bu loyiha IT o'quv markazi uchun original landing page konsepti. Men semantic HTML sectionlardan foydalandim: hero, kurslar, mentorlar, afzalliklar, narxlar, FAQ, kontakt va footer. CSSda grid va flexbox orqali responsive layout qildim. JavaScriptda mobil menyu, FAQ accordion va forma validationini yozdim. Dizaynda tayyor templatedan foydalanmadim, ranglar, spacing va kartalar tizimini o'zim belgiladim. Loyiha oddiy statik bo'lsa ham real landing pageda kerak bo'ladigan asosiy bo'limlar va user interactionlarni qamrab oladi."

## 15 ta interview savol-javob

1. Savol: Nega bu loyihada HTML, CSS va JavaScript tanladingiz?
   Javob: Landing page uchun bu texnologiyalar yetarli. Build jarayoni yo'q, browserda tez ochiladi va asosiy frontend bilimlarni ko'rsatadi.

2. Savol: Semantic HTML nima uchun kerak?
   Javob: Semantic taglar sahifa tuzilmasini browser, screen reader va qidiruv tizimlari uchun tushunarli qiladi.

3. Savol: Hero section vazifasi nima?
   Javob: Hero section foydalanuvchiga sayt nima haqida ekanini tez tushuntiradi va asosiy harakatga yo'naltiradi.

4. Savol: CSS Grid qayerda ishlatilgan?
   Javob: Kurslar, mentorlar, narxlar, afzalliklar va hero layoutida grid ishlatilgan.

5. Savol: Flexbox qayerda ishlatilgan?
   Javob: Navbar, button guruhlari, footer linklari va ayrim inline elementlarni joylashda ishlatilgan.

6. Savol: Responsive dizayn qanday qilingan?
   Javob: `@media` querylar orqali ekran kichrayganda ustunlar soni kamayadi, navbar mobil menyuga o'tadi.

7. Savol: `clamp()` nima uchun ishlatilgan?
   Javob: Font o'lchami juda kichik yoki juda katta bo'lib ketmasligi uchun minimal, moslashuvchi va maksimal qiymat berilgan.

8. Savol: Forma validationi qanday ishlaydi?
   Javob: Submit vaqtida JavaScript input qiymatlarini tekshiradi va xato bo'lsa foydalanuvchiga xabar chiqaradi.

9. Savol: Nega `event.preventDefault()` ishlatilgan?
   Javob: Forma yuborilganda sahifa reload bo'lmasligi va validation natijasini ko'rsatish uchun.

10. Savol: Telefon validatsiyasida regex nima qiladi?
    Javob: Regex telefon raqami `+998 XX XXX XX XX` formatiga mos kelishini tekshiradi.

11. Savol: FAQ accordion qanday ishlaydi?
    Javob: Savol button bosilganda javob blokiga `open` class qo'shiladi yoki olib tashlanadi.

12. Savol: `object-fit: cover` nima qiladi?
    Javob: Rasm konteynerni to'ldiradi, lekin nisbatni saqlab qoladi. Ortiqcha qismi kesilishi mumkin.

13. Savol: `position: sticky` nima uchun ishlatilgan?
    Javob: Header scroll qilinganda yuqorida ko'rinib turishi uchun.

14. Savol: Bu loyiha real loyihaga qanday kengaytiriladi?
    Javob: Formani backendga ulash, kurslarni CMSdan olish, analytics qo'shish va SEO optimizatsiya qilish mumkin.

15. Savol: Loyihani yaratishda eng muhim qaroringiz nima bo'ldi?
    Javob: Dizaynni original qilish, kodni sodda saqlash va har bir bo'limni portfolio himoyasida tushuntirish oson bo'lishiga e'tibor berish.
