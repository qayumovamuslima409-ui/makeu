const T = (ru, en, uz) => ({ ru, en, uz });

const ui = {
    ru: {
        kicker: "Твоя формула красоты и анти-ошибок",
        pageTitle: "Красота, которая подходит именно тебе",
        header: "Персональный разбор волос, макияжа и ухода — без фото и случайных покупок.",
        language: "Выбор языка",
        introDots: "Этапы знакомства",
        skip: "Пропустить к тесту",
        back: "← Назад",
        next: "Далее →",
        start: "Начать тест →",
        quizBack: "← К заставке",
        quizNote: "12 вопросов о тебе и твоём ритме",
        question: "Вопрос",
        of: "из",
        previous: "← Назад",
        review: "Посмотреть разбор ✨",
        buildLabel: "Твой персональный разбор",
        buildTitle: "Собираем формулу красоты",
        build: ["Сверяем геометрию лица...", "Учитываем возраст, волосы и тип кожи...", "Собираем светофор анти-ошибок и шпаргалку..."],
        match: "Совпадение с твоим ритмом —",
        resultTitle: "Твоя персональная формула",
        summary: "Разбор объединяет твои ответы о лице, возрасте, волосах, коже и утреннем ритме. Это бережные ориентиры, а не строгие правила.",
        passportHeading: "Паспорт профиля",
        passportSubtitle: "Короткая сводка по твоим ответам — не строгая классификация.",
        faceLabel: "Форма лица",
        ageLabel: "Возраст",
        skinLabel: "Тип кожи",
        undertoneLabel: "Подтон",
        paletteHeading: "Твоя палитра оттенков",
        paletteSubtitle: "Примеры оттенков для эксперимента у лица. Это идеи, а не обязательные правила.",
        paletteGood: "Освежают лицо",
        paletteAvoid: "Лучше избегать",
        ingredientHeading: "Переводчик составов",
        ingredientSubtitle: "Вставь список ингредиентов (INCI), чтобы найти знакомые компоненты.",
        ingredientLabel: "Искать в составе",
        ingredientPlaceholder: "Например: Aqua, Glycerin, Parfum…",
        ingredientHelp: "Результат — справочная подсказка: формула целиком и индивидуальная реакция тоже важны.",
        ingredientSubmit: "Проверить состав",
        ingredientSeek: "Искать в составе",
        ingredientCaution: "Осторожно / избегать",
        ingredientNoMatches: "Не найдено знакомых компонентов из списка. Это не означает, что продукт подходит или не подходит: проверь полный состав и учитывай личную чувствительность.",
        ingredientMatchNote: "Значение зависит от концентрации, формулы и особенностей кожи. Список не заменяет медицинскую рекомендацию.",
        hairVisual: "Форма причёски",
        makeupVisual: "Акценты макияжа",
        formulaHeading: "Сравни и выбери своё",
        formulaSubtitle: "Один штрих может изменить всё впечатление.",
        mistakeTab: "Частая ошибка",
        formulaTab: "Твоя формула",
        trafficHeading: "Светофор анти-ошибок",
        trafficSubtitle: "Подсказки — ориентиры, а не строгие правила.",
        yes: "Сразу да",
        mood: "Под настроение",
        avoid: "Лучше избегать",
        masterLabel: "Сохрани и покажи специалисту",
        masterHeading: "Шпаргалка для мастера",
        copy: "Скопировать",
        copied: "Скопировано ✓",
        copyFailed: "Не удалось скопировать",
        detailsHeading: "Подробный разбор по пунктам",
        detailsSubtitle: "Твой ответ и понятное объяснение каждого совета.",
        yourAnswer: "Твой ответ:",
        qaHeading: "Научно-медицинские вопросы",
        qaSubtitle: "Короткие справочные ответы о коже головы, волосах и коже.",
        disclaimerTitle: "Важно: ",
        disclaimer: "BeautyGuide даёт научно-справочную информацию, не ставит диагноз и не заменяет консультацию врача. При тревожных симптомах обратись к дерматологу или врачу очно.",
        chips: ["Выпадение волос", "Перхоть и зуд", "Акне и чувствительность", "SPF и пигментация"],
        qaLabel: "Задай вопрос о волосах или коже",
        qaPlaceholder: "Например: почему усилилось выпадение волос?",
        ask: "Спросить",
        qaEmpty: "Напиши вопрос или выбери тему выше.",
        redFlags: "Когда нужен врач",
        safeSteps: "Безопасные шаги",
        profileContext: "С учётом выбранной возрастной группы ({{age}}) и твоих ответов — тип кожи: {{skin}}, кожа головы: {{scalp}}. Это контекст для справки, не медицинская оценка.",
        restart: "Пройти тест заново",
        ageNote: "Возраст помогает подобрать бережные ориентиры, но сам по себе не определяет состояние кожи или волос."
    },
    en: {
        kicker: "Your beauty formula, without the guesswork",
        pageTitle: "Beauty that feels like you",
        header: "A personal guide to hair, makeup and care — no photos or random purchases.",
        language: "Choose language",
        introDots: "Introduction steps",
        skip: "Skip to the quiz",
        back: "← Back",
        next: "Next →",
        start: "Start the quiz →",
        quizBack: "← Back to intro",
        quizNote: "12 questions about you and your routine",
        question: "Question",
        of: "of",
        previous: "← Back",
        review: "See my guide ✨",
        buildLabel: "Your personal guide",
        buildTitle: "Putting your beauty formula together",
        build: ["Checking face shape...", "Considering age, hair and skin...", "Preparing your do-and-avoid guide..."],
        match: "Fit for your routine —",
        resultTitle: "Your personal formula",
        summary: "This guide brings together your answers about face shape, age, hair, skin and morning routine. These are flexible ideas, not strict rules.",
        passportHeading: "Your profile passport",
        passportSubtitle: "A quick summary of your answers, not a strict classification.",
        faceLabel: "Face shape",
        ageLabel: "Age",
        skinLabel: "Skin type",
        undertoneLabel: "Undertone",
        paletteHeading: "Your shade palette",
        paletteSubtitle: "Shade ideas to try near your face, not rules you have to follow.",
        paletteGood: "Can brighten your look",
        paletteAvoid: "Use caution / skip",
        ingredientHeading: "Ingredient translator",
        ingredientSubtitle: "Paste an ingredient list (INCI) to find familiar ingredients.",
        ingredientLabel: "Look for in the ingredients",
        ingredientPlaceholder: "For example: Aqua, Glycerin, Parfum…",
        ingredientHelp: "This is a general guide: the full formula and your individual response matter too.",
        ingredientSubmit: "Check ingredients",
        ingredientSeek: "Look for",
        ingredientCaution: "Use caution / avoid",
        ingredientNoMatches: "No listed ingredients were recognized. That does not determine whether a product suits you; check the full formula and your own sensitivities.",
        ingredientMatchNote: "Effects depend on concentration, formulation and individual skin. This list is not medical advice.",
        hairVisual: "Hair shape",
        makeupVisual: "Makeup accents",
        formulaHeading: "Compare and choose what feels right",
        formulaSubtitle: "A small detail can change the whole look.",
        mistakeTab: "Common pitfall",
        formulaTab: "Your formula",
        trafficHeading: "Your do-and-avoid guide",
        trafficSubtitle: "Use these suggestions as guides, not rules.",
        yes: "A good fit",
        mood: "When you feel like it",
        avoid: "Better to avoid",
        masterLabel: "Save this for your stylist",
        masterHeading: "Stylist notes",
        copy: "Copy",
        copied: "Copied ✓",
        copyFailed: "Could not copy",
        detailsHeading: "Your answers, explained",
        detailsSubtitle: "Each answer paired with a clear, practical explanation.",
        yourAnswer: "Your answer:",
        qaHeading: "Evidence-informed skin & hair Q&A",
        qaSubtitle: "Offline reference answers about scalp, hair and skin.",
        disclaimerTitle: "Please note: ",
        disclaimer: "BeautyGuide offers general, evidence-informed information. It cannot diagnose or replace a clinician. Seek in-person medical advice for concerning symptoms.",
        chips: ["Hair shedding", "Dandruff and itch", "Acne and sensitivity", "SPF and pigmentation"],
        qaLabel: "Ask a question about hair or skin",
        qaPlaceholder: "For example: why is my hair shedding more?",
        ask: "Ask",
        qaEmpty: "Type a question or choose a topic above.",
        redFlags: "When to seek care",
        safeSteps: "Safer steps",
        profileContext: "Considering your age group ({{age}}) and answers — skin type: {{skin}}, scalp: {{scalp}}. This is context for general information, not a medical assessment.",
        restart: "Start over",
        ageNote: "Age can inform gentle suggestions, but it does not determine your skin or hair health."
    },
    uz: {
        kicker: "Go'zallik formulangiz — taxminlarsiz",
        pageTitle: "Sizga mos go'zallik",
        header: "Soch, makiyaj va parvarish bo'yicha shaxsiy yo'l-yo'riq — fotosiz va ortiqcha xaridlarsiz.",
        language: "Tilni tanlang",
        introDots: "Tanishtiruv bosqichlari",
        skip: "Testga o'tish",
        back: "← Orqaga",
        next: "Keyingi →",
        start: "Testni boshlash →",
        quizBack: "← Tanishtiruvga qaytish",
        quizNote: "Siz va kundalik odatlaringiz haqida 12 savol",
        question: "Savol",
        of: "/",
        previous: "← Orqaga",
        review: "Tavsiyalarni ko'rish ✨",
        buildLabel: "Shaxsiy tavsiyalaringiz",
        buildTitle: "Go'zallik formulangiz tayyorlanmoqda",
        build: ["Yuz shakli ko'rib chiqilmoqda...", "Yosh, soch va teri xususiyatlari hisobga olinmoqda...", "Tavsiyalar va sartarosh uchun eslatma tayyorlanmoqda..."],
        match: "Kundalik ritmingizga moslik —",
        resultTitle: "Siz uchun shaxsiy formula",
        summary: "Bu tavsiyalar yuz shakli, yosh, soch, teri va ertalabki odatlaringiz haqidagi javoblaringizni birlashtiradi. Ular qat'iy qoida emas, moslashtiriladigan yo'l-yo'riqdir.",
        passportHeading: "Profil pasporti",
        passportSubtitle: "Javoblaringizning qisqa xulosasi — qat'iy tasnif emas.",
        faceLabel: "Yuz shakli",
        ageLabel: "Yosh",
        skinLabel: "Teri turi",
        undertoneLabel: "Teri tusi",
        paletteHeading: "Ranglar palitrangiz",
        paletteSubtitle: "Yuz yonida sinab ko'rish uchun ranglar. Bular qoida emas, g'oyalar.",
        paletteGood: "Yuzni tetik ko'rsatishi mumkin",
        paletteAvoid: "Ehtiyot bo'ling / cheklang",
        ingredientHeading: "Tarkib tarjimoni",
        ingredientSubtitle: "Tanish tarkibiy qismlarni topish uchun INCI ro'yxatini kiriting.",
        ingredientLabel: "Tarkibdan izlash",
        ingredientPlaceholder: "Masalan: Aqua, Glycerin, Parfum…",
        ingredientHelp: "Bu umumiy ma'lumot: butun formula va terining individual reaksiyasi ham muhim.",
        ingredientSubmit: "Tarkibni tekshirish",
        ingredientSeek: "Izlash",
        ingredientCaution: "Ehtiyot bo'ling / saqlaning",
        ingredientNoMatches: "Ro'yxatdagi tanish tarkibiy qismlar topilmadi. Bu mahsulot sizga mos yoki mos emasligini bildirmaydi; to'liq tarkib va individual sezgirlikni hisobga oling.",
        ingredientMatchNote: "Ta'sir konsentratsiya, formula va terining xususiyatlariga bog'liq. Bu ro'yxat tibbiy tavsiya emas.",
        hairVisual: "Soch turmagi shakli",
        makeupVisual: "Makiyaj aksentlari",
        formulaHeading: "Taqqoslang va o'zingizga mosini tanlang",
        formulaSubtitle: "Kichik detal butun ko'rinishni o'zgartirishi mumkin.",
        mistakeTab: "Ko'p uchraydigan xato",
        formulaTab: "Sizning formulangiz",
        trafficHeading: "Tavsiyalar svetofori",
        trafficSubtitle: "Bu maslahatlar qat'iy qoida emas, yo'l-yo'riqdir.",
        yes: "Bemalol sinab ko'ring",
        mood: "Kayfiyatga qarab",
        avoid: "Yaxshisi, saqlaning",
        masterLabel: "Saqlang va mutaxassisga ko'rsating",
        masterHeading: "Sartarosh uchun eslatma",
        copy: "Nusxalash",
        copied: "Nusxalandi ✓",
        copyFailed: "Nusxalab bo'lmadi",
        detailsHeading: "Javoblaringiz va izohlar",
        detailsSubtitle: "Har bir javobga tushunarli va amaliy izoh.",
        yourAnswer: "Javobingiz:",
        qaHeading: "Ilmiy asoslangan teri va soch savol-javoblari",
        qaSubtitle: "Bosh terisi, soch va teri haqida oflayn ma'lumot.",
        disclaimerTitle: "Muhim: ",
        disclaimer: "BeautyGuide ilmiy-ma'lumotnoma tavsiyalarini beradi, tashxis qo'ymaydi va shifokor maslahatining o'rnini bosmaydi. Xavotirli alomatlarda shifokorga yuzma-yuz murojaat qiling.",
        chips: ["Soch to'kilishi", "Qazg'oq va qichishish", "Husnbuzar va sezgirlik", "SPF va pigmentatsiya"],
        qaLabel: "Soch yoki teri haqida savol bering",
        qaPlaceholder: "Masalan: nega sochim ko'proq to'kilyapti?",
        ask: "So'rash",
        qaEmpty: "Savol yozing yoki yuqoridan mavzuni tanlang.",
        redFlags: "Qachon shifokorga murojaat qilish kerak",
        safeSteps: "Xavfsiz qadamlar",
        profileContext: "Tanlangan yosh guruhi ({{age}}) va javoblaringiz hisobga olindi — teri turi: {{skin}}, bosh terisi: {{scalp}}. Bu umumiy ma'lumot uchun kontekst, tibbiy baho emas.",
        restart: "Testni qaytadan boshlash",
        ageNote: "Yosh ehtiyotkor tavsiyalarni tanlashga yordam beradi, ammo teri yoki soch holatini o'zi belgilamaydi."
    }
};

