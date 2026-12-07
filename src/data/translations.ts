export type Language = 'en' | 'ar' | 'so' | 'am';
export type AppId = 'student' | 'fitness' | 'business' | 'hospitality';
export type ProjectCategory = 'all' | AppId;

export interface PortfolioTranslation {
  navWork: string;
  navServices: string;
  navProcess: string;
  navAbout: string;
  navFaq: string;
  navContact: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  mockupTag: string;
  mockupTitle: string;
  mockupSub: string;
  workHeading: string;
  workSubheading: string;
  filterAll: string;
  filterStudent: string;
  filterFitness: string;
  filterBusiness: string;
  filterHospitality: string;
  workStudentTitle: string;
  workStudentDesc: string;
  workStudentF1: string;
  workStudentF2: string;
  workStudentF3: string;
  workFitnessTitle: string;
  workFitnessDesc: string;
  workFitnessF1: string;
  workFitnessF2: string;
  workFitnessF3: string;
  workBusinessTitle: string;
  workBusinessDesc: string;
  workBusinessF1: string;
  workBusinessF2: string;
  workBusinessF3: string;
  workHospitalityTitle: string;
  workHospitalityDesc: string;
  workHospitalityF1: string;
  workHospitalityF2: string;
  workHospitalityF3: string;
  viewDetails: string;
  workNextTitle: string;
  workNextDesc: string;
  servicesHeading: string;
  servicesSubheading: string;
  svcAppTitle: string;
  svcAppDesc: string;
  svcDesignTitle: string;
  svcDesignDesc: string;
  svcWebTitle: string;
  svcWebDesc: string;
  svcSystemTitle: string;
  svcSystemDesc: string;
  langShowcaseHeading: string;
  langShowcaseSubheading: string;
  langShowcaseBadge: string;
  langSoTitle: string;
  langSoSub: string;
  langTrySo: string;
  langAmTitle: string;
  langAmSub: string;
  langTryAm: string;
  processHeading: string;
  processSubheading: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;
  aboutHeading: string;
  aboutStory1: string;
  aboutStory2: string;
  aboutTagline: string;
  citiesHeading: string;
  cityHargeisa: string;
  countrySomaliland: string;
  cityMogadishu: string;
  countrySomalia: string;
  cityJigjiga: string;
  countryEthiopia: string;
  cityMore: string;
  cityMoreSub: string;
  metricsHeading: string;
  metricsSubheading: string;
  metricsBadge: string;
  statApps: string;
  statClients: string;
  statCities: string;
  statUsers: string;
  testimonialsHeading: string;
  testimonialsSubheading: string;
  storiesCountBadge: string;
  test1Quote: string;
  test1Role: string;
  test2Quote: string;
  test2Role: string;
  faqHeading: string;
  faqSubheading: string;
  faq1Q: string;
  faq1A: string;
  faq2Q: string;
  faq2A: string;
  faq3Q: string;
  faq3A: string;
  faq4Q: string;
  faq4A: string;
  requestHeading: string;
  requestSubheading: string;
  formName: string;
  formPhone: string;
  formEmail: string;
  formType: string;
  optMobile: string;
  optWeb: string;
  optDesign: string;
  optSystem: string;
  formMessage: string;
  formSubmit: string;
  formSuccess: string;
  directHeading: string;
  socialHeading: string;
  footerCopy: string;
  // Project Detail UI labels
  backToWork: string;
  ctaSimilar: string;
  ctaWhatsapp: string;
  appTabStudent: string;
  appTabFitness: string;
  appTabBusiness: string;
  appTabHospitality: string;
  attrPlatformLabel: string;
  attrCitiesLabel: string;
  attrTimelineLabel: string;
  attrStatusLabel: string;
  featuresHeading: string;
}

