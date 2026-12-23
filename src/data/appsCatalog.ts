import gamesShowcaseImg from '../assets/images/app_games_showcase_1797999690736.jpg';
import restaurantsShowcaseImg from '../assets/images/app_restaurants_showcase_1797999690963.jpg';
import accountingShowcaseImg from '../assets/images/app_accounting_showcase_1797999691261.jpg';
import servicesShowcaseImg from '../assets/images/app_services_showcase_1797999692611.jpg';
import healthShowcaseImg from '../assets/images/app_health_showcase_1797999691949.jpg';
import educationShowcaseImg from '../assets/images/app_education_showcase_1797999693630.jpg';
import { AppCategory, ShowcaseApp } from '../types';

export const APP_CATEGORIES: AppCategory[] = [
  {
    id: 'games',
    name: {
      ar: 'تطبيقات الألعاب',
      en: 'Games Apps',
      fr: 'Applications de jeux',
    },
    shortName: {
      ar: 'الألعاب',
      en: 'Games',
      fr: 'Jeux',
    },
    subtitle: {
      ar: 'ألعاب ترفيهية وتنافسية متعددة اللغات برسومات عصرية وتجربة لعب سريعة.',
      en: 'Competitive and casual multilingual games with crisp visuals and responsive controls.',
      fr: 'Jeux multilingues compétitifs et conviviaux aux graphismes soignés et fluides.',
    },
    accentHex: '#C2410C',
    surfaceTint: '#FFF7ED',
  },
  {
    id: 'restaurants',
    name: {
      ar: 'تطبيقات المطاعم والكافيهات',
      en: 'Restaurants & Cafes',
      fr: 'Restaurants et cafés',
    },
    shortName: {
      ar: 'المطاعم',
      en: 'Restaurants',
      fr: 'Restaurants',
    },
    subtitle: {
      ar: 'أنظمة متكاملة لإدارة الطلبات، الطاولات، قوائم الطعام الرقمية، وتجربة الضيوف.',
      en: 'Unified platforms for orders, floor tables, digital menus, and guest experiences.',
      fr: 'Solutions complètes pour les commandes, les tables, les menus numériques et l’accueil.',
    },
    accentHex: '#B45309',
    surfaceTint: '#FFFBEB',
  },
  {
    id: 'accounting',
    name: {
      ar: 'تطبيقات المحاسبة وإدارة الشركات',
      en: 'Accounting & Business',
      fr: 'Comptabilité et gestion',
    },
    shortName: {
      ar: 'المحاسبة والشركات',
      en: 'Business',
      fr: 'Gestion',
    },
    subtitle: {
      ar: 'حلول إدارية ومالية دقيقة للمنشآت لمتابعة القيود، الفواتير، الرواتب، والتقارير.',
      en: 'Financial and operational suites to track ledgers, invoices, teams, and reports.',
      fr: 'Outils financiers et administratifs pour suivre écritures, factures, équipes et rapports.',
    },
    accentHex: '#047857',
    surfaceTint: '#ECFDF5',
  },
  {
    id: 'services',
    name: {
      ar: 'تطبيقات الخدمات',
      en: 'Services Apps',
      fr: 'Applications de services',
    },
    shortName: {
      ar: 'الخدمات',
      en: 'Services',
      fr: 'Services',
    },
    subtitle: {
      ar: 'منصات ذكية لربط المستخدمين بمزودي الخدمات اليومية، الصيانة، والتوصيل الفوري.',
      en: 'Smart booking and dispatch apps for home maintenance, field teams, and delivery.',
      fr: 'Plateformes de réservation et de suivi pour la maintenance, le terrain et la livraison.',
    },
    accentHex: '#0F766E',
    surfaceTint: '#F0FDFA',
  },
  {
    id: 'health',
    name: {
      ar: 'تطبيقات الصحة واللياقة',
      en: 'Health & Fitness',
      fr: 'Santé et bien-être',
    },
    shortName: {
      ar: 'الصحة',
      en: 'Health',
      fr: 'Santé',
    },
    subtitle: {
      ar: 'تطبيقات عيادات، متابعة صحية، وحجوزات طبية تعزز جودة الرعاية اليومية.',
      en: 'Clinic scheduling, wellness tracking, and wearable sync designed for daily care.',
      fr: 'Prise de rendez-vous médicaux, suivi de santé et synchronisation connectée.',
    },
    accentHex: '#0369A1',
    surfaceTint: '#F0F9FF',
  },
  {
    id: 'education',
    name: {
      ar: 'تطبيقات الطلبة والمدارس',
      en: 'Students & Schools',
      fr: 'Étudiants et écoles',
    },
    shortName: {
      ar: 'الطلبة والمدارس',
      en: 'Education',
      fr: 'Éducation',
    },
    subtitle: {
      ar: 'منصات تعليمية وتنظيمية للطلاب، أولياء الأمور، وإدارة المدارس والحصص الدراسية.',
      en: 'Academic planners, school portals, and study tools connecting students and parents.',
      fr: 'Plateformes scolaires et outils d’étude reliant élèves, enseignants et parents.',
    },
    accentHex: '#4338CA',
    surfaceTint: '#EEF2FF',
  },
];

