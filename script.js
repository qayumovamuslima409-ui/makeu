
const introSteps = [
    {
        tag: "Шаг 1 из 3 · Познакомимся",
        title: "BeautyGuide — твой уютный стиль-гид",
        text: "Мы создали место, где советы о красоте становятся понятными и личными. Без фото, судейства и сложных правил — только бережные подсказки, которые помогают перестать сомневаться у зеркала.",
        highlight: "Открой свой образ: узнаем черты лица, характер волос и ритм утренних сборов.",
        svg: `
            <svg viewBox="0 0 88 88" width="82" height="82" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="44" cy="44" r="38" fill="#fff0f7"/>
                <path d="M44 8C22 8 14 24 14 45C14 64 26 76 44 80C62 76 74 64 74 45C74 24 66 8 44 8Z" fill="#fff" stroke="#9f2d64" stroke-width="2.4"/>
                <path d="M17 43C14 29 24 13 44 13C64 13 74 29 71 43C64 35 57 27 44 27C31 27 24 35 17 43Z" fill="#f3a2c1" stroke="#9f2d64" stroke-width="2"/>
                <circle cx="35" cy="47" r="2.5" fill="#9f2d64"/>
                <circle cx="53" cy="47" r="2.5" fill="#9f2d64"/>
                <path d="M35 59Q44 67 53 59" stroke="#9f2d64" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M10 18L14 24M78 18L74 24M8 51H14M74 51H80" stroke="#f4b83f" stroke-width="2.5" stroke-linecap="round"/>
            </svg>`
    },
    {
        tag: "Шаг 2 из 3 · Как всё устроено",
        title: "11 спокойных вопросов о тебе и твоём ритме",
        text: "Мы смотрим не на один параметр в отрыве, а на картину целиком: форму лица, длину, густоту и пористость волос, состояние кожи головы и лица, цветотип, время на утренние сборы и желаемое настроение.",
        highlight: "Каждый вопрос снабжён подсказкой, а на первом шаге тебя ждут наглядные схемы контуров лица.",
        svg: `
            <svg viewBox="0 0 88 88" width="64" height="64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="18" width="48" height="52" rx="10" fill="#ffffff" stroke="#b8326a" stroke-width="2.2"/>
                <circle cx="31" cy="33" r="3.5" fill="#b8326a"/>
                <line x1="40" y1="33" x2="58" y2="33" stroke="#b8326a" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="31" cy="45" r="3.5" fill="#e59ab9"/>
                <line x1="40" y1="45" x2="55" y2="45" stroke="#992556" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="31" cy="57" r="3.5" fill="#e59ab9"/>
                <line x1="40" y1="57" x2="52" y2="57" stroke="#992556" stroke-width="2.5" stroke-linecap="round"/>
            </svg>`
    },
    {
        tag: "Шаг 3 из 3 · Что тебя ждёт в финале",
        title: "Примеры образов и подробный разбор по деталям",
        text: "В конце ты увидишь схемы силуэта и акцентов, живые примеры того, как рекомендации выглядят на практике, а также пошаговый разбор каждого пункта — чтобы было понятно, почему выбран именно такой вариант.",
        highlight: "В любой момент можно вернуться назад, поменять ответ или пройти тест заново для другого настроения.",
        svg: `
            <svg viewBox="0 0 88 88" width="64" height="64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 18L49 34L65 39L49 44L44 60L39 44L23 39L39 34L44 18Z" fill="#fcebf2" stroke="#b8326a" stroke-width="2.2" stroke-linejoin="round"/>
                <circle cx="65" cy="22" r="4" fill="#e59ab9"/>
                <circle cx="24" cy="64" r="3" fill="#b8326a"/>
            </svg>`
    }
];

