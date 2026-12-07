/* ============================================================
   بيانات الموقع — كل حاجة تتغير من هنا
   اسم صاحب الموقع: عدّله في مكان واحد بس (SITE.name)
   مشروع جديد: ضيف عنصر واحد في آخر مصفوفة PROJECTS
   ============================================================ */

var SITE = {
  name: { ar: 'محمد القصاص', en: 'Mohamed Alkassas' },
  role: { ar: 'جرافيك ديزاين · تسويق · إعلانات', en: 'Graphic design · Marketing · Ads' },
  line: {
    ar: 'مصمم جرافيك وخبير تسويق، ببني مواقع وحملات إعلانية بتحوّل الانتباه لمبيعات.',
    en: 'Graphic designer and marketing lead. I build websites and ad campaigns that turn attention into sales.'
  },
  services: [
    { ar: 'جرافيك ديزاين', en: 'Graphic design' },
    { ar: 'CMO وخبير ماركتنج', en: 'CMO & marketing' },
    { ar: 'ميديا باير', en: 'Media buyer' },
    { ar: 'سوشيال ميديا وإعلانات ممولة', en: 'Social media & paid ads' }
  ],
  email: 'mohamedalkassas74@gmail.com',
  phone: '+201094398966',
  whatsapp: 'https://wa.me/201094398966',
  telegram: 'https://t.me/+201094398966',
  linkedin: 'https://www.linkedin.com/in/mohamed-alkassas-341033435',
  facebook: 'https://www.facebook.com/mohamed.aabdelhamed.356938',
  instagram: 'https://www.instagram.com/mo_alkassas74',
  threads: 'https://www.threads.com/@mo_alkassas74',
  x: 'https://x.com/Mohamed747225'
};

var UI = {
  projects: { ar: 'المشاريع', en: 'Projects' },
  articles: { ar: 'مقالات', en: 'Articles' },
  my: { ar: 'My', en: 'My' },
  projectsSub: {
    ar: 'مواقع اتعملت من الأول للآخر. تقدر تفتح أي واحد وتجرّبه من هنا.',
    en: 'Sites built end to end. Open any of them and try it right here.'
  },
  seeWork: { ar: 'شوف المشاريع', en: 'See the projects' },
  message: { ar: 'كلّمني على واتساب', en: 'Message me on WhatsApp' },
  preview: { ar: 'معاينة', en: 'Preview' },
  openSite: { ar: 'افتح الموقع', en: 'Open site' },
  details: { ar: 'تفاصيل المشروع', en: 'Project details' },
  back: { ar: 'كل المشاريع', en: 'All projects' },
  idea: { ar: 'الفكرة', en: 'The idea' },
  built: { ar: 'اللي اتعمل', en: 'What was built' },
  shots: { ar: 'صور من الموقع', en: 'From the site' },
  type: { ar: 'النوع', en: 'Type' },
  link: { ar: 'الرابط', en: 'Link' },
  live: { ar: 'شغّال', en: 'Live' },
  contact: { ar: 'تواصل', en: 'Contact' },
  email: { ar: 'إيميل', en: 'Email' },
  whatsapp: { ar: 'واتساب', en: 'WhatsApp' },
  telegram: { ar: 'تليجرام', en: 'Telegram' },
  linkedin: { ar: 'لينكد أن', en: 'LinkedIn' },
  facebook: { ar: 'فيسبوك', en: 'Facebook' },
  instagram: { ar: 'إنستجرام', en: 'Instagram' },
  threads: { ar: 'ثريد', en: 'Threads' },
  x: { ar: 'إكس', en: 'X' },
  close: { ar: 'إغلاق', en: 'Close' },
  loading: { ar: 'بيفتح…', en: 'Opening…' },
  previewNote: {
    ar: 'دي معاينة حقيقية للموقع نفسه. لو مش بيفتح، افتحه في تاب جديد.',
    en: 'This is the real site, live. If it will not open here, open it in a new tab.'
  },
  blocked: {
    ar: 'الموقع ده مش بيسمح يفتح جوه صفحة تانية.',
    en: 'This site does not allow opening inside another page.'
  },
  openNewTab: { ar: 'افتح في تاب جديد', en: 'Open in a new tab' },
  rights: { ar: 'كل الحقوق محفوظة', en: 'All rights reserved' },
  lang: { ar: 'EN', en: 'ع' },
  home: { ar: 'الرئيسية', en: 'Home' },
  services: { ar: 'الخدمات', en: 'Services' },
  letsTalk: { ar: 'كلّمني', en: "Let's talk" },
  menu: { ar: 'القائمة', en: 'Menu' },
  allProjects: { ar: 'كل المشاريع', en: 'All projects' },
  viewAll: { ar: 'شوف كل المشاريع', en: 'See all projects' },
  readMore: { ar: 'اقرأ المزيد عني', en: 'More about me' }
};

/* ============================================================
   صفحة My — نبذة عن محمد
   كل كلام البايو هنا. لتوسيعها: ضيف عنصر جديد في BIO.paragraphs
   ============================================================ */
var BIO = {
  title: { ar: 'نبذة عني', en: 'About me' },
  lead: {
    ar: 'مصمم جرافيك، وخبير تسويق (CMO)، وميديا باير، وبشتغل في إدارة السوشيال ميديا والإعلانات الممولة.',
    en: 'Graphic designer, CMO and marketing expert, and professional media buyer. I work in social media management and sponsored ads.'
  },
  paragraphs: [
    {
      ar: 'أسّست وبندير كوين إس إس كيو تي جي، شركة أدوات مطبخ، من سنة 2020، ومقرها في تلا، المنوفية، مصر.',
      en: 'I founded and run Queen SSQ TG, a cookware business, since 2020, based in Tala, Menoufia, Egypt.'
    },
    {
      ar: 'المواقع اللي في صفحة المشاريع من شغلي: كوين إس إس كيو تي جي، وأبو خليل لقطع غيار السيارات، وجميلة للملابس.',
      en: 'The sites on the projects page are my work: Queen SSQ TG, Abu Khalil for spare parts, and Jameela for clothing.'
    }
  ],
  experienceLabel: { ar: 'الخبرة', en: 'Experience' },
  educationLabel: { ar: 'التعليم', en: 'Education' },
  skillsLabel: { ar: 'المهارات', en: 'Skills' },
  primarySkillsLabel: { ar: 'أهم المهارات', en: 'Top skills' },
  otherSkillsLabel: { ar: 'مهارات تانية', en: 'Other skills' },
  experience: [
    {
      org: { ar: 'كوين إس إس كيو تي جي', en: 'Queen SSQ TG' },
      role: { ar: 'كبير مسؤولي التسويق (CMO)', en: 'Chief Marketing Officer (CMO)' },
      period: { ar: '2023 — دلوقتي', en: '2023 — Present' },
      note: { ar: 'بدوام كامل، من مقر الشركة.', en: 'Full time, from the company HQ.' }
    },
    {
      org: { ar: 'Nest Academy of Management Education', en: 'Nest Academy of Management Education' },
      role: { ar: 'كبير مسؤولي التسويق (CMO)', en: 'Chief Marketing Officer (CMO)' },
      period: { ar: 'سبتمبر 2022 — دلوقتي', en: 'Sep 2022 — Present' },
      note: { ar: '', en: '' }
    },
    {
      org: { ar: 'CMOx (شركة CMO بالمشاركة)', en: 'CMOx — The Fractional CMO Company' },
      role: { ar: 'CMO · استراتيجية تسويق · نمو البراند', en: 'CMO · Marketing strategy · Brand growth' },
      period: { ar: 'سبتمبر 2026 — دلوقتي', en: 'Sep 2026 — Present' },
      note: { ar: 'تحليل سلوك المستهلك، التسويق الرقمي، ونمو الإيرادات.', en: 'Consumer insights, digital marketing and revenue growth.' }
    },
    {
      org: { ar: 'wmasat.com (ومسات)', en: 'wmasat.com' },
      role: { ar: 'تسويق رقمي — فريلانسر', en: 'Digital marketing — freelance' },
      period: { ar: '', en: '' },
      note: { ar: '', en: '' }
    }
  ],
  education: [
    {
      school: { ar: 'جامعة السادات', en: 'Sadat University' },
      degree: { ar: 'ليسانس كلية التربية', en: 'Bachelor of Education' },
      period: { ar: '2018 — 2022', en: '2018 — 2022' }
    }
  ],
  skills: {
    primary: [
      { ar: 'عمليات تسويقية', en: 'Marketing operations' },
      { ar: 'التسويق المتكامل', en: 'Integrated marketing' },
      { ar: 'الإعلانات', en: 'Advertising' },
      { ar: 'اتصالات التسويق', en: 'Marketing communications' }
    ],
    other: [
      { ar: 'استراتيجية CMO', en: 'CMO strategy' },
      { ar: 'لوحة تحليلات', en: 'Analytics dashboard' },
      { ar: 'قمع التحويل', en: 'Conversion funnel' },
      { ar: 'استراتيجية الدخول للسوق', en: 'GTM strategy' },
      { ar: 'بحث المستهلك', en: 'Consumer research' },
      { ar: 'خطة النمو', en: 'Growth plan' },
      { ar: 'استراتيجية CRM', en: 'CRM strategy' },
      { ar: 'استراتيجية البراند', en: 'Brand strategy' },
      { ar: 'تدقيق تسويقي', en: 'Marketing audit' },
      { ar: 'إدارة قسم التسويق', en: 'Marketing department' },
      { ar: 'ذكاء مهني وقيادي', en: 'Professional & leadership intelligence' }
    ]
  },
  cta: { ar: 'كلّمني على واتساب', en: 'Message me on WhatsApp' }
};

