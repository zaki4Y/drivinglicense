// =============================================================
//  محتوى المدونة: 6 مقالات بالدارجة (ar) والفرنسية (fr).
//  كل مقال عندو نفس البنية فالجوج لغات: body + faq.
//  block types: p | h2 | ul | steps | callout | table | qa
// =============================================================

export const CATEGORIES = {
  demarches: { ar: "المساطر", fr: "Démarches" },
  code: { ar: "قانون السير", fr: "Code de la route" },
  examens: { ar: "الامتحانات", fr: "Examens" },
};

export const BLOG_POSTS = [
  // ---------------------------------------------------------
  // 01 — Guide permis 2026
  // ---------------------------------------------------------
  {
    slug: "guide-permis-maroc-2026",
    date: "2026-12-18",
    category: "demarches",
    cover: "guide",
    icon: "road",
    readMinutes: 6,
    title: {
      ar: "دليل شامل: كيفاش تاخد رخصة السياقة بالمغرب فـ 2026",
      fr: "Permis de conduire au Maroc en 2026 : le guide complet des étapes",
    },
    metaTitle: {
      ar: "رخصة السياقة بالمغرب 2026: الخطوات والوثائق | مؤسسة مربوح",
      fr: "Permis de conduire au Maroc 2026 : étapes et documents | Marbouh",
    },
    metaDescription: {
      ar: "دليل خطوات الحصول على رخصة السياقة بالمغرب 2026: التسجيل، الملف، Perminou، الامتحان النظري والتطبيقي، e-Rokhsati، ونصائح للنجاح من أول مرة.",
      fr: "Toutes les étapes pour obtenir le permis de conduire au Maroc en 2026 : inscription, dossier, Perminou, examen théorique et pratique, e-Rokhsati.",
    },
    excerpt: {
      ar: "من التسجيل حتى استلام الرخصة: المراحل الرسمية، الوثائق المطلوبة، وأهم النصائح باش تربح الوقت وتنجح من أول محاولة.",
      fr: "De l'inscription à la carte : les étapes officielles, les documents à préparer et les conseils pour gagner du temps et réussir du premier coup.",
    },
    keywords: {
      ar: ["رخصة السياقة بالمغرب 2026", "خطوات رخصة السياقة", "الوثائق المطلوبة لرخصة السياقة", "Perminou", "NARSA"],
      fr: ["permis de conduire Maroc 2026", "étapes permis B Maroc", "Perminou", "NARSA", "auto-école Casablanca"],
    },
    body: {
      ar: [
        {
          type: "p",
          text: "الحصول على رخصة السياقة فالمغرب مسار منظم كيبدا بالتسجيل فمدرسة معتمدة من طرف NARSA، وكيكمل بالامتحان التطبيقي واستخراج الرخصة. فهاد الدليل نشرحو ليك المراحل وحدة بوحدة، الوثائق اللي خاصك تجهز، والمنصات الرسمية اللي غادي تستعمل.",
        },
        { type: "h2", text: "المراحل الرسمية من التسجيل للرخصة" },
        {
          type: "steps",
          items: [
            { title: "التسجيل فمدرسة معتمدة", text: "كتختار مدرسة معتمدة من NARSA وتسجل الملف ديالك. المدرسة كتدير ليك الإجراءات الإدارية وتسجل طلبك فمنصة Perminou." },
            { title: "الدروس النظرية", text: "كتقرا قانون السير، الإشارات، والأولويات، مع تمارين على نفس شكل امتحان الكود." },
            { title: "الامتحان النظري", text: "كتجتاز امتحان الكود. ملي تنجح، كتدوز للدروس التطبيقية." },
            { title: "الدروس التطبيقية", text: "كتتعلم التحكم فالسيارة، السياقة فالمدينة، الركن، والمناورات مع مدرب كيرافقك خطوة بخطوة." },
            { title: "الامتحان التطبيقي والرخصة", text: "كتجتاز الامتحان التطبيقي، وملي تنجح كتتبع الملف حتى تستخرج الرخصة." },
          ],
        },
        { type: "h2", text: "الوثائق اللي خاصك تحضر" },
        {
          type: "ul",
          items: [
            "البطاقة الوطنية للتعريف (أو بطاقة الإقامة للأجانب)",
            "صور شخصية حديثة",
            "الشهادة الطبية",
            "تعبئة الاستمارة والملف مع المدرسة",
            "أي وثيقة إضافية كتطلبها الإدارة حسب الحالة",
          ],
        },
        { type: "h2", text: "Perminou و e-Rokhsati: المنصات الرسمية" },
        {
          type: "p",
          text: "Perminou هي منصة NARSA لمتابعة الملف والتسجيل، و e-Rokhsati كتسمح ليك تتبع طلب الرخصة إلكترونياً. المدرسة كتعاونك باش تدخل للمنصات وتفهم المراحل ديالك.",
        },
        {
          type: "callout",
          title: "معلومة مهمة",
          text: "المعلومات فهاد المقال إرشادية وكيمكن تتبدل. تأكد من NARSA ولا من مؤسسة مربوح على آخر الوثائق والمواعيد قبل ما تحضر.",
        },
        { type: "h2", text: "علاش التسجيل فمدرسة معتمدة؟" },
        {
          type: "p",
          text: "المدرسة المعتمدة كتوفر ليك تكوين كامل، مدربين مؤهلين، وسيارة مجهزة بفرامل مزدوجة. فمؤسسة مربوح فحي الرحمة بالدار البيضاء، كنرافقوك من أول درس حتى الامتحان، مع أوقات مرنة وأداء على دفعات.",
        },
      ],
      fr: [
        {
          type: "p",
          text: "Obtenir le permis de conduire au Maroc est un parcours bien encadré : il commence par l'inscription dans une auto-école agréée par la NARSA et se termine par l'examen pratique et la remise du permis. Dans ce guide, nous détaillons chaque étape, les documents à préparer et les plateformes officielles à utiliser.",
        },
        { type: "h2", text: "Les étapes officielles, de l'inscription au permis" },
        {
          type: "steps",
          items: [
            { title: "Inscription dans une auto-école agréée", text: "Vous choisissez une auto-école agréée par la NARSA et déposez votre dossier. L'école s'occupe des démarches administratives et vous inscrit sur la plateforme Perminou." },
            { title: "Cours théoriques", text: "Vous étudiez le code de la route, les panneaux et les priorités, avec des exercices au format de l'examen." },
            { title: "Examen théorique", text: "Vous passez l'examen du code. Une fois réussi, vous passez aux leçons de conduite." },
            { title: "Leçons pratiques", text: "Vous apprenez à maîtriser la voiture, la conduite en ville, le créneau et les manœuvres avec un moniteur qui vous accompagne pas à pas." },
            { title: "Examen pratique et permis", text: "Vous passez l'examen pratique puis suivez le dossier jusqu'à l'édition de votre permis." },
          ],
        },
        { type: "h2", text: "Les documents à préparer" },
        {
          type: "ul",
          items: [
            "Carte nationale d'identité (ou carte de séjour pour les étrangers)",
            "Photos d'identité récentes",
            "Certificat médical",
            "Formulaire et dossier complétés avec l'auto-école",
            "Tout document supplémentaire demandé par l'administration selon votre situation",
          ],
        },
        { type: "h2", text: "Perminou et e-Rokhsati : les plateformes officielles" },
        {
          type: "p",
          text: "Perminou est la plateforme de la NARSA pour le suivi du dossier et de l'inscription, tandis qu'e-Rokhsati permet de suivre votre demande de permis en ligne. L'auto-école vous aide à utiliser ces plateformes et à comprendre chaque étape.",
        },
        {
          type: "callout",
          title: "À retenir",
          text: "Ces informations sont données à titre indicatif et peuvent évoluer. Vérifiez auprès de la NARSA ou de l'auto-école Marbouh la liste à jour des documents et les délais avant de vous déplacer.",
        },
        { type: "h2", text: "Pourquoi s'inscrire dans une auto-école agréée ?" },
        {
          type: "p",
          text: "Une auto-école agréée vous garantit une formation complète, des moniteurs qualifiés et une voiture équipée de doubles commandes. Chez Marbouh, au quartier Rahma à Casablanca, nous vous accompagnons du premier cours jusqu'à l'examen, avec des horaires flexibles et un paiement échelonné possible.",
        },
      ],
    },
    faq: {
      ar: [
        { q: "شحال كتاخد المدة باش تخرج بالرخصة؟", a: "كتختلف حسب وتيرة الحصص ومواعيد NARSA. غالباً بين شهرين وثلاثة أشهر إلا كنتي منتظم فالحصص النظرية والتطبيقية." },
        { q: "واش نقدر نسجل وأنا ما عمري سقت؟", a: "أيه، أغلب المتعلمين عندنا كيبداو من الصفر. المدرب كيبدا معاك فبلاصة هادئة خطوة بخطوة قبل ما تدخل للزحام." },
        { q: "شنو هي المنصات الرسمية اللي غادي نستعمل؟", a: "Perminou لمتابعة الملف و e-Rokhsati المتعلقة بالرخصة. المدرسة كتعطيك المعلومات الصحيحة على كل مرحلة." },
      ],
      fr: [
        { q: "Combien de temps faut-il pour obtenir le permis ?", a: "Cela dépend de votre rythme de séances et des dates d'examen de la NARSA. En général, comptez entre deux et trois mois si vous êtes régulier en théorie comme en pratique." },
        { q: "Je n'ai jamais conduit, est-ce un problème ?", a: "Non, la plupart de nos élèves partent de zéro. Le moniteur commence dans un endroit calme, pas à pas, avant de vous lancer dans la circulation." },
        { q: "Quelles plateformes officielles vais-je utiliser ?", a: "Perminou pour le suivi du dossier et e-Rokhsati pour le permis. L'auto-école vous donne les bonnes informations à chaque étape." },
      ],
    },
  },

  // ---------------------------------------------------------
  // 02 — Examen du code
  // ---------------------------------------------------------
  {
    slug: "examen-code-route-maroc-2026",
    date: "2026-12-12",
    category: "code",
    cover: "code",
    icon: "book",
    readMinutes: 6,
    title: {
      ar: "امتحان الكود 2026: 10 أخطاء شائعة وأسئلة مع التصحيح",
      fr: "Examen du code de la route au Maroc 2026 : 10 erreurs fréquentes et questions corrigées",
    },
    metaTitle: {
      ar: "امتحان الكود بالمغرب 2026: أخطاء شائعة وأسئلة مع التصحيح | مربوح",
      fr: "Examen du code de la route Maroc 2026 : pièges et questions corrigées | Marbouh",
    },
    metaDescription: {
      ar: "10 أخطاء شائعة فامتحان الكود المغربي 2026 مع أسئلة نموذجية مصححة ونصائح باش تجاوز الامتحان النظري من أول محاولة.",
      fr: "10 erreurs fréquentes à l'examen du code de la route au Maroc en 2026, avec des questions corrigées et des conseils pour réussir du premier coup.",
    },
    excerpt: {
      ar: "الأخطاء اللي كيرسبو أغلب المتعلمين فامتحان الكود، 3 أسئلة نموذجية بالشرح، ونصائح للتحضير بذكاء.",
      fr: "Les pièges qui font échouer le plus d'élèves, 3 questions corrigées et expliquées, et des conseils pour réviser intelligemment.",
    },
    keywords: {
      ar: ["امتحان الكود المغرب 2026", "أسئلة الكود المغربي مع الجواب", "امتحان السياقة النظري", "قانون السير المغرب"],
      fr: ["examen code de la route Maroc 2026", "questions code route corrigées", "examen théorique permis Maroc", "pièges code de la route"],
    },
    body: {
      ar: [
        {
          type: "p",
          text: "امتحان الكود ماشي اختبار حفظ، هو كيقيس واش كتفهم الأولويات والإشارات والسلوك الآمن فالطريق. أغلب الأخطاء كيتكررو عند المتعلمين حيت كيجاوبو بسرعة بلا ما يقراو السؤال مزيان.",
        },
        { type: "h2", text: "10 أخطاء شائعة فامتحان الكود" },
        {
          type: "ul",
          items: [
            "تجاهل الأولوية لليمين ملي ما كاينش إشارة أو خط متوقف.",
            "التسارع فـ الضوء البرتقالي الثابت: البرتقالي الثابت كيعني وقف إلا كان التوقف خالي من الخطر.",
            "عدم احترام السرعة: داخل المدينة 60 كلم/س إلا كانت إشارة أخرى.",
            "استعمال الهاتف باليد وانت كتسوق، حتى فالضوء الأحمر.",
            "ما كتعطي الأولوية للمشاة فالممرات المخصصة ليهم.",
            "الدخول للدوّار بلا ما تعطي الأولوية للي كاين ديجا فيه.",
            "التجاوز فالمنعطفات أو فالخطوط المتصلة.",
            "الوقوف والتوقف فبلايص ممنوعة أو قدام المداخل.",
            "الخلط بين الإشارات التحذيرية والإشارات الإلزامية.",
            "الاستهتار بحزام السلامة والوثائق ديال السيارة.",
          ],
        },
        { type: "h2", text: "3 أسئلة نموذجية مع التصحيح" },
        {
          type: "qa",
          items: [
            {
              q: "الضوء البرتقالي الثابت فالضوء ثلاثي الألوان كيعني:",
              options: ["زيد بسرعة قبل ما يولي حمر", "خاصك توقف، إلا إذا كان التوقف غادي يشكل خطر", "عندك الأولوية"],
              answer: 1,
              explain: "البرتقالي الثابت كيأمرك بالتوقف، إلا إذا كان التوقف باغت ولا كيشكل خطر (مثلاً سيارة قريبة بزاف من ورا).",
            },
            {
              q: "السرعة القصوى داخل المدينة فالمغرب، إلا ما كانتش علامة أخرى:",
              options: ["40 كلم/س", "60 كلم/س", "80 كلم/س"],
              answer: 1,
              explain: "القاعدة العامة داخل المجال الحضري هي 60 كلم/س، وكتنقص إلا كانت إشارة كتحدد سرعة أقل.",
            },
            {
              q: "استعمال الهاتف فاليد وانت كتسوق:",
              options: ["مسموح فالضوء الأحمر", "مسموح إلا كانت المكالمة قصيرة", "ممنوع"],
              answer: 2,
              explain: "الهاتف فاليد ممنوع وانت كتسوق، حتى ونت واقف فالضوء الأحمر. خاصك توقف فالبلاصة المخصصة إلا كان ضروري.",
            },
          ],
        },
        { type: "h2", text: "نصائح للتحضير بذكاء" },
        {
          type: "ul",
          items: [
            "تمرن على سلاسل كاملة على شكل الامتحان، ماشي أسئلة مبعثرة.",
            "ركز على شرح الجواب: علاش هاد الجواب صحيح وعلاش لاخر غالط.",
            "تعلم الإشارات بالمعنى ديالها، ماشي غير بالشكل.",
            "حل امتحان تجريبي مع المدرب قبل الرسمي باش تعرف مستواك.",
            "قرا السؤال كامل وخلص الجواب قبل ما تختار.",
          ],
        },
        {
          type: "callout",
          title: "نصيحة مربوح",
          text: "فمؤسسة مربوح كنشتغلو معاك على التمارين النظريين ونشرحو ليك كل جواب. سول على الحصص النظرية فواتساب إلا بغيتي تبدأ.",
        },
      ],
      fr: [
        {
          type: "p",
          text: "L'examen du code n'est pas un test de mémoire : il vérifie votre compréhension des priorités, des panneaux et des comportements sûrs. La plupart des erreurs se répètent parce que les candidats répondent vite sans lire la question en entier.",
        },
        { type: "h2", text: "10 erreurs fréquentes à l'examen" },
        {
          type: "ul",
          items: [
            "Oublier la priorité à droite en l'absence de signalisation ou de stop.",
            "Accélérer au feu orange fixe : il impose l'arrêt, sauf si celui-ci présente un danger.",
            "Ne pas respecter la vitesse : 60 km/h en agglomération, sauf indication contraire.",
            "Utiliser son téléphone en main au volant, même au feu rouge.",
            "Ne pas céder le passage aux piétons engagés sur leur passage.",
            "S'engager dans un rond-point sans céder le passage aux véhicules déjà engagés.",
            "Dépasser dans un virage ou sur une ligne continue.",
            "S'arrêter ou stationner sur un emplacement interdit ou devant une entrée.",
            "Confondre panneaux de danger et panneaux d'obligation.",
            "Négliger la ceinture de sécurité et les documents du véhicule.",
          ],
        },
        { type: "h2", text: "3 questions type avec correction" },
        {
          type: "qa",
          items: [
            {
              q: "Le feu orange fixe signifie :",
              options: ["Accélérez avant qu'il ne passe au rouge", "Vous devez vous arrêter, sauf si l'arrêt présente un danger", "Vous avez la priorité"],
              answer: 1,
              explain: "L'orange fixe impose l'arrêt, sauf si celui-ci est dangereux ou impossible, par exemple avec un véhicule trop proche derrière vous.",
            },
            {
              q: "Vitesse maximale en agglomération au Maroc, sauf indication contraire :",
              options: ["40 km/h", "60 km/h", "80 km/h"],
              answer: 1,
              explain: "La règle générale en agglomération est de 60 km/h ; elle baisse si un panneau indique une limite inférieure.",
            },
            {
              q: "Utiliser son téléphone en main au volant :",
              options: ["Autorisé au feu rouge", "Autorisé si l'appel est court", "Interdit"],
              answer: 2,
              explain: "Tenir son téléphone en conduisant est interdit, même arrêté à un feu rouge. Il faut s'arrêter dans un endroit prévu si c'est nécessaire.",
            },
          ],
        },
        { type: "h2", text: "Conseils pour réviser intelligemment" },
        {
          type: "ul",
          items: [
            "Entraînez-vous sur des séries complètes au format examen, pas sur des questions isolées.",
            "Concentrez-vous sur l'explication : pourquoi la réponse est juste et pourquoi les autres sont fausses.",
            "Apprenez le sens des panneaux, pas seulement leur forme.",
            "Faites un examen blanc avec votre moniteur avant l'officiel.",
            "Lisez toute la question jusqu'au bout avant de choisir.",
          ],
        },
        {
          type: "callout",
          title: "Le conseil Marbouh",
          text: "Chez Marbouh, nous travaillons avec vous sur les séries d'exercices et expliquons chaque réponse. Écrivez-nous sur WhatsApp pour commencer les cours théoriques.",
        },
      ],
    },
    faq: {
      ar: [
        { q: "شحال من سؤال فامتحان الكود؟", a: "الامتحان كيتكون من سلسلة أسئلة اختيار من متعدد على شكل QCM، والتفاصيل الدقيقة كيعلنوها NARSA والمدرسة. عندنا فالمدرسة تمارين على نفس الشكل." },
        { q: "واش كاين شرح للأسئلة؟", a: "أيه، المدرب كيشرح ليك علاش الجواب صحيح وعلاش الآخرين غالطين، وهادي أحسن طريقة باش ما تعاودش الغلط." },
        { q: "واش نقدر نعاود إلا رسبت؟", a: "أيه، كتعاود بعد فترة تحضير. المدرب كيراجع معاك الأخطاء قبل المحاولة الجاية." },
      ],
      fr: [
        { q: "Combien de questions compte l'examen du code ?", a: "L'examen est une série de questions à choix multiples (QCM) ; les détails exacts sont communiqués par la NARSA et l'auto-école. Nos exercices suivent le même format." },
        { q: "Les réponses sont-elles expliquées ?", a: "Oui, le moniteur explique pourquoi la bonne réponse est juste et pourquoi les autres sont fausses : c'est la meilleure façon de ne plus refaire la même erreur." },
        { q: "Peut-on repasser l'examen en cas d'échec ?", a: "Oui, vous pouvez le repasser après une période de préparation. Le moniteur revoit avec vous vos erreurs avant la tentative suivante." },
      ],
    },
  },

  // ---------------------------------------------------------
  // 03 — Prix du permis
  // ---------------------------------------------------------
  {
    slug: "prix-permis-casablanca-maroc",
    date: "2026-12-08",
    category: "demarches",
    cover: "prix",
    icon: "car",
    readMinutes: 5,
    title: {
      ar: "شحال ثمن رخصة السياقة فكازا والمغرب؟ شنو كيأثر فالثمن",
      fr: "Prix du permis de conduire à Casablanca et au Maroc : de quoi dépend le tarif ?",
    },
    metaTitle: {
      ar: "ثمن رخصة السياقة بالمغرب وكازابلانكا 2026 | مؤسسة مربوح",
      fr: "Prix du permis de conduire au Maroc et à Casablanca 2026 | Marbouh",
    },
    metaDescription: {
      ar: "شنو كيتخلل ثمن رخصة السياقة بالمغرب وكازابلانكا: مكونات التكوين، الفرق بين العروض، ونصائح باش تختار عرض مناسب بلا مفاجآت.",
      fr: "Comprendre le prix du permis de conduire à Casablanca et au Maroc : composantes de la formation, différences entre formules et conseils pour choisir.",
    },
    excerpt: {
      ar: "الثمن ماشي رقم واحد: نشرحو المكونات، الفرق بين العروض، وكيفاش تقارن بين المدارس بذكاء.",
      fr: "Le tarif n'est pas un chiffre unique : composantes, différences entre formules et comment comparer les auto-écoles intelligemment.",
    },
    keywords: {
      ar: ["ثمن رخصة السياقة بالمغرب", "سعر مدرسة السياقة كازابلانكا", "تكلفة رخصة السياقة", "عروض تعليم السياقة"],
      fr: ["prix permis de conduire Maroc", "prix auto-école Casablanca", "tarif permis B Maroc", "combien coûte le permis"],
    },
    body: {
      ar: [
        {
          type: "p",
          text: "الثمن ديال رخصة السياقة ماشي رقم واحد عند الجميع. كيختلف حسب المدينة، المدرسة، وعدد الحصص اللي غادي تحتاج. باش تقارن العروض مزيان، خاصك تفهم من شنو كيتكون الثمن.",
        },
        { type: "h2", text: "من شنو كيتكون ثمن التكوين؟" },
        {
          type: "ul",
          items: [
            "ملف التسجيل والوثائق الإدارية.",
            "الدروس النظرية والتمارين.",
            "الحصص التطبيقية: هادي أهم مكون فالثمن.",
            "مصاريف وحجوزات الامتحان النظري والتطبيقي.",
            "حصص إضافية أو امتحان تجريبي قبل الرسمي.",
            "الإمكانية ديال الأداء على دفعات حسب المدرسة.",
          ],
        },
        { type: "h2", text: "علاش الثمن كيختلف من مدرسة لمدرسة؟" },
        {
          type: "ul",
          items: [
            "عدد الحصص التطبيقية المشمولة فالعرض.",
            "حصص فردية ولا جماعية.",
            "نوع السيارة وتجهيزاتها.",
            "خبرة المدرب وقربه من حيك.",
            "خدمات إضافية بحال الامتحان التجريبي والمواكبة الإدارية.",
          ],
        },
        { type: "h2", text: "مقارنة بين العروض" },
        {
          type: "table",
          head: ["العرض", "لمن مناسب؟", "شنو فيه"],
          rows: [
            ["الأساسي", "للمبتدئ المنتظم", "دروس نظرية كاملة، حصص تطبيقية أساسية، ومواكبة الملف"],
            ["الكامل", "للي بغا تحضير مكثف", "حصص تطبيقية إضافية، سلاسل تمارين، امتحان تجريبي وأداء على دفعات"],
            ["التقوية", "للي عندو الرخصة أو بغا يرجع الثقة", "حصص فردية للركن، المناورات، والطريق السيار"],
          ],
        },
        {
          type: "callout",
          title: "كيفاش تعرف الثمن الحقيقي؟",
          text: "صيفط لينا فواتساب مع الخدمة اللي بغيتي، و نعطيوك الثمن والتفاصيل بوضوح بلا مفاجآت. الأداء على دفعات ممكن.",
        },
        { type: "h2", text: "نصائح باش ما تخلصش أكثر من اللازم" },
        {
          type: "ul",
          items: [
            "سول واش عدد الحصص المشمولة كافي، وشنو ثمن الحصة الإضافية.",
            "تأكد واش الامتحان التجريبي والمواكبة الإدارية داخلين فالعرض.",
            "قارن على أساس الخدمات، ماشي غير على أساس الثمن الإجمالي.",
            "اقرا الشروط ديال الأداء والتسجيل قبل ما تخلص.",
          ],
        },
      ],
      fr: [
        {
          type: "p",
          text: "Le prix du permis de conduire n'est pas le même pour tout le monde : il varie selon la ville, l'auto-école et le nombre de séances nécessaires. Pour comparer les offres sereinement, il faut d'abord comprendre de quoi le tarif est composé.",
        },
        { type: "h2", text: "De quoi se compose le prix de la formation ?" },
        {
          type: "ul",
          items: [
            "Le dossier d'inscription et les démarches administratives.",
            "Les cours théoriques et les séries d'exercices.",
            "Les leçons pratiques : c'est le poste le plus important du tarif.",
            "Les frais et rendez-vous d'examen théorique et pratique.",
            "Les séances supplémentaires ou l'examen blanc avant l'officiel.",
            "La possibilité d'un paiement échelonné selon l'auto-école.",
          ],
        },
        { type: "h2", text: "Pourquoi le tarif varie d'une auto-école à l'autre ?" },
        {
          type: "ul",
          items: [
            "Le nombre de leçons pratiques incluses dans la formule.",
            "Les séances individuelles ou en groupe.",
            "Le type de voiture et son équipement.",
            "L'expérience du moniteur et sa proximité de votre quartier.",
            "Les services supplémentaires : examen blanc, accompagnement administratif.",
          ],
        },
        { type: "h2", text: "Comparer les formules" },
        {
          type: "table",
          head: ["Formule", "Pour qui ?", "Ce qu'elle comprend"],
          rows: [
            ["Essentiel", "Le débutant régulier", "Cours théoriques complets, leçons essentielles, accompagnement du dossier"],
            ["Complet", "Celui qui veut une préparation intensive", "Leçons supplémentaires, séries d'exercices, examen blanc et paiement échelonné"],
            ["Perfectionnement", "Celui qui a déjà le permis ou veut retrouver confiance", "Séances individuelles : créneau, manœuvres, autoroute"],
          ],
        },
        {
          type: "callout",
          title: "Comment connaître le vrai tarif ?",
          text: "Écrivez-nous sur WhatsApp avec le service souhaité : nous vous donnons le tarif et les détails clairement, sans surprise. Le paiement échelonné est possible.",
        },
        { type: "h2", text: "Conseils pour ne pas payer plus que nécessaire" },
        {
          type: "ul",
          items: [
            "Demandez si le nombre de leçons incluses suffit et combien coûte la séance supplémentaire.",
            "Vérifiez si l'examen blanc et l'accompagnement administratif sont inclus.",
            "Comparez sur les services rendus, pas seulement sur le prix total.",
            "Lisez les conditions de paiement et d'inscription avant de régler.",
          ],
        },
      ],
    },
    faq: {
      ar: [
        { q: "واش الثمن موحد فالمغرب؟", a: "لا، الثمن كيختلف حسب المدرسة والمدينة وعدد الحصص. الأحسن تقارن الخدمات المشمولة قبل ما تقرر." },
        { q: "واش يمكن نخلص على دفعات؟", a: "أيه، الأداء على دفعات ممكن. صيفط لينا فواتساب ونشرحو ليك الطريقة." },
        { q: "علاش ما كاينش ثمن ثابت فالصفحة؟", a: "حيت كل متعلم عندو وتيرة وعدد حصص مختلف. الثمن كيتعطى على حساب حالتك باش يكون واضح ومنصف." },
      ],
      fr: [
        { q: "Le prix est-il le même partout au Maroc ?", a: "Non, il varie selon l'auto-école, la ville et le nombre de séances. Le mieux est de comparer les services inclus avant de décider." },
        { q: "Peut-on payer en plusieurs fois ?", a: "Oui, le paiement échelonné est possible. Écrivez-nous sur WhatsApp et nous vous expliquons comment faire." },
        { q: "Pourquoi aucun prix fixe n'est affiché sur le site ?", a: "Parce que chaque élève a un rythme et un nombre de séances différents. Le tarif est donné selon votre situation pour rester clair et juste." },
      ],
    },
  },

  // ---------------------------------------------------------
  // 04 — Durée
  // ---------------------------------------------------------
  {
    slug: "duree-permis-conduire-maroc",
    date: "2026-12-04",
    category: "examens",
    cover: "duree",
    icon: "clock",
    readMinutes: 5,
    title: {
      ar: "شحال كتاخد المدة باش تاخد رخصة السياقة بالمغرب؟",
      fr: "Combien de temps faut-il pour obtenir son permis au Maroc ?",
    },
    metaTitle: {
      ar: "مدة الحصول على رخصة السياقة بالمغرب 2026 | مؤسسة مربوح",
      fr: "Durée pour obtenir le permis de conduire au Maroc 2026 | Marbouh",
    },
    metaDescription: {
      ar: "شحال كتاخد المدة باش تخرج برخصة السياقة بالمغرب؟ مراحل المسار، العوامل اللي كتسرع ولا كتبطئ، ونصائح باش تربح الوقت.",
      fr: "Combien de temps pour obtenir le permis au Maroc ? Les étapes, les facteurs qui accélèrent ou ralentissent, et les conseils pour gagner du temps.",
    },
    excerpt: {
      ar: "من عدة أسابيع لثلاثة أشهر: شنو كيحدد المدة، وكيفاش تنظم الحصص باش تربح الوقت وتنجح من أول مرة.",
      fr: "De quelques semaines à trois mois : ce qui détermine la durée, et comment organiser vos séances pour gagner du temps.",
    },
    keywords: {
      ar: ["مدة الحصول على رخصة السياقة", "كم من الوقت لرخصة السياقة", "مواعيد امتحان السياقة المغرب"],
      fr: ["durée permis de conduire Maroc", "combien de temps pour avoir le permis", "délai examen permis Maroc"],
    },
    body: {
      ar: [
        {
          type: "p",
          text: "الجواب المختصر: كتختلف من شخص لآخر. غالباً كتقدر تخرج بالرخصة فعدة أسابيع حتى ثلاثة أشهر إلا كنتي منتظم، ولكن كاين عوامل كتسرع المسار وأخرى كتبطئو.",
        },
        { type: "h2", text: "المراحل والوقت اللي كياخدو" },
        {
          type: "steps",
          items: [
            { title: "التسجيل والملف", text: "من يوم لشيعة أيام حسب الوثائق المتوفرة. المدرسة كتكمل الملف وكتسجل الطلب." },
            { title: "الدروس النظرية", text: "من 2 إلى 4 أسابيع على حساب إيقاعك فالمذاكرة والتمارين." },
            { title: "امتحان الكود", text: "المدة كتوقف على موعد NARSA، ومن بعد النتيجة كتدوز للعملي." },
            { title: "الدروس التطبيقية", text: "هاد المرحلة هي اللي كتاخد الوقت الأكبر: من 2 إلى 6 أسابيع إلا كنتي منتظم." },
            { title: "الامتحان التطبيقي والرخصة", text: "كتجتاز الامتحان التطبيقي وكتتبع إجراءات استخراج الرخصة." },
          ],
        },
        { type: "h2", text: "العوامل اللي كتأثر فالمدة" },
        {
          type: "ul",
          items: [
            "الانتظام فالحصص: الحصص المتقطعة كتطول المسار بزاف.",
            "توفر مواعيد الامتحان عند NARSA.",
            "جاهزيتك: واش كتحتاج حصص إضافية قبل الامتحان.",
            "اختيار حصص فردية ولا جماعية.",
            "سرعة تجهيز الوثائق والملف الإداري.",
          ],
        },
        { type: "h2", text: "كيفاش تخرج بأقل وقت ممكن؟" },
        {
          type: "ul",
          items: [
            "اتفق مع المدرب على برنامج واضح بعدد حصص فالأسبوع.",
            "راجع الكود فالدار أو فالتوالف بين الحصص.",
            "حجز الحصص بشكل منتظم بلا غياب.",
            "دوز امتحان تجريبي قبل الرسمي باش تكون واجد.",
            "ركّز على المهارات الأساسية: الركن، الأولوية، والملاحظة.",
          ],
        },
        {
          type: "callout",
          title: "المدة ماشي سباق",
          text: "من الأحسن تكون واجد مزيان من ما تعاود المحاولة. التكوين الجيد كيربح ليك الوقت والفلوس على المدى الطويل.",
        },
      ],
      fr: [
        {
          type: "p",
          text: "La réponse courte : cela dépend de chaque personne. En général, comptez de quelques semaines à environ trois mois si vous êtes régulier, mais certains facteurs accélèrent le parcours et d'autres le ralentissent.",
        },
        { type: "h2", text: "Les étapes et le temps qu'elles prennent" },
        {
          type: "steps",
          items: [
            { title: "Inscription et dossier", text: "De un à quelques jours selon les documents disponibles. L'auto-école complète le dossier et enregistre la demande." },
            { title: "Cours théoriques", text: "De 2 à 4 semaines selon votre rythme de révision et d'exercices." },
            { title: "Examen du code", text: "Le délai dépend du rendez-vous NARSA ; après le résultat, vous passez à la pratique." },
            { title: "Leçons de conduite", text: "C'est l'étape la plus longue : de 2 à 6 semaines si vous êtes régulier." },
            { title: "Examen pratique et permis", text: "Vous passez l'examen pratique puis suivez les démarches d'édition du permis." },
          ],
        },
        { type: "h2", text: "Les facteurs qui influent sur la durée" },
        {
          type: "ul",
          items: [
            "La régularité des séances : des leçons espacées allongent beaucoup le parcours.",
            "La disponibilité des rendez-vous d'examen auprès de la NARSA.",
            "Votre niveau de préparation : avez-vous besoin de séances supplémentaires ?",
            "Le choix de séances individuelles ou en groupe.",
            "La rapidité de préparation des documents et du dossier administratif.",
          ],
        },
        { type: "h2", text: "Comment obtenir votre permis le plus vite possible ?" },
        {
          type: "ul",
          items: [
            "Fixez avec le moniteur un planning clair avec un nombre de séances par semaine.",
            "Révisez le code à la maison ou sur votre téléphone entre les séances.",
            "Réservez vos séances régulièrement, sans absence.",
            "Passez un examen blanc avant l'officiel pour être prêt.",
            "Concentrez-vous sur l'essentiel : créneau, priorités et observation.",
          ],
        },
        {
          type: "callout",
          title: "La durée n'est pas une course",
          text: "Mieux vaut être bien préparé que devoir repasser l'examen. Une bonne formation vous fait gagner du temps et de l'argent sur le long terme.",
        },
      ],
    },
    faq: {
      ar: [
        { q: "واش كاينة مدة قانونية ثابتة للحصول على الرخصة؟", a: "لا، ما كاينش مدة موحدة. كتختلف حسب انتظامك، جاهزيتك، ومواعيد الامتحان." },
        { q: "واش نقدر نربح الوقت إلا راجعت الكود فالدار؟", a: "أيه، المراجعة بين الحصص كتسرع الفهم بزاف، ولكن خاصك حصص مع المدرب باش تطبق القواعد." },
        { q: "شنو أكثر حاجة كتأخر الملف؟", a: "نقص الوثائق، الغياب عن الحصص، وانتظار مواعيد الامتحان. التنظيم من اليوم الأول كيوقع بزاف من المشاكل." },
      ],
      fr: [
        { q: "Existe-t-il une durée légale fixe ?", a: "Non, il n'y a pas de durée unique. Elle dépend de votre régularité, de votre préparation et des dates d'examen." },
        { q: "Puis-je gagner du temps en révisant le code à la maison ?", a: "Oui, réviser entre les séances accélère beaucoup la compréhension, mais les séances avec le moniteur restent indispensables pour appliquer les règles." },
        { q: "Qu'est-ce qui retarde le plus un dossier ?", a: "Les documents manquants, les absences aux séances et l'attente des dates d'examen. Bien s'organiser dès le premier jour évite beaucoup de problèmes." },
      ],
    },
  },

  // ---------------------------------------------------------
  // 05 — Catégories
  // ---------------------------------------------------------
  {
    slug: "categories-permis-maroc",
    date: "2026-11-28",
    category: "demarches",
    cover: "categories",
    icon: "star",
    readMinutes: 5,
    title: {
      ar: "فئات رخصة السياقة بالمغرب: A، B، C… شكون مسموح ليه؟",
      fr: "Catégories du permis de conduire au Maroc : A, B, C… qui conduit quoi ?",
    },
    metaTitle: {
      ar: "فئات رخصة السياقة بالمغرب: A، B، C والشروط | مؤسسة مربوح",
      fr: "Catégories du permis de conduire au Maroc : A, B, C et conditions | Marbouh",
    },
    metaDescription: {
      ar: "دليل فئات رخصة السياقة بالمغرب: رخصة الدراجة النارية A1/A، السيارة B، الشاحنة C، النقل العمومي D، السن والشروط لكل صنف.",
      fr: "Guide des catégories du permis de conduire au Maroc : moto A1/A, voiture B, camion C, transport en commun D, âge et conditions.",
    },
    excerpt: {
      ar: "قبل التسجيل، عرف شنو الصنف اللي محتاج: A للدراجات، B للسيارة، C/D للمهن، مع السن والشروط.",
      fr: "Avant de vous inscrire, sachez quelle catégorie vous faut : A pour la moto, B pour la voiture, C/D pour les métiers.",
    },
    keywords: {
      ar: ["فئات رخصة السياقة بالمغرب", "سن رخصة السياقة", "رخصة الدراجة النارية A1", "رخصة السياقة B"],
      fr: ["catégories permis de conduire Maroc", "âge permis moto Maroc", "permis B conditions", "permis A1 Maroc"],
    },
    body: {
      ar: [
        {
          type: "p",
          text: "قبل ما تسجل فمدرسة السياقة، من المهم تعرف شنو الصنف اللي محتاج. كل فئة عندها سن أدنى، شروط طبية، ونوع امتحان خاص بيها. هادي نظرة عامة على أهم الفئات.",
        },
        {
          type: "table",
          head: ["الفئة", "شنو كتسمح تسوق", "السن التقريبي"],
          rows: [
            ["A1 / A", "الدراجات النارية: A1 للدراجات الصغيرة و A للدراجات العادية", "من 16 سنة (A1) و18 سنة (A)"],
            ["B", "السيارات الخفيفة (حتى 3.5 طن و9 مقاعد)", "18 سنة"],
            ["C", "الشاحنات والوزن الثقيل", "21 سنة غالباً"],
            ["D", "النقل العمومي (أكثر من 9 مقاعد)", "21 سنة غالباً"],
            ["فئات أخرى", "المقطورات والآليات المتخصصة", "حسب الشروط"],
          ],
        },
        {
          type: "callout",
          title: "معلومة مهمة",
          text: "الأعمار والشروط الرسمية كتحددها النصوص التنظيمية وNARSA وكيمكن تتبدل. تأكد من مؤسسة مربوح قبل التسجيل باش تعرف الشروط المطبقة على حالتك.",
        },
        { type: "h2", text: "شنو خاص باش تاخد الصنف B؟" },
        {
          type: "ul",
          items: [
            "السن الأدنى: 18 سنة.",
            "اجتياز الفحص الطبي.",
            "التسجيل فمدرسة معتمدة واجتياز التكوين النظري والتطبيقي.",
            "النجاح فالامتحان النظري ومن بعد التطبيقي.",
          ],
        },
        { type: "h2", text: "كيفاش تختار الصنف المناسب؟" },
        {
          type: "ul",
          items: [
            "للتنقل اليومي والدراسة والخدمة: الصنف B هو الأكثر طلباً.",
            "للدراجات النارية: A1 للدراجات الصغيرة و A للدراجات الأقوى.",
            "للعمل فالنقل الثقيل أو الشاحنات: فكر فـ C.",
            "للنقل العمومي (طاكسيات كبيرة، حافلات...): D.",
          ],
        },
        { type: "h2", text: "واش خاصني البدا بالصنف A قبل B؟" },
        {
          type: "p",
          text: "لا، ماشي ضروري. كل واحد كيسجل فالصنف اللي محتاج على حساب هدفو. مؤسسة مربوح كتوفر تكوين للصنف B والصنف A مع مدربين مختصين، وكترشدك للاختيار الصحيح.",
        },
      ],
      fr: [
        {
          type: "p",
          text: "Avant de vous inscrire dans une auto-école, il est important de savoir quelle catégorie vous faut. Chaque catégorie a un âge minimum, des conditions médicales et un examen adapté. Voici un aperçu des principales catégories.",
        },
        {
          type: "table",
          head: ["Catégorie", "Ce qu'elle permet de conduire", "Âge indicatif"],
          rows: [
            ["A1 / A", "Motos : A1 pour les petites cylindrées, A pour les motos classiques", "À partir de 16 ans (A1) et 18 ans (A)"],
            ["B", "Véhicules légers (jusqu'à 3,5 t et 9 places)", "18 ans"],
            ["C", "Camions et poids lourds", "21 ans en général"],
            ["D", "Transport en commun (plus de 9 places)", "21 ans en général"],
            ["Autres", "Remorques et engins spécialisés", "Selon les conditions"],
          ],
        },
        {
          type: "callout",
          title: "À retenir",
          text: "Les âges et conditions officiels sont fixés par la réglementation et la NARSA et peuvent évoluer. Vérifiez auprès de l'auto-école Marbouh avant de vous inscrire pour connaître les conditions applicables à votre cas.",
        },
        { type: "h2", text: "Que faut-il pour obtenir la catégorie B ?" },
        {
          type: "ul",
          items: [
            "L'âge minimum : 18 ans.",
            "Passer la visite médicale.",
            "S'inscrire dans une auto-école agréée et suivre la formation théorique et pratique.",
            "Réussir l'examen théorique puis l'examen pratique.",
          ],
        },
        { type: "h2", text: "Comment choisir la bonne catégorie ?" },
        {
          type: "ul",
          items: [
            "Pour les déplacements quotidiens, les études et le travail : la catégorie B est la plus demandée.",
            "Pour la moto : A1 pour les petites cylindrées, A pour les plus puissantes.",
            "Pour travailler dans le transport lourd ou les camions : pensez à C.",
            "Pour le transport en commun (grands taxis, bus…) : D.",
          ],
        },
        { type: "h2", text: "Faut-il commencer par la catégorie A avant la B ?" },
        {
          type: "p",
          text: "Non, ce n'est pas obligatoire. Chacun s'inscrit dans la catégorie qui correspond à son besoin. L'auto-école Marbouh propose la formation B et la formation A avec des moniteurs spécialisés, et vous conseille pour bien choisir.",
        },
      ],
    },
    faq: {
      ar: [
        { q: "واش نقدر نسوق دراجة 125cc وأنا عندي 16 سنة؟", a: "الصنف A1 موجه للدراجات الصغيرة وكيمكن من سن 16 سنة حسب الشروط التنظيمية. تأكد من NARSA ولا من المدرسة على الشروط المحدثة." },
        { q: "واش رخصة B كتسمح نسوق شاحنة صغيرة؟", a: "B كتسمح بالسيارات الخفيفة حتى 3.5 طن و9 مقاعد. الشاحنات الأثقل كتحتاج الصنف C." },
        { q: "شنو الفرق بين A1 و A؟", a: "A1 للدراجات الصغيرة (حتى 125 سم مكعب)، و A للدراجات الأقوى. السن والإمتحان كيختلفو حسب الفئة." },
      ],
      fr: [
        { q: "Puis-je conduire une moto 125 cc à 16 ans ?", a: "La catégorie A1 vise les petites cylindrées et est accessible dès 16 ans selon la réglementation. Vérifiez auprès de la NARSA ou de l'auto-école les conditions à jour." },
        { q: "Le permis B permet-il de conduire un petit camion ?", a: "Le B couvre les véhicules légers jusqu'à 3,5 t et 9 places. Les camions plus lourds nécessitent la catégorie C." },
        { q: "Quelle différence entre A1 et A ?", a: "A1 concerne les petites cylindrées (jusqu'à 125 cm³) et A les motos plus puissantes. L'âge et l'examen varient selon la catégorie." },
      ],
    },
  },

  // ---------------------------------------------------------
  // 06 — Rattrapage examen pratique
  // ---------------------------------------------------------
  {
    slug: "rattrapage-examen-pratique-maroc",
    date: "2026-11-22",
    category: "examens",
    cover: "rattrapage",
    icon: "refresh",
    readMinutes: 6,
    title: {
      ar: "طلعت فـ الامتحان التطبيقي؟ شنو كتدير من بعد (الرتّراباج والنصائح)",
      fr: "Recalé à l'examen pratique ? Que faire ensuite (rattrapage et conseils)",
    },
    metaTitle: {
      ar: "الرسوب في امتحان السياقة التطبيقي: الرتّراباج والنصائح | مربوح",
      fr: "Échec à l'examen pratique du permis : rattrapage et conseils | Marbouh",
    },
    metaDescription: {
      ar: "طلعت فـ الامتحان التطبيقي؟ تعرف على أسباب الرسوب، خطوة بخطوة شنو كتدير للرتّراباج، ونصائح باش تنجح فالمحاولة الجاية.",
      fr: "Recalé à l'examen pratique ? Découvrez les causes fréquentes, les étapes du rattrapage et des conseils pour réussir la prochaine tentative.",
    },
    excerpt: {
      ar: "الرسوب ماشي النهاية. فهم السبب، خطة تحضير واضحة، ونصائح للتوتر باش تنجح فالمحاولة الجاية.",
      fr: "Un échec n'est pas une fin. Comprendre la cause, un plan de préparation clair et des conseils pour gérer le stress et réussir la prochaine fois.",
    },
    keywords: {
      ar: ["الرسوب في امتحان السياقة", "الرتّراباج رخصة السياقة", "امتحان السياقة التطبيقي", "نصائح امتحان السياقة"],
      fr: ["rattrapage permis Maroc", "examen pratique raté que faire", "délai rattrapage permis", "stress examen conduite"],
    },
    body: {
      ar: [
        {
          type: "p",
          text: "الرسوب فـ الامتحان التطبيقي كيوقع لبزاف ديال المتعلمين، وماشي نهاية العالم. المهم تفهم شنو وقع، تحضّر المحاولة الجاية بخطة واضحة، وما تخليش التوتر يغلبك.",
        },
        { type: "h2", text: "شنو كيوقع من بعد الرسوب؟" },
        {
          type: "p",
          text: "كتسجل لمحاولة جديدة عبر المدرسة والنظام ديال NARSA. فترة الانتظار بين المحاولات كتتبع التنظيم الجاري ومواعيد NARSA، والمدرسة كتعاونك فالإجراءات وكتحدد ليك الموعد الجاي. استعمل هاد الوقت باش تحسّن النقط اللي ضعفت فيها.",
        },
        { type: "h2", text: "أشهر أسباب الرسوب فـ الامتحان التطبيقي" },
        {
          type: "ul",
          items: [
            "التوتر والخوف من الممتحن، خاصة فالدقائق الأولى.",
            "خطأ فالركن أو فالمناورات: المرآة، النقط المرجعية، السرعة.",
            "نسيان الإشارة أو عدم احترام الأولوية.",
            "التحكم فالفرامل والبداية فـ المنحدر.",
            "عدم احترام مسافة الأمان أو التوقف المفاجئ.",
            "قراءة خاطئة للطريق: العمود، المشاة، أو المركبات الأخرى.",
          ],
        },
        { type: "h2", text: "خطة باش تنجح فالمحاولة الجاية" },
        {
          type: "steps",
          items: [
            { title: "حلل أخطاءك مع المدرب", text: "اسأل المدرب شنو النقط اللي خسرت عليهم بالضبط، وسجلهم باش تشتغل عليهم." },
            { title: "حصص إضافية مركزة", text: "ركز على النقط الضعيفة: الركن، الأولوية، أو التحكم فـ السيارة." },
            { title: "امتحان تجريبي فظروف حقيقية", text: "دوز الامتحان مع المدرب فمسار مشابه وظروف قريبة من يوم الامتحان." },
            { title: "تعامل مع التوتر", text: "تنفس بهدوء، نعس مزيان، وجي مبكر. ركز على القيادة الآمنة ماشي على النتيجة." },
            { title: "راجع الأساسيات قبل الموعد", text: "الإشارات، الأولوية، المرايا، وحزام السلامة قبل ما تدخل للامتحان." },
          ],
        },
        {
          type: "callout",
          title: "تذكير",
          text: "الرسوب ما كينقصش من قيمتك. بزاف من السائقين الممتازين دازو من المحاولة الثانية، والمهم كيفاش كتستافد من التجربة.",
        },
        { type: "h2", text: "كيفاش تعاون راسك نهار الامتحان؟" },
        {
          type: "ul",
          items: [
            "عرف مسار الامتحان مع المدرب قبل الموعد.",
            "حضّر الوثائق ديالك من الليلة اللي قبل.",
            "جي للبلاصة 20 دقيقة قبل الوقت.",
            "خلي الهاتف صامت وركز غير فالقيادة.",
            "إلا غلطتي، كمّل عادي بلا ما تتوتر: الممتحن كيشوف السلوك العام.",
          ],
        },
      ],
      fr: [
        {
          type: "p",
          text: "Échouer à l'examen pratique arrive à beaucoup d'élèves, et ce n'est pas la fin du monde. L'important est de comprendre ce qui s'est passé, de préparer la prochaine tentative avec un plan clair et de ne pas laisser le stress vous submerger.",
        },
        { type: "h2", text: "Que se passe-t-il après un échec ?" },
        {
          type: "p",
          text: "Vous vous inscrivez pour une nouvelle tentative via l'auto-école et le système de la NARSA. Le délai entre les tentatives dépend de la réglementation en vigueur et des rendez-vous de la NARSA ; l'auto-école vous accompagne dans les démarches et fixe la date suivante. Profitez de ce temps pour renforcer vos points faibles.",
        },
        { type: "h2", text: "Les causes fréquentes d'échec à l'examen pratique" },
        {
          type: "ul",
          items: [
            "Le stress et la peur de l'examinateur, surtout dans les premières minutes.",
            "Une erreur au créneau ou dans les manœuvres : rétroviseur, repères, allure.",
            "L'oubli d'un panneau ou le non-respect d'une priorité.",
            "La maîtrise du frein et du démarrage en côte.",
            "Le non-respect de la distance de sécurité ou un arrêt brusque.",
            "Une mauvaise lecture de la route : trottoir, piétons ou autres véhicules.",
          ],
        },
        { type: "h2", text: "Un plan pour réussir la prochaine fois" },
        {
          type: "steps",
          items: [
            { title: "Analysez vos erreurs avec le moniteur", text: "Demandez-lui précisément où vous avez perdu des points et notez-les pour travailler dessus." },
            { title: "Des séances ciblées", text: "Concentrez-vous sur vos points faibles : créneau, priorités ou maîtrise du véhicule." },
            { title: "Un examen blanc en conditions réelles", text: "Passez l'examen avec le moniteur sur un parcours et dans des conditions proches du jour J." },
            { title: "Gérer le stress", text: "Respirez calmement, dormez bien et arrivez en avance. Concentrez-vous sur la conduite sûre, pas sur le résultat." },
            { title: "Révisez les bases avant le rendez-vous", text: "Panneaux, priorités, rétroviseurs et ceinture avant d'entrer dans l'examen." },
          ],
        },
        {
          type: "callout",
          title: "Rappel",
          text: "Un échec ne réduit pas votre valeur. Beaucoup d'excellents conducteurs sont passés par la deuxième tentative : l'important est ce que vous en tirez.",
        },
        { type: "h2", text: "Comment vous aider le jour de l'examen ?" },
        {
          type: "ul",
          items: [
            "Repérez le parcours de l'examen avec le moniteur avant le rendez-vous.",
            "Préparez vos documents dès la veille.",
            "Arrivez sur place 20 minutes avant l'heure.",
            "Mettez votre téléphone en silencieux et concentrez-vous sur la conduite.",
            "Si vous faites une erreur, continuez normalement sans paniquer : l'examinateur juge le comportement global.",
          ],
        },
      ],
    },
    faq: {
      ar: [
        { q: "واش نقدر نعاود الامتحان مباشرة؟", a: "كتكون فترة انتظار ومواعيد حسب NARSA. المدرسة كتساعدك تحدد الموعد الجاي وتراجع معاك الأخطاء." },
        { q: "شحال من حصة إضافية خاصني؟", a: "حسب الأخطاء اللي درتي. المدرب كيقترح برنامج قصير على حساب النقط اللي خاصك تقويها." },
        { q: "واش الرسوب كيبقى مسجل؟", a: "المحاولات كتسجل فالمسار ديالك، ولكن المهم هو تستعد مزيان للمحاولة الجاية. بزاف من المتعلمين كينجحو من ثاني محاولة." },
      ],
      fr: [
        { q: "Puis-je repasser l'examen immédiatement ?", a: "Il y a un délai d'attente et des rendez-vous selon la NARSA. L'auto-école vous aide à fixer la date suivante et revoit vos erreurs avec vous." },
        { q: "Combien de séances supplémentaires me faut-il ?", a: "Cela dépend de vos erreurs. Le moniteur propose un programme court ciblé sur les points à renforcer." },
        { q: "L'échec reste-t-il enregistré ?", a: "Les tentatives sont enregistrées dans votre parcours, mais l'important est de bien préparer la suivante. Beaucoup d'élèves réussissent à la deuxième tentative." },
      ],
    },
  },
];

export const getPost = (slug) => BLOG_POSTS.find((p) => p.slug === slug);

export const homePath = (lang) => (lang === "fr" ? "/fr" : "/");

export const postPath = (lang, slug) => (lang === "fr" ? `/fr/blog/${slug}` : `/blog/${slug}`);

export const formatPostDate = (date, months) => {
  const [year, month, day] = date.split("-");
  return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
};