const faceIllustrations = {
    oval: `
        <svg viewBox="0 0 80 100" width="48" height="60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="40" cy="50" rx="24" ry="36" stroke="#b8326a" stroke-width="2.4" fill="#fcebf2"/>
            <line x1="40" y1="14" x2="40" y2="86" stroke="#992556" stroke-width="1" stroke-dasharray="3 3"/>
            <line x1="16" y1="50" x2="64" y2="50" stroke="#992556" stroke-width="1" stroke-dasharray="3 3"/>
        </svg>`,
    round: `
        <svg viewBox="0 0 80 100" width="48" height="60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="50" r="30" stroke="#b8326a" stroke-width="2.4" fill="#fcebf2"/>
            <line x1="40" y1="20" x2="40" y2="80" stroke="#992556" stroke-width="1" stroke-dasharray="3 3"/>
            <line x1="10" y1="50" x2="70" y2="50" stroke="#992556" stroke-width="1" stroke-dasharray="3 3"/>
        </svg>`,
    square: `
        <svg viewBox="0 0 80 100" width="48" height="60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="18" width="48" height="64" rx="12" stroke="#b8326a" stroke-width="2.4" fill="#fcebf2"/>
            <line x1="16" y1="36" x2="64" y2="36" stroke="#992556" stroke-width="1" stroke-dasharray="3 3"/>
            <line x1="16" y1="68" x2="64" y2="68" stroke="#992556" stroke-width="1" stroke-dasharray="3 3"/>
        </svg>`,
    heart: `
        <svg viewBox="0 0 80 100" width="48" height="60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 86C24 72 14 54 14 38C14 24 26 16 40 24C54 16 66 24 66 38C66 54 56 72 40 86Z" stroke="#b8326a" stroke-width="2.4" fill="#fcebf2"/>
            <line x1="16" y1="38" x2="64" y2="38" stroke="#992556" stroke-width="1" stroke-dasharray="3 3"/>
        </svg>`
};

const resultVisuals = {
    oval: {
        hairSvg: `
            <svg viewBox="0 0 100 100" width="74" height="74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 85C20 55 24 20 50 20C76 20 80 55 78 85" stroke="#b8326a" stroke-width="3" stroke-linecap="round"/>
                <path d="M30 85C29 60 32 32 50 32C68 32 71 60 70 85" stroke="#e59ab9" stroke-width="2" stroke-dasharray="4 3"/>
                <ellipse cx="50" cy="52" rx="15" ry="22" fill="#fcebf2" stroke="#992556" stroke-width="1.5"/>
            </svg>`,
        hairCaption: "Каскад / мягкие слои",
        makeupSvg: `
            <svg viewBox="0 0 100 100" width="74" height="74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="50" rx="22" ry="32" fill="#fff6f9" stroke="#b8326a" stroke-width="2"/>
                <circle cx="37" cy="54" r="5" fill="#f48fb1" opacity="0.7"/>
                <circle cx="63" cy="54" r="5" fill="#f48fb1" opacity="0.7"/>
                <path d="M43 68Q50 72 57 68" stroke="#b8326a" stroke-width="2.5" stroke-linecap="round"/>
            </svg>`,
        makeupCaption: "Румяна на яблочки щёк"
    },
    round: {
        hairSvg: `
            <svg viewBox="0 0 100 100" width="74" height="74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 88L28 32C30 20 44 16 58 20C70 24 74 42 76 88" stroke="#b8326a" stroke-width="3" stroke-linecap="round"/>
                <path d="M46 20L32 56" stroke="#e59ab9" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="50" cy="52" r="18" fill="#fcebf2" stroke="#992556" stroke-width="1.5"/>
            </svg>`,
        hairCaption: "Удлинённый боб + косой пробор",
        makeupSvg: `
            <svg viewBox="0 0 100 100" width="74" height="74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="26" fill="#fff6f9" stroke="#b8326a" stroke-width="2"/>
                <path d="M28 46L39 60" stroke="#992556" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
                <path d="M72 46L61 60" stroke="#992556" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
                <circle cx="50" cy="32" r="4" fill="#f9d66b"/>
            </svg>`,
        makeupCaption: "Диагональный скульптор"
    },
    square: {
        hairSvg: `
            <svg viewBox="0 0 100 100" width="74" height="74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 84C18 72 28 62 22 48C18 36 28 20 50 20C72 20 82 36 78 48C72 62 82 72 76 84" stroke="#b8326a" stroke-width="3" stroke-linecap="round"/>
                <rect x="33" y="34" width="34" height="40" rx="8" fill="#fcebf2" stroke="#992556" stroke-width="1.5"/>
            </svg>`,
        hairCaption: "Воздушные волны у скул",
        makeupSvg: `
            <svg viewBox="0 0 100 100" width="74" height="74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="28" y="22" width="44" height="56" rx="10" fill="#fff6f9" stroke="#b8326a" stroke-width="2"/>
                <path d="M28 64Q32 76 42 78" stroke="#992556" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
                <path d="M72 64Q68 76 58 78" stroke="#992556" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
                <circle cx="50" cy="70" r="3.5" fill="#f9d66b"/>
            </svg>`,
        makeupCaption: "Смягчение углов челюсти"
    },
    heart: {
        hairSvg: `
            <svg viewBox="0 0 100 100" width="74" height="74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 24C24 44 16 66 20 84H80C84 66 76 44 68 24" stroke="#b8326a" stroke-width="3" stroke-linecap="round"/>
                <path d="M50 22C42 34 34 40 28 44M50 22C58 34 66 40 72 44" stroke="#e59ab9" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M50 74C38 64 32 50 32 38C32 28 40 24 50 29C60 24 68 28 68 38C68 50 62 64 50 74Z" fill="#fcebf2" stroke="#992556" stroke-width="1.5"/>
            </svg>`,
        hairCaption: "Чёлка-шторка + объём снизу",
        makeupSvg: `
            <svg viewBox="0 0 100 100" width="74" height="74" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 82C34 68 24 50 24 34C24 20 36 14 50 22C64 14 76 20 76 34C76 50 66 68 50 82Z" fill="#fff6f9" stroke="#b8326a" stroke-width="2"/>
                <path d="M27 28L33 40" stroke="#992556" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
                <path d="M73 28L67 40" stroke="#992556" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
                <path d="M42 62Q50 67 58 62" stroke="#c8376d" stroke-width="3.5" stroke-linecap="round"/>
            </svg>`,
        makeupCaption: "Акцент на губы + мягкий лоб"
    }
};