/* ============================================================
   الصفحة الرئيسية — نصوص وأقسام
   ============================================================ */
var HERO = {
  kicker: { ar: 'مرحبا، أنا', en: "Hello, I'm" },
  title: {
    ar: 'مصمم جرافيك · خبير تسويق (CMO) · ميديا باير',
    en: 'Graphic designer · CMO & marketing expert · Media buyer'
  },
  line: {
    ar: 'ببني مواقع وحملات إعلانية بتحوّل الانتباه لمبيعات.',
    en: 'I build websites and ad campaigns that turn attention into sales.'
  },
  badge: { ar: 'متاح للعمل الحر', en: 'Available for freelance' },
  ctaPrimary: { ar: 'شوف المشاريع', en: 'View my work' },
  ctaSecondary: { ar: 'كلّمني على واتساب', en: 'Message me on WhatsApp' },
  photo: '/img/portrait.webp',
  initials: 'MA'
};

var ABOUT = {
  label: { ar: 'عني', en: 'About me' },
  heading: {
    ar: 'مصمم وميديا باير من تلا، المنوفية',
    en: 'A designer and media buyer based in Tala, Menoufia'
  },
  skillsLabel: { ar: 'اللي بشتغل فيه', en: 'What I work in' }
};

var SKILLS = [
  { icon: 'design', name: { ar: 'جرافيك ديزاين', en: 'Graphic design' } },
  { icon: 'chart', name: { ar: 'تسويق و CMO', en: 'Marketing & CMO' } },
  { icon: 'target', name: { ar: 'ميديا باينج', en: 'Media buying' } },
  { icon: 'share', name: { ar: 'سوشيال ميديا وإعلانات ممولة', en: 'Social media & sponsored ads' } },
  { icon: 'code', name: { ar: 'بناء مواقع', en: 'Websites' } }
];

var SERVICES = {
  label: { ar: 'الخدمات', en: 'Services' },
  heading: { ar: 'أشتغل في إيه', en: 'What I do' },
  sub: {
    ar: 'أربع مجالات، وكل واحدة بتكمّل التانية: التصميم، والتسويق، والإعلانات، والموقع اللي بيجمعهم.',
    en: 'Four areas that work together: the design, the marketing, the ads, and the site that holds them.'
  },
  items: [
    {
      icon: 'design',
      name: { ar: 'جرافيك ديزاين', en: 'Graphic design' },
      desc: {
        ar: 'تصميم بصريات وهوية بصرية للسوشيال ميديا والإعلانات والمطبوعات.',
        en: 'Visuals and brand identity for social media, ads and print.'
      }
    },
    {
      icon: 'chart',
      name: { ar: 'تسويق و CMO', en: 'Marketing & CMO' },
      desc: {
        ar: 'خطط تسويق وإدارة الحملات من الفكرة لحد النتيجة.',
        en: 'Marketing plans and campaigns managed from idea to result.'
      }
    },
    {
      icon: 'target',
      name: { ar: 'ميديا باينج', en: 'Media buying' },
      desc: {
        ar: 'إدارة ميزانيات الإعلانات ومتابعة الأداء على المنصات.',
        en: 'Ad budgets managed and performance tracked across platforms.'
      }
    },
    {
      icon: 'share',
      name: { ar: 'سوشيال ميديا وإعلانات ممولة', en: 'Social media & sponsored ads' },
      desc: {
        ar: 'إدارة صفحات وحملات ممولة على السوشيال ميديا.',
        en: 'Pages and sponsored campaigns run on social media.'
      }
    }
  ]
};

var STATS = {
  label: { ar: 'أرقام حقيقية', en: 'Real numbers' },
  items: [
    { value: '4+', label: { ar: 'سنين خبرة في التسويق', en: 'Years in marketing' } },
    { value: '3', label: { ar: 'شركات بشتغل معاها', en: 'Companies' } },
    { value: '12', label: { ar: 'مواقع منشورة', en: 'Live sites' } },
    { value: '4', label: { ar: 'مجالات بشتغل فيها', en: 'Areas of work' } }
  ]
};

var WORKS = {
  label: { ar: 'أعمالي', en: 'Featured work' },
  heading: { ar: 'مواقع شغالة على النت', en: 'Live sites, live now' },
  sub: {
    ar: 'حداشر موقع اتعملوا من الأول للآخر. تقدر تفتح أي واحد وتجرّبه.',
    en: 'Eleven sites built end to end. Open any of them and try it.'
  }
};

var CONTACT = {
  label: { ar: 'تواصل', en: 'Contact' },
  heading: { ar: 'خلّينا نشتغل مع بعض', en: "Let's work together" },
  line: {
    ar: 'لو عندك فكرة موقع أو حملة إعلانية، ابعتلي وأنا برد عليك.',
    en: 'Have a site or a campaign in mind? Send it over and I will get back to you.'
  },
  fields: {
    name: { ar: 'اسمك', en: 'Your name' },
    email: { ar: 'إيميلك (اختياري)', en: 'Your email (optional)' },
    message: { ar: 'رسالتك', en: 'Your message' }
  },
  send: { ar: 'ابعت على واتساب', en: 'Send on WhatsApp' },
  note: {
    ar: 'الزرار بيفتح واتساب برسالة جاهزة فيها اللي كتبته. الموقع مش بيبعت إيميل بنفسه.',
    en: 'The button opens WhatsApp with your message ready to send. The site does not send email itself.'
  },
  empty: {
    ar: 'اكتب اسمك ورسالتك الأول.',
    en: 'Add your name and message first.'
  },
  orReach: { ar: 'أو كلّمني مباشرة', en: 'Or reach me directly' }
};

/* ============================================================
   مقالات — منشورات لينكد إن
   كل منشور: id, date, url, title, body (زي ما هو مكتوب)
   ============================================================ */