const intros = [
    {
        tag: T("Шаг 1 из 3", "Step 1 of 3", "1-bosqich / 3"),
        title: T("BeautyGuide — твой бережный гид по красоте", "A personal guide, without the guesswork", "Go'zallik o'zingizni yaxshiroq tushunishdan boshlanadi"),
        text: T("BeautyGuide помогает сократить случайные покупки и сомнения у зеркала. Загружать фотографии не нужно — ответь на несколько вопросов о себе.", "BeautyGuide helps take the guesswork out of shopping and getting ready. No photo upload — just a few answers about you.", "BeautyGuide tasodifiy xaridlar va ko'zgu qarshisidagi ikkilanishni kamaytirishga yordam beradi. Surat yuklash shart emas — o'zingiz haqingizda bir necha savolga javob bering."),
        highlight: T("Цель — понятные рекомендации, которые подходят тебе и твоему ритму жизни.", "The goal: practical ideas that suit you and your real routine.", "Maqsad — sizga mos, qulay va kundalik hayotda bajarish oson tavsiyalar."),
        icon: "face"
    },
    {
        tag: T("Шаг 2 из 3", "Step 2 of 3", "2-bosqich / 3"),
        title: T("12 вопросов о форме лица, возрасте, волосах и ритме жизни", "12 questions about face shape, age, hair and routine", "Yuz shakli, yosh, soch va odatlar haqida 12 savol"),
        text: T("Первый вопрос содержит векторные схемы формы лица. Затем мы узнаем возрастную группу, особенности волос и кожи, а также сколько времени ты готова уделять сборам.", "The first question uses vector face-shape diagrams. Then we ask about your age group, hair, skin and morning routine.", "Birinchi savolda yuz shaklining vektor chizmalari bor. Keyin yosh guruhi, soch, teri va ertalabki tayyorgarlik haqida so'raymiz."),
        highlight: T("На каждый вопрос нужно выбрать один ответ. В любой момент можно вернуться назад и изменить выбор.", "Choose one answer per question. You can go back and change it at any time.", "Har savolda bitta javob tanlang. Istalgan payt orqaga qaytib, uni o'zgartirishingiz mumkin."),
        icon: "quiz"
    },
    {
        tag: T("3-qadam", "Step 3", "3-bosqich"),
        title: T("Светофор решений, сравнение образов и памятка для мастера", "Your formula, comparison and stylist notes", "Tavsiyalar, taqqoslash va mutaxassis uchun eslatma"),
        text: T("В финале будут полезные решения «сразу да / под настроение / лучше избегать», сравнение частой ошибки с твоей формулой, памятка мастеру и научно-справочные ответы на вопросы.", "Your results include a do-and-avoid guide, a common-pitfall comparison, stylist notes and an evidence-informed Q&A.", "Natijada tavsiyalar svetofori, keng tarqalgan xato va sizga mos formula, sartarosh uchun eslatma hamda ilmiy asoslangan savol-javoblar bo'ladi."),
        highlight: T("Справочные ответы работают без внешнего API, но не ставят диагноз и не заменяют консультацию врача.", "The Q&A works locally. It is for information only and cannot replace a clinician.", "Savol-javoblar qurilmada ishlaydi. Bu ma'lumotnoma tashxis qo'ymaydi va shifokor o'rnini bosmaydi."),
        icon: "spark"
    }
];

const faceSvg = {
    oval: '<svg viewBox="0 0 80 100" width="48" height="60" fill="none" aria-hidden="true"><ellipse cx="40" cy="50" rx="24" ry="36" fill="#fcebf2" stroke="#a6265c" stroke-width="2.4"/><path d="M40 14v72M16 50h48" stroke="#992556" stroke-dasharray="3 3"/></svg>',
    round: '<svg viewBox="0 0 80 100" width="48" height="60" fill="none" aria-hidden="true"><circle cx="40" cy="50" r="30" fill="#fcebf2" stroke="#a6265c" stroke-width="2.4"/><path d="M40 20v60M10 50h60" stroke="#992556" stroke-dasharray="3 3"/></svg>',
    square: '<svg viewBox="0 0 80 100" width="48" height="60" fill="none" aria-hidden="true"><rect x="16" y="18" width="48" height="64" rx="12" fill="#fcebf2" stroke="#a6265c" stroke-width="2.4"/><path d="M16 36h48M16 68h48" stroke="#992556" stroke-dasharray="3 3"/></svg>',
    heart: '<svg viewBox="0 0 80 100" width="48" height="60" fill="none" aria-hidden="true"><path d="M40 86C24 72 14 54 14 38c0-14 12-22 26-14 14-8 26 0 26 14 0 16-10 34-26 48Z" fill="#fcebf2" stroke="#a6265c" stroke-width="2.4"/><path d="M16 38h48" stroke="#992556" stroke-dasharray="3 3"/></svg>'
};