export const TRANSLATIONS: Record<Language, PortfolioTranslation> = {
  en: {
    navWork: 'Our Work',
    navServices: 'Services',
    navProcess: 'Process',
    navAbout: 'About',
    navFaq: 'FAQ',
    navContact: 'Request',
    heroBadge: 'Hargeisa · Mogadishu · Jigjiga',
    heroTitle: 'Turning Bold Ideas Into High-Craft Mobile Apps & Web Experiences',
    heroSubtitle:
      'We design and engineer fast, intuitive mobile applications, websites, and custom software systems for ambitious founders, universities, and businesses across East Africa.',
    heroPrimaryCta: 'Request Your App',
    heroSecondaryCta: 'See Our Work',
    mockupTag: 'Vxcoders Studio',
    mockupTitle: 'Campus & Business Suite',
    mockupSub: 'Live in Hargeisa, Mogadishu & Jigjiga',
    workHeading: 'Our Work',
    workSubheading:
      'Purpose-built apps and digital platforms crafted for real communities and growing enterprises.',
    filterAll: 'All',
    filterStudent: 'Student',
    filterFitness: 'Fitness',
    filterBusiness: 'Business',
    filterHospitality: 'Hospitality',
    workStudentTitle: 'University Student Assistant',
    workStudentDesc:
      'Timetables, GPA calculator, exam reminders, and campus announcements unified in one fast mobile companion.',
    workStudentF1: 'Offline lecture schedules & room alerts',
    workStudentF2: 'Semester GPA & credit simulator',
    workStudentF3: 'Languages: Somali, Amharic, Arabic, English',
    workFitnessTitle: 'Gym Assistant',
    workFitnessDesc:
      'Workout routines, membership renewals, trainer bookings, and progress tracking tailored for modern fitness clubs.',
    workFitnessF1: 'Custom workout plans & body metrics',
    workFitnessF2: 'QR check-in & subscription renewal alerts',
    workFitnessF3: 'Languages: Somali, Amharic, Arabic, English',
    workBusinessTitle: 'Attendance & Absence App',
    workBusinessDesc:
      'Smart staff and school check-ins with leave requests, instant absence alerts, and monthly HR attendance reports.',
    workBusinessF1: 'One-tap staff & classroom check-ins',
    workBusinessF2: 'Automated leave approvals & monthly PDF',
    workBusinessF3: 'Languages: Somali, Amharic, Arabic, English',
    workHospitalityTitle: 'Digital Menu for Cafes & Hotels',
    workHospitalityDesc:
      'Interactive multilingual QR menus with instant price updates, dish photos, and table-side order requests.',
    workHospitalityF1: 'Instant QR scan with zero app install',
    workHospitalityF2: 'Live price & availability dashboard',
    workHospitalityF3: 'Languages: Somali, Amharic, Arabic, English',
    viewDetails: 'View Details →',
    workNextTitle: 'Your Next App Belongs Here',
    workNextDesc: 'More client launches are on the way—start your project with us today.',
    servicesHeading: 'Services',
    servicesSubheading: 'End-to-end design and software engineering tailored to your industry.',
    svcAppTitle: 'Mobile App Development',
    svcAppDesc:
      'Native and cross-platform iOS & Android apps engineered for speed, offline resilience, and seamless user journeys.',
    svcDesignTitle: 'UI/UX & Graphic Design',
    svcDesignDesc:
      'Modern interfaces, interactive prototypes, brand identities, and visual systems that make your product unforgettable.',
    svcWebTitle: 'Websites & Web Platforms',
    svcWebDesc:
      'Responsive, SEO-optimized company sites, e-commerce storefronts, and cloud dashboards built to convert.',
    svcSystemTitle: 'Custom Management Systems',
    svcSystemDesc:
      'Tailored software for schools, retail shops, gyms, and hotels—automating billing, inventory, and daily operations.',
    langShowcaseHeading: 'Multilingual Support Showcase',
    langShowcaseSubheading:
      'Every app and system ships with native Somali and Amharic interfaces alongside Arabic (RTL) and English.',
    langShowcaseBadge: '4 Native Languages',
    langSoTitle: 'Somali · Soomaali',
    langSoSub: 'Hargeisa · Mogadishu · Borama',
    langTrySo: 'Preview in Somali →',
    langAmTitle: 'Amharic · አማርኛ',
    langAmSub: 'Jigjiga · Addis Ababa · Dire Dawa',
    langTryAm: 'Preview in Amharic →',
    processHeading: 'How We Work',
    processSubheading: 'A transparent four-stage workflow from first sketch to long-term support.',
    step1Title: 'Idea',
    step1Desc: 'We listen to your goals, map user needs, and define a clear product roadmap.',
    step2Title: 'Design',
    step2Desc: 'We craft interactive UI/UX prototypes so you can see and test every screen early.',
    step3Title: 'Build',
    step3Desc: 'Our engineers write clean, scalable code and test thoroughly across real devices.',
    step4Title: 'Launch & Support',
    step4Desc: 'We publish to app stores, train your team, and provide ongoing updates and care.',
    aboutHeading: 'About Vxcoders',
    aboutStory1:
      'Vxcoders is a dedicated team of designers and software engineers passionate about building world-class digital products in the Horn of Africa.',
    aboutStory2:
      'From university campuses to bustling cafes and fitness centers, we partner closely with local and regional organizations to replace manual paperwork with fast, reliable software.',
    aboutTagline: 'Built locally, engineered to global standards.',
    citiesHeading: 'Where We Worked',
    cityHargeisa: 'Hargeisa',
    countrySomaliland: 'Somaliland',
    cityMogadishu: 'Mogadishu',
    countrySomalia: 'Somalia',
    cityJigjiga: 'Jigjiga',
    countryEthiopia: 'Ethiopia',
    cityMore: 'And More Cities',
    cityMoreSub: 'Borama · Berbera · Remote',
    metricsHeading: 'Measured Regional Impact',
    metricsSubheading: 'Real adoption across universities, gyms, offices, and hospitality venues.',
    metricsBadge: '10k–100k+ User Reach',
    statApps: 'Apps & Systems Built',
    statClients: 'Happy Clients',
    statCities: 'Cities Served',
    statUsers: 'Active App Users',
    testimonialsHeading: 'Client Stories',
    testimonialsSubheading: 'What founders and directors say about partnering with Vxcoders.',
    storiesCountBadge: '85+ Stories',
    test1Quote:
      '"Vxcoders turned our student portal idea into a fast, intuitive mobile app. Our students use it every single day for schedules and exam updates."',
    test1Role: 'Academic Coordinator · Hargeisa',
    test2Quote:
      '"Our digital QR menu and hotel system elevated the guest experience immediately. Updates take seconds and support has been rock solid."',
    test2Role: 'Hospitality Director · Mogadishu',
    faqHeading: 'Frequently Asked Questions',
    faqSubheading: 'Clear answers on pricing, timelines, languages, and post-launch care.',
    faq1Q: 'How much does it cost to build an app or website?',
    faq1A:
      'Every project is scoped to your exact features and budget. After a quick discovery chat, we send a transparent fixed-price proposal with milestone payments.',
    faq2Q: 'How long does development take?',
    faq2A:
      'Modern websites and digital menus typically launch in 2–3 weeks. Full mobile apps and custom management systems take 4–8 weeks depending on complexity.',
    faq3Q: 'Can you build apps in Arabic, Somali, English, and Amharic?',
    faq3A:
      'Yes! Multilingual support—including full Right-to-Left (RTL) Arabic layouts, Somali, English, and Amharic—is built into our workflow from day one.',
    faq4Q: 'Do you provide support after launch?',
    faq4A:
      'Absolutely. Every launch includes staff training, bug-fix coverage, and optional ongoing maintenance plans for updates and new features.',
    requestHeading: 'Request Your App',
    requestSubheading: 'Tell us about your project and we will get back to you within 24 hours.',
    formName: 'Name',
    formPhone: 'Phone Number',
    formEmail: 'Email',
    formType: 'App Type',
    optMobile: 'Mobile App (iOS & Android)',
    optWeb: 'Website / Web Platform',
    optDesign: 'UI/UX & Brand Design',
    optSystem: 'Custom System (School / Shop / Gym / Hotel)',
    formMessage: 'Message',
    formSubmit: 'Send Request',
    formSuccess: 'Thank you! Your request has been received. We will reach out shortly.',
    directHeading: 'Direct Channels',
    socialHeading: 'Follow Vxcoders',
    footerCopy: '© 2026 Vxcoders. All rights reserved.',
    backToWork: 'Back to Our Work',
    ctaSimilar: 'Request Similar App',
    ctaWhatsapp: 'Ask on WhatsApp',
    appTabStudent: 'Student Assistant',
    appTabFitness: 'Gym Assistant',
    appTabBusiness: 'Attendance App',
    appTabHospitality: 'Hotel & Cafe Menu',
    attrPlatformLabel: 'Platform',
    attrCitiesLabel: 'Cities',
    attrTimelineLabel: 'Timeline',
    attrStatusLabel: 'Status',
    featuresHeading: 'Key Capabilities',
  },
  ar: {
    navWork: 'أعمالنا',
    navServices: 'خدماتنا',
    navProcess: 'آلية العمل',
    navAbout: 'من نحن',
    navFaq: 'الأسئلة الشائعة',
    navContact: 'اطلب تطبيقك',
    heroBadge: 'هرجيسا · مقديشو · جيجيغا',
    heroTitle: 'نحوّل أفكارك الطموحة إلى تطبيقات ومواقع رقمية فائقة الجودة',
    heroSubtitle:
      'نصمم ونبرمج تطبيقات الهاتف، المواقع الإلكترونية، والأنظمة المخصصة لرواد الأعمال والجامعات والشركات في شرق أفريقيا.',
    heroPrimaryCta: 'اطلب تطبيقك الآن',
    heroSecondaryCta: 'شاهد أعمالنا',
    mockupTag: 'استوديو Vxcoders',
    mockupTitle: 'حزمة الجامعات والأعمال',
    mockupSub: 'متاحة في هرجيسا ومقديشو وجيجيغا',
    workHeading: 'أعمالنا',
    workSubheading: 'تطبيقات ومنصات رقمية صُممت خصيصاً لخدمة المجتمعات والشركات المتنامية.',
    filterAll: 'الكل',
    filterStudent: 'الطلاب',
    filterFitness: 'اللياقة',
    filterBusiness: 'الأعمال',
    filterHospitality: 'الضيافة',
    workStudentTitle: 'مساعد الطالب الجامعي',
    workStudentDesc:
      'جداول المحاضرات، حاسبة المعدل، تنبيهات الامتحانات، وإعلانات الحرم الجامعي في تطبيق واحد سريع.',
    workStudentF1: 'جداول المحاضرات دون إنترنت وتنبيهات القاعات',
    workStudentF2: 'حاسبة المعدل الفصلي والتراكمي',
    workStudentF3: 'اللغات: الصومالية، الأمهرية، العربية، الإنجليزية',
    workFitnessTitle: 'مساعد النادي الرياضي',
    workFitnessDesc:
      'جداول التمارين، تجديد الاشتراكات، حجز المدربين، وتتبع التقدم المصمم للأندية الرياضية الحديثة.',
    workFitnessF1: 'خطط تمارين مخصصة وتتبع القياسات',
    workFitnessF2: 'تسجيل الدخول عبر QR وتنبيهات التجديد',
    workFitnessF3: 'اللغات: الصومالية، الأمهرية، العربية، الإنجليزية',
    workBusinessTitle: 'تطبيق الحضور والغياب',
    workBusinessDesc:
      'تسجيل حضور ذكي للموظفين والمدارس مع طلبات الإجازات وتنبيهات الغياب وتقارير الموارد البشرية.',
    workBusinessF1: 'تسجيل حضور الموظفين والطلاب بنقرة واحدة',
    workBusinessF2: 'اعتماد الإجازات وتقارير PDF الشهرية',
    workBusinessF3: 'اللغات: الصومالية، الأمهرية، العربية، الإنجليزية',
    workHospitalityTitle: 'قائمة رقمية للمقاهي والفنادق',
    workHospitalityDesc:
      'قوائم QR تفاعلية متعددة اللغات مع تحديث فوري للأسعار وصور الأطباق وطلبات الطاولة.',
    workHospitalityF1: 'مسح QR فوري دون الحاجة لتثبيت تطبيق',
    workHospitalityF2: 'لوحة تحكم لتحديث الأسعار والأصناف فوراً',
    workHospitalityF3: 'اللغات: الصومالية، الأمهرية، العربية، الإنجليزية',
    viewDetails: 'عرض التفاصيل ←',
    workNextTitle: 'تطبيقك القادم مكانه هنا',
    workNextDesc: 'المزيد من المشاريع قيد الإطلاق—ابدأ مشروعك معنا اليوم.',
    servicesHeading: 'خدماتنا',
    servicesSubheading: 'تصميم وهندسة برمجيات متكاملة مصممة لقطاع عملك.',
    svcAppTitle: 'تطوير تطبيقات الهاتف',
    svcAppDesc: 'تطبيقات iOS وAndroid سريعة وموثوقة تعمل بسلاسة حتى مع ضعف الاتصال.',
    svcDesignTitle: 'تصميم UI/UX والجرافيك',
    svcDesignDesc: 'واجهات عصرية، نماذج تفاعلية، وهويات بصرية تمنح منتجك حضوراً لا يُنسى.',
    svcWebTitle: 'المواقع والمنصات الإلكترونية',
    svcWebDesc: 'مواقع شركات متجاوبة، متاجر إلكترونية، ولوحات تحكم سحابية سريعة.',
    svcSystemTitle: 'أنظمة إدارة مخصصة',
    svcSystemDesc:
      'برامج مخصصة للمدارس والمتاجر والأندية والفنادق لأتمتة الفواتير والعمليات اليومية.',
    langShowcaseHeading: 'عرض الدعم متعدد اللغات',
    langShowcaseSubheading:
      'كل تطبيق ونظام يدعم الصومالية والأمهرية أصلياً إلى جانب العربية (RTL) والإنجليزية.',
    langShowcaseBadge: '4 لغات أصلية',
    langSoTitle: 'الصومالية · Soomaali',
    langSoSub: 'هرجيسا · مقديشو · بوراما',
    langTrySo: 'معاينة بالصومالية ←',
    langAmTitle: 'الأمهرية · አማርኛ',
    langAmSub: 'جيجيغا · أديس أبابا · ديري داوا',
    langTryAm: 'معاينة بالأمهرية ←',
    processHeading: 'كيف نعمل',
    processSubheading: 'رحلة عمل واضحة من الفكرة الأولى حتى الإطلاق والدعم المستمر.',
    step1Title: 'الفكرة',
    step1Desc: 'نستمع لأهدافك، نحدد احتياجات المستخدمين، ونضع خارطة طريق واضحة.',
    step2Title: 'التصميم',
    step2Desc: 'نصمم نماذج أولية تفاعلية لتجربة كل شاشة قبل بدء البرمجة.',
    step3Title: 'البناء',
    step3Desc: 'يكتب مهندسونا كوداً نظيفاً وقابلاً للتوسع مع اختبار دقيق على الأجهزة.',
    step4Title: 'الإطلاق والدعم',
    step4Desc: 'ننشر التطبيق على المتاجر، ندرّب فريقك، ونوفر صيانة وتحديثات مستمرة.',
    aboutHeading: 'عن Vxcoders',
    aboutStory1:
      'Vxcoders فريق متخصص من المصممين ومهندسي البرمجيات الشغوفين ببناء منتجات رقمية عالمية المستوى في القرن الأفريقي.',
    aboutStory2:
      'من الجامعات إلى المقاهي والأندية الرياضية، نتعاون مع المؤسسات لاستبدال العمل الورقي بأنظمة سريعة وموثوقة.',
    aboutTagline: 'صُنع محلياً بمعايير هندسية عالمية.',
    citiesHeading: 'المدن التي عملنا بها',
    cityHargeisa: 'هرجيسا',
    countrySomaliland: 'أرض الصومال',
    cityMogadishu: 'مقديشو',
    countrySomalia: 'الصومال',
    cityJigjiga: 'جيجيغا',
    countryEthiopia: 'إثيوبيا',
    cityMore: 'ومدن أخرى',
    cityMoreSub: 'بوراما · بربرة · عن بُعد',
    metricsHeading: 'الأثر الإقليمي الملموس',
    metricsSubheading: 'استخدام حقيقي في الجامعات والأندية والشركات والفنادق.',
    metricsBadge: 'وصول 10k–100k+ مستخدم',
    statApps: 'تطبيق ونظام منجز',
    statClients: 'عميل سعيد',
    statCities: 'مدن مخدومة',
    statUsers: 'مستخدم نشط للتطبيقات',
    testimonialsHeading: 'آراء عملائنا',
    testimonialsSubheading: 'ماذا يقول المؤسسون والمديرون عن العمل مع Vxcoders.',
    storiesCountBadge: '+85 قصة نجاح',
    test1Quote:
      '"حوّل فريق Vxcoders فكرة بوابة الطلاب لدينا إلى تطبيق سريع وسهل الاستخدام يعتمد عليه طلابنا يومياً."',
    test1Role: 'منسقة أكاديمية · هرجيسا',
    test2Quote:
      '"القائمة الرقمية ونظام الفندق رفعا جودة تجربة ضيوفنا فوراً. التحديثات تستغرق ثوانٍ والدعم ممتاز."',
    test2Role: 'مدير ضيافة · مقديشو',
    faqHeading: 'الأسئلة الشائعة',
    faqSubheading: 'إجابات واضحة حول التكلفة والمدة واللغات والدعم بعد الإطلاق.',
    faq1Q: 'كم تبلغ تكلفة بناء تطبيق أو موقع إلكتروني؟',
    faq1A:
      'تُحدد التكلفة حسب المزايا المطلوبة. بعد جلسة استكشاف سريعة نقدم عرض سعر ثابت وواضح على دفعات.',
    faq2Q: 'كم يستغرق تنفيذ المشروع؟',
    faq2A:
      'تُطلق المواقع والقوائم الرقمية خلال 2–3 أسابيع، بينما تستغرق تطبيقات الهاتف والأنظمة الكاملة 4–8 أسابيع.',
    faq3Q: 'هل تدعمون العربية والصومالية والإنجليزية والأمهرية؟',
    faq3A: 'نعم! ندعم تعدد اللغات بالكامل بما في ذلك التخطيط من اليمين إلى اليسار (RTL) للغة العربية.',
    faq4Q: 'هل تقدمون دعماً فنياً بعد الإطلاق؟',
    faq4A: 'بالتأكيد. يشمل كل إطلاق تدريباً للفريق وضماناً للأعطال وخطط صيانة اختيارية.',
    requestHeading: 'اطلب تطبيقك',
    requestSubheading: 'أخبرنا عن مشروعك وسنتواصل معك خلال 24 ساعة.',
    formName: 'الاسم',
    formPhone: 'رقم الهاتف',
    formEmail: 'البريد الإلكتروني',
    formType: 'نوع المشروع',
    optMobile: 'تطبيق هاتف (iOS وAndroid)',
    optWeb: 'موقع أو منصة ويب',
    optDesign: 'تصميم UI/UX وهوية بصرية',
    optSystem: 'نظام مخصص (مدرسة / متجر / نادي / فندق)',
    formMessage: 'الرسالة',
    formSubmit: 'إرسال الطلب',
    formSuccess: 'شكراً لك! تم استلام طلبك بنجاح وسنتواصل معك قريباً.',
    directHeading: 'التواصل المباشر',
    socialHeading: 'تابع Vxcoders',
    footerCopy: '© 2026 Vxcoders. جميع الحقوق محفوظة.',
    backToWork: 'العودة إلى أعمالنا',
    ctaSimilar: 'اطلب تطبيقاً مشابهاً',
    ctaWhatsapp: 'تواصل عبر واتساب',
    appTabStudent: 'مساعد الطالب',
    appTabFitness: 'مساعد النادي',
    appTabBusiness: 'الحضور والغياب',
    appTabHospitality: 'قائمة الفنادق',
    attrPlatformLabel: 'المنصة',
    attrCitiesLabel: 'المدن',
    attrTimelineLabel: 'المدة',
    attrStatusLabel: 'الحالة',
    featuresHeading: 'المزايا الرئيسية',
  },
  so: {
    navWork: 'Shaqadeenna',
    navServices: 'Adeegyada',
    navProcess: 'Habka Shaqada',
    navAbout: 'Nagu Saabsan',
    navFaq: "Su'aalaha",
    navContact: 'Codso App',
    heroBadge: 'Hargeysa · Muqdisho · Jigjiga',
    heroTitle: 'Waxaan Fikradahaaga u Beddelnaa App-yo iyo Website-yo Casri ah',
    heroSubtitle:
      'Waxaan naqshadeynaa oo dhisnaa app-yada mobilka, website-yada, iyo nidaamyada gaarka ah ee jaamacadaha iyo ganacsiyada Geeska Afrika.',
    heroPrimaryCta: 'Codso App-kaaga',
    heroSecondaryCta: 'Eeg Shaqadeenna',
    mockupTag: 'Vxcoders Studio',
    mockupTitle: 'Nidaamka Jaamacadda & Ganacsiga',
    mockupSub: 'Ka shaqeeya Hargeysa, Muqdisho & Jigjiga',
    workHeading: 'Shaqadeenna',
    workSubheading: 'App-yo iyo nidaamyo dijitaal ah oo loogu talagalay bulshada iyo ganacsiyada kobcaya.',
    filterAll: 'Dhammaan',
    filterStudent: 'Arday',
    filterFitness: 'Jimicsi',
    filterBusiness: 'Ganacsi',
    filterHospitality: 'Martigelin',
    workStudentTitle: 'Caawiyaha Ardayga Jaamacadda',
    workStudentDesc:
      'Jadwalka xiisadaha, xisaabiyaha GPA, xasuusinta imtixaanka, iyo ogeysiisyada jaamacadda oo hal meel ku jira.',
    workStudentF1: 'Jadwalka xiisadaha offline & ogeysiiska hoolka',
    workStudentF2: 'Xisaabiyaha GPA-ga simistarka',
    workStudentF3: 'Luqadaha: Soomaali, Amxaari, Carabi, Ingiriis',
    workFitnessTitle: 'Caawiyaha Jimicsiga (Gym)',
    workFitnessDesc:
      'Qorshaha jimicsiga, cusboonaysiinta xubinnimada, ballansashada tababaraha, iyo la socodka horumarka.',
    workFitnessF1: 'Qorshaha jimicsiga & cabbirka jirka',
    workFitnessF2: 'Gelitaanka QR & ogeysiiska cusboonaysiinta',
    workFitnessF3: 'Luqadaha: Soomaali, Amxaari, Carabi, Ingiriis',
    workBusinessTitle: 'App-ka Imaanshaha & Maqnaanshaha',
    workBusinessDesc:
      'Diiwaangelinta shaqaalaha iyo ardayda, codsiyada fasaxa, iyo warbixinno degdeg ah oo maamulka ah.',
    workBusinessF1: 'Xaadirinta shaqaalaha iyo fasallada hal taabasho',
    workBusinessF2: 'Ansixinta fasaxa & warbixinno PDF ah',
    workBusinessF3: 'Luqadaha: Soomaali, Amxaari, Carabi, Ingiriis',
    workHospitalityTitle: 'Liiska Dijitaalka ah (Digital Menu)',
    workHospitalityDesc:
      'Liiska QR oo luqado badan leh, qiime degdeg loo beddelo, sawirrada cuntada, iyo dalabka miiska.',
    workHospitalityF1: 'Sawir QR degdeg ah iyadoon app la dejisan',
    workHospitalityF2: 'Beddelidda qiimaha iyo cuntada tooska ah',
    workHospitalityF3: 'Luqadaha: Soomaali, Amxaari, Carabi, Ingiriis',
    viewDetails: 'Eeg Faahfaahinta →',
    workNextTitle: 'App-kaaga Xiga Halkan Buu Ku Habboon Yahay',
    workNextDesc: 'Mashaariic cusub ayaa soo socda—maanta nala billow mashruucaaga.',
    servicesHeading: 'Adeegyada',
    servicesSubheading: 'Naqshad iyo barnaamij-dhis dhameystiran oo ku habboon ganacsigaaga.',
    svcAppTitle: 'Horumarinta App-yada Mobilka',
    svcAppDesc: 'App-yo iOS iyo Android ah oo degdeg ah, la isku halleyn karo, oo si fudud loogu shaqeysto.',
    svcDesignTitle: 'Naqshadeynta UI/UX & Sawirrada',
    svcDesignDesc: 'Wajiyo casri ah, tusaalooyin shaqeynaya, iyo sumad ganacsi oo soo jiidasho leh.',
    svcWebTitle: 'Website-yada & Goobaha Web-ka',
    svcWebDesc: 'Website-yo shirkadeed, dukaamo online ah, iyo dashboard-yo dhakhso u furma.',
    svcSystemTitle: 'Nidaamyo Maamul oo Gaar ah',
    svcSystemDesc: 'Barnaamijyo u gaar ah dugsiyada, dukaamada, gym-yada, iyo hoteellada.',
    langShowcaseHeading: 'Muujinta Taageerada Luqadaha Badan',
    langShowcaseSubheading:
      'App kasta iyo nidaam kasta wuxuu ku shaqeeyaa Soomaali iyo Amxaari iyadoo la socota Carabi (RTL) iyo Ingiriis.',
    langShowcaseBadge: '4 Luqadood oo Rasmi ah',
    langSoTitle: 'Soomaali · Somali',
    langSoSub: 'Hargeysa · Muqdisho · Boorama',
    langTrySo: 'Ku eeg Af-Soomaali →',
    langAmTitle: 'Amxaari · አማርኛ',
    langAmSub: 'Jigjiga · Addis Ababa · Dire Dawa',
    langTryAm: 'Ku eeg Af-Amxaari →',
    processHeading: 'Sida Aan u Shaqeyno',
    processSubheading: 'Afar tallaabo oo cad laga bilaabo fikrad ilaa taageero joogto ah.',
    step1Title: 'Fikrad',
    step1Desc: 'Waxaan dhageysanaa hadafkaaga waxaana dejinaa qorshe cad.',
    step2Title: 'Naqshad',
    step2Desc: 'Waxaan sameynaa naqshad horudhac ah si aad u aragto shaashad kasta.',
    step3Title: 'Dhisid',
    step3Desc: 'Injineerradeennu waxay qoraan koodh nadiif ah oo lagu tijaabiyey qalab dhab ah.',
    step4Title: 'Daahfur & Taageero',
    step4Desc:
      'Waxaan gelinaa Play Store/App Store, kooxdaada ayaan tababarnaa, waana ku garab taaganahay.',
    aboutHeading: 'Ku Saabsan Vxcoders',
    aboutStory1:
      'Vxcoders waa koox naqshadeeyayaal iyo injineerro ah oo u heellan dhisidda barnaamijyo tayo sare leh Geeska Afrika.',
    aboutStory2:
      'Laga bilaabo jaamacadaha ilaa maqaaxiyaha iyo xarumaha jimicsiga, waxaan shaqada waraaqaha u beddelnaa nidaamyo casri ah.',
    aboutTagline: 'Gudaha lagu dhisay, heer caalami ah.',
    citiesHeading: 'Magaalooyinka Aan Ka Shaqeynay',
    cityHargeisa: 'Hargeysa',
    countrySomaliland: 'Somaliland',
    cityMogadishu: 'Muqdisho',
    countrySomalia: 'Soomaaliya',
    cityJigjiga: 'Jigjiga',
    countryEthiopia: 'Itoobiya',
    cityMore: 'Iyo Magaalooyin Kale',
    cityMoreSub: 'Boorama · Berbera · Online',
    metricsHeading: 'Saamaynta Gobolka ee La Cabbiray',
    metricsSubheading:
      'Isticmaal dhab ah oo ka jira jaamacadaha, gym-yada, xafiisyada, iyo hoteellada.',
    metricsBadge: '10k–100k+ Isticmaalayaal',
    statApps: 'App & Nidaam La Dhisay',
    statClients: 'Macaamiil Ku Qanacsan',
    statCities: 'Magaalooyin La Gaaray',
    statUsers: 'Isticmaalayaasha Firfircoon',
    testimonialsHeading: 'Fikradaha Macaamiisha',
    testimonialsSubheading: 'Waxay madaxda iyo ganacsatadu ka yiraahdeen Vxcoders.',
    storiesCountBadge: '85+ Sheekooyin',
    test1Quote:
      '"Vxcoders waxay fikraddayadii u beddeleen app degdeg ah oo ardaydeennu maalin walba isticmaalaan."',
    test1Role: 'Isku-duwaha Waxbarashada · Hargeysa',
    test2Quote:
      '"Liiskayaga QR iyo nidaamka hoteelku waxay isla markiiba kor u qaadeen adeegga martida."',
    test2Role: 'Maamulaha Martigelinta · Muqdisho',
    faqHeading: "Su'aalaha Badanaa La Isweydiiyo",
    faqSubheading: 'Jawaabo cad oo ku saabsan qiimaha, waqtiga, luqadaha, iyo taageerada.',
    faq1Q: 'Immisa ayay ku kacaysaa samaynta app ama website?',
    faq1A:
      "Qiimuhu wuxuu ku xiran yahay baahida mashruucaaga. Wadahadal gaaban kadib waxaan kuu soo dirnaa qiime go'an oo cad.",
    faq2Q: 'Muddo intee le’eg ayay qaadataa?',
    faq2A: 'Website-yada iyo liisaska QR waxay qaataan 2–3 toddobaad; app-yada mobilku waxay qaataan 4–8 toddobaad.',
    faq3Q: 'Ma ku dhisi kartaan Carabi, Soomaali, Ingiriis, iyo Amxaari?',
    faq3A: 'Haa! Dhammaan afarta luqadood—oo ay ku jirto Carabiga RTL—waa qayb ka mid ah shaqadeenna.',
    faq4Q: 'Ma bixisaan taageero daahfurka kadib?',
    faq4A: 'Haa hubaal. Mashruuc kasta wuxuu leeyahay tababar kooxeed iyo taageero joogto ah.',
    requestHeading: 'Codso App-kaaga',
    requestSubheading: 'Noo soo sheeg mashruucaaga, waxaan kugu soo jawaabi doonnaa 24 saac gudahood.',
    formName: 'Magaca',
    formPhone: 'Lambarka Telefoonka',
    formEmail: 'Iimaylka',
    formType: 'Nooca Mashruuca',
    optMobile: 'App Mobilka (iOS & Android)',
    optWeb: 'Website / Nidaam Web',
    optDesign: 'Naqshad UI/UX',
    optSystem: 'Nidaam Gaar ah (Dugsi / Dukaan / Gym / Hoteel)',
    formMessage: 'Fariinta',
    formSubmit: 'Dir Codsiga',
    formSuccess: 'Mahadsanid! Codsigaaga waan helnay, dhawaan ayaan kula soo xiriiri doonnaa.',
    directHeading: 'Xiriirka Tooska ah',
    socialHeading: 'La Soco Vxcoders',
    footerCopy: '© 2026 Vxcoders. Xuquuqda oo dhan way xifdisan tahay.',
    backToWork: 'Ku Noqo Shaqadeenna',
    ctaSimilar: 'Codso App Kan oo Kale ah',
    ctaWhatsapp: 'Nagala Soo Xiriir WhatsApp',
    appTabStudent: 'Ardayga Jaamacadda',
    appTabFitness: 'Caawiyaha Gym',
    appTabBusiness: 'Imaanshaha & Maqnaanshaha',
    appTabHospitality: 'Liiska Hoteelka',
    attrPlatformLabel: 'Nooca',
    attrCitiesLabel: 'Magaalooyinka',
    attrTimelineLabel: 'Waqtiga',
    attrStatusLabel: 'Xaaladda',
    featuresHeading: 'Astaamaha Muhiimka ah',
  },
  am: {
    navWork: 'ስራዎቻችን',
    navServices: 'አገልግሎቶች',
    navProcess: 'አሰራራችን',
    navAbout: 'ስለ እኛ',
    navFaq: 'ጥያቄዎች',
    navContact: 'ይዘዙ',
    heroBadge: 'ሀርጌሳ · ሞቃዲሾ · ጅግጅጋ',
    heroTitle: 'ድንቅ ሀሳቦችዎን ወደ ዘመናዊ የሞባይል መተግበሪያዎች እና ድረ-ገጾች እንቀይራለን',
    heroSubtitle:
      'በምስራቅ አፍሪካ ለሚገኙ ስራ ፈጣሪዎች፣ ዩኒቨርሲቲዎች እና ንግዶች ፈጣን እና ዘመናዊ መተግበሪያዎችን እንገነባለን።',
    heroPrimaryCta: 'መተግበሪያዎን ይዘዙ',
    heroSecondaryCta: 'ስራዎቻችንን ይመልከቱ',
    mockupTag: 'Vxcoders ስቱዲዮ',
    mockupTitle: 'የካምፓስ እና የንግድ መፍትሄ',
    mockupSub: 'በሀርጌሳ፣ ሞቃዲሾ እና ጅግጅጋ',
    workHeading: 'ስራዎቻችን',
    workSubheading: 'ለተጠቃሚዎች እና ለንግዶች የተሰሩ ዘመናዊ የሞባይል መተግበሪያዎች እና ሲስተሞች።',
    filterAll: 'ሁሉም',
    filterStudent: 'ተማሪ',
    filterFitness: 'ስፖርት',
    filterBusiness: 'ንግድ',
    filterHospitality: 'መስተንግዶ',
    workStudentTitle: 'የዩኒቨርሲቲ ተማሪ ረዳት',
    workStudentDesc:
      'የትምህርት ሰዓት፣ GPA ስሌት፣ የፈተና ማስታወሻዎች እና የግቢ ማስታወቂያዎች በአንድ ቦታ።',
    workStudentF1: 'ያለ ኢንተርኔት የሚሰራ የክፍል ሰዓት ሰሌዳ',
    workStudentF2: 'የሴሚስተር GPA እና ክሬዲት ስሌት',
    workStudentF3: 'ቋንቋዎች: ሶማሊኛ፣ አማርኛ፣ አረብኛ፣ እንግሊዝኛ',
    workFitnessTitle: 'የጂም ረዳት መተግበሪያ',
    workFitnessDesc:
      'የአካል ብቃት እቅዶች፣ የአባልነት እድሳት፣ የአሰልጣኝ ቀጠሮ እና የእድገት ክትትል።',
    workFitnessF1: 'የአካል ብቃት እቅዶች እና የሰውነት መለኪያ',
    workFitnessF2: 'በQR መግቢያ እና የአባልነት ማስታወሻ',
    workFitnessF3: 'ቋንቋዎች: ሶማሊኛ፣ አማርኛ፣ አረብኛ፣ እንግሊዝኛ',
    workBusinessTitle: 'የመገኘት እና መቅረት መተግበሪያ',
    workBusinessDesc:
      'ለሰራተኞች እና ለትምህርት ቤቶች ዘመናዊ የመገኘት ቁጥጥር፣ የፈቃድ ጥያቄ እና ሪፖርት።',
    workBusinessF1: 'በአንድ ንክኪ የሰራተኛ እና ክፍል መገኘት',
    workBusinessF2: 'የፈቃድ ማረጋገጫ እና ወርሃዊ PDF ሪፖርት',
    workBusinessF3: 'ቋንቋዎች: ሶማሊኛ፣ አማርኛ፣ አረብኛ፣ እንግሊዝኛ',
    workHospitalityTitle: 'ለካፌዎች እና ሆቴሎች ዲጂታል ሜኑ',
    workHospitalityDesc:
      'በQR የሚሰራ ባለብዙ ቋንቋ ሜኑ ከፈጣን የዋጋ ማስተካከያ እና የምግብ ፎቶዎች ጋር።',
    workHospitalityF1: 'መተግበሪያ ሳይጭኑ በQR የሚከፈት ሜኑ',
    workHospitalityF2: 'ቀጥታ የዋጋ እና የምግብ ዝርዝር ማስተካከያ',
    workHospitalityF3: 'ቋንቋዎች: ሶማሊኛ፣ አማርኛ፣ አረብኛ፣ እንግሊዝኛ',
    viewDetails: 'ዝርዝር ይመልከቱ →',
    workNextTitle: 'የእርስዎ ቀጣይ መተግበሪያ እዚህ ይሆናል',
    workNextDesc: 'ተጨማሪ ፕሮጀክቶች በመንገድ ላይ ናቸው—ዛሬውኑ ከእኛ ጋር ይጀምሩ።',
    servicesHeading: 'አገልግሎቶች',
    servicesSubheading: 'ለንግድዎ የተዘጋጀ የተሟላ ዲዛይን እና ሶፍትዌር ግንባታ።',
    svcAppTitle: 'የሞባይል መተግበሪያ ግንባታ',
    svcAppDesc: 'ፈጣን እና አስተማማኝ የiOS እና Android መተግበሪያዎች።',
    svcDesignTitle: 'UI/UX እና ግራፊክ ዲዛይን',
    svcDesignDesc: 'ዘመናዊ ዲዛይኖች እና ለአጠቃቀም ቀላል የሆኑ የምርት መለያዎች።',
    svcWebTitle: 'ድረ-ገጾች እና የዌብ መድረኮች',
    svcWebDesc: 'ለስልክ እና ለኮምፒውተር የተመቻቹ የንግድ ድረ-ገጾች።',
    svcSystemTitle: 'ብጁ የአስተዳደር ሲስተሞች',
    svcSystemDesc: 'ለትምህርት ቤቶች፣ ሱቆች፣ ጂሞች እና ሆቴሎች የተዘጋጁ ሶፍትዌሮች።',
    langShowcaseHeading: 'የብዙ ቋንቋ ድጋፍ ማሳያ',
    langShowcaseSubheading:
      'እያንዳንዱ መተግበሪያ እና ሲስተም ከአረብኛ (RTL) እና እንግሊዝኛ ጋር በሶማሊኛ እና በአማርኛ ይሰራል።',
    langShowcaseBadge: '4 ቋንቋዎች',
    langSoTitle: 'ሶማሊኛ · Soomaali',
    langSoSub: 'ሀርጌሳ · ሞቃዲሾ · ቦራማ',
    langTrySo: 'በሶማሊኛ ይመልከቱ →',
    langAmTitle: 'አማርኛ · Amharic',
    langAmSub: 'ጅግጅጋ · አዲስ አበባ · ድሬዳዋ',
    langTryAm: 'በአማርኛ ይመልከቱ →',
    processHeading: 'አሰራራችን',
    processSubheading: 'ከመጀመሪያው ሀሳብ እስከ ድጋፍ ድረስ ግልጽ የሆነ የ4 ደረጃ ሂደት።',
    step1Title: 'ሀሳብ',
    step1Desc: 'ግብዎን አዳምጠን ግልጽ የሆነ የፕሮጀክት እቅድ እናዘጋጃለን።',
    step2Title: 'ዲዛይን',
    step2Desc: 'እያንዳንዱን ገጽ ቀድመው እንዲያዩት በይነተገናኝ ዲዛይን እንሰራለን።',
    step3Title: 'ግንባታ',
    step3Desc: 'መሐንዲሶቻችን ንጹህ ኮድ ጽፈው በተለያዩ ስልኮች ላይ ይፈትሻሉ።',
    step4Title: 'ማስጀመር እና ድጋፍ',
    step4Desc: 'መተግበሪያውን እናስጀምራለን፣ ቡድንዎን እናሰለጥናለን፣ ቀጣይ ድጋፍም እንሰጣለን።',
    aboutHeading: 'ስለ Vxcoders',
    aboutStory1:
      'Vxcoders በአፍሪካ ቀንድ ውስጥ አለም አቀፍ ደረጃውን የጠበቀ ዲጂታል ምርት የሚገነባ የዲዛይነሮች እና የሶፍትዌር መሐንዲሶች ቡድን ነው።',
    aboutStory2:
      'ከዩኒቨርሲቲዎች እስከ ካፌዎች እና ጂሞች ድረስ የወረቀት ስራን በዘመናዊ ሶፍትዌር እንተካለን።',
    aboutTagline: 'በሀገር ውስጥ የተገነባ፣ በአለም አቀፍ ደረጃ።',
    citiesHeading: 'የሰራንባቸው ከተሞች',
    cityHargeisa: 'ሀርጌሳ',
    countrySomaliland: 'ሶማሊላንድ',
    cityMogadishu: 'ሞቃዲሾ',
    countrySomalia: 'ሶማሊያ',
    cityJigjiga: 'ጅግጅጋ',
    countryEthiopia: 'ኢትዮጵያ',
    cityMore: 'እና ሌሎች ከተሞች',
    cityMoreSub: 'ቦራማ · በርበራ · በርቀት',
    metricsHeading: 'የክልሉ ተጨባጭ ውጤት',
    metricsSubheading: 'በዩኒቨርሲቲዎች፣ ጂሞች፣ ቢሮዎች እና ሆቴሎች ውስጥ ትክክለኛ አጠቃቀም።',
    metricsBadge: '10k–100k+ ተጠቃሚዎች',
    statApps: 'የተገነቡ መተግበሪያዎች',
    statClients: 'ደስተኛ ደንበኞች',
    statCities: 'የተሸፈኑ ከተሞች',
    statUsers: 'ንቁ የመተግበሪያ ተጠቃሚዎች',
    testimonialsHeading: 'የደንበኞች አስተያየት',
    testimonialsSubheading: 'ደንበኞቻችን ከVxcoders ጋር ስለመስራት ምን ይላሉ።',
    storiesCountBadge: '85+ ታሪኮች',
    test1Quote:
      '"Vxcoders የተማሪዎች ፖርታል ሀሳባችንን ተማሪዎቻችን በየቀኑ የሚጠቀሙበት ፈጣን መተግበሪያ አድርገውታል።"',
    test1Role: 'የአካዳሚክ አስተባባሪ · ሀርጌሳ',
    test2Quote: '"ዲጂታል QR ሜኗችን እና የሆቴል ሲስተሙ የእንግዶቻችንን እርካታ ወዲያውኑ አሳድጓል።"',
    test2Role: 'የሆቴል ስራ አስኪያጅ · ሞቃዲሾ',
    faqHeading: 'ተደጋጋሚ ጥያቄዎች',
    faqSubheading: 'ስለ ዋጋ፣ ጊዜ፣ ቋንቋዎች እና ድጋፍ ግልጽ መልሶች።',
    faq1Q: 'መተግበሪያ ወይም ድረ-ገጽ ለመገንባት ስንት ያስከፍላል?',
    faq1A: 'ዋጋው እንደሚፈልጉት ባህሪያት ይወሰናል። ከአጭር ውይይት በኋላ ግልጽ የሆነ የዋጋ ዝርዝር እንልካለን።',
    faq2Q: 'ግንባታው ምን ያህል ጊዜ ይወስዳል?',
    faq2A: 'ድረ-ገጾች እና ዲጂታል ሜኑዎች 2–3 ሳምንታት፣ የሞባይል መተግበሪያዎች ደግሞ 4–8 ሳምንታት ይወስዳሉ።',
    faq3Q: 'በአረብኛ፣ ሶማሊኛ፣ እንግሊዝኛ እና አማርኛ መገንባት ትችላላችሁ?',
    faq3A: 'አዎ! አረብኛ (RTL) ጨምሮ ሁሉንም ቋንቋዎች በሙሉ ድጋፍ እንገነባለን።',
    faq4Q: 'ከተለቀቀ በኋላ ድጋፍ ትሰጣላችሁ?',
    faq4A: 'በእርግጥ። የቡድን ስልጠና እና ቀጣይ የቴክኒክ ድጋፍ እንሰጣለን።',
    requestHeading: 'መተግበሪያዎን ይዘዙ',
    requestSubheading: 'ስለ ፕሮጀክትዎ ይንገሩን፤ በ24 ሰዓት ውስጥ እንመልሳለን።',
    formName: 'ስም',
    formPhone: 'ስልክ ቁጥር',
    formEmail: 'ኢሜይል',
    formType: 'የመተግበሪያ አይነት',
    optMobile: 'የሞባይል መተግበሪያ (iOS & Android)',
    optWeb: 'ድረ-ገጽ / ዌብ ሲስተም',
    optDesign: 'UI/UX ዲዛይን',
    optSystem: 'ብጁ ሲስተም (ትምህርት ቤት / ሱቅ / ጂም / ሆቴል)',
    formMessage: 'መልዕክት',
    formSubmit: 'ጥያቄውን ላክ',
    formSuccess: 'እናመሰግናለን! መልዕክትዎ ደርሶናል፤ በቅርቡ እናገኝዎታለን።',
    directHeading: 'ቀጥታ መገናኛ',
    socialHeading: 'Vxcodersን ይከተሉ',
    footerCopy: '© 2026 Vxcoders. መብቱ በህግ የተጠበቀ ነው።',
    backToWork: 'ወደ ስራዎቻችን ተመለስ',
    ctaSimilar: 'ተመሳሳይ መተግበሪያ ይዘዙ',
    ctaWhatsapp: 'በWhatsApp ይጠይቁ',
    appTabStudent: 'የተማሪ ረዳት',
    appTabFitness: 'የጂም ረዳት',
    appTabBusiness: 'የመገኘት መተግበሪያ',
    appTabHospitality: 'የሆቴል ሜኑ',
    attrPlatformLabel: 'መድረክ',
    attrCitiesLabel: 'ከተሞች',
    attrTimelineLabel: 'ጊዜ',
    attrStatusLabel: 'ሁኔታ',
    featuresHeading: 'ዋና ዋና ባህሪያት',
  },
};