var ARTICLES = {
  label: { ar: 'مقالات', en: 'Articles' },
  heading: { ar: 'منشوراتي على لينكد إن', en: 'My LinkedIn posts' },
  sub: {
    ar: 'سلسلة منشورات عن التسويق وسلوك المستهلك — نماذج وأدوات بتفرق في الشغل الحقيقي.',
    en: 'A series of posts on marketing and consumer behaviour — models and tools that make a difference in real work.'
  },
  note: {
    ar: 'المنشورات منشورة زي ما كتبتها بالظبط. تقدر تقراها هنا أو تفتحها على لينكد إن.',
    en: 'The posts are published exactly as written. Read them here or open them on LinkedIn.'
  },
  read: { ar: 'اقرأ المنشور', en: 'Read the post' },
  open: { ar: 'افتح على لينكد إن', en: 'Open on LinkedIn' },
  back: { ar: 'كل المقالات', en: 'All articles' },
  items: [
    {
        "id": "7510552721561788416",
        "date": "2026-09-29",
        "url": "https://ae.linkedin.com/posts/mohamed-alkassas-341033435_aida-marketing-digitalmarketing-activity-7510552721561788416-gy00",
        "title": "كيف تجعل شخصًا لا يعرف علامتك يتحول إلى عميل؟",
        "body": "كيف تجعل شخصًا لا يعرف علامتك يتحول إلى عميل؟\n\nهنا تأتي واحدة من أشهر نماذج التسويق:\n\nAIDA Model\n\nAttention → Interest → Desire → Action\n\n🔹 Attention\nاجذب انتباه العميل.\n\n🔹 Interest\nاجعله مهتمًا بما تقدمه.\n\n🔹 Desire\nحوّل الاهتمام إلى رغبة حقيقية.\n\n🔹 Action\nاجعله يعرف الخطوة التالية بوضوح.\n\nالمشكلة أن بعض الحملات تتوقف عند:\n\nAttention + Clicks\n\nلكن الـ CMO يهتم بما يحدث بعد ذلك:\n\nAttention → Interest → Desire → Action → Customer → Revenue\n\nلذلك عند تصميم أي Campaign أسأل:\n\nهل جذبت الانتباه؟\nهل صنعت اهتمامًا؟\nهل بنيت الرغبة؟\nهل جعلت الـ Action سهلًا؟\n\n🎯 الإعلان الجيد يجذب الانتباه.\n\nالإعلان الذكي يحوّل الانتباه إلى قرار.\n\n#AIDA #Marketing #DigitalMarketing #MarketingStrategy #CMO"
    },
    {
        "id": "7510915124833144833",
        "date": "2026-09-30",
        "url": "https://ae.linkedin.com/posts/mohamed-alkassas-341033435_socialproof-marketingpsychology-consumerbehavior-activity-7510915124833144833-jIa_",
        "title": "هل لاحظت أن Review من عميل حقيقي قد يكون أقوى من إعلان كامل؟",
        "body": "هل لاحظت أن Review من عميل حقيقي قد يكون أقوى من إعلان كامل؟\n\nالسبب هو:\n\nSocial Proof\n\nعندما يكون العميل غير متأكد من القرار، فإنه غالبًا يبحث عن إشارات تساعده على معرفة:\n\n\"هل أشخاص آخرون وثقوا بهذه العلامة؟\"\n\nلذلك تصبح عناصر مثل:\n\nReviews + Ratings + Testimonials + UGC + Case Studies\n\nجزءًا مهمًا من عملية بناء الثقة.\n\nالمعادلة:\n\nSocial Proof → Trust → Lower Friction → Higher Conversion\n\nلكن هناك قاعدة مهمة:\n\n❌ لا تصنع Social Proof مزيفًا.\n\nلأن:\n\nShort-Term Conversion لا يساوي Long-Term Trust.\n\nالهدف ليس أن تجعل العميل يشتري فقط.\n\nالهدف أن تجعله يقول:\n\n\"أشخاص مثلي جربوا المنتج ونجحت تجربتهم.\"\n\n🎯 Marketing لا يبني الثقة بالكلام فقط… بل بالأدلة.\n\n#SocialProof #MarketingPsychology #ConsumerBehavior #MarketingStrategy #CMO #CustomerExperience #DigitalMarketing #Conversion"
    },
    {
        "id": "7510958256803139585",
        "date": "2026-09-30",
        "url": "https://ae.linkedin.com/posts/mohamed-alkassas-341033435_%D9%83%D9%8A%D9%81-%D8%A7%D8%B3%D8%AA%D8%B7%D8%A7%D8%B9%D8%AA-%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A3%D9%86-%D8%AA%D8%A8%D9%86%D9%8A-%D9%88%D8%A7%D8%AD%D8%AF%D8%A9-%D9%85%D9%86-%D8%A3%D9%82%D9%88%D9%89-activity-7510958256803139585-U_wJ",
        "title": "كيف استطاعت الإمارات أن تبني واحدة من أقوى العلامات الوطنية في العالم؟ 🇦🇪",
        "body": "كيف استطاعت الإمارات أن تبني واحدة من أقوى العلامات الوطنية في العالم؟ 🇦🇪\n\nالإمارات لم تسوّق نفسها على أنها «وجهة سياحية» فقط…\n\nبل بنت Nation Brand تجمع بين:\n\nالسياحة + الاستثمار + الأعمال + الفخامة + الابتكار + الأمن + التجربة.\n\nولهذا أصبحت السياحة جزءًا من استراتيجية وطنية طويلة المدى، ضمن الاستراتيجية الوطنية للسياحة 2031 التي تتضمن 25 مبادرة وسياسة لدعم القطاع السياحي.\n\nكيف تعمل الاستراتيجية الإماراتية؟\n\n1️⃣ Positioning واضح\n\nالإمارات تربط اسمها في ذهن العالم بـ:\n\nLuxury + Safety + Business + Innovation + Experience\n\nأي أنها لا تبيع «رحلة» فقط…\n\nبل تبيع مكانًا يريد الإنسان أن يكون جزءًا منه.\n\n2️⃣ تحويل البنية التحتية إلى Marketing Assets\n\nالمطارات، الفنادق، الوجهات، مراكز التسوق، الفعاليات، وسائل النقل والمعالم الحديثة…\n\nكلها أصبحت جزءًا من تجربة العميل.\n\n3️⃣ Experience Marketing\n\nالسائح يستطيع الانتقال من:\n\n🏙️ City Experience\n🏜️ Desert Experience\n🏖️ Beach Experience\n🛍️ Shopping\n🍽️ Gastronomy\n🎭 Culture\n🏎️ Sports & Events\n\nفي رحلة واحدة.\n\nوهذا يظهر بوضوح في طريقة تسويق دبي وأبوظبي لتجارب متعددة بدل الاعتماد على معلم سياحي واحد.\n\n4️⃣ Global Campaigns\n\nمن الحملات الوطنية مثل أجمل شتاء في العالم إلى الحملات المحلية في دبي وأبوظبي، يتم استخدام المواسم والفعاليات والتجارب لصناعة أسباب جديدة للزيارة.\n\nواليوم تستمر الحملات في تقديم الإمارات كوجهة شتوية، ترفيهية، ثقافية وفاخرة.\n\n5️⃣ Marketing Beyond Tourism\n\nوهنا النقطة الأهم:\n\nالإمارات لا تريد من الشخص أن يزورها فقط.\n\nبل تريد أن:\n\nيزورها → ينفق فيها → يستثمر فيها → يبدأ عملًا فيها → يعود إليها.\n\nوهنا يتحول Tourism Marketing إلى Economic Growth Marketing.\n\nالمعادلة الإماراتية:\n\nNATION BRANDING\n\n↓\n\nPOSITIONING\n\n↓\n\nINFRASTRUCTURE + EXPERIENCE\n\n↓\n\nGLOBAL MARKETING\n\n↓\n\nTOURISM\n\n↓\n\nINVESTMENT\n\n↓\n\nBUSINESS GROWTH\n\n↓\n\nLONG-TERM BRAND VALUE\n\n🎯 درس الـ CMO\n\nأقوى Destination Brand ليست التي تقول:\n\n«لدينا أماكن جميلة.»\n\nبل التي تجعل العميل يقول:\n\n«أنا أريد أن أكون هناك.»\n\nالإمارات لم تسوّق مكانًا فقط…\n\nبل بنت Brand اسمها الإمارات. 🇦🇪\n\nوهذا هو الفرق بين:\n\nTourism Marketing\n\nو\n\nNation Brand Strategy."
    },
    {
        "id": "7511277467706519552",
        "date": "2026-10-01",
        "url": "https://ae.linkedin.com/posts/mohamed-alkassas-341033435_scarcity-marketingpsychology-consumerbehavior-activity-7511277467706519552-ZT2R",
        "title": "لماذا نشعر أحيانًا أن المنتج أصبح أكثر قيمة عندما نعرف أنه محدود؟",
        "body": "لماذا نشعر أحيانًا أن المنتج أصبح أكثر قيمة عندما نعرف أنه محدود؟\n\nهذه هي فكرة:\n\nScarcity Principle\n\nعندما يشعر العميل أن الفرصة قد تختفي، تزداد Urgency لاتخاذ القرار.\n\nمثل:\n\nLimited Time\nLimited Quantity\nExclusive Access\n\nلكن هناك فرق كبير:\n\n❌ Scarcity مصطنعة → تضر الثقة.\n\n✅ Scarcity حقيقية → تزيد الإلحاح.\n\nالمعادلة:\n\nScarcity → Urgency → Faster Decision\n\nلكن الـ CMO لا يسأل فقط:\n\n\"كيف أجعل العميل يشتري الآن؟\"\n\nبل يسأل:\n\n\"كيف أخلق Urgency بدون أن أضر بالـ Brand Trust؟\"\n\nلأن الحملة الناجحة تحقق:\n\nConversion + Customer Trust\n\nوليس Conversion فقط.\n\n#Scarcity #MarketingPsychology #ConsumerBehavior #MarketingStrategy #CMO #DigitalMarketing #ConversionRate #BrandTrust"
    },
    {
        "id": "7511639872600928256",
        "date": "2026-10-02",
        "url": "https://ae.linkedin.com/posts/mohamed-alkassas-341033435_lossaversion-marketingpsychology-consumerbehavior-activity-7511639872600928256-rZcW",
        "title": "هل الخوف من خسارة شيء أقوى من الرغبة في الحصول على شيء؟",
        "body": "هل الخوف من خسارة شيء أقوى من الرغبة في الحصول على شيء؟\n\nهذه واحدة من أهم الأفكار في علم سلوك المستهلك:\n\nLoss Aversion\n\nالإنسان قد يتفاعل بقوة مع فكرة:\n\n\"ماذا سأخسر إذا لم أفعل؟\"\n\nأكثر من:\n\n\"ماذا سأكسب إذا فعلت؟\"\n\nلذلك يمكن أن تختلف قوة الرسالة:\n\n❌ \"احصل على العرض.\"\n\nعن:\n\n✅ \"لا تفوّت العرض.\"\n\nلكن الاستخدام الذكي لهذه الفكرة لا يعني التخويف أو التلاعب.\n\nبل يعني أن توضح للعميل تكلفة عدم اتخاذ القرار عندما تكون حقيقية.\n\nالمعادلة:\n\nPerceived Loss → Urgency → Decision\n\n🎯 الـ Marketer الذكي لا يبيع المميزات فقط.\n\nبل يفهم:\n\nWhat does the customer fear losing?\n\n#LossAversion #MarketingPsychology #ConsumerBehavior #MarketingStrategy #CMO #CustomerInsight #DigitalMarketing #GrowthMarketing"
    },
    {
        "id": "7512368409939042304",
        "date": "2026-10-04",
        "url": "https://ae.linkedin.com/posts/mohamed-alkassas-341033435_anchoringeffect-pricingstrategy-consumerbehavior-activity-7512368409939042304-Rms9",
        "title": "هل أول سعر يراه العميل يمكن أن يغير طريقة تقييمه للأسعار التالية؟",
        "body": "هل أول سعر يراه العميل يمكن أن يغير طريقة تقييمه للأسعار التالية؟\n\nنعم.\n\nوهنا يظهر:\n\nAnchoring Effect\n\nالـ Anchor هو نقطة مرجعية يستخدمها العميل لا شعوريًا عند تقييم الخيارات.\n\nمثال:\n\nالسعر المرجعي: 1,000\nالسعر الحالي: 650\n\nهنا يصبح الـ 1,000 نقطة مقارنة تجعل 650 يبدو أكثر جاذبية.\n\nالمعادلة:\n\nReference Point → Perceived Value → Price Evaluation → Decision\n\nلكن هناك شرط أساسي:\n\nالمرجع يجب أن يكون حقيقيًا وواضحًا.\n\nلأن التسعير المضلل قد يحقق Conversion قصير المدى…\n\nلكنه يضر:\n\nTrust + Brand Equity + Customer Relationship\n\n🎯 الـ CMO لا يدير السعر فقط.\n\nبل يدير Perceived Value.\n\n#AnchoringEffect #PricingStrategy #ConsumerBehavior #MarketingPsychology #CMO #MarketingStrategy #BrandValue #DigitalMarketing"
    },
    {
        "id": "7512730808915537921",
        "date": "2026-10-05",
        "url": "https://ae.linkedin.com/posts/mohamed-alkassas-341033435_decoyeffect-pricingstrategy-consumerbehavior-activity-7512730808915537921-one3",
        "title": "هل إضافة خيار ثالث يمكن أن تغيّر قرار العميل؟",
        "body": "هل إضافة خيار ثالث يمكن أن تغيّر قرار العميل؟\n\nنعم، وهذه هي فكرة:\n\nDecoy Effect\n\nمثال بسيط:\n\n🥤 Small = 20\n🥤 Medium = 35\n🥤 Large = 37\n\nوجود الـ Medium يجعل الـ Large يبدو أكثر قيمة مقارنة به.\n\nوهنا لا يتعلق الأمر بالمنتج فقط…\n\nبل بـ:\n\nChoice Architecture\n\nأي كيفية تصميم الخيارات أمام العميل.\n\nالمعادلة:\n\nChoice Design → Perceived Value → Preference → Decision\n\n🎯 الـ Marketer لا يسأل فقط:\n\n\"ماذا نبيع؟\"\n\nبل يسأل:\n\n\"كيف نعرض الخيارات حتى يستطيع العميل اتخاذ قرار أفضل؟\"\n\nوهنا يتحول التسعير من مجرد أرقام إلى جزء من Marketing Strategy.\n\n#DecoyEffect #PricingStrategy #ConsumerBehavior #MarketingPsychology #CMO #MarketingStrategy #CustomerBehavior #GrowthMarketing"
    },
    {
        "id": "7513093187889049600",
        "date": "2026-10-06",
        "url": "https://ae.linkedin.com/posts/mohamed-alkassas-341033435_consumerbehavior-theoryofplannedbehavior-activity-7513093187889049600--NHQ",
        "title": "قد يريد العميل منتجك… ومع ذلك لا يشتريه. لماذا؟",
        "body": "قد يريد العميل منتجك… ومع ذلك لا يشتريه. لماذا؟\n\nهنا تساعدنا:\n\nTheory of Planned Behavior\n\nالسلوك يتأثر بثلاثة عناصر رئيسية:\n\n**Attitude\n\n+ Subjective Norms\n+ Perceived Behavioral Control**\n\nبمعنى:\n\n🔹 Attitude\nما رأي العميل في المنتج؟\n\n🔹 Social Influence\nماذا يعتقد الأشخاص المهمون بالنسبة له؟\n\n🔹 Perceived Control\nهل يستطيع شراء المنتج واستخدامه بسهولة؟\n\nلذلك قد تكون المشكلة ليست في المنتج نفسه…\n\nبل في:\n\n**Trust\n\n+ Social Influence\n+ Ease of Action**\n\nالمعادلة:\n\nDesire + Social Influence + Ease → Behavioral Intention → Action\n\n🎯 لذلك عند بناء Campaign لا أسأل:\n\n\"هل العميل يريد المنتج؟\"\n\nفقط.\n\nبل أسأل:\n\n\"ما الذي يمنعه من اتخاذ الخطوة؟\"\n\n#ConsumerBehavior #TheoryOfPlannedBehavior #MarketingPsychology #MarketingStrategy #CMO #CustomerInsight #DigitalMarketing #ConversionRate"
    },
    {
        "id": "7513455650358673409",
        "date": "2026-10-07",
        "url": "https://ae.linkedin.com/posts/mohamed-alkassas-341033435_prospecttheory-marketingpsychology-consumerbehavior-activity-7513455650358673409-Y_Nv",
        "title": "هل يمكن أن يكون العرض نفسه جذابًا لشخص وغير جذاب لشخص آخر؟",
        "body": "هل يمكن أن يكون العرض نفسه جذابًا لشخص وغير جذاب لشخص آخر؟\n\nنعم.\n\nوهنا تأتي:\n\nProspect Theory\n\nالعميل لا يقيم المكاسب والخسائر بناءً على القيمة المالية فقط.\n\nبل يتأثر أيضًا بـ:\n\nPerception + Reference Point + Framing\n\nأي أن طريقة تقديم العرض يمكن أن تؤثر على كيفية إدراك العميل له.\n\nنفس المنتج…\n\nنفس السعر…\n\nلكن طريقة التواصل مختلفة.\n\nقد يتغير:\n\nPerceived Value → Emotional Response → Decision\n\nوهنا تظهر قوة الـ Marketing.\n\nلأن التسويق ليس فقط:\n\nWhat are we offering?\n\nبل أيضًا:\n\nHow does the customer perceive the offer?\n\nوهذه هي النقلة من:\n\nProduct Marketing\n\nإلى:\n\nCustomer Psychology\n\n🎯 الـ CMO الحقيقي لا يدير الرسائل فقط…\n\nبل يفهم كيف يفكر العميل قبل اتخاذ القرار.\n\nوفي النهاية:\n\nPsychology + Customer Insight + Data + Strategy + Creativity\n\n⬇️\n\nBetter Decisions → Better Experience → Higher Conversion → Higher LTV → Sustainable Growth\n\n#ProspectTheory #MarketingPsychology #ConsumerBehavior #MarketingStrategy #CMO #CustomerAnalytics #DigitalMarketing #GrowthMarketing #MarketingLeadership"
    }
]
};