const questions = [
    {
        id: "face",
        title: T("Какая форма больше всего похожа на контур твоего лица?", "Which shape best matches your face?", "Yuzingizning qaysi shakli siznikiga ko'proq o'xshaydi?"),
        hint: T("Убери волосы назад и сравни контуры. Это ориентир, а не точное измерение.", "Pull your hair back and compare the outlines. This is a guide, not a precise measurement.", "Sochni orqaga yig'ib, konturlarni solishtiring. Bu aniq o'lchov emas, yo'l-yo'riqdir."),
        options: [
            { value: "oval", label: T("Овальное", "Oval", "Oval"), desc: T("Лицо немного вытянуто, контур подбородка плавный.", "A slightly longer face with a softly rounded jawline.", "Yuz biroz cho'zinchoq, iyak chizig'i yumaloq."), tip: T("Овальному контуру часто подходят разные длины. Попробуй мягкие слои или пробор, который тебе удобен; ориентируйся на рост волос и собственный комфорт.", "Oval faces can work with many lengths. Try soft layers or a parting that feels comfortable; consider your hair growth pattern and personal preference.", "Oval yuz shakliga turli uzunliklar mos kelishi mumkin. Yumshoq qatlamlar yoki qulay ajrimni sinab ko'ring; soch o'sishi va shaxsiy qulaylikni hisobga oling."), svg: faceSvg.oval },
            { value: "round", label: T("Круглое", "Round", "Dumaloq"), desc: T("Длина и ширина близки, линии щёк и подбородка мягкие.", "Length and width are similar, with soft cheeks and jaw.", "Yuz uzunligi va eni yaqin, yonoq va iyak chiziqlari yumshoq."), tip: T("Боковой пробор, пряди у лица и длина ниже подбородка могут добавить вертикальных линий. Выбирай форму по текстуре волос, а не ради обязательной «коррекции» лица.", "A side part, face-framing strands and a length below the chin can add vertical lines. Choose a cut for your hair texture, not to 'correct' your face.", "Yon ajrim, yuz atrofidagi tolalar va iyakdan past uzunlik vertikal chiziqlar qo'shishi mumkin. Yuzni 'to'g'rilash' uchun emas, soch tuzilishiga qarab tanlang."), svg: faceSvg.round },
            { value: "square", label: T("Квадратное или прямоугольное", "Square or rectangular", "Kvadrat yoki to'rtburchak"), desc: T("Лоб, скулы и челюсть похожи по ширине; углы могут быть заметнее.", "Forehead, cheekbones and jaw are similar in width; angles may be more defined.", "Peshona, yonoq va jag' kengligi o'xshash; burchaklar aniqroq ko'rinishi mumkin."), tip: T("Мягкие слои, волны или пряди у лица могут смягчить силуэт. Геометричный срез тоже возможен — выбирай его, если он нравится и подходит уходу.", "Soft layers, waves or face-framing strands can soften the outline. A sharp cut can work too if you like it and it suits your routine.", "Yumshoq qatlamlar, to'lqinlar yoki yuz atrofidagi tolalar shaklni muloyimlashtirishi mumkin. Aniq kesim ham yoqsa va odatlaringizga mos bo'lsa, tanlanishi mumkin."), svg: faceSvg.square },
            { value: "heart", label: T("Сердцевидное", "Heart-shaped", "Yuraksimon"), desc: T("Лоб и скулы шире, контур сужается к подбородку.", "The forehead and cheekbones are wider, tapering toward the chin.", "Peshona va yonoqlar kengroq, iyak tomon torayib boradi."), tip: T("Чёлка-шторка или длина с объёмом у плеч могут сбалансировать силуэт. Это лишь вариант для эксперимента: строгих правил для формы лица нет.", "Curtain bangs or volume around the shoulders can balance the outline. This is only an option to explore; face-shape rules are not strict.", "Parda shaklidagi cholka yoki yelka atrofidagi hajm shaklni muvozanatlashi mumkin. Bu shunchaki variant — yuz shakli uchun qat'iy qoida yo'q."), svg: faceSvg.heart }
        ]
    },
    {
        id: "age",
        title: T("К какой возрастной группе ты относишься?", "Which age group are you in?", "Qaysi yosh guruhiga kirasiz?"),
        hint: T("Это помогает подобрать бережные ориентиры. Возраст сам по себе не определяет состояние кожи или волос.", "This helps tailor gentle suggestions. Age alone does not determine skin or hair health.", "Bu ehtiyotkor tavsiyalar tanlashga yordam beradi. Yoshning o'zi teri yoki soch holatini belgilamaydi."),
        options: [
            { value: "under20", label: T("До 20 лет", "Under 20", "20 yoshgacha"), desc: T("Мягкая база, бережное отношение к кожному барьеру.", "A gentle routine and care for the skin barrier.", "Yumshoq parvarish va teri to'sig'iga e'tibor."), tip: T("Обычно достаточно мягкого очищения, увлажнения по ощущениям и ежедневной широкоспектральной фотозащиты. Не начинай сильные пилинги только из-за тренда; при стойком акне или раздражении обратись к дерматологу.", "A gentle cleanser, moisturizer as needed and daily broad-spectrum sun protection are a sensible baseline. Avoid strong peels just because they are trending; see a dermatologist for persistent acne or irritation.", "Odatda yumshoq tozalash, zaruratga qarab namlantirish va har kuni keng spektrli quyoshdan himoya yetarli. Trend sababli kuchli piling boshlamang; davomli husnbuzar yoki ta'sirlanishda dermatologga murojaat qiling.") },
            { value: "20s", label: T("20–29 лет", "20–29", "20–29 yosh"), desc: T("Стабильный базовый уход и защита от солнца.", "A consistent basic routine and sun protection.", "Muntazam asosiy parvarish va quyoshdan himoya."), tip: T("Поддерживай барьер простым очищением и увлажнением; широкоспектральный SPF 30+ помогает снизить фотоповреждение. Новые активные средства вводи по одному и прекращай при стойком раздражении.", "Support the skin barrier with gentle cleansing and moisturizer; broad-spectrum SPF 30+ helps reduce UV damage. Introduce active products one at a time and stop if persistent irritation develops.", "Teri to'sig'ini yumshoq tozalash va namlantirish bilan qo'llab-quvvatlang; keng spektrli SPF 30+ UV zararini kamaytirishga yordam beradi. Faol vositalarni bittadan kiriting, davomli ta'sirlanishda to'xtating.") },
            { value: "30s", label: T("30–39 лет", "30–39", "30–39 yosh"), desc: T("Ориентируйся на потребности кожи, а не на цифру в паспорте.", "Choose care for your skin's needs, not a number.", "Parvarishni yosh raqamiga emas, teri ehtiyojiga qarab tanlang."), tip: T("Фотозащита и сохранение барьерных липидов остаются основой. При сухости добавь нейтральный увлажняющий крем; мягкие кислоты — только если кожа переносит их и нет активного раздражения.", "Sun protection and a healthy skin barrier remain the basics. For dryness, consider a bland moisturizer; use gentle exfoliating acids only if tolerated and the skin is not irritated.", "Quyoshdan himoya va teri to'sig'ini asrash asos bo'lib qoladi. Quruqlikda oddiy namlantiruvchi kremni ko'rib chiqing; yumshoq kislotalarni faqat teri yaxshi qabul qilsa ishlating.") },
            { value: "40plus", label: T("40 лет и старше", "40 and over", "40 yosh va undan katta"), desc: T("Комфорт, защита от солнца и бережный уход.", "Comfort, sun protection and gentle care.", "Qulaylik, quyoshdan himoya va ehtiyotkor parvarish."), tip: T("С возрастом кожа и волосы могут меняться, но это индивидуально. Поддерживай комфорт мягким очищением, увлажнением и SPF 30+; новые активные средства вводи осторожно, а внезапные изменения обсуди с врачом.", "Skin and hair may change with age, but this varies from person to person. Support comfort with gentle cleansing, moisturizer and SPF 30+; introduce new active products carefully and discuss sudden changes with a clinician.", "Yosh o'tishi bilan teri va soch o'zgarishi mumkin, ammo bu individual. Yumshoq tozalash, namlantirish va SPF 30+ bilan qulaylikni saqlang; yangi faol vositalarni ehtiyotkor kiriting, to'satdan o'zgarishlarni shifokor bilan muhokama qiling.") }
        ]
    },
    {
        id: "length",
        title: T("Какая у тебя сейчас длина волос?", "What is your current hair length?", "Hozir sochingizning uzunligi qanday?"),
        hint: T("Длина помогает выбрать удобную форму стрижки и укладки.", "Length helps suggest practical cuts and styling.", "Uzunlik qulay soch turmagi va kesimini tanlashga yordam beradi."),
        options: [
            { value: "short", label: T("Короткие", "Short", "Qisqa"), desc: T("Выше подбородка, пикси или короткий боб.", "Above the chin, pixie or short bob.", "Iyakdan yuqori, pixie yoki kalta bob."), tip: T("На короткой длине форма быстрее отрастает и может требовать более частого обновления. Попроси мастера показать укладку, которую реально повторить дома.", "Short cuts grow out visibly and may need more frequent trims. Ask your stylist to show a finish you can realistically recreate at home.", "Qisqa soch shakli tezroq o'zgarishi mumkin. Ustadan uyda takrorlay oladigan turmakni ko'rsatishni so'rang.") },
            { value: "medium", label: T("Средние", "Medium", "O'rtacha"), desc: T("До плеч или ключиц.", "Shoulder or collarbone length.", "Yelka yoki o'mrov suyagigacha."), tip: T("Средняя длина универсальна: лёгкие слои могут добавить движения, а ровный срез — визуальной плотности. Выбор зависит от густоты и желаемого ухода.", "Medium length is versatile: soft layers add movement, while a blunt edge can look fuller. Choose based on density and maintenance preferences.", "O'rtacha uzunlik ko'p uslubga mos: yumshoq qatlamlar harakat, tekis kesim esa zichlik ko'rinishini beradi. Tanlov soch qalinligi va parvarishga bog'liq.") },
            { value: "long", label: T("Длинные", "Long", "Uzun"), desc: T("Ниже плеч или лопаток.", "Below the shoulders or shoulder blades.", "Yelka yoki kurakdan past."), tip: T("Слои у лица могут облегчить силуэт, если тебе это нравится. Регулярно подравнивай кончики по необходимости и используй кондиционер для длины; частота стрижки индивидуальна.", "Face-framing layers can lighten the shape if you like them. Condition the lengths and trim ends as needed; there is no universal trimming schedule.", "Yuz atrofidagi qatlamlar sizga yoqsa, ko'rinishni yengillashtirishi mumkin. Uzunlikka konditsioner ishlating, uchlarini zaruratga ko'ra oldiring.") }
        ]
    },
    {
        id: "texture",
        title: T("Какая у волос естественная структура?", "What is your natural hair texture?", "Sochingizning tabiiy tuzilishi qanday?"),
        hint: T("Вспомни, как волосы выглядят после естественного высыхания.", "Think about how your hair looks when air-dried.", "Soch tabiiy quriganda qanday ko'rinishini eslang."),
        options: [
            { value: "straight", label: T("Прямые", "Straight", "Tekis"), desc: T("Почти не образуют волн или завитков.", "Little to no natural wave or curl.", "Tabiiy to'lqin yoki jingalak deyarli yo'q."), tip: T("Для объёма наноси лёгкое средство у корней, а кондиционер — преимущественно на длину. Защищай волосы от высокой температуры при горячей укладке.", "For root volume, use a lightweight product near the roots and keep conditioner mainly on the lengths. Use heat protection with hot tools.", "Hajm uchun ildizga yengil vosita, uzunlikka esa konditsioner surting. Issiq uskunalarda termohimoyadan foydalaning.") },
            { value: "wavy", label: T("Волнистые", "Wavy", "To'lqinli"), desc: T("Мягкая S-образная волна или завиток на концах.", "A soft S-wave or a curl at the ends.", "Yumshoq S shaklidagi to'lqin yoki uchlarida jingalak."), tip: T("Попробуй лёгкий крем или гель на влажных волосах и дай волне высохнуть без лишнего трения. Если волосы пушатся, добавь кондиционер, а не несколько сильных средств сразу.", "Try a lightweight cream or gel on damp hair and let the wave dry with minimal friction. If it frizzes, add conditioner rather than several strong products at once.", "Nam sochga yengil krem yoki gel surtib, ortiqcha ishqalamay quriting. Soch hurpayganda birdaniga ko'p kuchli vosita emas, konditsioner qo'shing.") },
            { value: "curly", label: T("Кудрявые", "Curly", "Jingalak"), desc: T("Выраженные локоны или спирали.", "Defined curls or coils.", "Aniq jingalaklar yoki spirallar."), tip: T("Распутывай волосы влажными и скользкими от кондиционера, избегай грубого сухого расчёсывания. Диффузор на умеренном нагреве — опция, а не обязательное условие.", "Detangle when wet and slippery with conditioner; avoid rough dry brushing. A diffuser on moderate heat is an option, not a requirement.", "Sochni nam va konditsioner bilan sirpanchiq paytda tarang; quruq sochni qo'pol tarashdan saqlaning. Diffuzor o'rtacha haroratda ixtiyoriy usul.") }
        ]
    },
    {
        id: "density",
        title: T("Какой кажется густота волос?", "How would you describe your hair density?", "Sochingiz qanchalik qalin?"),
        hint: T("Выбери впечатление о количестве волос и плотности концов.", "Choose what best describes fullness and the ends.", "Soch miqdori va uchlarining zichligiga mos javobni tanlang."),
        options: [
            { value: "fine", label: T("Тонкие или негустые", "Fine or lower density", "Ingichka yoki siyrak"), desc: T("Хочется больше визуального объёма.", "You would like more visible fullness.", "Ko'proq hajm ko'rinishini xohlaysiz."), tip: T("Плотный срез часто сохраняет ощущение густых концов. Чрезмерная филировка может сделать их прозрачнее; при внезапном снижении густоты лучше обсудить причину с врачом.", "A blunt edge can make ends look fuller. Excessive thinning may make them appear sparse; discuss sudden density changes with a clinician.", "Tekis kesim uchlarni zichroq ko'rsatishi mumkin. Ortiqcha yupqatish siyrakroq ko'rinish beradi; zichlik to'satdan kamayganda shifokor bilan maslahatlashing.") },
            { value: "medium", label: T("Средней густоты", "Medium density", "O'rtacha qalin"), desc: T("Умеренный объём и плотность.", "Moderate fullness and volume.", "O'rtacha hajm va zichlik."), tip: T("Тебе доступны разные формы: учитывай направление роста, завиток и готовность укладывать волосы. Попроси мастера объяснить, сколько ухода потребует выбранная стрижка.", "You can explore many shapes; consider growth patterns, curl and styling time. Ask how much upkeep your chosen cut needs.", "Turli shakllarni sinab ko'rish mumkin; soch o'sishi, jingalakligi va turmaklash vaqtini hisobga oling. Tanlangan kesim qancha parvarish talab qilishini ustadan so'rang.") },
            { value: "thick", label: T("Густые и плотные", "Thick and dense", "Qalin va zich"), desc: T("Много волос, бывает сложно сохранить лёгкость.", "A lot of hair; keeping the shape light can be tricky.", "Soch ko'p, shaklni yengil saqlash qiyin bo'lishi mumkin."), tip: T("Внутренние слои могут убрать лишний вес, но агрессивная филировка иногда усиливает пушение. Обсуди с мастером текстуру и желаемый объём укладки.", "Internal layers can reduce bulk, but aggressive thinning may increase frizz. Discuss texture and your preferred styling volume with your stylist.", "Ichki qatlamlar ortiqcha og'irlikni kamaytirishi mumkin, ammo keskin yupqatish hurpayishni kuchaytirishi ehtimol. Soch tuzilishi va hajmni usta bilan muhokama qiling.") }
        ]
    },
    {
        id: "porosity",
        title: T("Как волосы ведут себя при влажности и укладке?", "How does your hair respond to humidity and styling?", "Namlik va turmaklashda sochingiz qanday tutadi?"),
        hint: T("Выбери самое привычное поведение волос.", "Choose the behaviour you notice most often.", "Ko'pincha kuzatiladigan holatni tanlang."),
        options: [
            { value: "smooth", label: T("Гладкие и послушные", "Smooth and manageable", "Silliq va boshqarish oson"), desc: T("Редко пушатся, укладка обычно держится.", "Rarely frizzes; styling usually holds.", "Kam hurpayadi, turmak odatda saqlanadi."), tip: T("Не перегружай гладкую длину маслами и плотными средствами. Лёгкий несмываемый кондиционер на кончики — часто более удобный старт.", "Avoid weighing smooth hair down with heavy oils. A lightweight leave-in on the ends is often a practical starting point.", "Silliq sochni og'ir moy va vositalar bilan bosib qo'ymang. Uchlariga yengil konditsioner qulay boshlanish bo'lishi mumkin.") },
            { value: "porous", label: T("Пушатся при влажности", "Frizzes in humidity", "Namlikda hurpayadi"), desc: T("Быстро реагируют на влажную погоду.", "It reacts quickly to humid weather.", "Nam havoda tez o'zgaradi."), tip: T("Пористые волосы могут быстрее терять влагу и реагировать на влажность. Попробуй кондиционер и несмываемое средство; защита от тепла полезна при фене.", "Porous hair may lose moisture more readily and respond to humidity. Try conditioner and a leave-in; use heat protection with a dryer.", "G'ovak soch namlikni tezroq yo'qotib, havoga ta'sirchan bo'lishi mumkin. Konditsioner va yuvilmaydigan vositani sinang; fen ishlatganda termohimoya qo'llang.") },
            { value: "losesShape", label: T("Быстро теряют форму", "Loses its style quickly", "Turmagi tez buziladi"), desc: T("Лёгкие волосы быстро распрямляются.", "Lightweight hair quickly falls flat.", "Yengil soch tez yozilib ketadi."), tip: T("Выбирай лёгкие средства для укладки и начинай с небольшого количества. Наслаивание тяжёлых масел может быстрее лишить волосы объёма.", "Choose lightweight styling products and start with a small amount. Heavy oils can make hair lose volume sooner.", "Turmaklash uchun yengil vositalarni oz miqdordan boshlang. Og'ir moylar soch hajmini tez kamaytirishi mumkin.") }
        ]
    },
    {
        id: "scalp",
        title: T("Как обычно чувствует себя кожа головы?", "How does your scalp usually feel?", "Bosh teringiz odatda qanday?"),
        hint: T("Оцени комфорт и скорость появления жирности, а не только длину волос.", "Think about comfort and oiliness, not just the hair lengths.", "Faqat soch uzunligini emas, qulaylik va yog'lanishni ham hisobga oling."),
        options: [
            { value: "oily", label: T("Быстро жирнится", "Gets oily quickly", "Tez yog'lanadi"), desc: T("Корни быстро теряют свежесть.", "The roots lose freshness quickly.", "Ildizlar tez yog'lanadi."), tip: T("Мой голову по мере необходимости: редкое мытьё не обязательно полезнее. Наноси маску и кондиционер на длину, а при зуде или стойком шелушении обратись к дерматологу.", "Wash as often as needed; less frequent washing is not automatically healthier. Keep masks on the lengths, and see a dermatologist for persistent itch or scaling.", "Boshni zaruratga qarab yuving; kam yuvish har doim foydaliroq emas. Niqobni uzunlikka surting; davomli qichishish yoki qipiqlanishda dermatologga boring.") },
            { value: "dry", label: T("Склонна к сухости или дискомфорту", "Prone to dryness or discomfort", "Quruqlik yoki noqulaylikka moyil"), desc: T("Иногда ощущается стянутость или зуд.", "Sometimes feels tight or itchy.", "Ba'zan taranglik yoki qichishish seziladi."), tip: T("Выбирай мягкий шампунь и избегай очень горячей воды. Зуд, жжение и шелушение могут иметь разные причины; если они сохраняются, нужен осмотр врача.", "Choose a gentle shampoo and avoid very hot water. Itch, burning and flakes can have different causes; persistent symptoms merit a clinician's assessment.", "Yumshoq shampun tanlang va juda issiq suvdan saqlaning. Qichishish, achishish va qipiqlanish sabablari turlicha; davom etsa, shifokorga ko'rining.") },
            { value: "balanced", label: T("Обычно комфортная", "Usually comfortable", "Odatda qulay"), desc: T("Нет стойкого зуда или выраженной жирности.", "No persistent itch or marked oiliness.", "Doimiy qichishish yoki kuchli yog'lanish yo'q."), tip: T("Поддерживай простой уход и мой кожу головы, когда это нужно. Частота зависит от активности, волос и личного комфорта; универсального графика нет.", "Keep care simple and wash when needed. Frequency depends on activity, hair and comfort; there is no universal schedule.", "Oddiy parvarish qiling va zaruratga qarab yuving. Tezlik faollik, soch va qulaylikka bog'liq; yagona jadval yo'q.") }
        ]
    },
    {
        id: "hairColor",
        title: T("Какой у тебя натуральный или привычный оттенок волос?", "What is your natural or usual hair colour?", "Sochingizning tabiiy yoki odatiy rangi qanday?"),
        hint: T("Это помогает подобрать цветовые акценты, а не определить здоровье волос.", "This helps with colour accents, not with assessing hair health.", "Bu rang tanlashga yordam beradi, soch sog'lig'ini baholamaydi."),
        options: [
            { value: "light", label: T("Светлый или русый", "Blonde or light brown", "Ochiq yoki malla"), desc: T("От светло-русого до блонда.", "From dark blonde to blonde.", "Och malladan sarg'ish ranggacha."), tip: T("Мягкие коричневые, розовые и нейтральные акценты могут выглядеть деликатно. Если волосы осветлены, термозащита и кондиционер помогают бережнее обращаться с длиной.", "Soft browns, pinks and neutral accents can feel subtle. If hair is lightened, conditioner and heat protection help care for the lengths.", "Yumshoq jigarrang, pushti va neytral ranglar nafis ko'rinishi mumkin. Soch oqartirilgan bo'lsa, konditsioner va termohimoya uzunlikni asrashga yordam beradi.") },
            { value: "dark", label: T("Тёмный", "Dark", "To'q"), desc: T("Шатен, брюнет или тёмно-русый.", "Brown, brunette or dark blonde.", "Jigarrang, qora yoki to'q malla."), tip: T("Контрастные акценты могут подчеркнуть черты, но мягкие оттенки тоже подойдут. Ориентируйся на желаемую выразительность и личный вкус.", "Higher-contrast accents can highlight features, though softer colours work too. Choose the level of definition you enjoy.", "Kontrast ranglar qiyofani ta'kidlashi mumkin, yumshoq ranglar ham mos keladi. O'zingiz yoqtirgan ifodani tanlang.") },
            { value: "warm", label: T("Рыжий или тёплый каштановый", "Red or warm brown", "Malla yoki iliq kashtan"), desc: T("Золотистый, медный или тёплый коричневый оттенок.", "Golden, copper or warm brown tones.", "Oltin, mis yoki iliq jigarrang tuslar."), tip: T("Терракотовые, бронзовые и персиковые оттенки часто гармонируют с тёплыми волосами. Используй их как вдохновение, а не ограничение палитры.", "Terracotta, bronze and peach can complement warm hair tones. Treat this as inspiration, not a limit on your palette.", "Terrakota, bronza va shaftoli ranglari iliq soch tuslariga mos tushishi mumkin. Buni ilhom sifatida oling, ranglarni cheklash deb emas.") }
        ]
    },
    {
        id: "undertone",
        title: T("Какой подтон кожи тебе кажется ближе?", "Which skin undertone feels closest?", "Teringizning qaysi tusi sizga yaqinroq?"),
        hint: T("Это субъективная подсказка для выбора оттенков, а не медицинский тест.", "This is a styling hint, not a medical test.", "Bu rang tanlashga yordam beruvchi taxmin, tibbiy test emas."),
        options: [
            { value: "cool", label: T("Холодный", "Cool", "Sovuq"), desc: T("Чаще нравятся розовые, ягодные или прохладные тона.", "You may prefer pink, berry or cool shades.", "Pushti, rezavor yoki sovuq tuslar yoqishi mumkin."), tip: T("Холодные розовые, ягодные и сливовые оттенки можно попробовать у лица. Проверяй цвет при естественном освещении: подтон не обязан ограничивать выбор.", "Try cool pink, berry or plum shades near your face. Check colours in natural light; undertone does not have to limit your choices.", "Yuzga yaqin joyda sovuq pushti, rezavor yoki olxo'ri tuslarini sinang. Rangni tabiiy yorug'likda tekshiring; teri tusi tanlovni cheklamaydi.") },
            { value: "warm", label: T("Тёплый", "Warm", "Iliq"), desc: T("Чаще нравятся персиковые, золотистые или оливковые тона.", "You may prefer peach, golden or olive shades.", "Shaftoli, oltin yoki zaytun tuslari yoqishi mumkin."), tip: T("Персиковые, карамельные или золотистые оттенки могут стать отправной точкой. Примеряй их при дневном свете и оставляй те, в которых чувствуешь себя собой.", "Peach, caramel and gold can be a starting point. Try them in daylight and keep what feels like you.", "Shaftoli, karamel va oltin ranglar boshlang'ich tanlov bo'lishi mumkin. Kunduzgi yorug'likda sinab, o'zingizga yoqqanini tanlang.") },
            { value: "neutral", label: T("Нейтральный или не уверена", "Neutral or not sure", "Neytral yoki aniq bilmayman"), desc: T("Разные оттенки могут выглядеть гармонично.", "Different shades may feel harmonious.", "Turli tuslar mos ko'rinishi mumkin."), tip: T("Попробуй по одному холодному и тёплому оттенку рядом с лицом. Тест с венами и металлами не является точным; ориентируйся на собственное восприятие.", "Try one cool and one warm shade near your face. Vein and jewellery checks are not definitive; trust what you see and enjoy.", "Yuz yonida bitta sovuq va bitta iliq rangni sinang. Tomir yoki taqinchoq sinovi aniq usul emas; o'z taassurotingizga ishoning.") }
        ]
    },
    {
        id: "skin",
        title: T("Как чаще всего чувствует себя кожа лица?", "How does your facial skin usually feel?", "Yuz teringiz odatda qanday bo'ladi?"),
        hint: T("Если есть раздражение, выбирай наиболее частое состояние и не ставь себе диагноз.", "Choose the most common pattern; this is not a diagnosis.", "Ko'p uchraydigan holatni tanlang; bu tashxis emas."),
        options: [
            { value: "oily", label: T("Жирная или комбинированная", "Oily or combination", "Yog'li yoki aralash"), desc: T("Блеск чаще появляется в Т-зоне.", "Shine is more noticeable in the T-zone.", "Yog'lanish ko'proq T-zonada kuzatiladi."), tip: T("Мягкое очищение и лёгкий увлажняющий крем помогают поддерживать барьер. Не нужно «сушить» кожу частым скрабированием; при стойком акне или болезненности обратись к дерматологу.", "Gentle cleansing and a light moisturizer support the barrier. Avoid trying to 'dry out' skin with frequent scrubs; see a dermatologist for persistent or painful acne.", "Yumshoq tozalash va yengil namlantiruvchi teri to'sig'ini qo'llab-quvvatlaydi. Tez-tez skrab bilan terini quritmang; davomli yoki og'riqli husnbuzarda dermatologga boring.") },
            { value: "dry", label: T("Сухая или склонная к стянутости", "Dry or prone to tightness", "Quruq yoki taranglikka moyil"), desc: T("После умывания может ощущаться сухость.", "May feel dry after washing.", "Yuvinishdan keyin quruqlik sezilishi mumkin."), tip: T("Попробуй мягкое очищение, чуть тёплую воду и крем с увлажняющими и барьерными компонентами, например липидами. Стойкое жжение или трещины требуют медицинской оценки.", "Try gentle cleansing, lukewarm water and a moisturizer with hydrating and barrier-supporting ingredients such as lipids. Persistent burning or cracks need medical assessment.", "Yumshoq tozalash, iliq suv va lipid kabi namlantiruvchi hamda to'siqni qo'llovchi kremni sinang. Davomli achishish yoki yoriqlarni shifokorga ko'rsating.") },
            { value: "balanced", label: T("Обычно комфортная", "Usually comfortable", "Odatda qulay"), desc: T("Нет постоянной стянутости или выраженного блеска.", "No persistent tightness or marked shine.", "Doimiy taranglik yoki kuchli yog'lanish yo'q."), tip: T("Поддерживай привычный мягкий уход и добавляй только то, что решает конкретную задачу. Ежедневный широкоспектральный SPF 30+ помогает защищать кожу от ультрафиолета.", "Keep a simple routine and add products only to address a specific need. Daily broad-spectrum SPF 30+ helps protect skin from UV.", "Oddiy parvarishni davom ettiring va faqat aniq ehtiyoj uchun vosita qo'shing. Har kungi keng spektrli SPF 30+ terini UV dan himoya qilishga yordam beradi.") }
        ]
    },
    {
        id: "time",
        title: T("Сколько времени утром готова уделять укладке и макияжу?", "How much time do you want to spend on hair and makeup?", "Ertalab soch va makiyajga qancha vaqt ajratasiz?"),
        hint: T("Подберём вариант под реальную жизнь, а не идеальное расписание.", "We'll tailor ideas to real life, not an ideal schedule.", "Ideal jadvalga emas, kundalik hayotingizga mos variant tanlaymiz."),
        options: [
            { value: "quick", label: T("5–10 минут", "5–10 minutes", "5–10 daqiqa"), desc: T("Нужны простые формы и быстрый уход.", "Simple shapes and quick steps work best.", "Oddiy shakl va tezkor qadamlar kerak."), tip: T("Выбирай стрижку, которая хорошо выглядит при естественном высыхании, и оставь короткий базовый ритуал. Расчёска, лёгкий уход и один любимый акцент — уже достаточно.", "Choose a cut that works with air-drying and keep a short routine. A brush, light care and one favourite accent can be enough.", "Tabiiy quriganda ham chiroyli turadigan kesim tanlang va qisqa parvarish qiling. Taroq, yengil vosita va bitta sevimli aksent kifoya.") },
            { value: "longer", label: T("20–30 минут", "20–30 minutes", "20–30 daqiqa"), desc: T("Есть время на более подробную укладку.", "You have time for a more detailed style.", "Batafsilroq turmak uchun vaqtingiz bor."), tip: T("Можно оставить время на брашинг, мягкие волны или более подробный макияж. Термозащита пригодится при горячей укладке; сложный ритуал не обязателен каждый день.", "You can make room for a blowout, soft waves or more detailed makeup. Use heat protection with hot tools; a long routine is never a daily requirement.", "Fen bilan turmak, yumshoq to'lqin yoki batafsil makiyajga vaqt ajratishingiz mumkin. Issiq uskunada termohimoya ishlating; murakkab parvarish har kuni shart emas.") }
        ]
    },
    {
        id: "goal",
        title: T("Какого настроения хочется от образа?", "What feeling would you like your look to have?", "Ko'rinishingiz qanday kayfiyat ulashishini xohlaysiz?"),
        hint: T("Можно выбирать по настроению — это не постоянное правило.", "Choose for today; it does not have to be a permanent rule.", "Bugungi kayfiyatga qarab tanlang — bu doimiy qoida emas."),
        options: [
            { value: "natural", label: T("Свежесть и естественность", "Fresh and natural", "Tabiiy va tetik"), desc: T("Лёгкие текстуры и мягкие акценты.", "Light textures and soft accents.", "Yengil tekstura va muloyim aksentlar."), tip: T("Оставь видимой естественную текстуру кожи и выбери один мягкий акцент — например, румяна, тушь или оттенок для губ. Образ можно менять каждый день.", "Let your natural skin texture show and choose one soft accent, such as blush, mascara or lip colour. You can change it day to day.", "Teri tabiiy teksturasini saqlab, bitta yumshoq aksent tanlang — masalan, rumyana, tush yoki lab bo'yog'i. Ko'rinishni har kuni o'zgartirish mumkin.") },
            { value: "defined", label: T("Выразительность и чёткий акцент", "Defined with a statement accent", "Ifodali va aniq aksent"), desc: T("Хочется подчеркнуть глаза, губы или силуэт.", "You'd like to highlight eyes, lips or shape.", "Ko'z, lab yoki yuz shaklini ta'kidlash istagi."), tip: T("Выбери один главный акцент — глаза или губы — и оставь остальной макияж спокойнее. Стойкость и комфорт важнее строгих правил сочетания.", "Choose one main focus, eyes or lips, and keep the rest more understated. Comfort matters more than strict matching rules.", "Ko'z yoki labdan bitta asosiy aksent tanlab, qolgan makiyajni sokinroq qiling. Qat'iy qoidalardan ko'ra qulaylik muhim.") }
        ]
    }
];

