// =============================================================
//  كل المعلومات ديال المدرسة هنا. بدل غير هاد الملف.
//  النصوص فيها { ar, fr } — بدل الجوج بجوج.
// =============================================================

import moniteur from "./assets/Jpeg/moniteur.jpeg";
import abderrahim from "./assets/Jpeg/ab.jpeg";
import halima from "./assets/Jpeg/hl.jpeg";

export const SITE = {
  name: "مربوح",
  fullName: { ar: "مؤسسة مربوح لتعليم السياقة", fr: "Auto-école Marbouh" },

  // رقم الواتساب: بـ 212 من القدام، بلا الصفر وبلا فراغات
  whatsapp: "212668265099",

  // الرقم كيف غادي يبان فالموقع
  phoneDisplay: "06 68 26 50 99",
  phoneLink: "+212668265099",

  address: { ar: "حي الرحمة، الدار البيضاء", fr: "Quartier Rahma, Casablanca" },
  // الكلمات اللي كتقلب بيها ڭوڭل على البلاصة (الأحسن: اسم المدرسة كيف كاين فالخرائط)
  mapQuery: "Auto Ecole Omar Marbouh, Rahma, Casablanca",

  // أوقات العمل: هادو غير مثال، بدلهم بالأوقات الحقيقية
  hours: [
    { day: { ar: "الإثنين – الجمعة", fr: "Lundi – Vendredi" }, time: { ar: "09:00 – 19:00", fr: "09:00 – 19:00" } },
    { day: { ar: "السبت", fr: "Samedi" }, time: { ar: "09:00 – 14:00", fr: "09:00 – 14:00" } },
    { day: { ar: "الأحد", fr: "Dimanche" }, time: { ar: "مغلق", fr: "Fermé" } },
  ],

  facebook: "https://www.facebook.com/Auto.Ecole.Omar.marbouh/",
  instagram: "",
};

// الأثمنة: خليها "" إلا ما بغيتيش تبين الثمن
export const PACKS = [
  {
    id: "basic",
    name: { ar: "الأساسي", fr: "Essentiel" },
    sub: { ar: "رخصة B – الضروري باش تنجح", fr: "Permis B – l'essentiel pour réussir" },
    price: "",
    unit: { ar: "درهم", fr: "DH" },
    features: {
      ar: ["الدروس النظرية كاملة", "الدروس التطبيقية الأساسية", "مرافقة فالملف الإداري", "الامتحان النظري والتطبيقي"],
      fr: ["Cours théoriques complets", "Leçons de conduite essentielles", "Accompagnement du dossier administratif", "Examen théorique et pratique"],
    },
  },
  {
    id: "full",
    name: { ar: "الكامل", fr: "Complet" },
    sub: { ar: "رخصة B – تحضير مكثف", fr: "Permis B – préparation intensive" },
    price: "",
    unit: { ar: "درهم", fr: "DH" },
    hot: true,
    features: {
      ar: ["كل ما كاين فالأساسي", "حصص تطبيقية إضافية", "سلاسل تمارين قانون السير", "امتحان تجريبي قبل الرسمي", "الأداء على دفعات"],
      fr: ["Tout ce que comprend l'Essentiel", "Séances pratiques supplémentaires", "Séries d'exercices du code de la route", "Examen blanc avant l'officiel", "Paiement échelonné"],
    },
  },
  {
    id: "refresh",
    name: { ar: "التقوية", fr: "Perfectionnement" },
    sub: { ar: "للي عندو الرخصة", fr: "Pour ceux qui ont déjà le permis" },
    price: "",
    unit: { ar: "درهم / الحصة", fr: "DH / séance" },
    features: {
      ar: ["حصص فردية حسب الحاجة", "الركن والمناورات", "السياقة فالطريق السيار", "أوقات مرنة"],
      fr: ["Séances individuelles selon le besoin", "Créneau et manœuvres", "Conduite sur autoroute", "Horaires flexibles"],
    },
  },
];

// الأساتذة (المونيتورين). باش تزيد واحد، غير كوبي بلوك وزيدو فاللائحة.
// photo: حط الصورة ف src/assets/ وبدل المسار فالـ import فوق.
export const TRAINERS = [
  {
    id: "abdelilah",
    name: "Abdelilah Khattari",
    role: { ar: "مونيتور", fr: "Moniteur" },
    category: "B, C",
    years: { ar: "عامين", fr: "2 ans" },
    tags: {
      ar: ["الركن والمناورات", "التحضير للامتحان"],
      fr: ["Créneau et manœuvres", "Préparation à l'examen"],
    },
    bio: {
      ar: "كنرافق المتعلمين من أول حصة حتى الامتحان التطبيقي، بالصبر وبلا ضغط.",
      fr: "J'accompagne les élèves de la première séance jusqu'à l'examen pratique, avec patience et sans pression.",
    },
    photo: moniteur,
  },
  {
    id: "abderrahim",
    name: "Abderrahim",
    role: { ar: "مونيتور", fr: "Moniteur" },
    category: "A",
    years: { ar: "عدة سنين", fr: "plusieurs années" },
    tags: {
      ar: ["الدراجات النارية", "الركن والمناورات"],
      fr: ["Motos", "Créneau et manœuvres"],
    },
    bio: {
      ar: "كنعلم السياقة ديال الدراجات النارية خطوة بخطوة، من أول توازن حتى الامتحان، بالصبر وبلا ضغط.",
      fr: "J'apprends la conduite moto pas à pas, du premier équilibre jusqu'à l'examen, avec patience et sans pression.",
    },
    photo: abderrahim,
  },
  {
    id: "halima",
    name: "Halima",
    role: { ar: "أستاذة", fr: "Monitrice" },
    category: "B",
    years: { ar: "عدة سنين", fr: "plusieurs années" },
    tags: {
      ar: ["السياقة الحضرية", "التحضير للامتحان"],
      fr: ["Conduite en ville", "Préparation à l'examen"],
    },
    bio: {
      ar: "كنرافق المتعلمين فكل مراحل التكوين، من الدروس النظرية حتى الامتحان التطبيقي، بأسلوب واضح ومطمئن.",
      fr: "J'accompagne les élèves à chaque étape de la formation, des cours théoriques jusqu'à l'examen pratique, avec une méthode claire et rassurante.",
    },
    photo: halima,
  },
];

export const waLink = (text) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