export interface AppLocalizedCopy {
  badge: string;
  title: string;
  summary: string;
  timeline: string;
  status: string;
  featuresSub: string;
  feat1Title: string;
  feat1Desc: string;
  feat2Title: string;
  feat2Desc: string;
  stat1Label: string;
  stat2Label: string;
  stat3Label: string;
  previewTabs: [
    {
      label: string;
      heroEyebrow: string;
      heroTitle: string;
      heroGradient: string;
      rows: Array<{ title: string; subtitle: string; rightText?: string; icon: string; iconColorClass: string }>;
    },
    {
      label: string;
      heroEyebrow: string;
      heroTitle: string;
      heroGradient: string;
      rows: Array<{ title: string; subtitle: string; rightText?: string; icon: string; iconColorClass: string }>;
    },
    {
      label: string;
      heroEyebrow: string;
      heroTitle: string;
      heroGradient: string;
      rows: Array<{ title: string; subtitle: string; rightText?: string; icon: string; iconColorClass: string }>;
    },
  ];
}

export interface CaseStudyData {
  id: AppId;
  icon: string;
  badgeStyle: string;
  feat1Icon: string;
  feat1IconBg: string;
  feat2Icon: string;
  feat2IconBg: string;
  platform: string;
  cities: string;
  stat1Val: string;
  stat2Val: string;
  stat3Val: string;
  suggestedFormType: 'mobile' | 'website' | 'design' | 'system';
  copy: Record<Language, AppLocalizedCopy>;
}