const faceLooks = {
    oval: {
        hair: T("Мягкие слои или длина, которая нравится тебе", "Soft layers or a length you enjoy", "Yumshoq qatlamlar yoki o'zingizga yoqqan uzunlik"),
        makeup: T("Румяна и один любимый акцент", "Blush and one favourite accent", "Rumyana va bitta sevimli aksent"),
        mistake: T("Не прячь черты лица под тяжёлой чёлкой только потому, что так велит правило.", "Do not hide your features under heavy bangs just because a rule says so.", "Qoidaga ko'ra deb, qiyofangizni og'ir cholka bilan yashirmang.")
    },
    round: {
        hair: T("Боковой пробор или пряди у лица", "A side part or face-framing strands", "Yon ajrim yoki yuz atrofidagi tolalar"),
        makeup: T("Мягкая растушёвка и акцент на глазах", "Soft blending and an eye accent", "Yumshoq yoyish va ko'zlarga aksent"),
        mistake: T("Не выбирай короткую форму или скульптор только ради «вытягивания» лица.", "Avoid choosing a short cut or contour just to 'slim' your face.", "Yuzni 'uzaytirish' uchungina qisqa kesim yoki kontur tanlamang.")
    },
    square: {
        hair: T("Мягкая текстура или слои у лица", "Soft texture or face-framing layers", "Yumshoq tekstura yoki yuz atrofidagi qatlamlar"),
        makeup: T("Плавные линии и комфортная растушёвка", "Soft lines and comfortable blending", "Yumshoq chiziqlar va qulay yoyish"),
        mistake: T("Не обязательно прятать линию челюсти: избегай только формы, которая тебе неудобна.", "You do not need to hide your jawline; only avoid shapes that feel uncomfortable to you.", "Jag' chizig'ini yashirish shart emas; faqat o'zingizga noqulay shakldan saqlaning.")
    },
    heart: {
        hair: T("Лёгкая чёлка или объём у плеч, если нравится", "A light fringe or shoulder-level volume, if you like it", "Yengil cholka yoki yelka atrofidagi hajm, yoqsa"),
        makeup: T("Мягкие оттенки и акцент на любимой зоне", "Soft shades and an accent where you like it", "Yumshoq tuslar va yoqtirgan joyga aksent"),
        mistake: T("Не добавляй объём сверху лишь для соблюдения схемы баланса лица.", "Do not add volume at the crown just to follow a face-balancing chart.", "Yuz muvozanati sxemasi uchun tepaga hajm qo'shish shart emas.")
    }
};

