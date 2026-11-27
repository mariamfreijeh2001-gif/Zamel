import type { CommonContent, FooterContent, NavContent } from "../types";

export const common: CommonContent = {
  brand: "زميل",
  tagline: "أعمالك، بتنظيم أفضل.",
  taglineSecondary: "إدارة أقل. أعمال أكثر.",
  getStarted: "ابدأ الآن",
  explorePlatform: "اكتشف المنصة",
  requestEarlyAccess: "اطلب وصولًا مبكرًا",
  bookDemo: "احجز عرضًا توضيحيًا",
  learnMore: "اعرف المزيد",
  sampleData: "بيانات توضيحية",
  illustrativePreview: "معاينة توضيحية للمنتج · بيانات افتراضية",
  skipToContent: "انتقل إلى المحتوى",
  breadcrumbHome: "الرئيسية",
  notFound: {
    title: "لم نعثر على هذه الصفحة.",
    description: "قد يكون الرابط قديمًا أو انتقلت الصفحة إلى مكان آخر. عد إلى الصفحة الرئيسية أو اكتشف المنصة.",
    cta: "العودة إلى الرئيسية",
  },
  featuresIndexHeading: "كل ما تحتاجه أعمالك لتمضي قدمًا.",
  featuresIndexDescription:
    "من أول استفسار يصلك إلى تسليم المشروع، يجمع زميل أدوات أعمالك الأساسية في تجربة واحدة مترابطة.",
  solutionsIndexHeading: "أعمال مختلفة. طريقة عمل واحدة أذكى.",
  solutionsIndexDescription:
    "سواء كنت تعمل بشكل مستقل أو تقود فريقًا ينمو، يساعدك زميل على تنظيم الطريقة التي تدير بها أعمالك.",
  exploreFeature: "اكتشف",
  exploreSolution: "شاهد كيف يعمل مع",
  relatedFeatures: "يعمل جنبًا إلى جنب مع",
  featureFaqHeading: "أسئلة شائعة",
  featureCta: {
    heading: "شاهد كيف يناسب هذا أعمالك.",
    description: "اطلب وصولًا مبكرًا وسنعرض لك كيف يربط زميل هذه الميزة ببقية سير عملك.",
    primary: "اطلب وصولًا مبكرًا",
    secondary: "استعرض جميع الميزات",
  },
  solutionsPageMeta: {
    title: "حلول زميل حسب نوع النشاط | برنامج إدارة شركات الخدمات والمستقلين",
    description:
      "اكتشف كيف يساعد زميل المستقلين والوكالات والمستشارين والمبدعين والشركات الصغيرة في الشرق الأوسط على إدارة العملاء والمشاريع والفواتير في مساحة عمل واحدة.",
  },
  productPageMeta: {
    title: "ميزات المنصة | زميل لإدارة الأعمال والعملاء",
    description:
      "استعرض وحدات زميل المترابطة: إدارة العملاء، المشاريع، عروض الخدمات، العقود، الفواتير، الجدولة، الأتمتة، بوابة العميل، ورؤى الأعمال.",
  },
  modulesHeading: "الوحدات التي ستستخدمها أكثر",
  capabilitiesHeading: "ما يمكنك فعله",
  workflowHeading: "كيف يعمل يومًا بيوم",
  trustNote: "زميل في مرحلة الوصول المبكر. الميزات موصوفة كما صُممت، وقد يختلف توفرها خلال مرحلة الإطلاق.",
  inThisArticle: "في هذا المقال",
};

export const nav: NavContent = {
  product: "المنصة",
  solutions: "الحلول",
  howItWorks: "كيف يعمل",
  pricing: "الأسعار",
  resources: "الموارد",
  about: "عن زميل",
  login: "تسجيل الدخول",
  getStarted: "ابدأ الآن",
  earlyAccess: "ابدأ الآن",
  bookDemo: "احجز عرضًا توضيحيًا",
  switchLocale: "English",
  switchLocaleShort: "EN",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  productMenuTitle: "المنصة",
  productMenuDescription: "مساحة عمل واحدة مترابطة لكل مرحلة من رحلة العميل.",
  solutionsMenuTitle: "مصمم للطريقة التي تعمل بها",
  solutionsMenuDescription: "سير عمل مناسب للمحترفين المستقلين والفرق التي تنمو.",
  allFeatures: "استعرض جميع الميزات",
  resourcesMenu: [
    { label: "المدونة والأدلة", href: "/resources", description: "مقالات عملية عن إدارة شركات الخدمات." },
    { label: "مركز المساعدة", href: "/help", description: "إجابات عن الإعداد واستخدام زميل." },
    { label: "الأسئلة الشائعة", href: "/faq", description: "إجابات سريعة عن أكثر الأسئلة تكرارًا." },
    { label: "تواصل معنا", href: "/contact", description: "تحدث مع الفريق عن أعمالك." },
  ],
};

export const footer: FooterContent = {
  description:
    "زميل منصة حديثة لإدارة الأعمال، صُممت لمساعدة المحترفين في الشرق الأوسط على إدارة عملائهم وتبسيط عملياتهم وبناء أعمال أفضل.",
  columns: [
    {
      title: "المنصة",
      links: [
        { label: "إدارة العملاء", href: "/product/client-management" },
        { label: "إدارة المشاريع", href: "/product/project-management" },
        { label: "عروض الخدمات والأسعار", href: "/product/proposals" },
        { label: "العقود", href: "/product/contracts" },
        { label: "الفواتير والمدفوعات", href: "/product/invoicing" },
        { label: "الجدولة", href: "/product/scheduling" },
        { label: "أتمتة سير العمل", href: "/product/automation" },
        { label: "بوابة العميل", href: "/product/client-portal" },
        { label: "رؤى الأعمال", href: "/product/insights" },
      ],
    },
    {
      title: "الحلول",
      links: [
        { label: "للمستقلين", href: "/solutions/freelancers" },
        { label: "للوكالات", href: "/solutions/agencies" },
        { label: "للمستشارين", href: "/solutions/consultants" },
        { label: "للمبدعين", href: "/solutions/creatives" },
        { label: "للشركات الصغيرة", href: "/solutions/small-businesses" },
        { label: "كيف يعمل", href: "/how-it-works" },
        { label: "الأسعار", href: "/pricing" },
      ],
    },
    {
      title: "الشركة",
      links: [
        { label: "عن زميل", href: "/about" },
        { label: "تواصل معنا", href: "/contact" },
        { label: "ابدأ الآن", href: "/get-started" },
      ],
    },
    {
      title: "الموارد",
      links: [
        { label: "المدونة والأدلة", href: "/resources" },
        { label: "مركز المساعدة", href: "/help" },
        { label: "الأسئلة الشائعة", href: "/faq" },
      ],
    },
    {
      title: "القانونية",
      links: [
        { label: "شروط الخدمة", href: "/legal/terms" },
        { label: "سياسة الخصوصية", href: "/legal/privacy" },
        { label: "سياسة ملفات تعريف الارتباط", href: "/legal/cookies" },
        { label: "الاشتراك والإلغاء", href: "/legal/subscription" },
        { label: "الاستخدام المقبول", href: "/legal/acceptable-use" },
      ],
    },
  ],
  languageLabel: "اللغة",
  copyright: "زميل. جميع الحقوق محفوظة.",
  madeFor: "صُمم للأعمال في الشرق الأوسط.",
};