const questions = [
    {
        id: "faceShape",
        title: "1. Какая форма больше похожа на твоё лицо?",
        hint: "Убери волосы назад и сравни свой контур со схемами ниже.",
        options: [
            {
                value: "oval",
                label: "Овальное",
                desc: "Лицо слегка вытянуто, лоб чуть шире челюсти, линия подбородка плавная.",
                svg: faceIllustrations.oval
            },
            {
                value: "round",
                label: "Круглое",
                desc: "Длина и ширина лица почти одинаковые, мягкие щёки и округлый подбородок.",
                svg: faceIllustrations.round
            },
            {
                value: "square",
                label: "Квадратное или прямоугольное",
                desc: "Выраженные углы нижней челюсти, ширина лба и скул примерно на одном уровне.",
                svg: faceIllustrations.square
            },
            {
                value: "heart",
                label: "Сердцевидное (треугольное)",
                desc: "Широкий лоб и высокие скулы, которые заметно сужаются к аккуратному подбородку.",
                svg: faceIllustrations.heart
            }
        ]
    },
    {
        id: "hairLength",
        title: "2. Какая у тебя сейчас длина волос?",
        hint: "Поможет подобрать правильную форму среза и пропорции стрижки.",
        options: [
            {
                value: "short",
                label: "Короткие (выше подбородка / боб / пикси)",
                desc: "Открытая шея, акцент на овал лица и скулы."
            },
            {
                value: "medium",
                label: "Средние (до плеч или ключиц)",
                desc: "Универсальная длина, которую легко укладывать по-разному."
            },
            {
                value: "long",
                label: "Длинные (ниже лопаток)",
                desc: "Требуют правильного обрамления у лица, чтобы не утяжелять образ."
            }
        ]
    },
    {
        id: "hairTexture",
        title: "3. Какая у тебя структура волос от природы?",
        hint: "Оцени волосы, когда они высыхают естественным путём без фена и утюжка.",
        options: [
            {
                value: "straight",
                label: "Прямые",
                desc: "Волосы лежат ровно, практически не образуют завитков."
            },
            {
                value: "wavy",
                label: "Волнистые",
                desc: "Образуют мягкую S-образную волну или слегка завиваются на кончиках."
            },
            {
                value: "curly",
                label: "Кудрявые",
                desc: "Выраженные упругие завитки или спирали от корней или середины длины."
            }
        ]
    },
    {
        id: "hairDensity",
        title: "4. Насколько густые и плотные у тебя волосы?",
        hint: "От этого зависит, нужна ли филировка или лучше ровный плотный срез.",
        options: [
            {
                value: "thin",
                label: "Тонкие и негустые",
                desc: "Лёгкие волосы, которым важен визуальный объём и плотность кончиков."
            },
            {
                value: "medium",
                label: "Средней густоты",
                desc: "Сбалансированная плотность, подходят почти любые техники стрижки."
            },
            {
                value: "thick",
                label: "Густые и тяжёлые",
                desc: "Много волос, требуют грамотной градуировки для лёгкости формы."
            }
        ]
    },
    {
        id: "hairPorosity",
        title: "5. Как волосы ведут себя при влажности и укладке?",
        hint: "Определяет пористость и подсказывает, какие средства уберут пушистость.",
        options: [
            {
                value: "smooth",
                label: "Гладкие и послушные",
                desc: "Блестят, редко пушатся, но иногда не хватает объёма у корней."
            },
            {
                value: "porous",
                label: "Пушистые и пористые",
                desc: "Быстро реагируют на влажность на улице, требуют увлажнения и разглаживания."
            },
            {
                value: "fine",
                label: "Мягкие и быстро теряют форму",
                desc: "Быстро распрямляются после укладки, требуют лёгкого стайлинга без утяжеления."
            }
        ]
    },
    {
        id: "scalpType",
        title: "6. Как быстро пачкаются корни волос?",
        hint: "Поможет правильно подобрать базовый уход и очищение.",
        options: [
            {
                value: "oily",
                label: "Жирные у корней, сухие на кончиках",
                desc: "Приходится мыть голову каждые 1–2 дня, а кончики требуют питания."
            },
            {
                value: "dry",
                label: "Склонные к сухости по всей длине",
                desc: "Кожа головы комфортная, но волосам не хватает мягкости и блеска."
            },
            {
                value: "normal",
                label: "Нормальные",
                desc: "Свежесть сохраняется 2–3 дня без особого дискомфорта."
            }
        ]
    },
    {
        id: "hairColor",
        title: "7. Какой у тебя оттенок волос?",
        hint: "Влияет на контрастность внешности и оттенки макияжа.",
        options: [
            {
                value: "blonde",
                label: "Светлый (блонд, светло-русый)",
                desc: "Мягкий, нежный переход между оттенком кожи и волос."
            },
            {
                value: "brunette",
                label: "Тёмный (шатен, брюнет, тёмно-русый)",
                desc: "Высокий контраст внешности и выразительные черты."
            },
            {
                value: "warm",
                label: "Рыжий, каштановый или тёплый золотистый",
                desc: "Тёплый отлив, который красиво раскрывается в золотистых и персиковых гаммах."
            }
        ]
    },
    {
        id: "skinUndertone",
        title: "8. Какой у тебя подтон кожи?",
        hint: "Посмотри на вены на запястье при дневном свете или вспомни, какие украшения тебе идут больше.",
        options: [
            {
                value: "cool",
                label: "Холодный (розоватый / фарфоровый)",
                desc: "Вены выглядят синеватыми, лучше смотрится серебро и холодные оттенки помады."
            },
            {
                value: "warm",
                label: "Тёплый (персиковый / золотистый / оливковый)",
                desc: "Вены зеленоватые, кожа красиво загорает, идеально подходит золото."
            },
            {
                value: "neutral",
                label: "Нейтральный",
                desc: "Подходят и золотые, и серебряные украшения, кожа легко подстраивается под оттенки."
            }
        ]
    },
    {
        id: "skinType",
        title: "9. Какой у тебя тип кожи лица?",
        hint: "Нужно, чтобы подобрать правильные текстуры тона, румян и скульптора.",
        options: [
            {
                value: "oily",
                label: "Жирная или комбинированная",
                desc: "Появляется блеск в Т-зоне (лоб, нос, подбородок) в течение дня."
            },
            {
                value: "dry",
                label: "Сухая или обезвоженная",
                desc: "Бывает ощущение стянутости или шелушения, хочется больше сияния."
            },
            {
                value: "normal",
                label: "Нормальная",
                desc: "Ровный рельеф без сильного жирного блеска и сухости."
            }
        ]
    },
    {
        id: "morningTime",
        title: "10. Сколько времени утром ты готова тратить на укладку и макияж?",
        hint: "Мы предложим только те варианты, которые реально впишутся в твой ритм.",
        options: [
            {
                value: "fast",
                label: "5–10 минут («помыла, высушила и пошла»)",
                desc: "Нужна умная стрижка, которая держит форму сама, и экспресс-макияж."
            },
            {
                value: "medium",
                label: "20–30 минут (люблю укладку и акценты)",
                desc: "Готова использовать брашинг, стайлер и делать полноценный макияж."
            }
        ]
    },
    {
        id: "goal",
        title: "11. Какой эффект тебе хочется получить больше всего?",
        hint: "Финальный штрих для расстановки главных акцентов.",
        options: [
            {
                value: "natural",
                label: "Лёгкость, свежесть и естественность",
                desc: "Подчеркнуть природные данные без перегруза косметикой."
            },
            {
                value: "elegance",
                label: "Выразительность, чёткость и яркий акцент",
                desc: "Выделить глаза, скулы или губы и сделать образ максимально эффектным."
            }
        ]
    }
];