const shadePalettes = {
    cool: {
        good: [
            { color: "#d982a1", name: T("пыльная роза", "dusty rose", "chang pushti") },
            { color: "#a83262", name: T("ягодный", "berry", "rezavor") },
            { color: "#765287", name: T("сливовый", "plum", "olxo'ri") },
            { color: "#bd8194", name: T("холодный розовый", "cool pink", "sovuq pushti") },
            { color: "#967fae", name: T("мягкий лиловый", "soft lilac", "mayin binafsha") }
        ],
        avoid: [
            { color: "#e3a928", name: T("яркий горчичный", "bright mustard", "yorqin xantal") },
            { color: "#dc7435", name: T("оранжевый", "orange", "to'q sariq") },
            { color: "#c27b45", name: T("тёплый карамельный", "warm caramel", "iliq karamel") },
            { color: "#e88a42", name: T("медный", "copper", "misrang") }
        ]
    },
    warm: {
        good: [
            { color: "#e97862", name: T("коралловый", "coral", "marjon") },
            { color: "#e8a56a", name: T("абрикосовый", "apricot", "o'rik") },
            { color: "#a95d43", name: T("терракотовый", "terracotta", "terrakota") },
            { color: "#90934e", name: T("оливковый", "olive", "zaytun") },
            { color: "#d78579", name: T("тёплый розовый", "warm rose", "iliq pushti") }
        ],
        avoid: [
            { color: "#a8b8dc", name: T("ледяной голубой", "icy blue", "muzdek ko'k") },
            { color: "#a991c7", name: T("холодный сиреневый", "cool lavender", "sovuq lavanda") },
            { color: "#a65b83", name: T("холодная фуксия", "cool fuchsia", "sovuq fuksiya") },
            { color: "#b8c5d5", name: T("стальной серый", "steel grey", "po'latrang kulrang") }
        ]
    },
    neutral: {
        good: [
            { color: "#bb778c", name: T("приглушённая роза", "muted rose", "sokin pushti") },
            { color: "#8f6070", name: T("мягкий ягодный", "soft berry", "mayin rezavor") },
            { color: "#a98261", name: T("нейтральный мокко", "neutral mocha", "neytral mokko") },
            { color: "#758b77", name: T("мягкий шалфейный", "soft sage", "mayin mavj") },
            { color: "#9383a8", name: T("приглушённый лиловый", "muted lilac", "sokin binafsha") }
        ],
        avoid: [
            { color: "#f000a8", name: T("неоновая фуксия", "neon fuchsia", "neon fuksiya") },
            { color: "#aaff00", name: T("кислотный лайм", "acid lime", "yorqin laym") },
            { color: "#ff5b00", name: T("неоновый оранжевый", "neon orange", "neon to'q sariq") },
            { color: "#2457ff", name: T("электрический синий", "electric blue", "yorqin elektr ko'k") }
        ]
    }
};

const ingredientGuide = [
    {
        group: "seek",
        inci: "Glycerin",
        aliases: ["glycerin", "glycerine"],
        note: T("Увлажнитель; часто встречается в средствах для поддержания увлажнённости.", "A humectant commonly used to support skin hydration.", "Namlikni saqlashga yordam beruvchi namlantiruvchi modda.")
    },
    {
        group: "seek",
        inci: "Sodium Hyaluronate",
        aliases: ["sodium hyaluronate"],
        note: T("Форма гиалуроновой кислоты, используемая как увлажняющий компонент.", "A form of hyaluronic acid used as a moisturizing ingredient.", "Namlantiruvchi modda sifatida ishlatiladigan gialuron kislotasi shakli.")
    },
    {
        group: "seek",
        inci: "Panthenol",
        aliases: ["panthenol"],
        note: T("Провитамин B5; используется в формулах для увлажнения и ухода за кожей.", "Pro-vitamin B5, used in moisturizing and skin-conditioning formulas.", "B5 provitamini; namlantiruvchi va teri parvarishi formulalarida qo'llanadi.")
    },
    {
        group: "seek",
        inci: "Ceramides",
        aliases: ["ceramide", "ceramides"],
        note: T("Липиды, которые помогают поддерживать защитный барьер кожи.", "Lipids that help support the skin barrier.", "Teri himoya to'sig'ini qo'llab-quvvatlashga yordam beruvchi lipidlar.")
    },
    {
        group: "seek",
        inci: "Niacinamide",
        aliases: ["niacinamide"],
        note: T("Витамин B3; встречается в формулах для поддержки барьера и выравнивания тона, но индивидуальная реакция возможна.", "Vitamin B3, used to support the skin barrier and even-looking tone; individual reactions are possible.", "B3 vitamini; teri to'sig'i va rangini qo'llab-quvvatlashda ishlatiladi, ammo individual reaksiya bo'lishi mumkin.")
    },
    {
        group: "caution",
        inci: "Parfum / Fragrance",
        aliases: ["parfum", "fragrance"],
        note: T("Отдушка может раздражать чувствительную кожу. При реакции или известной чувствительности лучше выбрать средство без отдушки.", "Fragrance can irritate sensitive skin. If you react to it or know you are sensitive, consider fragrance-free products.", "Xushbo'y modda sezgir terini ta'sirlantirishi mumkin. Sezgirlik yoki reaksiya bo'lsa, xushbo'y moddasiz vositani tanlang.")
    },
    {
        group: "caution",
        inci: "Alcohol Denat.",
        aliases: ["alcohol denat", "denatured alcohol"],
        note: T("В некоторых формулах может усиливать сухость или раздражение; эффект зависит от концентрации и состава целиком.", "May increase dryness or irritation in some formulas; effects depend on concentration and the full formula.", "Ayrim formulalarda quruqlik yoki ta'sirlanishni kuchaytirishi mumkin; ta'siri konsentratsiya va butun tarkibga bog'liq.")
    },
    {
        group: "caution",
        inci: "Limonene",
        aliases: ["limonene"],
        note: T("Компонент отдушки; у части людей может вызвать чувствительность или раздражение.", "A fragrance component that can cause sensitivity or irritation in some people.", "Xushbo'y modda tarkibiy qismi; ayrimlarda sezgirlik yoki ta'sirlanish chaqirishi mumkin.")
    },
    {
        group: "caution",
        inci: "Linalool",
        aliases: ["linalool"],
        note: T("Компонент отдушки; при чувствительности к ароматизаторам стоит проверить переносимость.", "A fragrance component; consider your tolerance if you are sensitive to fragrances.", "Xushbo'y modda tarkibiy qismi; hidlarga sezgir bo'lsangiz, mos kelishini tekshiring.")
    },
    {
        group: "caution",
        inci: "Sodium Lauryl Sulfate",
        aliases: ["sodium lauryl sulfate", "sls"],
        note: T("Очищающий компонент; в смываемых средствах подходит многим, но у некоторых может вызывать сухость или раздражение.", "A cleansing ingredient that suits many in rinse-off products but may dry or irritate some people.", "Tozalovchi modda; yuvib tashlanadigan vositalarda ko'pchilikka mos, ammo ayrimlarda quruqlik yoki ta'sirlanish keltirishi mumkin.")
    }
];