var PROJECTS = [
  {
    "slug": "my-broduct-erp",
    "order": 0,
    "url": "https://my-broduct-erp-app.onrender.com/demo",
    "accent": "#0F766E",
    "latin": "MY BRODUCT ERP",
    "thumb": "/img/my-broduct-erp-1.webp",
    "shotCount": 1,
    "name": {
      "ar": "My broduct ERP — نظام إدارة المخازن",
      "en": "My broduct ERP — Warehouse management"
    },
    "type": {
      "ar": "نظام مخازن ومحاسبة",
      "en": "Warehouse & accounting system"
    },
    "summary": {
      "ar": "نظام مخازن ومحاسبة متكامل: مخازن متعددة، وأصناف وباركود، وحركات مخزنية موثّقة، وتحويلات بين المخازن، وجرد واعتماد، وفواتير بيع وشراء، ومحاسبة بقيد مزدوج، وتحليلات ومساعد أسئلة بالعربي، وصلاحيات لكل مخزن.",
      "en": "An integrated warehouse and accounting system: multiple stores, items and barcodes, documented stock movements, transfers between stores, stock counts and approval, sales and purchase invoices, double-entry accounting, analytics and an Arabic question assistant, with permissions for each store."
    },
    "idea": {
      "ar": "المخزون والحسابات كانوا متفرقين بين شيتات وأدوات. النظام بيجمعهم في مكان واحد: كل حركة داخلة أو خارجة مسجلة، وكل قيد محاسبي مربوط بيها، وكل مخزن ليه صلاحياته ومسؤوله.",
      "en": "Stock and accounts used to live in scattered sheets and tools. The system keeps them in one place: every movement in or out is recorded, every accounting entry is tied to it, and each store has its own permissions and responsible user."
    },
    "built": {
      "ar": [
        "مخازن متعددة، وكل مخزن بصلاحياته ومسؤوله.",
        "أصناف وباركود، وحركات مخزنية موثّقة بالوارد والصادر.",
        "تحويلات بين المخازن بمراحل اعتماد قبل ما تتحول.",
        "جرد واعتماد للفروق، وتقارير مخزون.",
        "فواتير بيع وشراء، ومحاسبة بقيد مزدوج.",
        "تحليلات، ومساعد أسئلة بالعربي بيرد من بيانات النظام."
      ],
      "en": [
        "Multiple stores, each with its own permissions and responsible user.",
        "Items and barcodes, with documented stock movements in and out.",
        "Transfers between stores that pass approval stages before they land.",
        "Stock counts and variance approval, plus stock reports.",
        "Sales and purchase invoices, with double-entry accounting.",
        "Analytics and an Arabic question assistant that answers from the system's own data."
      ]
    },
    "shots": [
      {
        "src": "/img/my-broduct-erp-1.webp",
        "alt": {
          "ar": "مميزات الموقع في My broduct ERP",
          "en": "Site features in My broduct ERP"
        }
      }
    ]
  },
  {
    "slug": "queenora",
    "order": 1,
    "url": "https://queenora.vercel.app",
    "accent": "#B01F1F",
    "latin": "QUEENORA",
    "thumb": "/img/queenora-1.webp",
    "shotCount": 1,
    "name": {
      "ar": "كوينورا",
      "en": "QUEENORA"
    },
    "type": {
      "ar": "متجر أدوات مطبخ ومنزل",
      "en": "Cookware & home store"
    },
    "summary": {
      "ar": "متجر أدوات مطبخ ومنزل — ستانلس ستيل وتيفال وجرانيت وألومنيوم وتيفلون — بعروض وخصومات وشحن مجاني، وسلة ومفضلة وحساب وتتبع طلب.",
      "en": "A cookware and home store — stainless steel, Tefal, granite, aluminium and Teflon — with offers, discounts and free shipping, plus a cart, favourites, an account and order tracking."
    },
    "idea": {
      "ar": "العميل بيدور على خامة معينة لمطبخه، فالمتجر مرتب بالأقسام حسب الخامة. كل صنف بسعره وخصمه وصورته، والطلب بيتابع من صفحة تتبع الطلب.",
      "en": "Customers come looking for a specific material for their kitchen, so the store is arranged by material. Each item shows its price, discount and photo, and an order can be followed from the tracking page."
    },
    "built": {
      "ar": [
        "أقسام حسب الخامة: ستانلس ستيل، تيفال، جرانيت، ألومنيوم، تيفلون.",
        "منتجات بسعر قبل وبعد الخصم، وإضافة للسلة أو المفضلة.",
        "سلة تسوق، وحساب شخصي، وتتبع الطلب.",
        "عروض وخصومات على المنتجات وشحن مجاني.",
        "زرار واتساب للتواصل من أي صفحة."
      ],
      "en": [
        "Sections by material: stainless steel, Tefal, granite, aluminium and Teflon.",
        "Products with the price before and after the discount, and add to cart or favourites.",
        "A cart, a personal account and order tracking.",
        "Product offers and discounts, with free shipping.",
        "A WhatsApp button from any page."
      ]
    },
    "shots": [
      {
        "src": "/img/queenora-1.webp",
        "alt": {
          "ar": "المنتجات والعروض في كوينورا",
          "en": "Products and offers in QUEENORA"
        }
      }
    ]
  },
  {
    "slug": "merchant-connect",
    "order": 2,
    "url": "https://merchant-connect-rho.vercel.app",
    "accent": "#7C3AED",
    "latin": "MERCHANT CONNECT",
    "thumb": "/img/merchant-connect-7.webp",
    "shotCount": 1,
    "name": {
      "ar": "تواصل التجار",
      "en": "Merchant Connect"
    },
    "type": {
      "ar": "لوحة إدارة تجار",
      "en": "Merchant management dashboard"
    },
    "summary": {
      "ar": "لوحة لإدارة التجار: إجمالي التجار، وأرقام واتساب، والمحافظات، والتجار المفضلين، ورسم لعمليات التواصل مع التجار آخر ٣٠ يوم.",
      "en": "A merchant management dashboard: total merchants, WhatsApp numbers, governorates, favourites, and a chart of merchant contacts over the last 30 days."
    },
    "idea": {
      "ar": "متابعة التجار كانت متفرقة. اللوحة بتجمعهم في شاشة واحدة: كام تاجر، وكام رقم واتساب، وفي أي محافظة، ومين المفضل، ومعاهم تواصل قد إيه.",
      "en": "Keeping track of merchants was scattered. The dashboard puts them on one screen: how many merchants, how many WhatsApp numbers, which governorates, who is a favourite, and how much contact there has been."
    },
    "built": {
      "ar": [
        "نظرة عامة: إجمالي التجار، أرقام واتساب، المحافظات، والتجار المفضلون.",
        "رسم بياني لعمليات التواصل مع التجار آخر ٣٠ يوم.",
        "إضافة تاجر جديد من اللوحة.",
        "بحث سريع بالاسم أو الرقم (Ctrl + K)، ووضع ليلي.",
        "حالة التجار وقائمة بكل الأرقام."
      ],
      "en": [
        "An overview: total merchants, WhatsApp numbers, governorates and favourites.",
        "A chart of merchant contacts over the last 30 days.",
        "Adding a new merchant from the dashboard.",
        "Quick search by name or number (Ctrl + K), and a dark mode.",
        "Merchant status and a list of every number."
      ]
    },
    "shots": [
      {
        "src": "/img/merchant-connect-7.webp",
        "alt": {
          "ar": "مميزات الموقع في تواصل التجار",
          "en": "Site features in Merchant Connect"
        }
      }
    ]
  },
  {
    "slug": "quinora-insight",
    "order": 3,
    "url": "https://quinora-insight.web.app",
    "accent": "#9E0015",
    "latin": "QUINORA INSIGHT",
    "thumb": "/img/quinora-insight-3.webp",
    "shotCount": 1,
    "name": {
      "ar": "كوينورا إنسايت",
      "en": "Quinora Insight"
    },
    "type": {
      "ar": "لوحة تحكم تحليلات",
      "en": "Analytics dashboard"
    },
    "summary": {
      "ar": "لوحة تحكم Quinora Insight لحلول الأعمال الذكية — محمية بحساب النشاط، والدخول بالبريد وكلمة المرور لعرض بيانات النشاط.",
      "en": "The Quinora Insight smart business dashboard — protected by a business account, with email and password sign-in to see the business data."
    },
    "idea": {
      "ar": "بيانات النشاط محتاجة شاشة واحدة محمية. اللوحة بتدخل بحساب النشاط، ومفيش أي بيانات بتظهر من غير تسجيل دخول.",
      "en": "Business data needs one protected screen. The dashboard signs in with the business account, and nothing shows without signing in."
    },
    "built": {
      "ar": [
        "تسجيل دخول بحساب النشاط (بريد وكلمة مرور).",
        "شاشة دخول بهوية Quinora Insight.",
        "اللوحة مقفولة — مفيش بيانات بتظهر من غير تسجيل دخول."
      ],
      "en": [
        "Business account sign-in (email and password).",
        "A sign-in screen in the Quinora Insight identity.",
        "The dashboard stays locked — nothing shows without signing in."
      ]
    },
    "shots": [
      {
        "src": "/img/quinora-insight-3.webp",
        "alt": {
          "ar": "مميزات الموقع في كوينورا إنسايت",
          "en": "Site features in Quinora Insight"
        }
      }
    ]
  },
  {
    "slug": "my-vs-markit",
    "order": 4,
    "url": "https://my-vs-markit.vercel.app",
    "accent": "#E11D2E",
    "latin": "MY VS MARKIT",
    "thumb": "/img/my-vs-markit-6.webp",
    "shotCount": 1,
    "name": {
      "ar": "ماي في إس ماركت",
      "en": "My VS Markit"
    },
    "type": {
      "ar": "مقارنة أسعار وربحية",
      "en": "Price comparison & profit"
    },
    "summary": {
      "ar": "منصة لمقارنة أسعار المنتجات ومتابعة مصادرها وتحليل هامش الربح: أقل سعر وأفضل متجر وربح محسوب في لوحة مقارنة واحدة.",
      "en": "A platform for comparing product prices, following their sources and analysing margin: lowest price, best store and calculated profit in one comparison panel."
    },
    "idea": {
      "ar": "قرار الشراء والبيع محتاج مقارنة سريعة. المنصة بتجمع المنتج ومصادره في لوحة مقارنة واحدة، وبتطلع أقل سعر وأفضل متجر والربح المحسوب من المصادر المصرح بها بس.",
      "en": "Buying and selling decisions need a fast comparison. The platform puts a product and its sources into one comparison panel and shows the lowest price, the best store and the calculated profit, from authorised sources only."
    },
    "built": {
      "ar": [
        "بحث ومقارنة أسعار المنتجات في لوحة مقارنة واحدة.",
        "أقل سعر وأفضل متجر وربح محسوب لكل منتج.",
        "متابعة مصادر الأسعار — المصادر المصرح بها فقط.",
        "تحليل الأسعار وهامش الربح، وحسابات محمية.",
        "الأسعار في النسخة الحالية عيّنة توضيحية وليست عروضًا مباشرة."
      ],
      "en": [
        "Search and price comparison in one comparison panel.",
        "Lowest price, best store and calculated profit for each product.",
        "Following price sources — authorised sources only.",
        "Price and margin analysis, with protected accounts.",
        "Prices in this version are illustrative samples, not live offers."
      ]
    },
    "shots": [
      {
        "src": "/img/my-vs-markit-6.webp",
        "alt": {
          "ar": "مميزات الموقع في ماي في إس ماركت",
          "en": "Site features in My VS Markit"
        }
      }
    ]
  },
    {
    slug: 'queen',
    "order": 5,
    "thumb": "/img/queen-1.webp",
    "shotCount": 3,
    url: 'https://queen-ssq-tg.web.app',
    accent: '#C9A24A',
    name: { ar: 'كوين إس إس كيو تي جي', en: 'Queen SSQ TG' },
    latin: 'QUEEN SSQ TG',
    type: { ar: 'متجر إلكتروني', en: 'Online store' },
    summary: {
      ar: 'متجر كامل لأدوات المطبخ والمنزل — تيفال وجرانيت وستانلس ستيل — بلوحة تحكم للمالك، حساب للعملاء، وسلة طلبات توصل على واتساب.',
      en: 'A full cookware and home store — Tefal, granite and stainless steel — with an owner panel, customer accounts and a cart that orders over WhatsApp.'
    },
    idea: {
      ar: 'الشركة كانت بتبيع على فيسبوك وواتساب. المطلوب موقع يليق بحجم الشركة، يعرض المنتجات والضمان والسياسات بوضوح، ويفتح بسرعة على الموبايل.',
      en: 'The company sold through Facebook and WhatsApp. They needed a site that matched the size of the business, showed products, warranty and policies clearly, and opened fast on a phone.'
    },
    built: {
      ar: [
        'أقسام كاملة: تيفال، جرانيت، ستانلس ستيل، ومنتجات، وعروض.',
        'لوحة تحكم للمالك يضيف منها المنتجات والصور بنفسه.',
        'حساب للعميل بتسجيل دخول، وسلة طلبات توصل على واتساب أو تليجرام أو إيميل.',
        'صفحة ضمان ١٥ سنة، وسياسات الشحن والاسترجاع، وخريطة توصيل لكل محافظات مصر.',
        'نسخة تطبيق أندرويد بتشتغل من نفس الموقع.',
        'كل الصفحات مصممة للموبايل الأول وبتحميل سريع.'
      ],
      en: [
        'Full category pages: Tefal, granite, stainless steel, products and offers.',
        'An owner control panel to add products and photos without a developer.',
        'Customer accounts with sign-in, and a cart that orders over WhatsApp, Telegram or email.',
        'A 15-year warranty page, shipping and returns policies, and a delivery map for all of Egypt.',
        'An Android app that runs from the same site.',
        'Mobile-first pages built to load fast.'
      ]
    },
    shots: [
      { src: '/img/queen-1.webp', alt: { ar: 'الصفحة الرئيسية لمتجر كوين', en: 'Queen store home page' } },
      { src: '/img/queen-2.webp', alt: { ar: 'أقسام المتجر', en: 'Store categories' } },
      { src: '/img/queen-3.webp', alt: { ar: 'عروض المناسبات', en: 'Seasonal offers' } }
    ]
  },
  {
    slug: 'abu-khalil',
    "order": 6,
    "thumb": "/img/abukhalil-1.webp",
    "shotCount": 3,
    url: 'https://abukhalil.web.app',
    accent: '#D9A521',
    name: { ar: 'أبو خليل', en: 'Abu Khalil' },
    latin: 'ABU KHALIL',
    type: { ar: 'متجر قطع غيار', en: 'Parts store' },
    summary: {
      ar: 'متجر قطع غيار التوك توك والموتوسيكلات: أقسام كاملة، منتجات هانكو، بحث عن القطعة، وطلب مباشر على واتساب.',
      en: 'A tuk-tuk and motorcycle spare parts store: full categories, Hanco products, parts search, and direct ordering on WhatsApp.'
    },
    idea: {
      ar: 'محل قطع غيار في تلا بيبيع لسكان المنطقة. الموقع بيوسّع الدايرة: يعرض الأقسام والمنتجات، ويخلّي أي حد يعرف القطعة اللي محتاجها ويطلبها من غير ما يروح المحل.',
      en: 'A spare parts shop in Tala serving the local area. The site widens the circle: it shows the categories and products, and lets anyone find the part they need and order it without a trip to the shop.'
    },
    built: {
      ar: [
        'أقسام قطع الغيار: كباليات، إطارات وجواريز، روت وفلاتر، بطاريات، وإضاءة وكهرباء.',
        'منتجات هانكو بصور وأسماء، من غير أسعار.',
        'بحث عن القطعة أو القسم، وطلب مباشر على واتساب أو مكالمة.',
        'أربع لغات: عربي وإنجليزي وفرنسي وصيني.',
        'لوحة تحكم للمالك، وتطبيق يتثبت على الموبايل.',
        'ريلز للمنتجات، وخريطة المحل، وكود QR للمشاركة.'
      ],
      en: [
        'Parts categories: chains, tyres and rims, oils and filters, batteries, lighting and electrics.',
        'Hanco products with photos and names, no prices.',
        'Search by part or category, and direct ordering on WhatsApp or by call.',
        'Four languages: Arabic, English, French and Chinese.',
        'An owner control panel, and an app that installs on the phone.',
        'Product reels, a shop map, and a QR code to share.'
      ]
    },
    shots: [
      { src: '/img/abukhalil-1.webp', alt: { ar: 'الصفحة الرئيسية لموقع أبو خليل', en: 'Abu Khalil home page' } },
      { src: '/img/abukhalil-2.webp', alt: { ar: 'منتجات هانكو', en: 'Hanco products' } },
      { src: '/img/abukhalil-3.webp', alt: { ar: 'أقسام قطع الغيار', en: 'Parts categories' } }
    ]
  },
  {
    slug: 'jameela',
    "order": 7,
    "thumb": "/img/jameela-1.webp",
    "shotCount": 3,
    url: 'https://jameela-eg-shop.web.app',
    accent: '#B98C6E',
    name: { ar: 'جميلة', en: 'Jameela' },
    latin: 'JAMEELA',
    type: { ar: 'متجر ملابس', en: 'Clothing store' },
    summary: {
      ar: 'متجر ملابس حريمي وبناتي وأطفال: أقسام كاملة، صفحات موسمية، تتبع طلب بالاسم، وطلب على واتساب.',
      en: 'A women’s, girls’ and kids’ clothing store: full categories, seasonal pages, order tracking by name, and ordering on WhatsApp.'
    },
    idea: {
      ar: 'براند ملابس في تلا. الموقع بيحوّل تجربة المحل لتجربة أونلاين كاملة: تشوف الموديلات، تسأل عن مقاس، تطلب، وتتابع طلبك — كله من الموبايل.',
      en: 'A clothing brand in Tala. The site turns the shop experience into a full online one: browse the pieces, ask about a size, order, and track the order — all from a phone.'
    },
    built: {
      ar: [
        'أقسام حريمي وبناتي وأطفال، وأكسسوارات وأحذية.',
        'لوحة تحكم للمالك بالمنتجات والمخزون لكل مقاس، والطلبات.',
        'تتبع الطلب باسم العميل على واتساب.',
        'صفحات موسمية (رمضان والعيد والمدارس) وصفحة جهاز العروسة.',
        'صفحات الجملة والوظائف والعروض والاستبدال والضمان.',
        'تطبيق يتثبت على الموبايل، ونسخ إنجليزي وفرنسي وإيطالي.'
      ],
      en: [
        'Women’s, girls’ and kids’ sections, plus accessories and shoes.',
        'An owner panel for products, per-size stock and orders.',
        'Order tracking by customer name on WhatsApp.',
        'Seasonal pages (Ramadan, Eid, school) and a bridal trousseau page.',
        'Wholesale, jobs, offers, exchange and warranty pages.',
        'An installable app, with English, French and Italian versions.'
      ]
    },
    shots: [
      { src: '/img/jameela-1.webp', alt: { ar: 'الصفحة الرئيسية لمتجر جميلة', en: 'Jameela store home page' } },
      { src: '/img/jameela-2.webp', alt: { ar: 'تشكيلة الموسم', en: 'Seasonal collection' } },
      { src: '/img/jameela-3.webp', alt: { ar: 'منتجات المتجر', en: 'Store products' } }
    ]
  },
  {
    slug: 'tejarti',
    "order": 8,
    "thumb": "/img/tejarti-5.webp",
    "shotCount": 1,
    url: 'https://tejarti.web.app',
    accent: '#D6B25E',
    name: { ar: 'تجارتي', en: 'Tejarti' },
    latin: 'TEJARTI',
    type: { ar: 'نظام إدارة محل', en: 'Shop management system' },
    summary: {
      ar: 'نظام إدارة محل أدوات منزلية: الأطقم بالوارد والصادر، المخزون وقيمته، الديون، الإقرار الضريبي، القيود المزدوجة والعملات المتعددة، ودليل سوق مكتوب ومسموع لأسواق الأواني في مصر.',
      en: 'A housewares shop system: sets in and out, stock and its value, debts, tax filing, double entry and multiple currencies, plus a written and spoken market guide to Egypt’s cookware markets.'
    },
    idea: {
      ar: 'المحل بيمشي على أطقم، وكل طقم ليه أنواع وقطع وسعر. النظام بيسجّل كل حركة داخلة وخارجة، ورصيد كل نوع، وقيمة المخزون، والأرقام اللي بتفرق آخر الشهر — وكل الأسعار بيدخّلها صاحب المحل بنفسه، مفيش سعر متألّف.',
      en: 'The shop runs on sets, and every set has types, pieces and a price. The system records every movement in and out, each type’s balance, stock value and the numbers that matter at month end — and every price is entered by the owner himself, none invented.'
    },
    built: {
      ar: [
        'تسجيل الأطقم بالوارد والصادر، ورصيد كل نوع بالطقم والقطعة.',
        'المخزون وقيمته، والأصناف اللي تحت الحد الأدنى، وإعادة الطلب التلقائي.',
        'المبيعات والربح، والديون على العملاء وللموردين، والمصاريف.',
        'الإقرار الضريبي، والقيود المزدوجة، والعملات المتعددة، والمستندات.',
        'تسجيل الصنف بالصوت أو بكاميرا الباركود، ومسح بالباركود، والباتش وتواريخ الانتهاء.',
        'دليل السوق: أدلة مكتوبة ومسموعة لأسواق الأواني في مصر — أبو النمرس، سوق الأدوات المنزلية في مصر، دليل الأواني، دليل الأواني المستوردة.',
        'تطبيق ويب بيتثبت على الموبايل (PWA)، بواجهة عربية من اليمين للشمال وتصميم داكن وذهبي.'
      ],
      en: [
        'Sets recorded in and out, with each type’s balance in sets and in pieces.',
        'Stock and its value, items under the minimum level, and automatic reordering.',
        'Sales and profit, money owed by customers and to suppliers, and expenses.',
        'Tax filing, double-entry journals, multiple currencies and documents.',
        'Recording an item by voice or by barcode camera, barcode scanning, batch and expiry dates.',
        'A market guide: written and spoken guides to Egypt’s cookware markets — Abu El-Nomros, the housewares market in Egypt, the cookware guide, and the imported cookware guide.',
        'An installable web app (PWA) with an Arabic right-to-left interface and a dark and gold design.'
      ]
    },
    shots: [
      { src: '/img/tejarti-5.webp', alt: { ar: 'مميزات الموقع في تجارتي', en: 'Site features in Tejarti' } }
    ]
  },
  {
    "slug": "moderator-orders",
    "order": 9,
    "url": "https://moderator-orders-ssq.web.app",
    "thumb": "/img/moderator-3.webp",
    "shotCount": 1,
    "accent": "#C9A227",
    "latin": "MODERATOR ORDERS",
    "name": {
      "ar": "مودريتور أوردر",
      "en": "Moderator Orders"
    },
    "type": {
      "ar": "نظام أوردرات وشحن",
      "en": "Orders & shipping system"
    },
    "summary": {
      "ar": "نظام للفريق: حافظة الأوردرات وحافظة الشحن في مكان واحد، ونسخ بيانات الشحن جاهزة بضغطة واحدة.",
      "en": "A team system: the orders wallet and the shipping wallet in one place, with shipping details copied ready in one tap."
    },
    "idea": {
      "ar": "الشحن بيمشي على أوردرات كتير في نفس الوقت، وبيانات الشحن بتتكتب بإيدها كل مرة. النظام بيجمع الأوردرات وحافظة الشحن، وبياخد بيانات الشحن جاهزة للّصق برة النظام.",
      "en": "Shipping runs on many orders at once, and the shipping details got retyped every time. The system keeps the orders and the shipping wallet together, and copies the shipping details ready to paste outside it."
    },
    "built": {
      "ar": [
        "تسجيل دخول للفريق، وشاشة واحدة للأوردرات وحافظة الشحن.",
        "حافظة شحن بتتنقل فيها بين الأوردرات اللي بتتشحن.",
        "زرار نسخ بيانات الشحن جاهزة للّصق برة النظام.",
        "استعادة كلمة السر من شاشة الدخول.",
        "بيتثبت على الموبايل كتطبيق بملء الشاشة (PWA)، بواجهة عربية من اليمين للشمال."
      ],
      "en": [
        "Team sign-in, with the orders and the shipping wallet on one screen.",
        "A shipping wallet to move through the orders going out.",
        "One tap to copy the shipping details ready to paste elsewhere.",
        "Password recovery from the sign-in screen.",
        "Installs on a phone as a full-screen app (PWA), with an Arabic right-to-left interface."
      ]
    },
    "shots": [
      {
        "src": "/img/moderator-3.webp",
        "alt": {
          "ar": "مميزات الموقع في مودريتور أوردر",
          "en": "Site features in Moderator Orders"
        }
      }
    ]
  },
  {
    "slug": "queen-fatora",
    "order": 10,
    "url": "https://queen-fatora-ssq.web.app",
    "thumb": "/img/queen-fatora-3.webp",
    "shotCount": 1,
    "accent": "#7C1D2E",
    "latin": "QUEEN FATORA",
    "name": {
      "ar": "كوين فاتورة",
      "en": "Queen Fatora"
    },
    "type": {
      "ar": "نظام فواتير",
      "en": "Invoicing system"
    },
    "summary": {
      "ar": "نظام فواتير Queen Ssq Tg: إصدار الفواتير من الموقع، بحساب دخول، وواجهة عربية كريمية وذهبية.",
      "en": "The Queen Ssq Tg invoicing system: invoices issued from the site, with sign-in and a cream and gold Arabic interface."
    },
    "idea": {
      "ar": "الفاتورة كانت بتتعمل بإيدها كل مرة. النظام بجمع إصدار الفواتير في موقع واحد، بيفتح من الموبايل زي التطبيق، وكل واحد ليه حسابه.",
      "en": "Invoices were made by hand each time. The system brings invoicing into one site that opens on a phone like an app, with an account for each user."
    },
    "built": {
      "ar": [
        "تسجيل دخول بحساب لكل مستخدم، واستعادة كلمة السر.",
        "إصدار الفواتير من الموقع نفسه.",
        "واجهة عربية من اليمين للشمال بتصميم كريمي وذهبي.",
        "بيتثبت على الموبايل كتطبيق بملء الشاشة (PWA)."
      ],
      "en": [
        "Sign-in with an account for each user, and password recovery.",
        "Invoices issued from the site itself.",
        "An Arabic right-to-left interface in a cream and gold design.",
        "Installs on a phone as a full-screen app (PWA)."
      ]
    },
    "shots": [
      {
        "src": "/img/queen-fatora-3.webp",
        "alt": {
          "ar": "مميزات الموقع في كوين فاتورة",
          "en": "Site features in Queen Fatora"
        }
      }
    ]
  },
  {
    "slug": "goout-att",
    "order": 11,
    "url": "https://goout-att-ssq.web.app",
    "thumb": "/img/goout-attendance-4.webp",
    "shotCount": 1,
    "accent": "#B3123A",
    "latin": "GO / OUT",
    "name": {
      "ar": "GO / OUT — الحضور والانصراف",
      "en": "GO / OUT — Attendance"
    },
    "type": {
      "ar": "نظام حضور وانصراف",
      "en": "Attendance system"
    },
    "summary": {
      "ar": "نظام حضور وانصراف بالشيفتات: الوقت من ساعة السيرفر، والشيفت بيتحدد تلقائي، وتقرير يومي بالحضور والغياب والتأخير والانصراف بدري.",
      "en": "A shift-based attendance system: time comes from the server clock, the shift is picked automatically, and a daily report covers attendance, absence, lateness and early leave."
    },
    "idea": {
      "ar": "الشيفتات بتتحدد بالساعة، والتسجيل بإيد بيسب غلط. النظام بياخد الوقت من ساعة السيرفر، ويعرف الشيفت لوحده (٨ص–٨م أو ٨م–٨ص)، ويطلع تقرير باللي حضروا واللي اتأخروا.",
      "en": "Shifts run on the clock, and signing in by hand leaves errors. The system takes the time from the server clock, works out the shift itself (8am-8pm or 8pm-8am), and reports who came and who was late."
    },
    "built": {
      "ar": [
        "تسجيل حضور وانصراف من ساعة السيرفر، والشيفت بيتحدد تلقائي.",
        "تقرير يومي: حضور، غياب، تأخير، وانصراف بدري.",
        "سيلفي للمراجعة للموظفين اللي أجهزتهم مش بتدعم البصمة.",
        "بصمة للأجهزة، وتنبيهات التحقق من المحاولات الفاشلة.",
        "سجل الموظف، وتصحيح الانصراف الناقص، وتصدير CSV.",
        "بيتثبت على الموبايل كتطبيق بملء الشاشة (PWA)، بواجهة عربية من اليمين للشمال."
      ],
      "en": [
        "Attendance in and out from the server clock, with the shift picked automatically.",
        "A daily report: present, absent, late and early leave.",
        "A selfie for review for staff whose devices cannot do a fingerprint.",
        "Device fingerprints, and alerts for failed verification attempts.",
        "Each employee log, correcting a missing checkout, and CSV export.",
        "Installs on a phone as a full-screen app (PWA), with an Arabic right-to-left interface."
      ]
    },
    "shots": [
      {
        "src": "/img/goout-attendance-4.webp",
        "alt": {
          "ar": "مميزات الموقع في GO / OUT",
          "en": "Site features in GO / OUT"
        }
      }
    ]
  }
];