const faceAdvice = {
    oval: {
        name: "Овальное лицо",
        haircut: "Овалу подходят почти любые формы: многослойный каскад, стрижка «бабочка», удлинённое каре или мягкие пряди, обрамляющие скулы.",
        makeup: "Достаточно лёгкого скульптора под скулу и румян на яблочки щёк. Можно смело делать акцент и на стрелки, и на яркие губы.",
        avoid: "Слишком густых и тяжёлых прямых чёлок до бровей — они закрывают лоб и скрывают гармоничные пропорции.",
        exampleHair: "Например, мягкий каскад с лёгкими прядями у скул: волосы свободно лежат, а естественные пропорции лица остаются на виду.",
        exampleMakeup: "Например, лёгкий тон, капля румян на щёках и акцент на губах или мягкая растушёвка у ресниц без перегруза."
    },
    round: {
        name: "Круглое лицо",
        haircut: "Идеально работают стрижки, вытягивающие силуэт: удлинённый боб ниже подбородка, косой пробор, асимметрия или удлинённая чёлка-шторка.",
        makeup: "Наноси скульптор по диагонали от середины уха к уголкам губ и слегка затемняй виски. Брови делай с мягким приподнятым изломом.",
        avoid: "Короткого каре ровно до мочки уха и густых ровных чёлок — они визуально расширяют щёки.",
        exampleHair: "Например, удлинённый боб чуть ниже подбородка с косым пробором: вертикальные линии мягко вытягивают силуэт.",
        exampleMakeup: "Например, мягкая тень скульптора от виска к центру щеки и приподнятая, но естественная форма бровей."
    },
    square: {
        name: "Квадратное лицо",
        haircut: "Мягкие градуированные слои, воздушный каскад, рваные кончики и лёгкие волны у лица сгладят углы нижней челюсти и добавят нежности.",
        makeup: "Смягчай геометрию: растушёвывай румяна круговыми движениями, добавляй хайлайтер на центр лба и подбородка, выбирай мягкую растушёвку глаз вместо жёстких углов.",
        avoid: "Ровного геометричного среза волос ровно по линии челюсти и прямого пробора с идеально вытянутыми волосами.",
        exampleHair: "Например, нежные волны у лица и мягкие слои по длине: контур становится более плавным и женственным.",
        exampleMakeup: "Например, круговая растушёвка румян, лёгкое сияние на центре подбородка и мягкие тени вместо резких графичных линий."
    },
    heart: {
        name: "Сердцевидное лицо",
        haircut: "Сбалансируют пропорции удлинённое каре, каскад с объёмом на уровне шеи и плеч, а также лёгкая воздушная чёлка-шторка.",
        makeup: "Переноси акцент на нижнюю треть лица: выдели губы сатиновым блеском или помадой, а скульптор нанеси по бокам лба и на кончик подбородка.",
        avoid: "Сильного начёса на макушке при коротких висках — это делает верхнюю часть лица визуально тяжелее.",
        exampleHair: "Например, воздушная чёлка-шторка и плавный объём на уровне плеч: верх и низ лица выглядят уравновешенно.",
        exampleMakeup: "Например, сатиновый блеск или оттенок на губах и лёгкое затемнение по бокам лба без лишнего объёма на макушке."
    }
};