const medical = {
    ru: {
        hairloss: {
            title: "Выпадение волос: цикл фолликула и частые причины",
            science: "Волосы проходят фазы роста, перехода и покоя; ежедневное выпадение части волос естественно. Усиленное диффузное выпадение иногда начинается спустя несколько недель или месяцев после болезни, сильного стресса, родов, резкого снижения веса или изменения лекарств. Возможны и другие причины, поэтому по одному признаку диагноз не поставить.",
            steps: ["Отмечай длительность и заметные изменения; по возможности сделай фотографии пробора при одинаковом освещении.", "Избегай тугих причёсок, агрессивного осветления и самолечения высокими дозами витаминов.", "Если выпадение продолжается или беспокоит, запишись к врачу: он решит, нужен ли осмотр и анализы."],
            flags: "Обратись очно при внезапных округлых проплешинах, боли, выраженном покраснении или рубцевании кожи головы, быстром прогрессировании либо сопутствующем плохом самочувствии."
        },
        scalp: {
            title: "Перхоть и зуд: кожный барьер, себум и микробиом",
            science: "Шелушение может быть связано с раздражением, сухостью или себорейным дерматитом; дрожжеподобные микроорганизмы Malassezia участвуют в некоторых случаях, но это не означает плохую гигиену. Частое применение масел или ароматизированных средств на раздражённой коже иногда усиливает симптомы.",
            steps: ["Мой кожу головы комфортной водой и смывай средства полностью; частота мытья может быть индивидуальной.", "На время зуда отложи новые ароматизированные продукты и не сдирай чешуйки.", "При стойких симптомах спроси врача или фармацевта о подходящем лечебном уходе; следуй инструкции."],
            flags: "Нужен врач при болезненности, мокнутии, гное, плотных корках, очаговом выпадении или если зуд и шелушение не проходят."
        },
        acne: {
            title: "Акне и чувствительность: фолликул и кожный барьер",
            science: "Акне связано с закупоркой волосяного фолликула, кожным салом, воспалением и участием Cutibacterium acnes; это не признак грязной кожи. Жёсткие скрабы и частая смена активных средств могут раздражать барьер и усиливать дискомфорт.",
            steps: ["Умывайся мягким средством, используй некомедогенный увлажняющий крем и не выдавливай высыпания.", "Вводи только одно новое средство за раз, сначала на небольшой участок; при жжении или отёке прекрати его использование.", "Если высыпания стойкие, обсуди доказательные варианты лечения с дерматологом; при беременности уточняй безопасность средств."],
            flags: "Запишись к дерматологу при болезненных узлах, рубцах, быстром ухудшении, сильном раздражении или если акне влияет на самочувствие."
        },
        spf: {
            title: "SPF и пигментация: роль ультрафиолета",
            science: "UVA и UVB по-разному воздействуют на кожу; ультрафиолет способствует фотоповреждению и может усиливать некоторые виды пигментации. SPF описывает защиту преимущественно от UVB, поэтому выбирай средство широкого спектра.",
            steps: ["Для открытых участков выбирай широкоспектральный SPF 30 или выше и наноси по инструкции.", "Обновляй защиту примерно каждые два часа на улице, а также после купания или интенсивного потоотделения; помогают одежда и тень.", "Новые или меняющиеся пигментные пятна не пытайся диагностировать по фото — покажи их врачу."],
            flags: "Нужен очный дерматолог, если пятно быстро меняет размер или цвет, имеет неровные края, кровит, зудит или отличается от остальных."
        },
        general: {
            title: "Общие ориентиры по коже и волосам",
            science: "Кожный барьер удерживает воду и защищает от внешних раздражителей; pH поверхности кожи обычно слабокислый, но средства не обязаны точно повторять конкретное число. Микробиом — часть экосистемы кожи, а не показатель чистоты.",
            steps: ["Выбирай мягкое очищение и увлажнение, вводи новые средства по одному.", "Не используй сильные пилинги, эфирные масла или добавки как универсальное лечение.", "Учитывай возраст и ответы теста только как контекст: они не заменяют осмотр и анализы."],
            flags: "При быстро нарастающих симптомах, сильной боли, инфекции, внезапных проплешинах или меняющемся новообразовании обратись к врачу."
        }
    },
    en: {
        hairloss: {
            title: "Hair shedding: the follicle cycle and common factors",
            science: "Hair moves through growth, transition and resting phases, so some daily shedding is normal. Increased diffuse shedding can follow illness, major stress, childbirth, rapid weight loss or medication changes by weeks or months. Other causes are possible; one symptom cannot establish a diagnosis.",
            steps: ["Note how long it has been happening and any changes; photos of the part under consistent lighting may help track it.", "Avoid tight styles, harsh bleaching and self-treating with high-dose supplements.", "If shedding persists or worries you, see a clinician who can decide whether an exam or tests are appropriate."],
            flags: "Seek in-person care for sudden round bald patches, pain, marked redness or scarring, rapid progression, or feeling unwell alongside the shedding."
        },
        scalp: {
            title: "Dandruff and itch: the barrier, sebum and skin microbiome",
            science: "Flaking can relate to irritation, dryness or seborrhoeic dermatitis. Yeasts such as Malassezia contribute in some cases; this is not a sign of poor hygiene. Oils or fragranced products on irritated skin may sometimes worsen symptoms.",
            steps: ["Wash with comfortable-temperature water and rinse products thoroughly; a suitable washing frequency varies.", "Pause new fragranced products while itchy and avoid picking at scale.", "For persistent symptoms, ask a clinician or pharmacist about an appropriate medicated scalp product and follow its label."],
            flags: "Get medical advice for pain, oozing, pus, thick crusts, patchy hair loss, or itch and flaking that do not improve."
        },
        acne: {
            title: "Acne and sensitivity: follicles and the skin barrier",
            science: "Acne involves blocked hair follicles, sebum, inflammation and Cutibacterium acnes; it is not caused by being dirty. Harsh scrubs and changing several active products at once can irritate the skin barrier.",
            steps: ["Use a gentle cleanser, a non-comedogenic moisturizer and avoid picking spots.", "Introduce one new product at a time on a small area; stop if burning or swelling develops.", "For persistent acne, discuss evidence-based options with a dermatologist; check product safety during pregnancy."],
            flags: "See a dermatologist for painful deep bumps, scarring, rapid worsening, severe irritation or distress related to acne."
        },
        spf: {
            title: "SPF and pigmentation: the role of ultraviolet light",
            science: "UVA and UVB affect skin differently; ultraviolet exposure contributes to photoageing and can worsen some pigmentation. SPF mainly describes UVB protection, so choose a broad-spectrum sunscreen.",
            steps: ["For exposed skin, choose broad-spectrum SPF 30 or higher and apply as directed.", "Reapply about every two hours outdoors and after swimming or heavy sweating; clothing and shade also help.", "Do not try to diagnose a new or changing spot from a photo — have a clinician assess it."],
            flags: "Arrange an in-person skin check if a spot changes quickly in size or colour, has uneven edges, bleeds, itches or looks unlike your other spots."
        },
        general: {
            title: "General skin and hair guidance",
            science: "The skin barrier helps retain water and protect against irritants. Skin surface pH is usually mildly acidic, but a product does not need to match one exact number. The microbiome is part of the skin ecosystem, not a measure of cleanliness.",
            steps: ["Choose gentle cleansing and moisturising; add new products one at a time.", "Avoid treating strong peels, essential oils or supplements as universal cures.", "Use your age and quiz answers as context only; they cannot replace an exam or tests."],
            flags: "Seek medical advice for rapidly worsening symptoms, severe pain, signs of infection, sudden bald patches or a changing skin growth."
        }
    },
    uz: {
        hairloss: {
            title: "Soch to'kilishi: follikula sikli va keng tarqalgan omillar",
            science: "Soch o'sish, o'tish va tinim bosqichlaridan o'tadi, shu sababli har kuni ma'lum miqdorda to'kilishi tabiiy. Kuchli tarqoq to'kilish kasallik, jiddiy stress, tug'ruq, tez ozish yoki dori o'zgarishidan haftalar yoki oylar o'tib paydo bo'lishi mumkin. Boshqa sabablar ham bor; bitta belgiga qarab tashxis qo'yib bo'lmaydi.",
            steps: ["Qachondan beri davom etayotganini va o'zgarishlarni yozib boring; ajrimni bir xil yorug'likda suratga olish kuzatishga yordam beradi.", "Sochni tarang bog'lash, agressiv oqartirish va yuqori dozali vitaminlarni o'zboshimchalik bilan ichishdan saqlaning.", "To'kilish davom etsa yoki xavotir bersa, shifokorga boring; u ko'rik yoki tahlil zarurligini hal qiladi."],
            flags: "To'satdan dumaloq kal joylar, og'riq, kuchli qizarish yoki chandiqlanish, tez yomonlashish yoxud umumiy holsizlik bo'lsa, shifokorga yuzma-yuz murojaat qiling."
        },
        scalp: {
            title: "Qazg'oq va qichishish: teri to'sig'i, yog' va mikrobiom",
            science: "Qipiqlanish ta'sirlanish, quruqlik yoki seboreyali dermatit bilan bog'liq bo'lishi mumkin. Malassezia kabi achitqisimon mikroorganizmlar ayrim holatlarda qatnashadi; bu gigiyena yomonligini anglatmaydi. Ta'sirlangan teriga moy yoki hidli vositalar surtish ba'zan alomatlarni kuchaytiradi.",
            steps: ["Bosh terisini qulay haroratdagi suvda yuving va vositalarni yaxshilab chaying; yuvish tezligi har kimda turlicha.", "Qichishish paytida yangi hidli vositalarni to'xtatib turing va qipiqlarni yulmang.", "Alomatlar davom etsa, shifokor yoki farmatsevt bilan mos davolovchi vositani muhokama qilib, yo'riqnomaga amal qiling."],
            flags: "Og'riq, suyuqlik yoki yiring, qalin qobiq, ayrim joylarda soch to'kilishi yoki o'tmaydigan qichishishda shifokorga boring."
        },
        acne: {
            title: "Husnbuzar va sezgirlik: follikula va teri to'sig'i",
            science: "Husnbuzar tuk follikulasining berkilishi, teri yog'i, yallig'lanish va Cutibacterium acnes bilan bog'liq; bu teri kirligidan emas. Qattiq skrab va bir necha faol vositani birdan almashtirish teri to'sig'ini ta'sirlantirishi mumkin.",
            steps: ["Yumshoq tozalagich, komedogen bo'lmagan namlantiruvchi ishlating va toshmalarni siqmang.", "Yangi vositani bittadan, avval kichik joyda sinang; achishish yoki shish paydo bo'lsa, ishlatishni to'xtating.", "Husnbuzar davom etsa, dermatolog bilan isbotlangan davolash usullarini muhokama qiling; homiladorlikda vositalar xavfsizligini so'rang."],
            flags: "Og'riqli chuqur tugunlar, chandiqlar, tez yomonlashish, kuchli ta'sirlanish yoki ruhiy bezovtalik bo'lsa, dermatologga boring."
        },
        spf: {
            title: "SPF va pigmentatsiya: ultrabinafsha nurlarning ta'siri",
            science: "UVA va UVB teriga turlicha ta'sir qiladi; ultrabinafsha nurlar fotod zararga olib kelishi va ayrim pigment dog'larini kuchaytirishi mumkin. SPF asosan UVB himoyasini ifodalaydi, shuning uchun keng spektrli vositani tanlang.",
            steps: ["Ochiq teri uchun keng spektrli SPF 30 yoki undan yuqorisini tanlab, yo'riqnomaga muvofiq surting.", "Tashqarida taxminan har ikki soatda, cho'milgandan yoki qattiq terlagandan so'ng yangilang; kiyim va soya ham yordam beradi.", "Yangi yoki o'zgarayotgan dog'ni suratga qarab aniqlashga urinmang — shifokorga ko'rsating."],
            flags: "Dog' tez kattalashsa yoki rangi o'zgarsa, chetlari notekis bo'lsa, qonasa, qichishsa yoki boshqalardan farq qilsa, dermatologga yuzma-yuz boring."
        },
        general: {
            title: "Teri va soch bo'yicha umumiy ma'lumot",
            science: "Teri to'sig'i namlikni saqlash va tashqi ta'sirlardan himoyalashga yordam beradi. Teri yuzasi pH odatda biroz kislotali, ammo vosita aynan bitta raqamga mos bo'lishi shart emas. Mikrobiom teri ekotizimining bir qismi, tozalik ko'rsatkichi emas.",
            steps: ["Yumshoq tozalash va namlantirishni tanlang; yangi vositalarni bittadan kiriting.", "Kuchli pilinglar, efir moylari yoki qo'shimchalarni universal davo sifatida ishlatmang.", "Yosh va test javoblarini faqat kontekst sifatida ko'ring; ular ko'rik va tahlillar o'rnini bosa olmaydi."],
            flags: "Alomatlar tez kuchaysa, qattiq og'riq, infeksiya belgilari, to'satdan kal joylar yoki o'zgarayotgan teri o'simtasi bo'lsa, shifokorga murojaat qiling."
        }
    }
};

