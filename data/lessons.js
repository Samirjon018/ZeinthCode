export const lessons = {
  html: [
    {
      slug: "html-nima",
      title: "HTML nima?",
      text: [
        "HTML veb-sahifaning skeletidir. U brauzerga sahifada nima borligini aytadi: sarlavha, matn, rasm, havola.",
        "HTML teglardan iborat. Teg < va > belgilari ichida yoziladi va odatda ochiladigan hamda yopiladigan juftlik bo'ladi.",
      ],
      code: `<h1>Salom, dunyo!</h1>\n<p>Bu mening birinchi sahifam.</p>`,
    },
    {
      slug: "sarlavha-va-matn",
      title: "Sarlavha va matn",
      text: [
        "Sarlavhalar h1 dan h6 gacha bo'ladi. h1 eng katta va eng muhim sarlavha.",
        "Oddiy matn p tegi ichiga yoziladi.",
      ],
      code: `<h1>Asosiy sarlavha</h1>\n<h2>Kichikroq sarlavha</h2>\n<p>Oddiy matn shu yerda.</p>`,
    },
    {
      slug: "havola-va-rasm",
      title: "Havola va rasm",
      text: [
        "Havola a tegi bilan, rasm esa img tegi bilan qo'shiladi.",
        "href havola manzilini, src esa rasm manzilini bildiradi.",
      ],
      code: `<a href="https://google.com">Google'ga o'tish</a>\n<img src="rasm.jpg" alt="Rasm tavsifi" />`,
    },
    {
      slug: "royxatlar",
      title: "Ro'yxatlar",
      text: [
        "Tartibsiz ro'yxat (nuqtali) ul tegi bilan, tartibli ro'yxat (raqamli) ol tegi bilan yoziladi.",
        "Ro'yxatning har bir elementi li tegi ichida bo'ladi.",
      ],
      code: `<h3>Xaridlar</h3>\n<ul>\n  <li>Non</li>\n  <li>Sut</li>\n</ul>\n\n<h3>Qadamlar</h3>\n<ol>\n  <li>Ochish</li>\n  <li>Yozish</li>\n</ol>`,
    },
    {
      slug: "forma",
      title: "Forma va input",
      text: [
        "Foydalanuvchidan ma'lumot olish uchun form tegi ishlatiladi.",
        "input ma'lumot kiritish maydoni, button esa tugma. type atributi maydon turini belgilaydi: text, password, email va boshqalar.",
      ],
      code: `<form>\n  <label>Ismingiz:</label>\n  <input type="text" placeholder="Ismni yozing" />\n  <button>Yuborish</button>\n</form>`,
    },
    {
      slug: "jadval",
      title: "Jadval",
      text: [
        "Jadval table tegi bilan yaratiladi. Har bir qator tr, sarlavha katagi th, oddiy katak td tegi bilan yoziladi.",
      ],
      code: `<table border="1">\n  <tr>\n    <th>Ism</th>\n    <th>Yosh</th>\n  </tr>\n  <tr>\n    <td>Ali</td>\n    <td>20</td>\n  </tr>\n  <tr>\n    <td>Vali</td>\n    <td>22</td>\n  </tr>\n</table>`,
    },
  ],

  css: [
    {
      slug: "css-nima",
      title: "CSS nima?",
      text: [
        "CSS sahifaning ko'rinishini boshqaradi: rang, o'lcham, joylashuv.",
        "CSS qoidasi selektor (kimga) va figurali qavs ichidagi xususiyatlardan (nima qilish) iborat.",
      ],
      code: `h1 {\n  color: tomato;\n  font-size: 40px;\n}`,
    },
    {
      slug: "rang-va-fon",
      title: "Rang va fon",
      text: [
        "color matn rangini, background-color esa orqa fon rangini o'zgartiradi.",
        "Ranglarni nomi (red), HEX kodi (#10b981) yoki rgb orqali yozish mumkin.",
      ],
      code: `h1 {\n  color: royalblue;\n}\n\np {\n  color: white;\n  background-color: #10b981;\n  padding: 10px;\n}`,
    },
    {
      slug: "shrift-va-matn",
      title: "Shrift va matn",
      text: [
        "font-family shrift turini, font-size o'lchamini beradi. text-align matnni chapga, o'rtaga yoki o'ngga joylaydi.",
        "line-height qatorlar orasidagi masofani belgilaydi, bu o'qishni osonlashtiradi.",
      ],
      code: `h1 {\n  font-family: Georgia, serif;\n  font-size: 48px;\n  text-align: center;\n}\n\np {\n  font-size: 20px;\n  line-height: 1.6;\n}`,
    },
    {
      slug: "margin-va-padding",
      title: "Margin va padding",
      text: [
        "padding element ichidagi bo'sh joy (matn bilan chegara orasi). margin esa element tashqarisidagi bo'sh joy (boshqa elementlargacha masofa).",
        "border elementga chegara chizig'ini qo'shadi.",
      ],
      code: `p {\n  background: #fde68a;\n  padding: 20px;\n  margin: 30px;\n  border: 2px solid orange;\n}`,
    },
    {
      slug: "tugmani-bezash",
      title: "Tugmani bezash",
      text: [
        "border-radius burchaklarni yumaloqlaydi. cursor: pointer sichqoncha ustiga kelganda qo'lcha ko'rsatadi.",
        "hover tugma ustiga sichqoncha kelgandagi holatni belgilaydi.",
      ],
      code: `button {\n  background: #10b981;\n  color: white;\n  border: none;\n  padding: 12px 24px;\n  border-radius: 10px;\n  font-size: 16px;\n  cursor: pointer;\n}\n\nbutton:hover {\n  background: #059669;\n}`,
    },
  ],

  javascript: [
    {
      slug: "javascript-nima",
      title: "JavaScript nima?",
      text: [
        "JavaScript sahifani jonlantiradi: tugma bosilganda nimadir sodir bo'lishi shu til orqali yoziladi.",
        "console.log() natijani chiqarish uchun ishlatiladi. Dasturchilar kodni tekshirishda eng ko'p shundan foydalanadi.",
      ],
      code: `console.log("Salom, JavaScript!");`,
    },
    {
      slug: "ozgaruvchilar",
      title: "O'zgaruvchilar",
      text: [
        "O'zgaruvchi ma'lumotni saqlaydigan quti. let bilan yaratilganining qiymatini keyin o'zgartirish mumkin.",
        "const bilan yaratilganining qiymati o'zgarmaydi. Imkon bo'lsa const ishlating.",
      ],
      code: `let ism = "Ali";\nconst yosh = 20;\nconsole.log("Ism:", ism);\nconsole.log("Yosh:", yosh);\n\nism = "Vali";\nconsole.log("Yangi ism:", ism);`,
    },
    {
      slug: "shartlar",
      title: "Shartlar (if / else)",
      text: [
        "Shart dasturga qaror qabul qilishni o'rgatadi: agar shart to'g'ri bo'lsa bir ish, aks holda boshqa ish bajariladi.",
        "Taqqoslash belgilari: > katta, < kichik, >= katta yoki teng, === teng.",
      ],
      code: `let yosh = 18;\n\nif (yosh >= 18) {\n  console.log("Katta");\n} else {\n  console.log("Kichik");\n}`,
    },
    {
      slug: "tsikllar",
      title: "Tsikllar (for)",
      text: [
        "Tsikl bir ishni ko'p marta takrorlaydi. for tsikli uch qismdan iborat: boshlanish, davom etish sharti va har safar o'zgarish.",
      ],
      code: `for (let i = 1; i <= 5; i++) {\n  console.log("Son: " + i);\n}`,
    },
    {
      slug: "funksiyalar",
      title: "Funksiyalar",
      text: [
        "Funksiya bir marta yozib, ko'p marta ishlatiladigan kod bo'lagi. Unga ma'lumot (parametr) berish va natija (return) qaytarish mumkin.",
      ],
      code: `function salom(ism) {\n  return "Salom, " + ism + "!";\n}\n\nconsole.log(salom("Ali"));\nconsole.log(salom("Vali"));`,
    },
    {
      slug: "massivlar",
      title: "Massivlar",
      text: [
        "Massiv bir nechta qiymatni ro'yxat ko'rinishida saqlaydi. Elementlar 0 dan boshlab raqamlanadi.",
        "length uzunligini beradi, push esa oxiriga yangi element qo'shadi.",
      ],
      code: `const mevalar = ["olma", "anor", "uzum"];\nconsole.log(mevalar[0]);\nconsole.log(mevalar.length);\n\nmevalar.push("nok");\nconsole.log(mevalar);`,
    },
  ],

  python: [
    {
      slug: "python-nima",
      title: "Python nima?",
      text: [
        "Python o'qilishi oson va yozilishi qulay til. Boshlovchilar uchun juda mos.",
        "print() natijani ekranga chiqaradi.",
      ],
      code: `print("Salom, Python!")`,
    },
    {
      slug: "ozgaruvchilar",
      title: "O'zgaruvchilar",
      text: [
        "Pythonda o'zgaruvchi yaratish uchun let yoki const kerak emas. Shunchaki nom yozib, tenglik belgisi bilan qiymat beriladi.",
      ],
      code: `ism = "Ali"\nyosh = 20\nprint("Ism:", ism)\nprint("Yosh:", yosh)`,
    },
    {
      slug: "shartlar",
      title: "Shartlar (if / else)",
      text: [
        "Pythonda figurali qavs yo'q. Buning o'rniga ikki nuqta va probel (odatda 4 ta) bilan ichkaridan yoziladi.",
        "Probellar Pythonda juda muhim: noto'g'ri yozilsa xato beradi.",
      ],
      code: `yosh = 18\n\nif yosh >= 18:\n    print("Katta")\nelse:\n    print("Kichik")`,
    },
    {
      slug: "tsikllar",
      title: "Tsikllar (for)",
      text: [
        "range(1, 6) 1 dan 5 gacha sonlarni beradi (oxirgi son kirmaydi). for shu sonlarning har biri uchun kodni takrorlaydi.",
      ],
      code: `for i in range(1, 6):\n    print("Son:", i)`,
    },
    {
      slug: "funksiyalar",
      title: "Funksiyalar",
      text: [
        "Funksiya def so'zi bilan yaratiladi. Ichidagi kod ham ichkaridan (4 ta probel) yoziladi.",
      ],
      code: `def salom(ism):\n    return "Salom, " + ism + "!"\n\nprint(salom("Ali"))\nprint(salom("Vali"))`,
    },
    {
    slug: "funksiyalar-va-arrow-function",
    title: "Funksiyalar va Arrow Function",
    text: [
      "Savol: Oddiy funksiya va arrow function (=>) qanday yoziladi va qanday farqlanadi?",
      "Javob: Arrow function qisqa sintaksisga ega va o'zining alohida 'this' kontekstini yaratmaydi, balki tashqi muhitdagi 'this' ni oladi.",
    ],
    code: `function salomBer(ism) {\n  return "Salom, " + ism + "!";\n}\n\nconst qoshish = (a, b) => a + b;\n\nconsole.log(salomBer("Ali"));\nconsole.log(qoshish(3, 5));`,
  },
  {
    slug: "massivlar-va-metodlar",
    title: "Massivlar va map / filter metodlari",
    text: [
      "Savol: map() va filter() metodlari asl massivni o'zgartiradimi?",
      "Javob: Yo'q, ikkalasi ham asl massivni o'zgartirmaydi va shart yoki o'zgartirish asosida yangi massiv qaytaradi.",
    ],
    code: `const sonlar = [1, 2, 3, 4, 5];\n\nconst kvadratlar = sonlar.map((n) => n * n);\nconst juftlar = sonlar.filter((n) => n % 2 === 0);\n\nconsole.log(kvadratlar); // [1, 4, 9, 16, 25]\nconsole.log(juftlar);    // [2, 4]`,
  },
  ],
    cpp: [
    {
      slug: "cpp-nima",
      title: "C++ nima?",
      text: [
        "C++ juda tez ishlaydigan til. Undan o'yinlar, brauzerlar va dasturlash olimpiadalarida foydalaniladi.",
        "cout ekranga chiqaradi. Dastur main() funksiyasidan boshlanadi. Har bir buyruq oxirida nuqtali vergul (;) qo'yiladi.",
      ],
      code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Salom, C++!" << endl;\n    return 0;\n}`,
    },
    {
      slug: "ozgaruvchilar",
      title: "O'zgaruvchilar",
      text: [
        "C++ da o'zgaruvchi yaratganda uning turini aytish shart: int butun son, double kasr son, string matn, bool to'g'ri yoki noto'g'ri.",
      ],
      code: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string ism = "Ali";\n    int yosh = 20;\n    double boy = 1.75;\n    bool talaba = true;\n\n    cout << ism << " " << yosh << endl;\n    return 0;\n}`,
    },
    {
      slug: "shartlar",
      title: "Shartlar (if / else)",
      text: [
        "Shart if bilan yoziladi, sharti qavs () ichida, bajariladigan kod esa figurali qavs {} ichida bo'ladi.",
      ],
      code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int yosh = 18;\n\n    if (yosh >= 18) {\n        cout << "Katta" << endl;\n    } else {\n        cout << "Kichik" << endl;\n    }\n    return 0;\n}`,
    },
    {
      slug: "tsikllar",
      title: "Tsikllar (for)",
      text: [
        "for tsikli uch qismdan iborat: boshlanish, davom etish sharti va har safar o'zgarish. JavaScript'dagiga juda o'xshash.",
      ],
      code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        cout << "Son: " << i << endl;\n    }\n    return 0;\n}`,
    },
  ],

  java: [
    {
      slug: "java-nima",
      title: "Java nima?",
      text: [
        "Java katta dasturlar, bank tizimlari va Android ilovalari uchun keng ishlatiladigan til.",
        "Java'da hamma kod class ichida yoziladi. Dastur main metodidan boshlanadi, System.out.println esa ekranga chiqaradi.",
      ],
      code: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Salom, Java!");\n    }\n}`,
    },
    {
      slug: "ozgaruvchilar",
      title: "O'zgaruvchilar",
      text: [
        "Java'da ham o'zgaruvchi turi aytiladi: int butun son, double kasr son, String matn (bosh harf bilan!), boolean to'g'ri yoki noto'g'ri.",
      ],
      code: `public class Main {\n    public static void main(String[] args) {\n        String ism = "Ali";\n        int yosh = 20;\n        double boy = 1.75;\n        boolean talaba = true;\n\n        System.out.println(ism + " " + yosh);\n    }\n}`,
    },
    {
      slug: "shartlar",
      title: "Shartlar (if / else)",
      text: [
        "Shart tuzilishi C++ va JavaScript'dagi bilan bir xil: if (shart) { ... } else { ... }.",
      ],
      code: `public class Main {\n    public static void main(String[] args) {\n        int yosh = 18;\n\n        if (yosh >= 18) {\n            System.out.println("Katta");\n        } else {\n            System.out.println("Kichik");\n        }\n    }\n}`,
    },
    {
      slug: "tsikllar",
      title: "Tsikllar (for)",
      text: [
        "Java'da for tsikli ham boshqa tillardagi kabi: boshlanish, shart va o'zgarish.",
      ],
      code: `public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            System.out.println("Son: " + i);\n        }\n    }\n}`,
    },
  ],

  sql: [
    {
      slug: "sql-nima",
      title: "SQL nima?",
      text: [
        "SQL ma'lumotlar bazasi bilan gaplashish tili. Ma'lumotlar jadvallarda saqlanadi: ustunlar (maydonlar) va qatorlar (yozuvlar) bo'ladi.",
        "SELECT jadvaldan ma'lumot oladi. Yulduzcha (*) hamma ustunlarni olish degani.",
      ],
      code: `SELECT * FROM talabalar;`,
    },
    {
      slug: "select-where",
      title: "SELECT va WHERE",
      text: [
        "Kerakli ustunlarni nomi bilan yozish mumkin. WHERE esa faqat shartga mos qatorlarni tanlaydi.",
      ],
      code: `SELECT ism, yosh\nFROM talabalar\nWHERE yosh >= 18;`,
    },
    {
      slug: "insert-update-delete",
      title: "Qo'shish, o'zgartirish, o'chirish",
      text: [
        "INSERT yangi qator qo'shadi, UPDATE mavjud qatorni o'zgartiradi, DELETE o'chiradi.",
        "UPDATE va DELETE da albatta WHERE yozing. Aks holda jadvaldagi hamma qatorga ta'sir qiladi!",
      ],
      code: `INSERT INTO talabalar (ism, yosh) VALUES ('Ali', 20);\n\nUPDATE talabalar SET yosh = 21 WHERE ism = 'Ali';\n\nDELETE FROM talabalar WHERE ism = 'Ali';`,
    },
    {
      slug: "saralash",
      title: "Saralash va cheklash",
      text: [
        "ORDER BY natijani tartiblaydi (ASC o'sish, DESC kamayish tartibida). LIMIT natijalar sonini cheklaydi.",
      ],
      code: `SELECT ism, yosh\nFROM talabalar\nORDER BY yosh DESC\nLIMIT 3;`,
    },
  ],
};