const lengthAdvice = {
    short: "На короткой длине важно следить за объёмом на макушке и плавной линией у висков, чтобы стрижка выглядела свежо.",
    medium: "Средняя длина до ключиц — идеальная база: добавь лёгкие слои у лица, чтобы волосы красиво двигались при ходьбе.",
    long: "На длинных волосах обязательно сделай «лесенку» от подбородка или скул — так длина не будет тянуть черты лица вниз."
};

const densityAdvice = {
    thin: "Для тонких волос лучше выбирать ровный, плотный срез без агрессивной филировки — так кончики будут выглядеть густыми.",
    medium: "Средняя густота позволяет экспериментировать как с ровным срезом, так и с лёгкой градуировкой.",
    thick: "Густым волосам необходима внутренняя градуировка и снятие лишнего веса на концах, чтобы укладка лежала воздушно."
};

const hairCareAdvice = {
    straight: {
        smooth: "Используй лёгкие спреи для прикорневого объёма и сухой шампунь для текстуры. Избегай тяжёлых масел по длине.",
        porous: "Добавь несмываемый крем-флюид и термозащиту с кератином перед сушкой феном строго по росту волос сверху вниз.",
        fine: "Выбирай муссы для объёма без силиконов и суши корни, опустив голову вниз."
    },
    wavy: {
        smooth: "Подчеркни естественную волну солевым или текстурирующим спреем — получится модная пляжная укладка за 5 минут.",
        porous: "Твой секрет — глубокое увлажнение: маски с гиалуроновой кислотой и несмываемый ливин уберут пушистость и соберут волну.",
        fine: "Используй лёгкую пенку для вьющихся волос и насадку-диффузор на низкой температуре."
    },
    curly: {
        smooth: "Попробуй «кудрявый метод»: мягкий бессульфатный шампунь, кондиционер с распутыванием пальцами и гель средней фиксации.",
        porous: "Наноси увлажняющий ливин и гель на очень мокрые волосы жамкающими движениями, а суши только с диффузором.",
        fine: "Замени плотные масла на лёгкое молочко для кудрей и пенку — так завитки останутся упругими и не потеряют объём."
    }
};