const keywords = {
    hairloss: {
        ru: ["выпад", "волосы вып", "реде", "лыс", "залыс", "алопец"],
        en: ["hair loss", "hair fall", "shedding", "bald", "thinning hair", "alopecia"],
        uz: ["soch to'kil", "soch to‘kil", "sochim to'kil", "soch siyrak", "kal bo"]
    },
    scalp: {
        ru: ["перхот", "зуд", "чеш", "шелуш", "кожа головы", "псориаз"],
        en: ["dandruff", "itch", "flak", "scalp", "seborrh"],
        uz: ["qazg'oq", "qazg‘oq", "qichish", "qipiqlan", "bosh teri"]
    },
    acne: {
        ru: ["акне", "прыщ", "угр", "чувствитель", "раздраж", "покраснен"],
        en: ["acne", "pimple", "sensitive", "irritat", "rash", "redness"],
        uz: ["husnbuzar", "akne", "sezgir", "ta'sirlan", "toshma", "qizar"]
    },
    spf: {
        ru: ["spf", "спф", "солнц", "пигмент", "пятн", "мелан", "загар"],
        en: ["spf", "sun", "pigment", "dark spot", "melasma", "sunscreen"],
        uz: ["spf", "quyosh", "pigment", "dog'", "dog‘", "melazma"]
    }
};

const icons = {
    face: '<svg viewBox="0 0 88 88" width="82" height="82" fill="none" aria-hidden="true"><circle cx="44" cy="44" r="38" fill="#fff0f7"/><path d="M44 8C22 8 14 24 14 45c0 19 12 31 30 35 18-4 30-16 30-35C74 24 66 8 44 8Z" fill="#fff" stroke="#a6265c" stroke-width="2.4"/><path d="M17 43C14 29 24 13 44 13s30 16 27 30c-7-8-14-16-27-16S24 35 17 43Z" fill="#f3a2c1" stroke="#a6265c" stroke-width="2"/><circle cx="35" cy="47" r="2.5" fill="#a6265c"/><circle cx="53" cy="47" r="2.5" fill="#a6265c"/><path d="M35 59q9 8 18 0" stroke="#a6265c" stroke-width="2.5" stroke-linecap="round"/></svg>',
    quiz: '<svg viewBox="0 0 88 88" width="70" height="70" fill="none" aria-hidden="true"><rect x="18" y="12" width="52" height="64" rx="11" fill="#fff" stroke="#a6265c" stroke-width="2.5"/><path d="m29 34 4 4 7-8m-11 20 4 4 7-8m-11 20 4 4 7-8M47 34h12M47 50h12M47 66h12" stroke="#a6265c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    spark: '<svg viewBox="0 0 88 88" width="70" height="70" fill="none" aria-hidden="true"><path d="m44 10 7 22 22 7-22 7-7 22-7-22-22-7 22-7 7-22Z" fill="#fcebf2" stroke="#a6265c" stroke-width="2.5" stroke-linejoin="round"/><circle cx="68" cy="20" r="4" fill="#e59ab9"/><circle cx="20" cy="68" r="3" fill="#a6265c"/></svg>'
};

let language = (() => {
    try {
        const saved = localStorage.getItem("beautyguide-language");
        return ["ru", "en", "uz"].includes(saved) ? saved : "ru";
    } catch (error) {
        console.warn("Language preference could not be read.", error);
        return "ru";
    }
})();
let introStep = 0;
let currentStep = 0;
let screen = "intro";
let answers = {};
let buildIndex = 0;
let buildTimer = null;
let qaHistory = [];
let ingredientQuery = "";

const $ = id => document.getElementById(id);
const answerOption = id => {
    const question = questions.find(item => item.id === id);
    return question && question.options.find(option => option.value === answers[id]);
};
const text = value => value[language];
const format = (template, values) => template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] || "");

function setLanguage(nextLanguage) {
    if (!ui[nextLanguage]) return;
    language = nextLanguage;
    try {
        localStorage.setItem("beautyguide-language", language);
    } catch (error) {
        console.warn("Language preference could not be saved.", error);
    }
    document.documentElement.lang = language;
    document.title = `BeautyGuide — ${language === "ru" ? "Твоя формула красоты и анти-ошибок" : language === "en" ? "Your beauty formula" : "Go'zallik formulangiz"}`;
    document.querySelectorAll(".language-btn").forEach(button => {
        const active = button.dataset.lang === language;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });
    renderStaticText();
    if (screen === "intro") renderIntro();
    if (screen === "quiz") renderQuestion();
    if (screen === "build") renderBuildMessage();
    if (screen === "result") renderResults();
}

function renderStaticText() {
    const t = ui[language];
    $("brand-kicker").textContent = t.kicker;
    $("page-title").textContent = t.pageTitle;
    $("header-description").textContent = t.header;
    document.querySelector(".language-switch").setAttribute("aria-label", t.language);
    document.querySelector(".intro-dots").setAttribute("aria-label", t.introDots);
    $("skip-intro-btn").textContent = t.skip;
    $("prev-intro-btn").textContent = t.back;
    $("back-to-intro-btn").textContent = t.quizBack;
    $("quiz-note").textContent = t.quizNote;
    $("prev-btn").textContent = t.previous;
    $("build-label").textContent = t.buildLabel;
    $("build-title").textContent = t.buildTitle;
    $("match-label").textContent = t.match;
    $("passport-heading").textContent = t.passportHeading;
    $("passport-subtitle").textContent = t.passportSubtitle;
    $("palette-heading").textContent = t.paletteHeading;
    $("palette-subtitle").textContent = t.paletteSubtitle;
    $("palette-good-heading").textContent = t.paletteGood;
    $("palette-avoid-heading").textContent = t.paletteAvoid;
    $("ingredient-heading").textContent = t.ingredientHeading;
    $("ingredient-subtitle").textContent = t.ingredientSubtitle;
    $("ingredient-label").textContent = t.ingredientLabel;
    $("ingredient-input").placeholder = t.ingredientPlaceholder;
    $("ingredient-help").textContent = t.ingredientHelp;
    $("ingredient-submit").textContent = t.ingredientSubmit;
    $("formula-heading").textContent = t.formulaHeading;
    $("formula-subtitle").textContent = t.formulaSubtitle;
    $("traffic-heading").textContent = t.trafficHeading;
    $("traffic-subtitle").textContent = t.trafficSubtitle;
    $("master-label").textContent = t.masterLabel;
    $("master-heading").textContent = t.masterHeading;
    $("details-heading").textContent = t.detailsHeading;
    $("details-subtitle").textContent = t.detailsSubtitle;
    $("qa-heading").textContent = t.qaHeading;
    $("qa-subtitle").textContent = t.qaSubtitle;
    $("disclaimer-title").textContent = t.disclaimerTitle;
    $("disclaimer-text").textContent = t.disclaimer;
    $("qa-label").textContent = t.qaLabel;
    $("qa-input").placeholder = t.qaPlaceholder;
    $("qa-submit").textContent = t.ask;
    $("restart-btn").textContent = t.restart;
    document.querySelector("#formula-switch").setAttribute("aria-label", t.formulaHeading);
    document.querySelector('[data-formula="mistake"]').textContent = t.mistakeTab;
    document.querySelector('[data-formula="formula"]').textContent = t.formulaTab;
    $("copy-label").textContent = t.copy;
    renderChips();
}

function renderChips() {
    $("qa-chips").innerHTML = "";
    ["hairloss", "scalp", "acne", "spf"].forEach((topic, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "qa-chip";
        button.textContent = ui[language].chips[index];
        button.addEventListener("click", () => showMedicalAnswer(topic, button.textContent, index));
        $("qa-chips").appendChild(button);
    });
}

function renderIntro() {
    const item = intros[introStep];
    $("intro-illustration").innerHTML = icons[item.icon];
    $("intro-tag").textContent = text(item.tag);
    $("intro-title").textContent = text(item.title);
    $("intro-text").textContent = text(item.text);
    $("intro-highlight").textContent = text(item.highlight);
    $("intro-section").classList.toggle("brand-first-slide", introStep === 0);
    document.querySelectorAll(".intro-dot").forEach((dot, index) => dot.classList.toggle("active", index === introStep));
    $("prev-intro-btn").classList.toggle("hidden", introStep === 0);
    $("next-intro-btn").textContent = introStep === intros.length - 1 ? ui[language].start : ui[language].next;
}

function openScreen(name) {
    screen = name;
    ["intro", "quiz", "build", "result"].forEach(section => {
        $(`${section}-section`).classList.toggle("hidden", section !== name);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function beginQuiz() {
    openScreen("quiz");
    renderQuestion();
}

function renderQuestion() {
    const question = questions[currentStep];
    const total = questions.length;
    const percent = Math.round(((currentStep + 1) / total) * 100);
    $("step-label").textContent = `${ui[language].question} ${currentStep + 1} ${ui[language].of} ${total}`;
    $("progress-percent").textContent = `${percent}%`;
    $("progress-fill").style.width = `${percent}%`;
    $("progress-bar").setAttribute("aria-valuenow", String(percent));
    $("question-title").textContent = `${currentStep + 1}. ${text(question.title)}`;
    $("question-hint").textContent = text(question.hint);
    $("options-list").innerHTML = "";
    question.options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `option-btn${option.svg ? " with-illustration" : ""}${answers[question.id] === option.value ? " selected" : ""}`;
        button.setAttribute("aria-pressed", String(answers[question.id] === option.value));
        button.innerHTML = `${option.svg ? `<span class="face-svg-box">${option.svg}</span>` : ""}<span class="option-content"><span class="option-title">${text(option.label)}</span><span class="option-desc">${text(option.desc)}</span></span>`;
        button.addEventListener("click", () => {
            answers[question.id] = option.value;
            renderQuestion();
        });
        $("options-list").appendChild(button);
    });
    $("prev-btn").disabled = currentStep === 0;
    $("next-btn").disabled = !answers[question.id];
    $("next-btn").textContent = currentStep === total - 1 ? ui[language].review : ui[language].next;
}

function buildMessage() {
    $("build-message").textContent = ui[language].build[buildIndex];
}

function startBuilding() {
    openScreen("build");
    buildIndex = 0;
    renderBuildMessage();
    let index = 0;
    buildTimer = window.setInterval(() => {
        index++;
        if (index >= ui[language].build.length) {
            window.clearInterval(buildTimer);
            buildTimer = null;
            openScreen("result");
            renderResults();
            return;
        }
        buildIndex = index;
        renderBuildMessage();
    }, 850);
}

function renderBuildMessage() {
    buildMessage();
}

function answerLabel(id) {
    const option = answerOption(id);
    return option ? text(option.label) : "";
}

function ageAdvice() {
    const option = answerOption("age");
    return option ? text(option.tip) : ui[language].ageNote;
}

function describeFace(key) {
    return faceLooks[answers.face] || faceLooks.oval;
}

function percentageMatch() {
    let score = 91;
    if (answers.time === "quick" && answers.goal === "natural") score += 4;
    if (answers.skin === "dry" && answers.age === "40plus") score += 2;
    if (answers.porosity === "porous" && answers.texture !== "straight") score += 1;
    return Math.min(score, 98);
}

function visualMarkup() {
    const face = answers.face || "oval";
    const looks = describeFace(face);
    const hairPath = {
        oval: "M22 84C18 51 24 18 50 18s32 33 28 66M31 82C30 58 34 34 50 31s20 27 19 51",
        round: "M23 86 27 33c3-16 15-20 27-16 13 4 17 19 19 69M44 20 31 56",
        square: "M24 84C19 72 28 61 22 48c-4-13 6-29 28-29s32 16 28 29c-6 13 3 24-2 36",
        heart: "M32 22c-8 21-16 44-12 62h60c4-18-4-41-12-62M50 24 29 45m21-21 21 21"
    }[face];
    return `<div class="visual-card"><svg viewBox="0 0 100 100" width="76" height="76" fill="none" aria-hidden="true"><path d="${hairPath}" stroke="#a6265c" stroke-width="3" stroke-linecap="round"/><ellipse cx="50" cy="53" rx="16" ry="22" fill="#fcebf2" stroke="#992556" stroke-width="1.5"/></svg><span>${ui[language].hairVisual}</span><strong>${text(looks.hair)}</strong></div><div class="visual-card"><svg viewBox="0 0 100 100" width="76" height="76" fill="none" aria-hidden="true"><ellipse cx="50" cy="50" rx="23" ry="32" fill="#fff6f9" stroke="#a6265c" stroke-width="2"/><circle cx="37" cy="54" r="5" fill="#ef8dad" opacity=".72"/><circle cx="63" cy="54" r="5" fill="#ef8dad" opacity=".72"/><path d="M43 68q7 5 14 0" stroke="#a6265c" stroke-width="2.5" stroke-linecap="round"/><path d="M30 43q7-6 14 0m12 0q7-6 14 0" stroke="#743047" stroke-width="2"/></svg><span>${ui[language].makeupVisual}</span><strong>${text(looks.makeup)}</strong></div>`;
}

function renderProfilePassport() {
    const t = ui[language];
    const tags = [
        [t.faceLabel, answerLabel("face")],
        [t.ageLabel, answerLabel("age")],
        [t.skinLabel, answerLabel("skin")],
        [t.undertoneLabel, answerLabel("undertone")]
    ];
    $("profile-tags").replaceChildren(...tags.map(([label, value]) => {
        const tag = document.createElement("span");
        tag.className = "profile-tag";
        const heading = document.createElement("strong");
        heading.textContent = label;
        const detail = document.createElement("span");
        detail.textContent = value;
        tag.append(heading, detail);
        return tag;
    }));
}

function renderSwatches(targetId, shades) {
    const container = $(targetId);
    container.replaceChildren(...shades.map(shade => {
        const item = document.createElement("span");
        item.className = "shade-swatch-item";
        const circle = document.createElement("span");
        circle.className = "shade-swatch";
        circle.style.backgroundColor = shade.color;
        circle.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.textContent = text(shade.name);
        item.append(circle, label);
        return item;
    }));
}

function renderPalette() {
    const palette = shadePalettes[answers.undertone] || shadePalettes.neutral;
    renderSwatches("palette-good", palette.good);
    renderSwatches("palette-avoid", palette.avoid);
}

function renderIngredientResults() {
    const container = $("ingredient-results");
    container.replaceChildren();
    if (!ingredientQuery) return;

    const normalized = ` ${ingredientQuery.toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
    const matches = ingredientGuide.filter(item => item.aliases.some(alias => {
        const normalizedAlias = ` ${alias.toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
        return normalized.includes(normalizedAlias);
    }));
    if (!matches.length) {
        const empty = document.createElement("p");
        empty.className = "ingredient-empty";
        empty.textContent = ui[language].ingredientNoMatches;
        container.appendChild(empty);
        return;
    }

    const note = document.createElement("p");
    note.className = "ingredient-note";
    note.textContent = ui[language].ingredientMatchNote;
    container.appendChild(note);
    ["seek", "caution"].forEach(group => {
        const entries = matches.filter(item => item.group === group);
        if (!entries.length) return;
        const section = document.createElement("section");
        section.className = `ingredient-result-group ${group}`;
        const heading = document.createElement("h4");
        heading.textContent = ui[language][group === "seek" ? "ingredientSeek" : "ingredientCaution"];
        const list = document.createElement("ul");
        entries.forEach(item => {
            const row = document.createElement("li");
            const name = document.createElement("strong");
            name.textContent = item.inci;
            const description = document.createElement("span");
            description.textContent = text(item.note);
            row.append(name, description);
            list.appendChild(row);
        });
        section.append(heading, list);
        container.appendChild(section);
    });
}