export const APPS_DATA: Record<AppId, CaseStudyData> = {
  student: {
    id: 'student',
    icon: 'school',
    badgeStyle: 'bg-aurora-blue/15 border-aurora-blue/35 text-light-secondary dark:text-dark-secondary',
    feat1Icon: 'calendar_month',
    feat1IconBg: 'bg-aurora-blue/20 text-light-secondary dark:text-dark-secondary',
    feat2Icon: 'calculate',
    feat2IconBg: 'bg-aurora-purple/20 text-light-primary dark:text-dark-primary',
    platform: 'iOS & Android',
    cities: 'Hargeisa · Jigjiga',
    stat1Val: '4,200+',
    stat2Val: '99.8%',
    stat3Val: '4',
    suggestedFormType: 'mobile',
    copy: {
      en: {
        badge: 'Student · Mobile Application',
        title: 'University Student Assistant',
        summary:
          'A fast, offline-first pocket companion built for university students in Hargeisa and Jigjiga—unifying class timetables, GPA calculation, exam countdowns, and official campus notices.',
        timeline: '6 Weeks',
        status: 'Live',
        featuresSub: 'Designed around daily student workflows with reliable offline access.',
        feat1Title: 'Smart Timetables & Offline Cache',
        feat1Desc:
          'Students view their weekly schedule, lecture halls, and room changes even without mobile data.',
        feat2Title: 'Instant GPA & Credit Tracker',
        feat2Desc:
          'Simulate semester grades and monitor cumulative GPA across every academic year.',
        stat1Label: 'Active Students',
        stat2Label: 'Crash-Free Sessions',
        stat3Label: 'Languages (SO · AM · AR · EN)',
        previewTabs: [
          {
            label: 'Timetable',
            heroEyebrow: "Today's Classes",
            heroTitle: '3 Lectures · Hall B',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'Software Engineering',
                subtitle: '08:30 – 10:00 · Room 204',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Database Systems',
                subtitle: '10:30 – 12:00 · Lab 3',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'GPA',
            heroEyebrow: 'Cumulative GPA',
            heroTitle: '3.84',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: 'Mobile App Design',
                subtitle: '3 Credits · Semester 6',
                rightText: 'A (4.0)',
                icon: 'trending_up',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Algorithms & Data',
                subtitle: '4 Credits · Semester 6',
                rightText: 'A- (3.7)',
                icon: 'trending_up',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'Exams',
            heroEyebrow: 'Next Exam Alert',
            heroTitle: '4 Days Remaining',
            heroGradient: 'from-light-primary to-aurora-pink',
            rows: [
              {
                title: 'Computer Networks',
                subtitle: 'Dec 11 · 09:00 AM',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
              {
                title: 'Operating Systems',
                subtitle: 'Dec 14 · 09:00 AM',
                icon: 'event',
                iconColorClass: 'text-light-on-surface-variant dark:text-dark-on-surface-variant',
              },
            ],
          },
        ],
      },
      ar: {
        badge: 'الطلاب · تطبيق هاتف',
        title: 'مساعد الطالب الجامعي',
        summary:
          'رفيق جامعي سريع يعمل دون اتصال بالإنترنت لطلاب الجامعات في هرجيسا وجيجيغا—يجمع الجداول وحساب المعدل وتنبيهات الامتحانات.',
        timeline: '6 أسابيع',
        status: 'متاح',
        featuresSub: 'مصمم لروتين الطالب اليومي مع عمل موثوق دون إنترنت.',
        feat1Title: 'جداول ذكية ووضع دون اتصال',
        feat1Desc: 'يعرض الطلاب جدولهم الأسبوعي والقاعات وتغييراتها حتى بدون اتصال بالبيانات.',
        feat2Title: 'حاسبة المعدل الفورية',
        feat2Desc: 'محاكاة درجات الفصل ومتابعة المعدل التراكمي عبر جميع السنوات الدراسية.',
        stat1Label: 'طالب نشط',
        stat2Label: 'استقرار التشغيل',
        stat3Label: 'لغات (صومالية · أمهرية · عربية · إنجليزية)',
        previewTabs: [
          {
            label: 'الجدول',
            heroEyebrow: 'محاضرات اليوم',
            heroTitle: '3 محاضرات · قاعة B',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'هندسة البرمجيات',
                subtitle: '08:30 – 10:00 · قاعة 204',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'نظم قواعد البيانات',
                subtitle: '10:30 – 12:00 · مختبر 3',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'المعدل',
            heroEyebrow: 'المعدل التراكمي',
            heroTitle: '3.84',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: 'تصميم تطبيقات الهاتف',
                subtitle: '3 ساعات · الفصل 6',
                rightText: 'A (4.0)',
                icon: 'trending_up',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'الخوارزميات وهياكل البيانات',
                subtitle: '4 ساعات · الفصل 6',
                rightText: 'A- (3.7)',
                icon: 'trending_up',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'الامتحانات',
            heroEyebrow: 'تنبيه الامتحان القادم',
            heroTitle: 'متبقي 4 أيام',
            heroGradient: 'from-light-primary to-aurora-pink',
            rows: [
              {
                title: 'شبكات الحاسوب',
                subtitle: '11 ديسمبر · 09:00 ص',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
              {
                title: 'نظم التشغيل',
                subtitle: '14 ديسمبر · 09:00 ص',
                icon: 'event',
                iconColorClass: 'text-light-on-surface-variant dark:text-dark-on-surface-variant',
              },
            ],
          },
        ],
      },
      so: {
        badge: 'Arday · App Mobilka',
        title: 'Caawiyaha Ardayga Jaamacadda',
        summary:
          'App degdeg ah oo offline ku shaqeeya oo loogu talagalay ardayda jaamacadaha Hargeysa iyo Jigjiga—jadwalka, GPA, iyo ogeysiisyada imtixaanka.',
        timeline: '6 Toddobaad',
        status: 'Shaqaynaya',
        featuresSub: 'Waxaa loo naqshadeeyay hawlaha maalinlaha ah ee ardayga.',
        feat1Title: 'Jadwal Casri ah & Offline',
        feat1Desc: 'Ardaydu waxay arkaan jadwalkooda iyo hoolalka xitaa haddii internetku maqan yahay.',
        feat2Title: 'Xisaabiyaha GPA-ga',
        feat2Desc: 'Xisaabi darajooyinka simistarka oo la soco horumarkaaga sanad walba.',
        stat1Label: 'Arday Isticmaasha',
        stat2Label: 'Degganaansho',
        stat3Label: 'Luqadood (SO · AM · AR · EN)',
        previewTabs: [
          {
            label: 'Jadwalka',
            heroEyebrow: 'Xiisadaha Maanta',
            heroTitle: '3 Xiisadood · Hoolka B',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'Software Engineering',
                subtitle: '08:30 – 10:00 · Qolka 204',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Database Systems',
                subtitle: '10:30 – 12:00 · Lab 3',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'GPA',
            heroEyebrow: 'Wadarta GPA',
            heroTitle: '3.84',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: 'Mobile App Design',
                subtitle: '3 Credits · Simistarka 6',
                rightText: 'A (4.0)',
                icon: 'trending_up',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Algorithms & Data',
                subtitle: '4 Credits · Simistarka 6',
                rightText: 'A- (3.7)',
                icon: 'trending_up',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'Imtixaanka',
            heroEyebrow: 'Xasuusinta Imtixaanka',
            heroTitle: '4 Maalmood Ayaa Haray',
            heroGradient: 'from-light-primary to-aurora-pink',
            rows: [
              {
                title: 'Computer Networks',
                subtitle: 'Dec 11 · 09:00 AM',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
              {
                title: 'Operating Systems',
                subtitle: 'Dec 14 · 09:00 AM',
                icon: 'event',
                iconColorClass: 'text-light-on-surface-variant dark:text-dark-on-surface-variant',
              },
            ],
          },
        ],
      },
      am: {
        badge: 'ተማሪ · የሞባይል መተግበሪያ',
        title: 'የዩኒቨርሲቲ ተማሪ ረዳት',
        summary:
          'በሀርጌሳ እና ጅግጅጋ ለሚገኙ የዩኒቨርሲቲ ተማሪዎች የተሰራ ፈጣን መተግበሪያ—የትምህርት ሰዓት፣ GPA እና የፈተና ማስታወሻዎችን ያካትታል።',
        timeline: '6 ሳምንታት',
        status: 'በስራ ላይ',
        featuresSub: 'ለተማሪዎች የዕለት ተዕለት ፍላጎት የተዘጋጀ።',
        feat1Title: 'ብልህ የሰዓት ሰሌዳ እና Offline',
        feat1Desc: 'ተማሪዎች ኢንተርኔት ባይኖርም የሳምንቱን የትምህርት ሰዓት ማየት ይችላሉ።',
        feat2Title: 'ፈጣን የGPA መከታተያ',
        feat2Desc: 'የሴሚስተር ውጤቶችን በቀላሉ ያስሉ እና ይከታተሉ።',
        stat1Label: 'ንቁ ተማሪዎች',
        stat2Label: 'አስተማማኝነት',
        stat3Label: 'ቋንቋዎች (ሶማሊኛ · አማርኛ · አረብኛ · እንግሊዝኛ)',
        previewTabs: [
          {
            label: 'ሰሌዳ',
            heroEyebrow: 'የዛሬ ክፍሎች',
            heroTitle: '3 ትምህርቶች · አዳራሽ B',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'Software Engineering',
                subtitle: '08:30 – 10:00 · ክፍል 204',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Database Systems',
                subtitle: '10:30 – 12:00 · ላብ 3',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'GPA',
            heroEyebrow: 'ጠቅላላ GPA',
            heroTitle: '3.84',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: 'Mobile App Design',
                subtitle: '3 ክሬዲት · ሴሚስተር 6',
                rightText: 'A (4.0)',
                icon: 'trending_up',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Algorithms & Data',
                subtitle: '4 ክሬዲት · ሴሚስተር 6',
                rightText: 'A- (3.7)',
                icon: 'trending_up',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'ፈተና',
            heroEyebrow: 'ቀጣይ ፈተና',
            heroTitle: '4 ቀናት ቀርተዋል',
            heroGradient: 'from-light-primary to-aurora-pink',
            rows: [
              {
                title: 'Computer Networks',
                subtitle: 'Dec 11 · 09:00 AM',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
              {
                title: 'Operating Systems',
                subtitle: 'Dec 14 · 09:00 AM',
                icon: 'event',
                iconColorClass: 'text-light-on-surface-variant dark:text-dark-on-surface-variant',
              },
            ],
          },
        ],
      },
    },
  },
  fitness: {
    id: 'fitness',
    icon: 'fitness_center',
    badgeStyle: 'bg-aurora-purple/15 border-aurora-purple/35 text-light-primary dark:text-dark-primary',
    feat1Icon: 'qr_code_scanner',
    feat1IconBg: 'bg-aurora-purple/20 text-light-primary dark:text-dark-primary',
    feat2Icon: 'monitoring',
    feat2IconBg: 'bg-aurora-teal/20 text-light-tertiary dark:text-dark-tertiary',
    platform: 'iOS & Android',
    cities: 'Hargeisa · Mogadishu',
    stat1Val: '1,850+',
    stat2Val: '99.5%',
    stat3Val: '4',
    suggestedFormType: 'mobile',
    copy: {
      en: {
        badge: 'Fitness · Member & Trainer App',
        title: 'Gym Assistant',
        summary:
          'A complete fitness club companion enabling QR front-desk check-ins, automated membership renewal reminders, personalized workout plans, and trainer session scheduling.',
        timeline: '5 Weeks',
        status: 'Live',
        featuresSub: 'Built for gym owners, coaches, and members to stay consistent every week.',
        feat1Title: 'QR Check-In & Membership Renewals',
        feat1Desc:
          'Members scan at reception in seconds while managers track active plans and upcoming renewals.',
        feat2Title: 'Workout Logs & Body Progress',
        feat2Desc:
          'Structured daily exercise routines, weight tracking, and personal trainer booking slots.',
        stat1Label: 'Active Members',
        stat2Label: 'Renewal Retention',
        stat3Label: 'Languages (SO · AM · AR · EN)',
        previewTabs: [
          {
            label: 'Workouts',
            heroEyebrow: "Today's Routine",
            heroTitle: 'Upper Body · 45 min',
            heroGradient: 'from-light-primary to-aurora-purple',
            rows: [
              {
                title: 'Incline Dumbbell Press',
                subtitle: '4 sets × 10 reps · 24 kg',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Lat Pulldown',
                subtitle: '3 sets × 12 reps · 50 kg',
                icon: 'fitness_center',
                iconColorClass: 'text-light-primary dark:text-dark-primary',
              },
            ],
          },
          {
            label: 'QR Pass',
            heroEyebrow: 'Gold Membership',
            heroTitle: 'Active · 18 Days Left',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: 'Front Desk Check-In',
                subtitle: 'Scan QR at reception gate',
                rightText: 'Verified',
                icon: 'qr_code_2',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Renewal Reminder',
                subtitle: 'Auto alert 5 days before expiry',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
            ],
          },
          {
            label: 'Trainers',
            heroEyebrow: 'Coach Sessions',
            heroTitle: '2 Bookings This Week',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'Coach Warsame · Strength',
                subtitle: 'Thu 05:30 PM · Zone A',
                icon: 'event',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: 'Body Composition Check',
                subtitle: 'Sat 10:00 AM · Studio 2',
                icon: 'monitoring',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
      ar: {
        badge: 'اللياقة · تطبيق الأندية الرياضية',
        title: 'مساعد النادي الرياضي',
        summary:
          'تطبيق متكامل للأندية الرياضية يتيح تسجيل الدخول عبر رمز QR، وتنبيهات تجديد الاشتراك، وجداول التمارين المخصصة، وحجز المدربين.',
        timeline: '5 أسابيع',
        status: 'متاح',
        featuresSub: 'مصمم لأصحاب الأندية والمدربين والمشتركين لمتابعة التقدم بسهولة.',
        feat1Title: 'تسجيل دخول QR وتجديد الاشتراكات',
        feat1Desc: 'يمسح المشترك الرمز عند الاستقبال في ثوانٍ مع متابعة فورية لحالة الاشتراك.',
        feat2Title: 'سجل التمارين وتقدم اللياقة',
        feat2Desc: 'خطط تمارين يومية منظمة، تتبع الوزن، وحجز جلسات المدرب الشخصي.',
        stat1Label: 'مشترك نشط',
        stat2Label: 'نسبة التجديد',
        stat3Label: 'لغات (صومالية · أمهرية · عربية · إنجليزية)',
        previewTabs: [
          {
            label: 'التمارين',
            heroEyebrow: 'برنامج اليوم',
            heroTitle: 'الجزء العلوي · 45 دقيقة',
            heroGradient: 'from-light-primary to-aurora-purple',
            rows: [
              {
                title: 'ضغط صدر مائل',
                subtitle: '4 مجموعات × 10 تكرارات',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'سحب علوي للظهر',
                subtitle: '3 مجموعات × 12 تكرار',
                icon: 'fitness_center',
                iconColorClass: 'text-light-primary dark:text-dark-primary',
              },
            ],
          },
          {
            label: 'بطاقة QR',
            heroEyebrow: 'العضوية الذهبية',
            heroTitle: 'نشط · متبقي 18 يوماً',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: 'تسجيل الدخول',
                subtitle: 'امسح الرمز عند الاستقبال',
                rightText: 'مفعّل',
                icon: 'qr_code_2',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'تنبيه التجديد',
                subtitle: 'إشعار تلقائي قبل الانتهاء بـ 5 أيام',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
            ],
          },
          {
            label: 'المدربون',
            heroEyebrow: 'جلسات التدريب',
            heroTitle: 'جلستان هذا الأسبوع',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'كابتن ورسمي · القوة',
                subtitle: 'الخميس 05:30 م · القاعة A',
                icon: 'event',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: 'قياس كتلة الجسم',
                subtitle: 'السبت 10:00 ص · استوديو 2',
                icon: 'monitoring',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
      so: {
        badge: 'Jimicsi · App-ka Xubnaha Gym-ka',
        title: 'Caawiyaha Jimicsiga (Gym)',
        summary:
          'Nidaam dhameystiran oo gym-yada u fududeeya gelitaanka QR, xasuusinta cusboonaysiinta xubinnimada, qorshaha jimicsiga, iyo ballansashada tababaraha.',
        timeline: '5 Toddobaad',
        status: 'Shaqaynaya',
        featuresSub: 'Loogu talagalay milkiilayaasha gym-ka, tababarayaasha, iyo xubnaha.',
        feat1Title: 'Gelitaanka QR & Cusboonaysiinta',
        feat1Desc: 'Xubnuhu waxay ku galaan QR ilbiriqsiyo gudahood iyadoo maamulku la socdo xubinnimada.',
        feat2Title: 'Qorshaha Jimicsiga & Horumarka',
        feat2Desc: 'Jadwalka jimicsiga maalinlaha ah, cabbirka miisaanka, iyo ballanta tababaraha.',
        stat1Label: 'Xubno Firfircoon',
        stat2Label: 'Dib-u-cusboonaysiin',
        stat3Label: 'Luqadood (SO · AM · AR · EN)',
        previewTabs: [
          {
            label: 'Jimicsiga',
            heroEyebrow: 'Qorshaha Maanta',
            heroTitle: 'Upper Body · 45 daqiiqo',
            heroGradient: 'from-light-primary to-aurora-purple',
            rows: [
              {
                title: 'Incline Dumbbell Press',
                subtitle: '4 sets × 10 reps · 24 kg',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Lat Pulldown',
                subtitle: '3 sets × 12 reps · 50 kg',
                icon: 'fitness_center',
                iconColorClass: 'text-light-primary dark:text-dark-primary',
              },
            ],
          },
          {
            label: 'Kaarka QR',
            heroEyebrow: 'Xubin Dahabi ah',
            heroTitle: 'Firfircoon · 18 Maalmood',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: 'Gelitaanka Albaabka',
                subtitle: 'Sawir QR soo dhoweynta',
                rightText: 'Diyaar',
                icon: 'qr_code_2',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Xasuusinta Cusboonaysiinta',
                subtitle: 'Ogeysiis 5 maalmood ka hor',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
            ],
          },
          {
            label: 'Tababaraha',
            heroEyebrow: 'Ballamaha Tababaraha',
            heroTitle: '2 Ballan Toddobaadkan',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'Macallin Warsame',
                subtitle: 'Khamiis 05:30 PM · Qaybta A',
                icon: 'event',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: 'Cabbirka Jirka',
                subtitle: 'Sabti 10:00 AM · Studio 2',
                icon: 'monitoring',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
      am: {
        badge: 'ስፖርት · የጂም አባላት መተግበሪያ',
        title: 'የጂም ረዳት መተግበሪያ',
        summary:
          'ለዘመናዊ የጂም ማዕከላት የተሰራ መተግበሪያ—በQR መግቢያ፣ የአባልነት እድሳት ማስታወሻ፣ የአካል ብቃት እቅድ እና የአሰልጣኝ ቀጠሮን ያካትታል።',
        timeline: '5 ሳምንታት',
        status: 'በስራ ላይ',
        featuresSub: 'ለጂም ባለቤቶች፣ አሰልጣኞች እና አባላት የተዘጋጀ።',
        feat1Title: 'በQR መግቢያ እና የአባልነት እድሳት',
        feat1Desc: 'አባላት በሰከንዶች ውስጥ በQR ይገባሉ፤ አስተዳዳሪዎችም የአባልነት ጊዜን ይከታተላሉ።',
        feat2Title: 'የስፖርት እቅድ እና የእድገት ክትትል',
        feat2Desc: 'ዕለታዊ የልምምድ መርሃ ግብር፣ የክብደት መለኪያ እና የአሰልጣኝ ቀጠሮ።',
        stat1Label: 'ንቁ አባላት',
        stat2Label: 'የእድሳት መጠን',
        stat3Label: 'ቋንቋዎች (ሶማሊኛ · አማርኛ · አረብኛ · እንግሊዝኛ)',
        previewTabs: [
          {
            label: 'ልምምድ',
            heroEyebrow: 'የዛሬ ልምምድ',
            heroTitle: 'Upper Body · 45 ደቂቃ',
            heroGradient: 'from-light-primary to-aurora-purple',
            rows: [
              {
                title: 'Incline Dumbbell Press',
                subtitle: '4 sets × 10 reps · 24 kg',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Lat Pulldown',
                subtitle: '3 sets × 12 reps · 50 kg',
                icon: 'fitness_center',
                iconColorClass: 'text-light-primary dark:text-dark-primary',
              },
            ],
          },
          {
            label: 'QR ካርድ',
            heroEyebrow: 'የወርቅ አባልነት',
            heroTitle: 'ንቁ · 18 ቀናት ቀርተዋል',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: 'የመግቢያ QR',
                subtitle: 'በእንግዳ መቀበያ ይቃኙ',
                rightText: 'ተረጋግጧል',
                icon: 'qr_code_2',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'የእድሳት ማስታወሻ',
                subtitle: 'ከ5 ቀናት በፊት ማሳወቂያ',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
            ],
          },
          {
            label: 'አሰልጣኝ',
            heroEyebrow: 'የአሰልጣኝ ቀጠሮ',
            heroTitle: 'በዚህ ሳምንት 2 ቀጠሮዎች',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'አሰልጣኝ ዋርሳሜ',
                subtitle: 'ሐሙስ 05:30 PM · ክፍል A',
                icon: 'event',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: 'የሰውነት መለኪያ',
                subtitle: 'ቅዳሜ 10:00 AM · ስቱዲዮ 2',
                icon: 'monitoring',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
    },
  },
  business: {
    id: 'business',
    icon: 'fact_check',
    badgeStyle: 'bg-aurora-teal/15 border-aurora-teal/35 text-light-tertiary dark:text-dark-tertiary',
    feat1Icon: 'how_to_reg',
    feat1IconBg: 'bg-aurora-teal/20 text-light-tertiary dark:text-dark-tertiary',
    feat2Icon: 'summarize',
    feat2IconBg: 'bg-aurora-blue/20 text-light-secondary dark:text-dark-secondary',
    platform: 'Mobile + Web Admin',
    cities: 'Hargeisa · Mogadishu · Jigjiga',
    stat1Val: '12,000+',
    stat2Val: '99.9%',
    stat3Val: '4',
    suggestedFormType: 'system',
    copy: {
      en: {
        badge: 'Business · HR & School Attendance',
        title: 'Attendance & Absence App',
        summary:
          'A reliable staff and school attendance system replacing paper registers with one-tap check-ins, instant absence notifications to managers or parents, and automated monthly HR reports.',
        timeline: '4 Weeks',
        status: 'Live',
        featuresSub: 'Trusted by schools, offices, and growing teams across the region.',
        feat1Title: 'One-Tap Check-In & Absence Alerts',
        feat1Desc:
          'Record staff or classroom attendance in seconds and notify supervisors or parents immediately.',
        feat2Title: 'Leave Approvals & Monthly HR Reports',
        feat2Desc:
          'Digital leave requests, shift summaries, and exportable payroll-ready attendance sheets.',
        stat1Label: 'Daily Check-Ins',
        stat2Label: 'Sync Reliability',
        stat3Label: 'Languages (SO · AM · AR · EN)',
        previewTabs: [
          {
            label: 'Check-In',
            heroEyebrow: "Today's Roll Call",
            heroTitle: '96.4% Present · 142 Staff',
            heroGradient: 'from-light-tertiary to-light-secondary',
            rows: [
              {
                title: 'Morning Shift Checked In',
                subtitle: '08:00 AM · Main Office',
                rightText: '137 / 142',
                icon: 'how_to_reg',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Absence Alerts Sent',
                subtitle: 'SMS & push sent at 08:15 AM',
                rightText: '5 Notified',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
            ],
          },
          {
            label: 'Leave',
            heroEyebrow: 'Pending Approvals',
            heroTitle: '3 Leave Requests',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'Amina Hassan · Medical',
                subtitle: '2 Days · Dec 12 – Dec 13',
                rightText: 'Approve',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Yusuf Ali · Annual',
                subtitle: '5 Days · Dec 18 – Dec 22',
                rightText: 'Review',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'Reports',
            heroEyebrow: 'Monthly Export',
            heroTitle: 'Payroll Sheet Ready',
            heroGradient: 'from-light-secondary to-aurora-purple',
            rows: [
              {
                title: 'November HR Summary.pdf',
                subtitle: 'Overtime & punctuality included',
                icon: 'summarize',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: 'Grade 12 Attendance.csv',
                subtitle: '98.2% term average',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
      ar: {
        badge: 'الأعمال · نظام الحضور للمدارس والشركات',
        title: 'تطبيق الحضور والغياب',
        summary:
          'نظام حضور ذكي للموظفين والمدارس يستبدل السجلات الورقية بتسجيل حضور فوري، وتنبيهات غياب للمديرين وأولياء الأمور، وتقارير شهرية جاهزة.',
        timeline: '4 أسابيع',
        status: 'متاح',
        featuresSub: 'معتمد لدى المدارس والشركات لتبسيط المتابعة اليومية.',
        feat1Title: 'تسجيل حضور فوري وتنبيهات الغياب',
        feat1Desc: 'توثيق حضور الموظفين أو الطلاب في ثوانٍ مع إرسال إشعار فوري عند الغياب.',
        feat2Title: 'طلبات الإجازة وتقارير الموارد البشرية',
        feat2Desc: 'اعتماد الإجازات إلكترونياً واستخراج تقارير شهرية جاهزة للرواتب.',
        stat1Label: 'عملية تسجيل يومية',
        stat2Label: 'دقة المزامنة',
        stat3Label: 'لغات (صومالية · أمهرية · عربية · إنجليزية)',
        previewTabs: [
          {
            label: 'التحضير',
            heroEyebrow: 'سجل اليوم',
            heroTitle: '96.4% حضور · 142 موظفاً',
            heroGradient: 'from-light-tertiary to-light-secondary',
            rows: [
              {
                title: 'تسجيل الفترة الصباحية',
                subtitle: '08:00 ص · المقر الرئيسي',
                rightText: '137 / 142',
                icon: 'how_to_reg',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'إشعارات الغياب',
                subtitle: 'إرسال فوري في 08:15 ص',
                rightText: '5 تنبيهات',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
            ],
          },
          {
            label: 'الإجازات',
            heroEyebrow: 'طلبات قيد المراجعة',
            heroTitle: '3 طلبات إجازة',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'أمينة حسن · مرضية',
                subtitle: 'يومان · 12 – 13 ديسمبر',
                rightText: 'موافقة',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'يوسف علي · سنوية',
                subtitle: '5 أيام · 18 – 22 ديسمبر',
                rightText: 'مراجعة',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'التقارير',
            heroEyebrow: 'التصدير الشهري',
            heroTitle: 'كشف الرواتب جاهز',
            heroGradient: 'from-light-secondary to-aurora-purple',
            rows: [
              {
                title: 'ملخص الموارد البشرية.pdf',
                subtitle: 'يشمل الإضافي والالتزام بالوقت',
                icon: 'summarize',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: 'حضور الصف الثاني عشر.csv',
                subtitle: 'متوسط الفصل 98.2%',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
      so: {
        badge: 'Ganacsi · Xaadirinta Shaqaalaha & Dugsiyada',
        title: 'App-ka Imaanshaha & Maqnaanshaha',
        summary:
          'Nidaam casri ah oo beddela diiwaanka waraaqaha—xaadirin degdeg ah, ogeysiis maqnaansho oo toos u gaara maamulka ama waalidka, iyo warbixinno bille ah.',
        timeline: '4 Toddobaad',
        status: 'Shaqaynaya',
        featuresSub: 'Waxaa adeegsada dugsiyada, xafiisyada, iyo shirkadaha gobolka.',
        feat1Title: 'Xaadirin Hal Taabasho ah & Ogeysiis',
        feat1Desc: 'Diiwaangeli imaanshaha shaqaalaha ama ardayda ilbiriqsiyo gudahood.',
        feat2Title: 'Codsiga Fasaxa & Warbixinta Bisha',
        feat2Desc: 'Maamul fasaxyada oo soo saar warbixinno diyaar u ah mushahar bixinta.',
        stat1Label: 'Xaadirin Maalinle ah',
        stat2Label: 'Hubnaanta Xogta',
        stat3Label: 'Luqadood (SO · AM · AR · EN)',
        previewTabs: [
          {
            label: 'Xaadirinta',
            heroEyebrow: 'Xaadirinta Maanta',
            heroTitle: '96.4% Jooga · 142 Shaqaale',
            heroGradient: 'from-light-tertiary to-light-secondary',
            rows: [
              {
                title: 'Shaqada Subaxda',
                subtitle: '08:00 AM · Xafiiska Dhexe',
                rightText: '137 / 142',
                icon: 'how_to_reg',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Ogeysiiska Maqnaanshaha',
                subtitle: 'La diray 08:15 AM',
                rightText: '5 La ogeysiiyey',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
            ],
          },
          {
            label: 'Fasaxa',
            heroEyebrow: 'Codsiyada Sugaya',
            heroTitle: '3 Codsi Fasax',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'Amina Xasan · Caafimaad',
                subtitle: '2 Maalmood · Dec 12 – 13',
                rightText: 'Ansixi',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'Yuusuf Cali · Sanadle',
                subtitle: '5 Maalmood · Dec 18 – 22',
                rightText: 'Eeg',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'Warbixinta',
            heroEyebrow: 'Soo Saarista Bisha',
            heroTitle: 'Warbixinta Mushaharka',
            heroGradient: 'from-light-secondary to-aurora-purple',
            rows: [
              {
                title: 'Warbixinta HR Bisha.pdf',
                subtitle: 'Saacadaha dheeriga ah way ku jiraan',
                icon: 'summarize',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: 'Fasalka 12-aad.csv',
                subtitle: 'Celceliska 98.2%',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
      am: {
        badge: 'ንግድ · የሰራተኞች እና ትምህርት ቤት መገኘት',
        title: 'የመገኘት እና መቅረት መተግበሪያ',
        summary:
          'የወረቀት መዝገብን የሚተካ ዘመናዊ የመገኘት ቁጥጥር—በአንድ ንክኪ መመዝገብ፣ ለአስተዳዳሪዎች ወይም ወላጆች ፈጣን ማሳወቂያ እና ወርሃዊ ሪፖርት ያቀርባል።',
        timeline: '4 ሳምንታት',
        status: 'በስራ ላይ',
        featuresSub: 'በትምህርት ቤቶች እና በንግድ ድርጅቶች የተመረጠ።',
        feat1Title: 'ፈጣን መመዝገብ እና የመቅረት ማሳወቂያ',
        feat1Desc: 'የሰራተኞችን ወይም የተማሪዎችን መገኘት በሰከንዶች ይመዝግቡ።',
        feat2Title: 'የፈቃድ ጥያቄ እና ወርሃዊ ሪፖርት',
        feat2Desc: 'የፈቃድ ማረጋገጫ እና ለደመወዝ ዝግጁ የሆኑ ወርሃዊ ሪፖርቶችን ያውጡ።',
        stat1Label: 'ዕለታዊ ምዝገባዎች',
        stat2Label: 'ትክክለኛነት',
        stat3Label: 'ቋንቋዎች (ሶማሊኛ · አማርኛ · አረብኛ · እንግሊዝኛ)',
        previewTabs: [
          {
            label: 'መገኘት',
            heroEyebrow: 'የዛሬ ምዝገባ',
            heroTitle: '96.4% ተገኝተዋል · 142 ሰራተኞች',
            heroGradient: 'from-light-tertiary to-light-secondary',
            rows: [
              {
                title: 'የጠዋት ፈረቃ',
                subtitle: '08:00 AM · ዋና ቢሮ',
                rightText: '137 / 142',
                icon: 'how_to_reg',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'የመቅረት ማሳወቂያ',
                subtitle: '08:15 AM ተልኳል',
                rightText: '5 ተልኳል',
                icon: 'notifications_active',
                iconColorClass: 'text-aurora-pink',
              },
            ],
          },
          {
            label: 'ፈቃድ',
            heroEyebrow: 'በመጠባበቅ ላይ',
            heroTitle: '3 የፈቃድ ጥያቄዎች',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'አሚና ሀሰን · ህክምና',
                subtitle: '2 ቀናት · Dec 12 – 13',
                rightText: 'ፍቀድ',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: 'ዩሱፍ አሊ · ዓመታዊ',
                subtitle: '5 ቀናት · Dec 18 – 22',
                rightText: 'ይመልከቱ',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'ሪፖርት',
            heroEyebrow: 'ወርሃዊ ሪፖርት',
            heroTitle: 'ለደመወዝ ዝግጁ',
            heroGradient: 'from-light-secondary to-aurora-purple',
            rows: [
              {
                title: 'የወሩ HR ሪፖርት.pdf',
                subtitle: 'ትርፍ ሰዓት ተካቷል',
                icon: 'summarize',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: '12ኛ ክፍል መገኘት.csv',
                subtitle: '98.2% አማካይ',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
    },
  },
  hospitality: {
    id: 'hospitality',
    icon: 'restaurant_menu',
    badgeStyle: 'bg-aurora-pink/15 border-aurora-pink/35 text-aurora-pink',
    feat1Icon: 'qr_code_2',
    feat1IconBg: 'bg-aurora-pink/20 text-aurora-pink',
    feat2Icon: 'point_of_sale',
    feat2IconBg: 'bg-aurora-teal/20 text-light-tertiary dark:text-dark-tertiary',
    platform: 'Web App + QR',
    cities: 'Mogadishu · Hargeisa · Jigjiga',
    stat1Val: '45+',
    stat2Val: '3x',
    stat3Val: '4',
    suggestedFormType: 'website',
    copy: {
      en: {
        badge: 'Hospitality · Cafes & Hotels',
        title: 'Digital Menu for Cafes & Hotels',
        summary:
          'An elegant, zero-install QR digital menu and table ordering system for cafes, restaurants, and hotels—supporting instant price updates, dish photography, and 4-language guest browsing.',
        timeline: '3 Weeks',
        status: 'Live',
        featuresSub: 'Crafted to elevate guest experience and eliminate costly menu reprints.',
        feat1Title: 'Instant QR Scan & 4-Language Menu',
        feat1Desc:
          'Guests scan at the table and browse dishes in Somali, Amharic, Arabic, or English.',
        feat2Title: 'Live Price & Kitchen Order Sync',
        feat2Desc: 'Update prices, daily specials, or sold-out items in seconds from any phone.',
        stat1Label: 'Cafes & Hotels',
        stat2Label: 'Faster Table Turns',
        stat3Label: 'Languages (SO · AM · AR · EN)',
        previewTabs: [
          {
            label: 'QR Menu',
            heroEyebrow: 'Table 07 · Instant Menu',
            heroTitle: 'Signature Grill & Cafe',
            heroGradient: 'from-light-primary to-aurora-pink',
            rows: [
              {
                title: 'Spiced Camel Steak',
                subtitle: 'Served with garlic rice & salad',
                rightText: '$12.50',
                icon: 'restaurant_menu',
                iconColorClass: 'text-aurora-pink',
              },
              {
                title: 'Somali Cardamom Shaah',
                subtitle: 'Fresh brewed pot for 2',
                rightText: '$3.50',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
          {
            label: 'Table Order',
            heroEyebrow: 'Live Kitchen Ticket',
            heroTitle: 'Order #418 · Preparing',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: '2× Mango Fresh Juice',
                subtitle: 'No added sugar · Cold',
                rightText: '$6.00',
                icon: 'point_of_sale',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: '1× Sambusa Platter',
                subtitle: 'Ready in 6 mins',
                rightText: '$5.00',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'Price Sync',
            heroEyebrow: 'Manager Dashboard',
            heroTitle: 'Instant Live Updates',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'Daily Special Active',
                subtitle: 'Synced to 24 table QR stands',
                icon: 'qr_code_2',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: '4 Languages Enabled',
                subtitle: 'SO · AM · AR (RTL) · EN',
                icon: 'translate',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
      ar: {
        badge: 'الضيافة · المقاهي والفنادق',
        title: 'قائمة رقمية للمقاهي والفنادق',
        summary:
          'قائمة طعام رقمية أنيقة عبر QR ونظام طلبات للطاولات للمقاهي والمطاعم والفنادق—تدعم تحديث الأسعار الفوري وصور الأطباق والتصفح بأربع لغات.',
        timeline: '3 أسابيع',
        status: 'متاح',
        featuresSub: 'مصمم لرفع تجربة الضيوف وإلغاء تكاليف إعادة الطباعة.',
        feat1Title: 'مسح QR فوري بأربع لغات',
        feat1Desc: 'يمسح الضيف الرمز ويتصفح القائمة بالصومالية أو الأمهرية أو العربية أو الإنجليزية.',
        feat2Title: 'تحديث فوري للأسعار والأصناف',
        feat2Desc: 'تعديل الأسعار والعروض اليومية وحالة التوفر في ثوانٍ من أي هاتف.',
        stat1Label: 'مقهى وفندق',
        stat2Label: 'سرعة خدمة الطاولات',
        stat3Label: 'لغات (صومالية · أمهرية · عربية · إنجليزية)',
        previewTabs: [
          {
            label: 'قائمة QR',
            heroEyebrow: 'طاولة 07 · القائمة الفورية',
            heroTitle: 'مشويات وكافيه التميز',
            heroGradient: 'from-light-primary to-aurora-pink',
            rows: [
              {
                title: 'ستيك متبل مع الأرز',
                subtitle: 'يُقدم مع سلطة طازجة',
                rightText: '$12.50',
                icon: 'restaurant_menu',
                iconColorClass: 'text-aurora-pink',
              },
              {
                title: 'شاي بالهيل الصومالي',
                subtitle: 'إبريق طازج لشخصين',
                rightText: '$3.50',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
          {
            label: 'طلب الطاولة',
            heroEyebrow: 'تذكرة المطبخ المباشرة',
            heroTitle: 'طلب #418 · قيد التحضير',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: '2× عصير مانجو طازج',
                subtitle: 'بدون سكر مضاف',
                rightText: '$6.00',
                icon: 'point_of_sale',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: '1× طبق سمبوسة',
                subtitle: 'جاهز خلال 6 دقائق',
                rightText: '$5.00',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'الأسعار',
            heroEyebrow: 'لوحة التحكم',
            heroTitle: 'تحديث فوري مباشر',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'عرض اليوم مفعّل',
                subtitle: 'متزامن مع 24 طاولة',
                icon: 'qr_code_2',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: '4 لغات مدعومة',
                subtitle: 'SO · AM · AR (RTL) · EN',
                icon: 'translate',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
      so: {
        badge: 'Martigelin · Maqaaxiyaha & Hoteellada',
        title: 'Liiska Dijitaalka ah ee Maqaaxiyaha & Hoteellada',
        summary:
          'Liis QR ah oo qurux badan iyo nidaam dalabka miiska ah oo loogu talagalay maqaaxiyaha iyo hoteellada—qiime degdeg loo beddelo, sawirro, iyo 4 luqadood.',
        timeline: '3 Toddobaad',
        status: 'Shaqaynaya',
        featuresSub: 'Waxaa loo sameeyay inuu kor u qaado adeegga martida.',
        feat1Title: 'Sawir QR Degdeg ah & 4 Luqadood',
        feat1Desc: 'Martidu waxay liiska ku akhristaan Soomaali, Amxaari, Carabi, ama Ingiriis.',
        feat2Title: 'Beddelidda Qiimaha & Dalabka Tooska ah',
        feat2Desc: 'Cusboonaysii qiimaha iyo cuntooyinka diyaarka ah ilbiriqsiyo gudahood.',
        stat1Label: 'Maqaaxi & Hoteel',
        stat2Label: 'Adeeg Degdeg ah',
        stat3Label: 'Luqadood (SO · AM · AR · EN)',
        previewTabs: [
          {
            label: 'Liiska QR',
            heroEyebrow: 'Miiska 07 · Liiska Tooska ah',
            heroTitle: 'Maqaaxida & Kafateeriyada',
            heroGradient: 'from-light-primary to-aurora-pink',
            rows: [
              {
                title: 'Hilib Geel oo La Dubay',
                subtitle: 'Bariis & saladh cusub',
                rightText: '$12.50',
                icon: 'restaurant_menu',
                iconColorClass: 'text-aurora-pink',
              },
              {
                title: 'Shaah Hayl Leh',
                subtitle: 'Jalamad cusub oo 2 qof ah',
                rightText: '$3.50',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
          {
            label: 'Dalabka',
            heroEyebrow: 'Dalabka Jikada',
            heroTitle: 'Dalab #418 · Diyaarin',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: '2× Casiir Cambe Cusub',
                subtitle: 'Bilaa sonkor · Qabow',
                rightText: '$6.00',
                icon: 'point_of_sale',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: '1× Saxan Sambuus',
                subtitle: 'Diyaar 6 daqiiqo gudahood',
                rightText: '$5.00',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'Qiimaha',
            heroEyebrow: 'Maamulka Maqaaxida',
            heroTitle: 'Cusboonaysiin Toos ah',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'Cuntada Gaarka ah ee Maanta',
                subtitle: 'Ku xiran 24 miis QR',
                icon: 'qr_code_2',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: '4 Luqadood oo Diyaar ah',
                subtitle: 'SO · AM · AR (RTL) · EN',
                icon: 'translate',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
      am: {
        badge: 'መስተንግዶ · ካፌዎች እና ሆቴሎች',
        title: 'ለካፌዎች እና ሆቴሎች ዲጂታል ሜኑ',
        summary:
          'ለካፌዎች፣ ሬስቶራንቶች እና ሆቴሎች የተሰራ ዘመናዊ የQR ዲጂታል ሜኑ—ያለ መተግበሪያ መጫን በ4 ቋንቋዎች ይሰራል፤ የዋጋ ማስተካከያም በሰከንዶች ይከናወናል።',
        timeline: '3 ሳምንታት',
        status: 'በስራ ላይ',
        featuresSub: 'የእንግዶችን አገልግሎት ለማሻሻል እና የህትመት ወጪን ለመቀነስ የተዘጋጀ።',
        feat1Title: 'ፈጣን የQR ሜኑ በ4 ቋንቋዎች',
        feat1Desc: 'እንግዶች በሶማሊኛ፣ አማርኛ፣ አረብኛ ወይም እንግሊዝኛ ሜኑውን ማየት ይችላሉ።',
        feat2Title: 'ቀጥታ የዋጋ እና የትዕዛዝ ማስተካከያ',
        feat2Desc: 'ዋጋዎችን እና የዕለቱን ልዩ ምግቦች ከማንኛውም ስልክ በሰከንዶች ያዘምኑ።',
        stat1Label: 'ካፌዎች እና ሆቴሎች',
        stat2Label: 'ፈጣን አገልግሎት',
        stat3Label: 'ቋንቋዎች (ሶማሊኛ · አማርኛ · አረብኛ · እንግሊዝኛ)',
        previewTabs: [
          {
            label: 'QR ሜኑ',
            heroEyebrow: 'ጠረጴዛ 07 · ፈጣን ሜኑ',
            heroTitle: 'ልዩ ጥብስ እና ካፌ',
            heroGradient: 'from-light-primary to-aurora-pink',
            rows: [
              {
                title: 'የተጠበሰ ስጋ ከሩዝ ጋር',
                subtitle: 'ከትኩስ ሰላጣ ጋር ይቀርባል',
                rightText: '$12.50',
                icon: 'restaurant_menu',
                iconColorClass: 'text-aurora-pink',
              },
              {
                title: 'የሶማሌ ቅመም ሻይ',
                subtitle: 'ለ2 ሰው የሚበቃ ትኩስ ሻይ',
                rightText: '$3.50',
                icon: 'check_circle',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
          {
            label: 'ትዕዛዝ',
            heroEyebrow: 'የወጥ ቤት ትዕዛዝ',
            heroTitle: 'ትዕዛዝ #418 · በዝግጅት ላይ',
            heroGradient: 'from-light-secondary to-light-tertiary',
            rows: [
              {
                title: '2× ትኩስ የማንጎ ጭማቂ',
                subtitle: 'ያለ ስኳር · ቀዝቃዛ',
                rightText: '$6.00',
                icon: 'point_of_sale',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
              {
                title: '1× ሳምቡሳ',
                subtitle: 'በ6 ደቂቃ ውስጥ ዝግጁ',
                rightText: '$5.00',
                icon: 'schedule',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
            ],
          },
          {
            label: 'ዋጋ',
            heroEyebrow: 'የአስተዳዳሪ ዳሽቦርድ',
            heroTitle: 'ፈጣን ቀጥታ ማሻሻያ',
            heroGradient: 'from-light-primary to-light-secondary',
            rows: [
              {
                title: 'የዕለቱ ልዩ ምግብ',
                subtitle: 'ከ24 ጠረጴዛዎች ጋር ተመሳስሏል',
                icon: 'qr_code_2',
                iconColorClass: 'text-light-secondary dark:text-dark-secondary',
              },
              {
                title: '4 ቋንቋዎች ዝግጁ ናቸው',
                subtitle: 'SO · AM · AR (RTL) · EN',
                icon: 'translate',
                iconColorClass: 'text-light-tertiary dark:text-dark-tertiary',
              },
            ],
          },
        ],
      },
    },
  },
};