const scalpAdvice = {
    oily: "Для корней используй пилинг кожи головы раз в 10 дней, а питательные маски наноси только от середины длины до кончиков.",
    dry: "Выбирай мягкие увлажняющие шампуни и обязательно закрывай мытьё кондиционером или маской с липидами.",
    normal: "Достаточно базового увлажняющего шампуня и термозащиты перед каждой сушкой феном."
};

const colorMakeupAdvice = {
    blonde: "Вместо угольно-чёрной туши и подводки попробуй тёмно-коричневую или графитовую — взгляд станет глубже и мягче.",
    brunette: "Твою контрастность идеально подчеркнут чёткие стрелки, выразительные брови и насыщенные оттенки на губах.",
    warm: "Тебе особенно идут бронзовые, оливковые, терракотовые и тёплые золотистые оттенки в макияже глаз."
};

const undertoneAdvice = {
    cool: "В палитре выбирай холодные розовые, ягодные, сливовые и тауповые оттенки румян и помад.",
    warm: "Твою кожу идеально освежат персиковые, коралловые, тёплые бежевые и карамельные тона.",
    neutral: "Тебе повезло: гармонично смотрятся как холодные ягодные, так и тёплые персиковые оттенки."
};

const skinTextureAdvice = {
    oily: "Для стойкости макияжа используй лёгкий матирующий тон, фиксируй Т-зону прозрачной пудрой и выбирай сухие румяна.",
    dry: "Отдавай предпочтение увлажняющим BB/CC-кремам, кремовым румянам и скульпторам — они дадут эффект живой, сияющей кожи.",
    normal: "Можешь смело сочетать кремовый тон с лёгкой пудрой в центре лица для естественного сатинового финиша."
};

// Состояние заставки и теста
let currentIntroStep = 0;
let currentStep = 0;
const answers = {};

// Элементы заставки
const introSection = document.getElementById("intro-section");
const introDots = document.querySelectorAll(".intro-dot");
const introIllustration = document.getElementById("intro-illustration");
const introTag = document.getElementById("intro-tag");
const introTitle = document.getElementById("intro-title");
const introText = document.getElementById("intro-text");
const introHighlight = document.getElementById("intro-highlight");
const skipIntroBtn = document.getElementById("skip-intro-btn");
const prevIntroBtn = document.getElementById("prev-intro-btn");
const nextIntroBtn = document.getElementById("next-intro-btn");
const backToIntroBtn = document.getElementById("back-to-intro-btn");

// Элементы теста и результата
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const stepLabel = document.getElementById("step-label");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const questionTitle = document.getElementById("question-title");
const questionHint = document.getElementById("question-hint");
const optionsList = document.getElementById("options-list");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