export const SHOWCASE_APPS: ShowcaseApp[] = [
  // 1. Games
  {
    id: 'sahara-rally',
    slug: 'sahara-rally',
    name: {
      ar: 'رالي الصحراء',
      en: 'Sahara Rally',
      fr: 'Rallye du Sahara',
    },
    secondaryName: 'Sahara Rally',
    category: 'games',
    tagline: {
      ar: 'لعبة سباقات وتحديات صحراوية ثلاثية الأبعاد متعددة اللغات',
      en: '3D desert racing and strategy challenges in multiple languages',
      fr: 'Course désertique 3D et défis stratégiques multilingues',
    },
    description: {
      ar: 'تجمع لعبة رالي الصحراء بين إثارة سباقات الكثبان الرملية والتخطيط الاستراتيجي لتطوير المركبات وبناء المعسكرات. يختبر اللاعبون مهاراتهم عبر مسارات متنوعة مع منافسات أسبوعية وتحديات جماعية بين الأصدقاء بواجهات متعددة اللغات.',
      en: 'Sahara Rally blends high-speed dune racing with strategic base upgrades and vehicle tuning. Players compete across varied canyon tracks in weekly tournaments and private group races with full multilingual support.',
      fr: 'Rallye du Sahara allie la vitesse des dunes à la stratégie d’amélioration des véhicules et des camps. Les joueurs s’affrontent sur des pistes variées lors de tournois hebdomadaires et de courses entre amis.',
    },
    features: {
      ar: [
        'أكثر من 24 مساراً صحراوياً وجبلياً بإضاءة ديناميكية وتضاريس واقعية',
        'ورشة كاملة لتطوير المركبات وتخصيص المحركات والتعليق والمظهر',
        'بطولات جماعية مباشرة ولوحة صدارة أسبوعية للاعبين',
        'واجهة متعددة اللغات بتحكم سلس يناسب الهواتف والأجهزة اللوحية',
      ],
      en: [
        '24+ canyon and desert tracks with dynamic lighting and terrain physics',
        'Full garage to upgrade engines, suspension, tires, and liveries',
        'Live multiplayer tournaments and weekly community leaderboards',
        'Multilingual interface with smooth controls on phones and tablets',
      ],
      fr: [
        'Plus de 24 circuits désertiques et rocheux avec éclairage dynamique',
        'Atelier complet pour améliorer moteurs, suspensions et apparence',
        'Tournois multijoueurs en direct et classements hebdomadaires',
        'Interface multilingue fluide sur smartphones et tablettes',
      ],
    },
    platforms: ['iOS', 'Android', 'iPadOS'],
    targetAudience: {
      ar: 'محبو ألعاب السباق والتحدي من مختلف الأعمار',
      en: 'Racing and strategy fans of all ages',
      fr: 'Passionnés de course et de stratégie de tout âge',
    },
    releaseYear: '2026',
    accentHex: '#C2410C',
    surfaceClass: 'bg-[#FFF7ED]',
    logoVariant: 'sahara-rally',
    primaryImage: gamesShowcaseImg,
    primaryImageAlt: {
      ar: 'عرض تطبيق لعبة رالي الصحراء على هاتفين ذكيين',
      en: 'Sahara Rally mobile game showcased on two smartphones',
      fr: 'Jeu mobile Rallye du Sahara présenté sur deux smartphones',
    },
    screens: [
      {
        id: 'sr-1',
        label: {
          ar: 'لقطة اللعب والعالم المفتوح',
          en: 'Gameplay & canyon map',
          fr: 'Jeu et carte du canyon',
        },
        caption: {
          ar: 'عرض متكامل لواجهة السباق ومسارات الوادي وورشة تجهيز المركبات على الهاتف.',
          en: 'Live race interface alongside the canyon map and vehicle workshop view.',
          fr: 'Interface de course en direct avec carte des pistes et atelier de véhicules.',
        },
        kind: 'photo',
        imageUrl: gamesShowcaseImg,
      },
      {
        id: 'sr-2',
        label: {
          ar: 'لوحة التحديات والمراكز',
          en: 'Leaderboard & challenges',
          fr: 'Classement et défis',
        },
        caption: {
          ar: 'شاشة ترتيب المتسابقين والأوسمة اليومية ونظام المهام السريعة.',
          en: 'Driver rankings, daily achievements, and quick mission tracker.',
          fr: 'Classement des pilotes, défis quotidiens et suivi des missions.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'sr-3',
        label: {
          ar: 'ورشة المركبات والترقيات',
          en: 'Vehicle garage & upgrades',
          fr: 'Garage et améliorations',
        },
        caption: {
          ar: 'واجهة تطوير السرعة والثبات واختيار المركبات الصحراوية.',
          en: 'Upgrade speed, handling, and traction across desert builds.',
          fr: 'Optimisez vitesse, adhérence et équilibre de vos véhicules.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'qafiya-quest',
    slug: 'qafiya-quest',
    name: {
      ar: 'ألغاز القافية',
      en: 'Qafiya Quest',
      fr: 'Défi Qafiya',
    },
    secondaryName: 'Qafiya Quest',
    category: 'games',
    tagline: {
      ar: 'لعبة ذكاء وكلمات متعددة اللغات لتنشيط الذاكرة والمنافسة اليومية',
      en: 'Multilingual word and trivia puzzle game for daily brain training',
      fr: 'Jeu multilingue de mots et d’énigmes pour stimuler la mémoire',
    },
    description: {
      ar: 'تطبيق ألعاب ذهنية يعتمد على تكوين الكلمات، حل الألغاز الثقافية، وتحديات السرعة الجماعية. صُمم بواجهة مريحة للعين تناسب العائلات والطلاب وتقدم محتوى معرفياً متجدداً يومياً بعدة لغات.',
      en: 'A calm yet competitive word-puzzle experience featuring cultural trivia, vocabulary challenges, and quick family rounds. Built for all ages with daily refreshed puzzles across supported languages.',
      fr: 'Un jeu de réflexion convivial mêlant énigmes culturelles, vocabulaire et manches rapides en famille. Contenu renouvelé chaque jour en plusieurs langues.',
    },
    features: {
      ar: [
        'مئات المراحل المتدرجة في الصعوبة مع تحديث يومي لتحدي اليوم',
        'أوضاع لعب فردية وجماعية عبر غرف خاصة مع العائلة والأصدقاء',
        'نظام تلميحات ذكي ومعجم مصغّر لشرح الكلمات الجديدة',
        'إمكانية اللعب دون اتصال بالإنترنت في الوضع الفردي',
      ],
      en: [
        'Hundreds of progressive stages plus a refreshed daily challenge',
        'Solo play and private multiplayer rooms for family and friends',
        'Smart hint system with a built-in concise word glossary',
        'Offline single-player mode for travel and commutes',
      ],
      fr: [
        'Des centaines de niveaux progressifs et un défi quotidien inédit',
        'Modes solo et salons privés multijoueurs pour la famille et les amis',
        'Indices intelligents et mini-dictionnaire intégré',
        'Mode solo disponible hors ligne',
      ],
    },
    platforms: ['iOS', 'Android'],
    targetAudience: {
      ar: 'العائلات وعشاق ألعاب الذكاء والكلمات',
      en: 'Families and word-puzzle enthusiasts',
      fr: 'Familles et amateurs de jeux de lettres',
    },
    releaseYear: '2026',
    accentHex: '#9A3412',
    surfaceClass: 'bg-[#FFEDD5]/50',
    logoVariant: 'qafiya-quest',
    primaryImageAlt: {
      ar: 'واجهة لعبة ألغاز القافية والكلمات متعددة اللغات',
      en: 'Qafiya Quest multilingual word puzzle interface',
      fr: 'Interface du jeu de mots multilingue Défi Qafiya',
    },
    screens: [
      {
        id: 'qq-1',
        label: {
          ar: 'الشاشة الرئيسية والتحديات',
          en: 'Home & daily challenges',
          fr: 'Accueil et défis du jour',
        },
        caption: {
          ar: 'واجهة اختيار المراحل اليومية وسلسلة الإنجاز المتواصل.',
          en: 'Choose daily stages and maintain your active play streak.',
          fr: 'Sélectionnez les étapes du jour et suivez votre série active.',
        },
        kind: 'ui_screen',
        variant: 'home',
      },
      {
        id: 'qq-2',
        label: {
          ar: 'غرفة المنافسة المباشرة',
          en: 'Live match room',
          fr: 'Salon de duel en direct',
        },
        caption: {
          ar: 'مقارنة النقاط والسرعة مع الأصدقاء في جولات تفاعلية قصيرة.',
          en: 'Compare speed and accuracy in short interactive rounds.',
          fr: 'Comparez score et rapidité lors de manches courtes et dynamiques.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'qq-3',
        label: {
          ar: 'ملخص الأداء والإحصاءات',
          en: 'Performance summary',
          fr: 'Bilan des performances',
        },
        caption: {
          ar: 'تحليل دقة الإجابات والمهارات اللغوية المكتسبة أسبوعياً.',
          en: 'Track weekly accuracy trends and newly mastered vocabulary.',
          fr: 'Analysez votre précision hebdomadaire et vos nouveaux acquis.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },

  // 2. Restaurants
  {
    id: 'sofra-pos',
    slug: 'sofra-pos',
    name: {
      ar: 'سفرة',
      en: 'Sofra Dining',
      fr: 'Sofra Dining',
    },
    secondaryName: 'Sofra Dining',
    category: 'restaurants',
    tagline: {
      ar: 'تطبيق موحد لإدارة الطاولات والطلبات وقوائم الطعام الرقمية',
      en: 'Unified floor map, order flow, and digital dining menu app',
      fr: 'Gestion unifiée des tables, commandes et menus numériques',
    },
    description: {
      ar: 'يقدّم تطبيق سفرة تجربة رقمية متكاملة للمطاعم الراقية والضيوف؛ بدءاً من قائمة الطعام المصوّرة وحجز الطاولات، وحتى خريطة الصالة التفاعلية للموظفين ومتابعة تجهيز كل طلب لحظة بلحظة داخل المطبخ.',
      en: 'Sofra connects the guest dining app with staff table management: rich visual menus, table reservations, interactive floor seating maps, and instant kitchen order syncing.',
      fr: 'Sofra relie l’application client et la salle : cartes illustrées, réservations, plan interactif des tables et suivi instantané des commandes en cuisine.',
    },
    features: {
      ar: [
        'خريطة تفاعلية للصالة توضّح حالة الطاولات المتاحة والمشغولة والجاهزة',
        'قائمة طعام رقمية مصوّرة بعدة لغات مع تفاصيل المكونات والحساسيات',
        'إرسال فوري للطلبات من جهاز النادل إلى شاشات المطبخ دون أخطاء',
        'تقارير يومية عن الأصناف الأكثر طلباً وأوقات الذروة',
      ],
      en: [
        'Interactive floor map showing available, occupied, and ready tables',
        'Multilingual visual menu with ingredients, calories, and allergens',
        'Instant server-to-kitchen order sync reducing preparation mistakes',
        'Daily dish popularity and peak-hour pacing insights',
      ],
      fr: [
        'Plan de salle interactif indiquant tables libres, occupées et prêtes',
        'Menu visuel multilingue avec ingrédients et informations allergènes',
        'Transmission directe des commandes vers les écrans de cuisine',
        'Rapports quotidiens sur les plats phares et heures de pointe',
      ],
    },
    platforms: ['iOS', 'iPadOS', 'Android', 'Web'],
    targetAudience: {
      ar: 'المطاعم، صالات الضيافة، ومجموعات الأغذية',
      en: 'Restaurants, hospitality venues, and dining groups',
      fr: 'Restaurants, hôtellerie et groupes de restauration',
    },
    releaseYear: '2026',
    accentHex: '#B45309',
    surfaceClass: 'bg-[#FFFBEB]',
    logoVariant: 'sofra-pos',
    primaryImage: restaurantsShowcaseImg,
    primaryImageAlt: {
      ar: 'عرض تطبيق سفرة لإدارة المطاعم على جهاز لوحي وهاتف ذكي',
      en: 'Sofra restaurant management app displayed on tablet and phone',
      fr: 'Application Sofra pour restaurants affichée sur tablette et mobile',
    },
    screens: [
      {
        id: 'sf-1',
        label: {
          ar: 'تطبيق الضيف وخريطة الصالة',
          en: 'Guest menu & floor map',
          fr: 'Menu client et plan de salle',
        },
        caption: {
          ar: 'تكامل فوري بين قائمة الطعام على هاتف الضيف ولوحة الطاولات على التابلت.',
          en: 'Real-time harmony between the guest menu on mobile and tablet seating.',
          fr: 'Coordination fluide entre la carte mobile et le plan de salle sur tablette.',
        },
        kind: 'photo',
        imageUrl: restaurantsShowcaseImg,
      },
      {
        id: 'sf-2',
        label: {
          ar: 'لوحة طلبات المطبخ',
          en: 'Kitchen order board',
          fr: 'Suivi cuisine',
        },
        caption: {
          ar: 'متابعة زمن التحضير وحالة كل طاولة بوضوح وسرعة.',
          en: 'Track prep timers and table readiness with zero clutter.',
          fr: 'Suivez temps de préparation et état de chaque table clairement.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'sf-3',
        label: {
          ar: 'تحليلات الأصناف والطلبات',
          en: 'Dish insights & trends',
          fr: 'Tendances des plats',
        },
        caption: {
          ar: 'عرض الأطباق الأعلى إقبالاً حسب الفترات اليومية والأسبوعية.',
          en: 'Highlight top-requested dishes across daily and weekly services.',
          fr: 'Identifiez les plats les plus appréciés par jour et semaine.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'buna-cafe',
    slug: 'buna-cafe',
    name: {
      ar: 'بنّ المختصة',
      en: 'Buna Roastery',
      fr: 'Buna Roastery',
    },
    secondaryName: 'Buna Roastery',
    category: 'restaurants',
    tagline: {
      ar: 'تطبيق ولاء وطلب مسبق للمقاهي والمحامص المختصة',
      en: 'Pre-order and loyalty companion for specialty cafes and roasteries',
      fr: 'Précommande et fidélité pour cafés et torréfacteurs spécialisés',
    },
    description: {
      ar: 'صُمم تطبيق بنّ لتمكين المقاهي المختصة من بناء علاقة مباشرة مع عملائها عبر الطلب المسبق قبل الوصول للفرع، تخصيص المشروبات بدقة، وإدارة نقاط الولاء واكتشاف المحاصيل الجديدة بسهولة.',
      en: 'Buna helps specialty coffee houses strengthen customer retention with advance pickup ordering, custom brew preferences, loyalty stamps, and fresh roast origin guides.',
      fr: 'Buna accompagne les cafés spécialisés grâce à la précommande à emporter, la personnalisation des boissons, les cartes de fidélité et le guide des origines.',
    },
    features: {
      ar: [
        'طلب مسبق وتخصيص كامل لدرجة التحميص ونوع الحليب والحرارة',
        'بطاقة ولاء رقمية مدمجة تجمع نقاط الزيارات والمشتريات تلقائياً',
        'خريطة فروع ذكية تعرض أقرب مقهى ووقت التجهيز المتوقع',
        'دليل تفاعلي للمحاصيل والإيحاءات ومواعيد التحميص',
      ],
      en: [
        'Advance pickup ordering with roast, milk, and temperature customization',
        'Built-in digital loyalty stamp card synced across all branches',
        'Branch locator showing the nearest cafe and estimated prep time',
        'Interactive single-origin catalog with tasting notes and roast dates',
      ],
      fr: [
        'Précommande personnalisée selon torréfaction, lait et température',
        'Carte de fidélité numérique synchronisée sur tous les points de vente',
        'Localisation des boutiques les plus proches et délai estimé',
        'Catalogue interactif des grains avec notes de dégustation',
      ],
    },
    platforms: ['iOS', 'Android'],
    targetAudience: {
      ar: 'المقاهي المختصة، المحامص، وسلاسل القهوة',
      en: 'Specialty cafes, roasters, and coffee chains',
      fr: 'Cafés de spécialité, torréfacteurs et enseignes',
    },
    releaseYear: '2026',
    accentHex: '#92400E',
    surfaceClass: 'bg-[#FEF3C7]/40',
    logoVariant: 'buna-cafe',
    primaryImageAlt: {
      ar: 'واجهة تطبيق بنّ المختصة للمقاهي والولاء',
      en: 'Buna Roastery cafe ordering and loyalty interface',
      fr: 'Interface de commande et fidélité Buna Roastery',
    },
    screens: [
      {
        id: 'bn-1',
        label: {
          ar: 'قائمة المشروبات والمحاصيل',
          en: 'Drinks & beans menu',
          fr: 'Carte des boissons et grains',
        },
        caption: {
          ar: 'واجهة أنيقة لاستعراض مشروبات القهوة المختصة وتخصيص الطلب.',
          en: 'Clean interface to explore specialty drinks and customize brews.',
          fr: 'Interface épurée pour choisir et personnaliser chaque boisson.',
        },
        kind: 'ui_screen',
        variant: 'home',
      },
      {
        id: 'bn-2',
        label: {
          ar: 'نقاط الولاء والمكافآت',
          en: 'Loyalty stamps & rewards',
          fr: 'Points et récompenses',
        },
        caption: {
          ar: 'متابعة أختام الزيارات والهدايا المستحقة بوضوح.',
          en: 'Track visit stamps and unlocked rewards at a glance.',
          fr: 'Suivez vos tampons de fidélité et récompenses disponibles.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'bn-3',
        label: {
          ar: 'تتبع حالة التحضير',
          en: 'Brew status tracker',
          fr: 'Suivi de préparation',
        },
        caption: {
          ar: 'إشعار لحظي عند بدء التحضير وعند جاهزية الطلب للاستلام.',
          en: 'Instant updates from barista queue to pickup counter.',
          fr: 'Notifications en direct jusqu’au retrait au comptoir.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },

  // 3. Accounting & Business Management
  {
    id: 'mizan-erp',
    slug: 'mizan-erp',
    name: {
      ar: 'ميزان الأعمال',
      en: 'Mizan Cloud ERP',
      fr: 'Mizan Cloud ERP',
    },
    secondaryName: 'Mizan Cloud ERP',
    category: 'accounting',
    tagline: {
      ar: 'نظام محاسبي وإداري سحابي شامل للشركات والمنشآت',
      en: 'Cloud accounting and business operations suite for growing teams',
      fr: 'Suite comptable et de gestion cloud pour les entreprises',
    },
    description: {
      ar: 'يوفر ميزان الأعمال لوحة قيادة تنفيذية واضحة لمتابعة الإيرادات والمصروفات، إدارة الفواتير والمستحقات، ضبط المخزون، وإصدار القوائم المالية الختامية في أي وقت ومن الحاسوب أو الهاتف بعدة لغات.',
      en: 'Mizan Cloud ERP gives executives and accountants real-time visibility into cash flow, expenses, invoices, inventory, and closing statements across desktop and mobile in multiple languages.',
      fr: 'Mizan Cloud ERP offre aux dirigeants et comptables une visibilité en temps réel sur la trésorerie, les factures, les stocks et les états financiers, sur ordinateur et mobile.',
    },
    features: {
      ar: [
        'متابعة فورية للتدفقات النقدية، الأرباح والخسائر، والذمم المدينة',
        'إدارة الفواتير، المشتريات، ومراكز التكلفة مع أرشفة منظمة',
        'دعم تعدد الفروع والمستودعات والمستخدمين بصلاحيات دقيقة',
        'تقارير تنفيذية جاهزة للتصدير والاطلاع السريع عبر الهاتف',
      ],
      en: [
        'Real-time tracking of cash flow, profit & loss, and receivables',
        'Structured invoice archiving, procurement, and cost-center controls',
        'Multi-branch, warehouse, and role-based user access management',
        'Executive reports ready to export or review on the go',
      ],
      fr: [
        'Suivi en temps réel de la trésorerie, des résultats et des créances',
        'Archivage structuré des factures, achats et centres de coûts',
        'Gestion multi-agences, entrepôts et droits d’accès par rôle',
        'Rapports exécutifs exportables et consultables sur mobile',
      ],
    },
    platforms: ['Web', 'iOS', 'Android'],
    targetAudience: {
      ar: 'الشركات الصغيرة والمتوسطة، المحاسبون، والمدراء الماليون',
      en: 'SMBs, accountants, and finance directors',
      fr: 'PME, comptables et directeurs financiers',
    },
    releaseYear: '2026',
    accentHex: '#047857',
    surfaceClass: 'bg-[#ECFDF5]',
    logoVariant: 'mizan-erp',
    primaryImage: accountingShowcaseImg,
    primaryImageAlt: {
      ar: 'عرض نظام ميزان الأعمال للمحاسبة وإدارة الشركات على الحاسوب والهاتف',
      en: 'Mizan Cloud ERP accounting dashboard on laptop and smartphone',
      fr: 'Tableau de bord comptable Mizan Cloud ERP sur ordinateur et mobile',
    },
    screens: [
      {
        id: 'mz-1',
        label: {
          ar: 'لوحة القيادة المالية',
          en: 'Financial dashboard',
          fr: 'Tableau de bord financier',
        },
        caption: {
          ar: 'عرض متزامن للإيرادات والأداء الشهري والفواتير عبر الحاسوب والجوال.',
          en: 'Synchronized overview of monthly trends and recent invoices.',
          fr: 'Vue synchronisée des performances mensuelles et factures récentes.',
        },
        kind: 'photo',
        imageUrl: accountingShowcaseImg,
      },
      {
        id: 'mz-2',
        label: {
          ar: 'ملخص القيود والمصروفات',
          en: 'Entries & expenses summary',
          fr: 'Résumé des écritures et charges',
        },
        caption: {
          ar: 'تصنيف آلي للبنود التشغيلية ومقارنة الأداء مع الأشهر السابقة.',
          en: 'Categorized operating expenses with month-over-month comparisons.',
          fr: 'Catégorisation claire des charges avec comparatif mensuel.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'mz-3',
        label: {
          ar: 'حالة الفواتير والموافقات',
          en: 'Invoices & approvals',
          fr: 'Factures et validations',
        },
        caption: {
          ar: 'متابعة الفواتير المعتمدة والمستحقة وتذكير الإدارات المعنية.',
          en: 'Follow pending approvals and due reminders effortlessly.',
          fr: 'Suivez les validations en attente et échéances en un coup d’œil.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'rawd-hr',
    slug: 'rawd-hr',
    name: {
      ar: 'روافد الموارد',
      en: 'Rawad HR Suite',
      fr: 'Rawad RH',
    },
    secondaryName: 'Rawad HR Suite',
    category: 'accounting',
    tagline: {
      ar: 'إدارة الموظفين والحضور والإجازات والرواتب بسلاسة',
      en: 'People operations, attendance, leave requests, and payroll in one place',
      fr: 'Gestion du personnel, présences, congés et paie centralisés',
    },
    description: {
      ar: 'تطبيق متكامل لإدارات الموارد البشرية والشركات لتنظيم ملفات الموظفين، تسجيل الحضور والانصراف، إدارة طلبات الإجازات والموافقات المتسلسلة، ومتابعة مسيرات الرواتب والتقييم الدوري.',
      en: 'A unified HR companion for organizing employee records, tracking shifts and attendance, streamlining leave approvals, and preparing monthly payroll cycles.',
      fr: 'Une application RH complète pour gérer dossiers employés, plannings de présence, demandes de congés et préparation de la paie mensuelle.',
    },
    features: {
      ar: [
        'خدمة ذاتية للموظفين لتقديم طلبات الإجازات والاستئذان والعهد',
        'سجل حضور وانصراف ذكي مع تنبيهات التأخر وجداول المناوبات',
        'أرشفة آمنة للوثائق والعقود مع تنبيهات قبل انتهاء الصلاحية',
        'تنظيم مسيرات الرواتب والبدلات ومكافآت الأداء في مكان واحد',
      ],
      en: [
        'Employee self-service for leave requests, permissions, and assets',
        'Smart attendance logs with shift schedules and tardiness alerts',
        'Secure contract and document archive with renewal reminders',
        'Structured monthly payroll, allowances, and review cycles',
      ],
      fr: [
        'Espace employé autonome pour congés, autorisations et demandes',
        'Suivi des présences avec plannings d’équipes et alertes',
        'Archivage sécurisé des contrats avec rappels d’échéance',
        'Préparation claire de la paie, primes et évaluations',
      ],
    },
    platforms: ['Web', 'iOS', 'Android'],
    targetAudience: {
      ar: 'إدارات الموارد البشرية، الشركات، والمؤسسات الخدمية',
      en: 'HR departments, enterprises, and service organizations',
      fr: 'Services RH, entreprises et organisations de services',
    },
    releaseYear: '2026',
    accentHex: '#065F46',
    surfaceClass: 'bg-[#D1FAE5]/35',
    logoVariant: 'rawd-hr',
    primaryImageAlt: {
      ar: 'واجهة تطبيق روافد لإدارة الموارد البشرية والشركات',
      en: 'Rawad HR Suite interface for teams and attendance',
      fr: 'Interface Rawad RH pour le suivi des équipes',
    },
    screens: [
      {
        id: 'rw-1',
        label: {
          ar: 'ملخص الفريق والحضور اليومي',
          en: 'Team attendance overview',
          fr: 'Présences du jour',
        },
        caption: {
          ar: 'نظرة سريعة على الحضور والإجازات والطلبات المعلقة للإدارة.',
          en: 'Daily pulse on active staff, leave status, and pending items.',
          fr: 'Aperçu immédiat de l’équipe présente et des demandes en cours.',
        },
        kind: 'ui_screen',
        variant: 'home',
      },
      {
        id: 'rw-2',
        label: {
          ar: 'جدول الطلبات والموافقات',
          en: 'Requests & approvals',
          fr: 'Demandes et validations',
        },
        caption: {
          ar: 'اعتماد الإجازات والمهمات الرسمية بخطوة واحدة واضحة.',
          en: 'Review and approve leave or mission requests in one step.',
          fr: 'Validez congés et déplacements en un seul geste.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'rw-3',
        label: {
          ar: 'تقارير الرواتب والعقود',
          en: 'Payroll & contracts',
          fr: 'Paie et contrats',
        },
        caption: {
          ar: 'متابعة جاهزية مسير الرواتب وتواريخ تجديد العقود.',
          en: 'Monitor payroll readiness and upcoming contract renewals.',
          fr: 'Contrôlez la préparation de paie et les échéances de contrats.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },

  // 4. Services
  {
    id: 'maher-home',
    slug: 'maher-home',
    name: {
      ar: 'ماهر للخدمات',
      en: 'Maher Home Services',
      fr: 'Maher Services',
    },
    secondaryName: 'Maher Home Services',
    category: 'services',
    tagline: {
      ar: 'حجز فنيي الصيانة المنزلية والتنظيف مع تتبع المسار المباشر',
      en: 'On-demand home maintenance booking with live technician tracking',
      fr: 'Réservation d’artisans à domicile avec suivi d’itinéraire en direct',
    },
    description: {
      ar: 'يربط تطبيق ماهر أصحاب المنازل والمكاتب بفنيين معتمدين في السباكة، الكهرباء، التكييف، والصيانة الدورية. يتيح التطبيق جدولة المواعيد بدقة، تتبع وصول الفني على الخريطة، والاطلاع على سجل الأعمال والتقييمات.',
      en: 'Maher connects homes and offices with verified technicians for plumbing, electrical, HVAC, and routine upkeep — with scheduled appointments, live arrival tracking, and service history.',
      fr: 'Maher met en relation particuliers et bureaux avec des techniciens qualifiés en plomberie, électricité, climatisation et entretien, avec suivi d’arrivée en direct.',
    },
    features: {
      ar: [
        'حجز فوري أو مجدول لخدمات السباكة والكهرباء والتكييف والتنظيف',
        'خريطة تتبع لحظية لمسار الفني ووقت الوصول المتوقع',
        'ملفات تعريف واضحة للفنيين مع التقييمات وسجل الخبرات',
        'محادثة داخل التطبيق وأرشيف صور لكل عملية صيانة منجزة',
      ],
      en: [
        'Instant or scheduled bookings for plumbing, electrical, HVAC, and cleaning',
        'Live map route showing technician position and arrival window',
        'Verified technician profiles with ratings and completed job logs',
        'In-app chat and photo archive for every completed visit',
      ],
      fr: [
        'Réservation immédiate ou planifiée (plomberie, électricité, clim, ménage)',
        'Carte en direct affichant le trajet et l’heure d’arrivée estimée',
        'Profils vérifiés des techniciens avec avis et historique',
        'Messagerie intégrée et archivage photo des interventions',
      ],
    },
    platforms: ['iOS', 'Android'],
    targetAudience: {
      ar: 'الأسر، المكاتب، وشركات إدارة الأملاك',
      en: 'Households, offices, and property managers',
      fr: 'Familles, bureaux et gestionnaires immobiliers',
    },
    releaseYear: '2026',
    accentHex: '#0F766E',
    surfaceClass: 'bg-[#F0FDFA]',
    logoVariant: 'maher-home',
    primaryImage: servicesShowcaseImg,
    primaryImageAlt: {
      ar: 'عرض تطبيق ماهر للخدمات المنزلية وحجز الفنيين على هاتف ذكي',
      en: 'Maher Home Services booking app displayed on a smartphone',
      fr: 'Application Maher Services affichée sur un smartphone',
    },
    screens: [
      {
        id: 'mh-1',
        label: {
          ar: 'خريطة التتبع وحجوزات اليوم',
          en: 'Live map & bookings',
          fr: 'Carte en direct et rendez-vous',
        },
        caption: {
          ar: 'عرض موقع الفني المباشر وبطاقات المواعيد القادمة على الهاتف.',
          en: 'Real-time route pin and upcoming technician visit cards.',
          fr: 'Localisation du technicien en direct et visites à venir.',
        },
        kind: 'photo',
        imageUrl: servicesShowcaseImg,
      },
      {
        id: 'mh-2',
        label: {
          ar: 'اختيار الخدمة وتحديد الموعد',
          en: 'Service scheduling flow',
          fr: 'Choix du créneau',
        },
        caption: {
          ar: 'خطوات بسيطة لاختيار التخصص ووصف الطلب ورفع الصور.',
          en: 'Guided steps to pick a trade, attach photos, and select a slot.',
          fr: 'Étapes simples pour choisir la prestation et joindre des photos.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'mh-3',
        label: {
          ar: 'سجل الزيارات والضمان',
          en: 'Visit history & warranty',
          fr: 'Historique et garantie',
        },
        caption: {
          ar: 'حفظ تفاصيل الصيانة السابقة ومواعيد الفحص الدوري القادم.',
          en: 'Keep records of prior maintenance and upcoming inspections.',
          fr: 'Retrouvez chaque intervention passée et les prochains contrôles.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'wasel-pro',
    slug: 'wasel-pro',
    name: {
      ar: 'واصل للتوصيل',
      en: 'Wasel Dispatch',
      fr: 'Wasel Livraison',
    },
    secondaryName: 'Wasel Dispatch',
    category: 'services',
    tagline: {
      ar: 'منصة إدارة المناديب وتتبع الشحنات والطلبات داخل المدينة',
      en: 'City courier dispatch, route optimization, and parcel tracking',
      fr: 'Répartition des livreurs, optimisation d’itinéraires et suivi colis',
    },
    description: {
      ar: 'حل تقني متكامل لشركات التوصيل واللوجستيات والمتاجر المحلية لتوزيع المهام تلقائياً على المناديب، تحسين خطوط السير، ومشاركة رابط تتبع شفاف مع العملاء حتى استلام الشحنة.',
      en: 'A practical logistics toolkit for local delivery fleets to assign tasks automatically, optimize urban routes, and share transparent parcel tracking links with recipients.',
      fr: 'Une solution logistique complète pour attribuer automatiquement les courses, optimiser les trajets urbains et partager un suivi transparent avec les clients.',
    },
    features: {
      ar: [
        'توزيع ذكي للطلبات حسب القرب الجغرافي وطاقة كل مندوب',
        'تطبيق مخصص للمندوب يوضح التسلسل الأمثل للمحطات والاتجاهات',
        'تأكيد الاستلام الرقمي بالصورة أو رمز التحقق',
        'لوحة متابعة مركزية لنسب الإنجاز وزمن التوصيل المتوسط',
      ],
      en: [
        'Proximity-based auto-assignment balancing each driver workload',
        'Dedicated driver app showing ordered stops and clear directions',
        'Digital proof of delivery via photo capture or verification code',
        'Centralized operations view tracking completion rates and SLA times',
      ],
      fr: [
        'Attribution intelligente des commandes selon la proximité',
        'Application livreur avec ordre optimal des arrêts et itinéraires',
        'Preuve de livraison numérique par photo ou code de confirmation',
        'Vue centrale des taux de réussite et délais moyens',
      ],
    },
    platforms: ['iOS', 'Android', 'Web'],
    targetAudience: {
      ar: 'شركات التوصيل، المتاجر، وفرق العمليات الميدانية',
      en: 'Delivery companies, local shops, and field fleets',
      fr: 'Entreprises de livraison, commerces et équipes terrain',
    },
    releaseYear: '2026',
    accentHex: '#115E59',
    surfaceClass: 'bg-[#CCFBF1]/35',
    logoVariant: 'wasel-pro',
    primaryImageAlt: {
      ar: 'واجهة تطبيق واصل لإدارة التوصيل والمناديب',
      en: 'Wasel Dispatch courier tracking interface',
      fr: 'Interface de suivi des livraisons Wasel',
    },
    screens: [
      {
        id: 'ws-1',
        label: {
          ar: 'رحلات التوصيل النشطة',
          en: 'Active delivery runs',
          fr: 'Courses actives',
        },
        caption: {
          ar: 'عرض حالة الشحنات والمحطات الجارية لكل مندوب.',
          en: 'Monitor active parcels and current stops per driver.',
          fr: 'Suivez les colis en cours et l’avancement de chaque livreur.',
        },
        kind: 'ui_screen',
        variant: 'home',
      },
      {
        id: 'ws-2',
        label: {
          ar: 'توزيع المهام الفوري',
          en: 'Instant job dispatch',
          fr: 'Répartition instantanée',
        },
        caption: {
          ar: 'إسناد الطلبات الجديدة بأقصر مسار ممكن داخل المدينة.',
          en: 'Assign incoming orders along the shortest urban route.',
          fr: 'Affectez les nouvelles commandes sur le trajet le plus court.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'ws-3',
        label: {
          ar: 'تقارير الأداء اليومي',
          en: 'Daily performance reports',
          fr: 'Rapports quotidiens',
        },
        caption: {
          ar: 'مقارنة سرعة التوصيل ومعدل الإنجاز في الوقت المحدد.',
          en: 'Compare delivery speed and on-time completion trends.',
          fr: 'Comparez la rapidité de livraison et la ponctualité.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },

  // 5. Health
  {
    id: 'shifa-care',
    slug: 'shifa-care',
    name: {
      ar: 'شفاء كير',
      en: 'Shifa Care',
      fr: 'Shifa Care',
    },
    secondaryName: 'Shifa Care',
    category: 'health',
    tagline: {
      ar: 'بوابة صحية ذكية لحجز العيادات ومتابعة المؤشرات الحيوية',
      en: 'Patient portal for clinic appointments and daily vitals tracking',
      fr: 'Portail santé pour rendez-vous médicaux et suivi des indicateurs',
    },
    description: {
      ar: 'يساعد تطبيق شفاء كير المرضى والعيادات على تنظيم المواعيد الطبية، متابعة معدل النبض والخطوات وجودة النوم بالتكامل مع الساعات الذكية، وحفظ الملخصات الطبية وتنبيهات المراجعات بأسلوب هادئ وواضح.',
      en: 'Shifa Care brings calm clarity to healthcare: clinic scheduling, physiotherapy bookings, smartwatch vitals sync, and organized medical history summaries in multiple languages.',
      fr: 'Shifa Care simplifie le quotidien médical : rendez-vous en clinique, séances de rééducation, synchronisation montre connectée et carnet de suivi clair.',
    },
    features: {
      ar: [
        'متابعة يومية لمعدل ضربات القلب والخطوات وساعات النوم',
        'حجز مواعيد العيادات وجلسات العلاج الطبيعي وإدارة التذكيرات',
        'تزامن سلس مع تطبيقات الساعات الذكية لعرض القراءات الفورية',
        'ملف صحي منظم يعرض سجل الزيارات والتقارير السابقة بسهولة',
      ],
      en: [
        'Daily tracking for heart rate, step counts, and sleep duration',
        'Clinic appointment booking with automatic visit reminders',
        'Seamless wearable sync for live wellness metrics',
        'Organized health record summarizing past visits and reports',
      ],
      fr: [
        'Suivi quotidien du rythme cardiaque, des pas et du sommeil',
        'Prise de rendez-vous médicaux avec rappels automatiques',
        'Synchronisation fluide avec les montres connectées',
        'Dossier santé structuré regroupant visites et comptes rendus',
      ],
    },
    platforms: ['iOS', 'Android'],
    targetAudience: {
      ar: 'المستشفيات، العيادات التخصصية، والأفراد المهتمون بصحتهم',
      en: 'Clinics, medical centers, and wellness-focused individuals',
      fr: 'Cliniques, centres médicaux et particuliers',
    },
    releaseYear: '2026',
    accentHex: '#0369A1',
    surfaceClass: 'bg-[#F0F9FF]',
    logoVariant: 'shifa-care',
    primaryImage: healthShowcaseImg,
    primaryImageAlt: {
      ar: 'عرض تطبيق شفاء كير الصحي على هاتف ذكي وساعة ذكية',
      en: 'Shifa Care health app shown on a smartphone and smartwatch',
      fr: 'Application santé Shifa Care sur smartphone et montre connectée',
    },
    screens: [
      {
        id: 'sc-1',
        label: {
          ar: 'المؤشرات الحيوية والساعة الذكية',
          en: 'Vitals & smartwatch sync',
          fr: 'Indicateurs et montre connectée',
        },
        caption: {
          ar: 'عرض متناسق بين تطبيق الجوال والساعة لمتابعة النبض والمواعيد الطبية.',
          en: 'Coordinated mobile and watch experience for vitals and bookings.',
          fr: 'Expérience coordonnée mobile et montre pour suivre vos constantes.',
        },
        kind: 'photo',
        imageUrl: healthShowcaseImg,
      },
      {
        id: 'sc-2',
        label: {
          ar: 'دليل الأطباء والمواعيد',
          en: 'Specialists & booking',
          fr: 'Médecins et rendez-vous',
        },
        caption: {
          ar: 'تصفية التخصصات الطبية وحجز الموعد المناسب بسرعة ووضوح.',
          en: 'Filter specialties and confirm appointments smoothly.',
          fr: 'Filtrez les spécialités et réservez votre créneau facilement.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'sc-3',
        label: {
          ar: 'السجل الصحي والتنبيهات',
          en: 'Health records & alerts',
          fr: 'Dossier santé et rappels',
        },
        caption: {
          ar: 'متابعة نتائج الفحوصات وتذكيرات المراجعة والأدوية اليومية.',
          en: 'Keep lab summaries and daily medication reminders organized.',
          fr: 'Centralisez vos résultats et rappels quotidiens de suivi.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'nabd-fit',
    slug: 'nabd-fit',
    name: {
      ar: 'نبض اللياقة',
      en: 'Nabd Fit',
      fr: 'Nabd Fit',
    },
    secondaryName: 'Nabd Fit',
    category: 'health',
    tagline: {
      ar: 'متابعة التمارين اليومية والعادات الصحية والتغذية المتوازنة',
      en: 'Guided workouts, healthy habits, and balanced nutrition tracking',
      fr: 'Entraînements guidés, habitudes saines et suivi nutritionnel',
    },
    description: {
      ar: 'تطبيق متكامل للنادي الرياضي والأفراد لبناء خطط التمرين الأسبوعية، تتبع النشاط البدني والسعرات وشرب الماء، وقياس التقدم الجسدي برسوم مبسطة تشجع على الاستمرارية دون تعقيد.',
      en: 'Built for gyms and everyday athletes to organize weekly training plans, track hydration and sleep habits, and measure steady fitness consistency with clear visual progress.',
      fr: 'Conçu pour les clubs et particuliers afin d’organiser les séances hebdomadaires, suivre hydratation et sommeil et visualiser sa régularité.',
    },
    features: {
      ar: [
        'برامج تدريب متدرجة للمنزل والصالة مع شرح خطوة بخطوة',
        'متتبع يومي للماء، النوم، والخطوات بأهداف مخصصة لكل مستخدم',
        'مكتبة وجبات متوازنة مع تقدير واضح للعناصر الغذائية',
        'سجل أسبوعي لتطور الأداء البدني والالتزام بالجدول',
      ],
      en: [
        'Progressive home and gym routines with step-by-step guidance',
        'Daily water, sleep, and step goals tailored to each user',
        'Balanced meal library with clear macro breakdowns',
        'Weekly consistency history highlighting personal milestones',
      ],
      fr: [
        'Programmes maison et salle progressifs étape par étape',
        'Objectifs quotidiens d’hydratation, sommeil et activité',
        'Bibliothèque de repas équilibrés avec repères nutritionnels',
        'Bilan hebdomadaire de progression et de régularité',
      ],
    },
    platforms: ['iOS', 'Android'],
    targetAudience: {
      ar: 'الأندية الرياضية، المدربون، والأفراد',
      en: 'Fitness studios, coaches, and individuals',
      fr: 'Salles de sport, coachs et particuliers',
    },
    releaseYear: '2026',
    accentHex: '#0284C7',
    surfaceClass: 'bg-[#E0F2FE]/40',
    logoVariant: 'nabd-fit',
    primaryImageAlt: {
      ar: 'واجهة تطبيق نبض للياقة والعادات الصحية',
      en: 'Nabd Fit daily activity and habits interface',
      fr: 'Interface d’activité et habitudes Nabd Fit',
    },
    screens: [
      {
        id: 'nf-1',
        label: {
          ar: 'ملخص النشاط اليومي',
          en: 'Daily activity overview',
          fr: 'Activité quotidienne',
        },
        caption: {
          ar: 'لوحة صافية للأهداف اليومية من حركة وتمارين وترطيب.',
          en: 'Clean summary for daily movement, workouts, and hydration.',
          fr: 'Vue épurée des objectifs de mouvement, sport et hydratation.',
        },
        kind: 'ui_screen',
        variant: 'home',
      },
      {
        id: 'nf-2',
        label: {
          ar: 'جدول التمارين الأسبوعي',
          en: 'Weekly workout plan',
          fr: 'Programme hebdomadaire',
        },
        caption: {
          ar: 'تنظيم جلسات المقاومة والكارديو مع مؤقت مدمج.',
          en: 'Balance strength and cardio sessions with built-in timers.',
          fr: 'Planifiez renforcement et cardio avec chronomètre intégré.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'nf-3',
        label: {
          ar: 'مؤشر التقدم والالتزام',
          en: 'Consistency tracker',
          fr: 'Suivi de régularité',
        },
        caption: {
          ar: 'قياس الاستمرارية خلال الشهر الأخير ومقارنة الإنجازات.',
          en: 'Review your monthly streak and celebrate steady habits.',
          fr: 'Visualisez votre constance sur le dernier mois.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },

  // 6. Students & Schools
  {
    id: 'madrasa-one',
    slug: 'madrasa-one',
    name: {
      ar: 'مدرستي الذكية',
      en: 'Madrasa One',
      fr: 'Madrasa One',
    },
    secondaryName: 'Madrasa One',
    category: 'education',
    tagline: {
      ar: 'منصة موحدة للجدول الدراسي ومتابعة الإنجاز والتواصل المدرسي',
      en: 'School timetable, progress rings, and parent-teacher hub',
      fr: 'Emploi du temps scolaire, progression et lien école-famille',
    },
    description: {
      ar: 'يجمع تطبيق مدرستي الذكية كل ما يحتاجه الطالب والمعلم وولي الأمر في واجهة واحدة مريحة: الجدول الأسبوعي للحصص، نسب إنجاز المواد الدراسية، الواجبات اليومية، والدروس التفاعلية المصممة للأجهزة اللوحية والهواتف بعدة لغات.',
      en: 'Madrasa One unites students, teachers, and parents in a clear multilingual workspace featuring weekly class timetables, subject progress rings, homework lists, and interactive tablet lessons.',
      fr: 'Madrasa One réunit élèves, enseignants et parents dans un espace multilingue : emploi du temps hebdomadaire, progression par matière, devoirs et leçons interactives.',
    },
    features: {
      ar: [
        'جدول دراسي أسبوعي ملوّن وواضح يعرض مواعيد الحصص والمختبرات',
        'حلقات تقدم دقيقة لمتابعة مستوى الطالب في كل مادة دراسية',
        'لوحة واجبات وملاحظات متزامنة بين الجهاز اللوحي والهاتف',
        'دروس تفاعلية واختبارات سريعة تساعد على الفهم والمراجعة المستمرة',
      ],
      en: [
        'Color-coded weekly timetable highlighting lectures and labs',
        'Visual progress rings tracking mastery across every subject',
        'Homework and notes board synced between tablets and phones',
        'Interactive lessons and quick quizzes reinforcing classroom learning',
      ],
      fr: [
        'Emploi du temps hebdomadaire clair distinguant cours et laboratoires',
        'Indicateurs circulaires de maîtrise pour chaque matière',
        'Devoirs et notes synchronisés entre tablette et smartphone',
        'Leçons interactives et quiz rapides de révision',
      ],
    },
    platforms: ['iPadOS', 'iOS', 'Android', 'Web'],
    targetAudience: {
      ar: 'المدارس، المعلمون، الطلاب، وأولياء الأمور',
      en: 'Schools, educators, students, and parents',
      fr: 'Écoles, enseignants, élèves et parents',
    },
    releaseYear: '2026',
    accentHex: '#4338CA',
    surfaceClass: 'bg-[#EEF2FF]',
    logoVariant: 'madrasa-one',
    primaryImage: educationShowcaseImg,
    primaryImageAlt: {
      ar: 'عرض تطبيق مدرستي الذكية على جهاز لوحي مع قلم وهاتف ذكي',
      en: 'Madrasa One student app shown on a tablet with stylus and smartphone',
      fr: 'Application scolaire Madrasa One sur tablette avec stylet et mobile',
    },
    screens: [
      {
        id: 'mo-1',
        label: {
          ar: 'الجدول الأسبوعي وتقدم المواد',
          en: 'Timetable & subject progress',
          fr: 'Emploi du temps et progrès',
        },
        caption: {
          ar: 'تجربة متناغمة على التابلت والهاتف لمتابعة الحصص والمهام اليومية.',
          en: 'Seamless tablet and phone layout for classes and daily tasks.',
          fr: 'Interface fluide tablette et mobile pour suivre cours et tâches.',
        },
        kind: 'photo',
        imageUrl: educationShowcaseImg,
      },
      {
        id: 'mo-2',
        label: {
          ar: 'دفتر الواجبات والمشاريع',
          en: 'Homework & projects',
          fr: 'Devoirs et projets',
        },
        caption: {
          ar: 'تنظيم مواعيد التسليم وإشعارات المراجعة قبل الاختبارات.',
          en: 'Track deadlines and exam prep reminders ahead of schedule.',
          fr: 'Anticipez les rendus et révisions avant les examens.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'mo-3',
        label: {
          ar: 'بوابة ولي الأمر والتقارير',
          en: 'Parent portal & reports',
          fr: 'Espace parents et bilans',
        },
        caption: {
          ar: 'اطلاع دوري على الحضور ومستوى التحصيل وملاحظات المعلمين.',
          en: 'Periodic attendance updates, academic trends, and teacher notes.',
          fr: 'Suivi régulier de l’assiduité, des résultats et remarques.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },
  {
    id: 'taleb-study',
    slug: 'taleb-study',
    name: {
      ar: 'رفيق الطالب',
      en: 'Taleb Study',
      fr: 'Taleb Étude',
    },
    secondaryName: 'Taleb Study',
    category: 'education',
    tagline: {
      ar: 'منظم المذاكرة الجامعية والبطاقات التعليمية وجلسات التركيز',
      en: 'Study planner, smart flashcards, and focus session tracker',
      fr: 'Planificateur de révisions, fiches mémoire et sessions de focus',
    },
    description: {
      ar: 'صُمم رفيق الطالب لطلبة الجامعات والثانوية لإدارة خطط المذاكرة، تقسيم المواد قبل الاختبارات، استخدام بطاقات الاستذكار الذكية، وتتبّع ساعات التركيز اليومية بعيداً عن التشتت.',
      en: 'Designed for high school and university learners to break down exam syllabi, review spaced-repetition flashcards, and maintain distraction-free study sessions.',
      fr: 'Conçu pour lycéens et étudiants afin d’organiser les révisions, mémoriser via des fiches intelligentes et préserver sa concentration.',
    },
    features: {
      ar: [
        'خطة مذاكرة مرنة تتوزع تلقائياً على الأيام المتبقية للاختبار',
        'بطاقات استذكار سريعة مع نظام التكرار المتباعد لتثبيت المعلومات',
        'مؤقت تركيز هادئ مع إحصاءات يومية وأسبوعية لساعات الدراسة',
        'مساحة منظمة لحفظ الملخصات وروابط المحاضرات حسب المقرر',
      ],
      en: [
        'Flexible revision plans mapped across days remaining until exams',
        'Spaced-repetition flashcards for stronger long-term recall',
        'Calm focus timer with daily and weekly study-hour logs',
        'Organized course library for lecture notes and study links',
      ],
      fr: [
        'Planning souple réparti selon les jours restants avant l’examen',
        'Fiches de révision à répétition espacée pour mieux mémoriser',
        'Minuteur de concentration avec suivi des heures d’étude',
        'Bibliothèque ordonnée par matière pour notes et ressources',
      ],
    },
    platforms: ['iOS', 'Android', 'iPadOS'],
    targetAudience: {
      ar: 'طلبة الثانوية والجامعات والدراسات العليا',
      en: 'High school, university, and graduate students',
      fr: 'Lycéens, étudiants et chercheurs',
    },
    releaseYear: '2026',
    accentHex: '#3730A3',
    surfaceClass: 'bg-[#E0E7FF]/45',
    logoVariant: 'taleb-study',
    primaryImageAlt: {
      ar: 'واجهة تطبيق رفيق الطالب لتنظيم المذاكرة والبطاقات التعليمية',
      en: 'Taleb Study planner and flashcard interface',
      fr: 'Interface de révision et fiches Taleb Étude',
    },
    screens: [
      {
        id: 'ts-1',
        label: {
          ar: 'مخطط الدراسة اليومي',
          en: 'Daily study planner',
          fr: 'Planning quotidien',
        },
        caption: {
          ar: 'ترتيب المهام حسب الأولوية وموعد الاختبار القادم.',
          en: 'Prioritize revision blocks ahead of upcoming exams.',
          fr: 'Organisez vos sessions selon les échéances à venir.',
        },
        kind: 'ui_screen',
        variant: 'home',
      },
      {
        id: 'ts-2',
        label: {
          ar: 'بطاقات الاستذكار السريع',
          en: 'Quick flashcards',
          fr: 'Fiches mémoire',
        },
        caption: {
          ar: 'مراجعة المصطلحات والقوانين بسرعة وفعالية عالية.',
          en: 'Review definitions and formulas quickly with high retention.',
          fr: 'Révisez définitions et formules efficacement.',
        },
        kind: 'ui_screen',
        variant: 'secondary',
      },
      {
        id: 'ts-3',
        label: {
          ar: 'إحصاءات التركيز والإنجاز',
          en: 'Focus & progress stats',
          fr: 'Statistiques de focus',
        },
        caption: {
          ar: 'متابعة الساعات المنجزة لكل مادة أسبوعياً.',
          en: 'Track focused study hours per subject each week.',
          fr: 'Suivez les heures de travail consacrées à chaque matière.',
        },
        kind: 'ui_screen',
        variant: 'detail',
      },
    ],
  },
];