function makeMasterNote() {
    const noActive = language === "ru" ? "если нет противопоказаний" : language === "en" ? "if suitable for you" : "sizga mos bo'lsa";
    if (language === "ru") return `${answerLabel("age")}. ${text(describeFace(answers.face).hair)}. Длина: ${answerLabel("length").toLowerCase()}, структура: ${answerLabel("texture").toLowerCase()}, густота: ${answerLabel("density").toLowerCase()}. Кожа лица: ${answerLabel("skin").toLowerCase()}; кожа головы: ${answerLabel("scalp").toLowerCase()}. Утренний ритм: ${answerLabel("time")}. Уход: ${ageAdvice()} SPF 30+ ${noActive}.`;
    if (language === "en") return `${answerLabel("age")}. ${text(describeFace(answers.face).hair)}. Hair: ${answerLabel("length").toLowerCase()}, ${answerLabel("texture").toLowerCase()}, ${answerLabel("density").toLowerCase()}. Skin: ${answerLabel("skin").toLowerCase()}; scalp: ${answerLabel("scalp").toLowerCase()}. Routine: ${answerLabel("time")}. Care: ${ageAdvice()} Broad-spectrum SPF 30+ ${noActive}.`;
    return `${answerLabel("age")}. ${text(describeFace(answers.face).hair)}. Soch: ${answerLabel("length").toLowerCase()}, ${answerLabel("texture").toLowerCase()}, ${answerLabel("density").toLowerCase()}. Teri: ${answerLabel("skin").toLowerCase()}; bosh terisi: ${answerLabel("scalp").toLowerCase()}. Ertalabki odat: ${answerLabel("time")}. Parvarish: ${ageAdvice()} Keng spektrli SPF 30+ ${noActive}.`;
}

function renderFormula(type) {
    const t = ui[language];
    const look = describeFace(answers.face);
    const content = type === "mistake"
        ? text(look.mistake)
        : `${text(look.hair)}. ${text(look.makeup)}. ${ageAdvice()}`;
    $("formula-panel").textContent = content;
    document.querySelectorAll(".formula-tab").forEach(button => {
        const active = button.dataset.formula === type;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });
}

function renderTraffic() {
    const t = ui[language];
    const face = describeFace(answers.face);
    const good = `${text(face.hair)}. ${text(face.makeup)}.`;
    const mood = answers.time === "quick"
        ? T("Сложную укладку оставь для дней, когда есть время и желание.", "Save involved styling for days when you have the time and energy.", "Murakkab turmakni vaqt va xohish bo'lgan kunga qoldiring.")
        : T("Простой уход и естественная текстура тоже подходят твоему ритму.", "A simple routine and natural texture still fit your routine.", "Oddiy parvarish va tabiiy tekstura ham kundalik ritmingizga mos.")
    const ageCaution = answerOption("age");
    $("traffic-light").innerHTML = [
        ["green", t.yes, good],
        ["yellow", t.mood, text(mood)],
        ["red", t.avoid, `${text(face.mistake)} ${text(ageCaution.tip)}`]
    ].map(([color, title, description]) => `<article class="traffic-card ${color}"><span class="traffic-title"><i></i>${title}</span><p>${description}</p></article>`).join("");
}

function renderDetails() {
    const t = ui[language];
    $("detailed-breakdown").innerHTML = questions.map((question, index) => {
        const choice = answerOption(question.id);
        let explanation = choice ? text(choice.tip) : "";
        if (question.id === "skin") explanation = `${explanation} ${ageAdvice()}`;
        if (question.id === "age") explanation = `${explanation} ${ui[language].ageNote}`;
        return `<article class="detail-item"><div class="detail-num">${index + 1}</div><div class="detail-body"><h4>${text(question.title)}</h4><div class="detail-choice">${t.yourAnswer} ${choice ? text(choice.label) : ""}</div><p>${explanation}</p></div></article>`;
    }).join("");
}

function renderResults() {
    const t = ui[language];
    const face = describeFace(answers.face);
    $("match-percent").textContent = `${percentageMatch()}%`;
    $("result-title").textContent = t.resultTitle;
    $("result-summary").textContent = `${t.summary} ${format(t.profileContext, { age: answerLabel("age"), skin: answerLabel("skin"), scalp: answerLabel("scalp") })}`;
    renderProfilePassport();
    renderPalette();
    $("visual-preview").innerHTML = visualMarkup();
    renderFormula(document.querySelector(".formula-tab.active")?.dataset.formula || "mistake");
    renderTraffic();
    $("master-note").textContent = makeMasterNote();
    $("detailed-breakdown").setAttribute("aria-label", t.detailsHeading);
    renderDetails();
    renderIngredientResults();
    renderChips();
    if (qaHistory.length) renderQaHistory();
}

function detectTopic(query) {
    const normalized = query.toLocaleLowerCase().replace(/[’ʻ`]/g, "'");
    for (const topic of Object.keys(keywords)) {
        for (const locale of Object.keys(keywords[topic])) {
            if (keywords[topic][locale].some(word => normalized.includes(word))) return topic;
        }
    }
    return "general";
}

function medicalAnswer(topic) {
    const entry = medical[language][topic] || medical[language].general;
    const t = ui[language];
    const profileContext = format(t.profileContext, {
        age: answerLabel("age"),
        skin: answerLabel("skin"),
        scalp: answerLabel("scalp")
    });
    return `<article class="qa-answer"><h4>${entry.title}</h4><p class="qa-context">${profileContext}</p><p>${entry.science}</p><h5>${t.safeSteps}</h5><ul>${entry.steps.map(step => `<li>${step}</li>`).join("")}</ul><h5>${t.redFlags}</h5><p>${entry.flags}</p></article>`;
}

function showMedicalAnswer(topic, query, chipIndex = null) {
    qaHistory.push({ topic, query, chipIndex });
    renderQaHistory();
    $("qa-input").value = "";
    $("qa-response").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderQaHistory() {
    const response = $("qa-response");
    response.innerHTML = "";
    qaHistory.forEach(item => {
        const prompt = document.createElement("div");
        const promptText = document.createElement("strong");
        prompt.className = "qa-question";
        promptText.textContent = item.chipIndex === null ? item.query : ui[language].chips[item.chipIndex];
        prompt.appendChild(promptText);
        response.appendChild(prompt);
        response.insertAdjacentHTML("beforeend", medicalAnswer(item.topic));
    });
}

function copyText(textToCopy) {
    const fallback = () => {
        const field = document.createElement("textarea");
        field.value = textToCopy;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        return copied;
    };
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy).then(() => setCopyLabel(true)).catch(error => {
            console.warn("Clipboard API failed; using the browser fallback.", error);
            setCopyLabel(fallback());
        });
    } else {
        setCopyLabel(fallback());
    }
}

function setCopyLabel(success) {
    $("copy-label").textContent = success ? ui[language].copied : ui[language].copyFailed;
    window.setTimeout(() => { $("copy-label").textContent = ui[language].copy; }, 2200);
}

document.querySelectorAll(".language-btn").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
$("next-intro-btn").addEventListener("click", () => {
    if (introStep < intros.length - 1) {
        introStep++;
        renderIntro();
    } else {
        beginQuiz();
    }
});
$("prev-intro-btn").addEventListener("click", () => {
    if (introStep > 0) {
        introStep--;
        renderIntro();
    }
});
$("skip-intro-btn").addEventListener("click", beginQuiz);
$("back-to-intro-btn").addEventListener("click", () => {
    openScreen("intro");
    renderIntro();
});
$("prev-btn").addEventListener("click", () => {
    if (currentStep > 0) {
        currentStep--;
        renderQuestion();
    }
});
$("next-btn").addEventListener("click", () => {
    if (!answers[questions[currentStep].id]) return;
    if (currentStep < questions.length - 1) {
        currentStep++;
        renderQuestion();
    } else {
        startBuilding();
    }
});
document.querySelectorAll(".formula-tab").forEach(button => button.addEventListener("click", () => renderFormula(button.dataset.formula)));
$("copy-master-btn").addEventListener("click", () => copyText($("master-note").textContent));
$("qa-form").addEventListener("submit", event => {
    event.preventDefault();
    const query = $("qa-input").value.trim();
    if (!query) {
        $("qa-input").focus();
        return;
    }
    showMedicalAnswer(detectTopic(query), query);
});
$("ingredient-form").addEventListener("submit", event => {
    event.preventDefault();
    ingredientQuery = $("ingredient-input").value.trim();
    if (!ingredientQuery) {
        $("ingredient-input").focus();
        return;
    }
    renderIngredientResults();
});
$("restart-btn").addEventListener("click", () => {
    if (buildTimer) window.clearInterval(buildTimer);
    buildTimer = null;
    introStep = 0;
    currentStep = 0;
    answers = {};
    qaHistory = [];
    ingredientQuery = "";
    $("ingredient-input").value = "";
    $("ingredient-results").replaceChildren();
    $("qa-response").innerHTML = "";
    $("qa-input").value = "";
    openScreen("intro");
    renderIntro();
});

renderStaticText();
renderIntro();