function renderIntroStep() {
    const item = introSteps[currentIntroStep];
    introIllustration.innerHTML = item.svg;
    introTag.textContent = item.tag;
    if (currentIntroStep === 0) {
        introTitle.innerHTML = '<span class="brand-title-accent">BeautyGuide</span><br>твой уютный стиль-гид';
    } else {
        introTitle.textContent = item.title;
    }
    introText.textContent = item.text;
    introHighlight.textContent = item.highlight;
    introSection.classList.toggle("brand-first-slide", currentIntroStep === 0);

    introDots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIntroStep);
    });

    prevIntroBtn.classList.toggle("hidden", currentIntroStep === 0);
    nextIntroBtn.textContent = currentIntroStep === introSteps.length - 1
        ? "Начать разбор →"
        : "Далее →";
}

function openQuiz() {
    introSection.classList.add("hidden");
    resultSection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    renderQuestion();
}

function openIntro() {
    quizSection.classList.add("hidden");
    resultSection.classList.add("hidden");
    introSection.classList.remove("hidden");
    renderIntroStep();
}

function getOptionLabel(questionId, value) {
    const q = questions.find(item => item.id === questionId);
    const opt = q ? q.options.find(o => o.value === value) : null;
    return opt ? opt.label : "";
}

function renderQuestion() {
    const q = questions[currentStep];
    const total = questions.length;
    const percent = Math.round(((currentStep + 1) / total) * 100);

    stepLabel.textContent = `Вопрос ${currentStep + 1} из ${total}`;
    progressPercent.textContent = `${percent}%`;
    progressFill.style.width = `${percent}%`;

    questionTitle.textContent = q.title;
    questionHint.textContent = q.hint;

    optionsList.innerHTML = "";
    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        if (opt.svg) {
            btn.classList.add("with-illustration");
        }
        if (answers[q.id] === opt.value) {
            btn.classList.add("selected");
        }

        if (opt.svg) {
            btn.innerHTML = `
                <div class="face-svg-box">${opt.svg}</div>
                <div class="option-content">
                    <span class="option-title">${opt.label}</span>
                    <span class="option-desc">${opt.desc}</span>
                </div>
            `;
        } else {
            btn.innerHTML = `
                <span class="option-title">${opt.label}</span>
                <span class="option-desc">${opt.desc}</span>
            `;
        }

        btn.addEventListener("click", () => {
            answers[q.id] = opt.value;
            renderQuestion();
        });

        optionsList.appendChild(btn);
    });

    prevBtn.disabled = currentStep === 0;
    nextBtn.disabled = !answers[q.id];
    nextBtn.textContent = currentStep === total - 1 ? "Посмотреть разбор ✨" : "Далее →";
}

