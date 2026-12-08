# </> Zeinth Code

> Dasturlashni o'zbek tilida, noldan o'rgatadigan onlayn platforma.
> An online platform that teaches programming from scratch, in Uzbek.

🔗 **Live demo:** [zeinth-code.vercel.app](https://zeinth-code.vercel.app)

![Bosh sahifa](docs/home.png)

## 🇬🇧 About

Zeinth Code is a learning platform with short lessons in **HTML, CSS, JavaScript, Python, C++, Java and SQL**. Learners can write and run code right in the browser, take a mini-quiz after each lesson, sign in with Google, track their progress, earn XP and daily streaks, and download a certificate after finishing a language.

## 🇺🇿 Loyiha haqida

Zeinth Code, **HTML, CSS, JavaScript, Python, C++, Java va SQL** bo'yicha qisqa darslar beradigan o'quv platformasi. Foydalanuvchi kodni brauzerning o'zida yozib ishga tushiradi, har dars oxirida mini-test yechadi, Google orqali kiradi, progressini kuzatadi, XP va ketma-ket kunlar (streak) to'playdi, til tugagach sertifikat yuklab oladi.

## ✨ Imkoniyatlar / Features

- 7 ta til, 40+ qisqa dars (o'zbek tilida)
- **Brauzerda kod yozish**: HTML, CSS, JavaScript (sandbox iframe) va Python ([Pyodide](https://pyodide.org), WebAssembly)
- Har dars uchun mini-testlar
- Google orqali kirish (Supabase Auth)
- Progress, test natijalari va faol kunlar bazada saqlanadi, Row Level Security bilan himoyalangan
- 🔥 Streak, ⭐ XP va darajalar
- 🎓 Til tugatilganda PNG sertifikat (canvas)
- Mobil qurilmalarga moslashgan qorong'i dizayn
- Har bir sahifa uchun SEO ma'lumotlari va sitemap

## 📸 Ekran rasmlari / Screenshots

| Dars / Lesson | Profil / Profile |
| --- | --- |
| ![Dars](docs/lesson.png) | ![Profil](docs/profile.png) |

## 🛠 Texnologiyalar / Tech stack

- [Next.js](https://nextjs.org) (App Router) va React
- Tailwind CSS
- [Supabase](https://supabase.com): Google OAuth va PostgreSQL (Row Level Security)
- [Pyodide](https://pyodide.org): Python brauzerda
- [Vercel](https://vercel.com): joylash va har bir pull request uchun preview

## 🚀 Ishga tushirish / Getting started

```bash
git clone https://github.com/Samirjon018/ZeinthCode.git
cd ZeinthCode
npm install
```

1. [Supabase](https://supabase.com) da yangi loyiha yarating.
2. **SQL Editor** da [`supabase/schema.sql`](supabase/schema.sql) faylini ishga tushiring.
3. **Authentication → Providers → Google** ni yoqing (Google Cloud'da OAuth client kerak) va **URL Configuration** ga `http://localhost:3000/**` ni qo'shing.
4. Loyiha ildizida `.env.local` yarating:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://SIZNING-LOYIHA.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sizning_anon_kalitingiz
```

5. Serverni ishga tushiring:

```bash
npm run dev
```

`http://localhost:3000` ni oching. Faqat `anon` kalitni ishlating, `service_role` kalitini hech qachon kodga yozmang.

## 📁 Tuzilma / Structure

```
app/          sahifalar: bosh sahifa, tillar, darslar, profil, sertifikat
components/   React komponentlari: muharrirlar, test, progress, streak
data/         tillar, darslar va testlar (oddiy JS fayllar)
lib/          Supabase klienti, XP qoidalari, sertifikat chizish
supabase/     ma'lumotlar bazasi sxemasi
docs/         ekran rasmlari
```

## ➕ Yangi dars qo'shish

1. `data/lessons.js` da kerakli til massiviga yangi dars obyektini qo'shing (`slug`, `title`, `text`, `code`).
2. Ixtiyoriy: `data/quizzes.js` ga `"til/dars-slug"` kaliti bilan test savollarini qo'shing.

Sahifalar, statistika va sitemap o'zi yangilanadi.

## 🗺 Rejalar / Roadmap

- [ ] SQL, C++ va Java kodini brauzerda ishga tushirish
- [ ] Qidiruv va yorug' rejim
- [ ] Sertifikatni tekshirish sahifasi
- [ ] Admin panel: darslarni sayt orqali qo'shish
- [ ] Ko'proq darslar va tillar

## 👤 Muallif / Author

**Samirjon Abdurakhimov**, web dasturlash o'quvchisi, Samarqand.
GitHub: [@Samirjon018](https://github.com/Samirjon018)