function showResult() {
    const face = faceAdvice[answers.faceShape];
    const visual = resultVisuals[answers.faceShape];
    const lenTip = lengthAdvice[answers.hairLength];
    const denTip = densityAdvice[answers.hairDensity];
    const care = hairCareAdvice[answers.hairTexture][answers.hairPorosity];
    const scalpTip = scalpAdvice[answers.scalpType];
    const colorTip = colorMakeupAdvice[answers.hairColor];
    const toneTip = undertoneAdvice[answers.skinUndertone];
    const skinTip = skinTextureAdvice[answers.skinType];

    const timeTip = answers.morningTime === "fast"
        ? "Поскольку утром у тебя 5–10 минут, лучше выбирать стрижку, которая сама ложится после сушки феном без брашинга, а в макияже опереться на 3 быстрых штриха: консилер, гель для бровей и тинт для губ и щёк."
        : "Раз у тебя есть 20–30 минут утром, ты можешь спокойно укладывать чёлку-шторку или мягкие волны и уделять время аккуратным акцентам в макияже.";

    const exampleRoutine = answers.morningTime === "fast"
        ? `Например, утром за 7 минут: высушить корни, нанести каплю несмываемого средства, выровнять тон кожи и добавить капельку оттенка на губы и щёки.`
        : `Например, утром за 25 минут: уложить пряди у лица на брашинг или стайлер, подчеркнуть брови и сделать мягкий акцент на глазах или губах.`;

    const goalTip = answers.goal === "natural"
        ? "Главный ориентир — живая, мягкая естественность без ощущения тяжёлого слоя косметики."
        : "Главный ориентир — выразительные акценты, чёткий силуэт и аккуратный, собранный образ.";

    document.getElementById("result-title").textContent = `${face.name} — твой персональный гид`;
    document.getElementById("result-summary").textContent = `Мы собрали разбор по всем 11 ответам: от геометрии лица и ухода за волосами до оттенков макияжа и утреннего ритма. ${goalTip}`;

    const previewContainer = document.getElementById("visual-preview");
    previewContainer.innerHTML = `
        <div class="visual-card">
            ${visual.hairSvg}
            <span>${visual.hairCaption}</span>
        </div>
        <div class="visual-card">
            ${visual.makeupSvg}
            <span>${visual.makeupCaption}</span>
        </div>
    `;

    const examplesGrid = document.getElementById("examples-grid");
    examplesGrid.innerHTML = `
        <div class="example-card">
            <span class="example-badge">Пример 1 · Стрижка</span>
            <h4>Силуэт и пропорции</h4>
            <p>${face.exampleHair}</p>
        </div>
        <div class="example-card">
            <span class="example-badge">Пример 2 · Макияж</span>
            <h4>Акценты на лице</h4>
            <p>${face.exampleMakeup}</p>
        </div>
        <div class="example-card">
            <span class="example-badge">Пример 3 · Утро</span>
            <h4>Сценарий сборов</h4>
            <p>${exampleRoutine}</p>
        </div>
    `;

    const breakdownItems = [
        {
            title: "Форма лица и баланс черт",
            choice: `Выбрано: ${getOptionLabel("faceShape", answers.faceShape)}`,
            text: `${face.haircut} В макияже: ${face.makeup}`,
            caution: false
        },
        {
            title: "Длина и плотность стрижки",
            choice: `Длина: ${getOptionLabel("hairLength", answers.hairLength)} · Густота: ${getOptionLabel("hairDensity", answers.hairDensity)}`,
            text: `${lenTip} ${denTip}`,
            caution: false
        },
        {
            title: "Текстура, пористость и уход за волосами",
            choice: `Текстура: ${getOptionLabel("hairTexture", answers.hairTexture)} · Поведение: ${getOptionLabel("hairPorosity", answers.hairPorosity)}`,
            text: care,
            caution: false
        },
        {
            title: "Кожа головы и очищение",
            choice: `Выбрано: ${getOptionLabel("scalpType", answers.scalpType)}`,
            text: scalpTip,
            caution: false
        },
        {
            title: "Оттенок волос, подтон и тип кожи",
            choice: `Волосы: ${getOptionLabel("hairColor", answers.hairColor)} · Подтон: ${getOptionLabel("skinUndertone", answers.skinUndertone)} · Кожа: ${getOptionLabel("skinType", answers.skinType)}`,
            text: `${colorTip} ${toneTip} ${skinTip}`,
            caution: false
        },
        {
            title: "Утреннее время и настроение образа",
            choice: `Время: ${getOptionLabel("morningTime", answers.morningTime)} · Настроение: ${getOptionLabel("goal", answers.goal)}`,
            text: `${timeTip} ${goalTip}`,
            caution: false
        },
        {
            title: "Чего лучше избегать, чтобы не перегрузить образ",
            choice: `На основе формы: ${face.name}`,
            text: face.avoid,
            caution: true
        }
    ];

    const detailedList = document.getElementById("detailed-breakdown");
    detailedList.innerHTML = breakdownItems.map((item, index) => `
        <article class="detail-item ${item.caution ? "caution" : ""}">
            <div class="detail-num">${index + 1}</div>
            <div class="detail-body">
                <h4>${item.title}</h4>
                <div class="detail-choice">${item.choice}</div>
                <p>${item.text}</p>
            </div>
        </article>
    `).join("");

    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Обработчики заставки
nextIntroBtn.addEventListener("click", () => {
    if (currentIntroStep < introSteps.length - 1) {
        currentIntroStep++;
        renderIntroStep();
    } else {
        openQuiz();
    }
});

prevIntroBtn.addEventListener("click", () => {
    if (currentIntroStep > 0) {
        currentIntroStep--;
        renderIntroStep();
    }
});

skipIntroBtn.addEventListener("click", openQuiz);
backToIntroBtn.addEventListener("click", openIntro);

// Обработчики теста и перезапуска
prevBtn.addEventListener("click", () => {
    if (currentStep > 0) {
        currentStep--;
        renderQuestion();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentStep < questions.length - 1) {
        currentStep++;
        renderQuestion();
    } else {
        showResult();
    }
});

restartBtn.addEventListener("click", () => {
    currentStep = 0;
    currentIntroStep = 0;
    for (const key in answers) {
        delete answers[key];
    }
    resultSection.classList.add("hidden");
    openIntro();
});

renderIntroStep();
