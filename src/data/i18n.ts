import type { Language } from '../context/PreferencesContext';
import { NAV_LINKS, portfolio } from './portfolio';

export const UI_COPY = {
  en: {
    nav: NAV_LINKS,
    resume: 'Resume',
    letsTalk: "Let's Talk",
    exploreWork: 'Explore Selected Work',
    downloadCv: 'Download CV',
    workLabel: 'Selected Work',
    workTitle: 'Shipped systems & apps',
    workSubtitle:
      'Flagship systems leading with 100K+ community mobile apps, a dual-role Gym ERP, a concurrent .NET 11 REST API, and a full-stack fitness platform.',
    filters: {
      all: 'All Projects',
      mobile: 'Mobile (Flutter)',
      backend: 'Backend (.NET)',
      fullstack: 'Full-Stack',
    },
    detailsBtn: 'Architecture & Details',
    engineeringImpact: 'Engineering Impact',
    keyHighlights: 'Key Engineering Highlights',
    stackLabel: 'Stack',
    viewRepo: 'View Repository',
    archLabel: 'System Architecture',
    archTitle: 'Built from the inside out',
    archSubtitle:
      'Good software feels effortless on the surface because its architecture is disciplined underneath.',
    liveFlowLabel: 'LIVE END-TO-END FLOW · FLUTTER ⇄ ASP.NET CORE',
    archNodes: [
      {
        title: '01. Flutter Client',
        desc: 'Cubit/Bloc state, Dio interceptors, Hive offline cache & 60fps UI.',
      },
      {
        title: '02. ASP.NET Core API',
        desc: 'Clean Architecture layers, JWT Auth, SignalR hubs & SOLID services.',
      },
      {
        title: '03. SQL Server & EF Core',
        desc: 'Indexed relational schemas, RowVersion concurrency & fast LINQ queries.',
      },
    ],
    expLabel: 'Experience',
    expTitle: 'Where I have built',
    expSubtitle:
      'Hands-on engineering across product studios, startups, and independent full-stack client engagements.',
    skillsLabel: 'Technical Stack',
    skillsTitle: 'Tools of the craft',
    skillsSubtitle:
      'A focused, production-tested toolkit spanning ASP.NET Core backend services and cross-platform Flutter apps.',
    contactLabel: '05 / Contact',
    contactTitle1: "Let's build something",
    contactTitleAccent: 'worth shipping.',
    contactSub:
      'Open to Flutter, .NET Backend, and Full-Stack Mobile roles as well as select freelance architecture projects.',
    rights: 'All rights reserved.',
  },
  ar: {
    nav: [
      { label: 'الخبرات', href: '#experience' },
      { label: 'الأعمال', href: '#work' },
      { label: 'المهارات', href: '#stack' },
      { label: 'الهندسة', href: '#about' },
      { label: 'تواصل معي', href: '#contact' },
    ],
    resume: 'السيرة الذاتية',
    letsTalk: 'تواصل معي',
    exploreWork: 'استعرض أبرز الأعمال',
    downloadCv: 'تحميل السيرة الذاتية',
    workLabel: 'أبرز الأعمال',
    workTitle: 'تطبيقات ومشاريع على المتاجر',
    workSubtitle:
      'أبرز الأنظمة: تطبيقات تخطت +100 ألف مستخدم، نظام ERP متكامل لإدارة الجيم، باك إند .NET 11 متزامن، ومنصة لياقة بدنية متكاملة.',
    filters: {
      all: 'كل المشاريع',
      mobile: 'موبايل (Flutter)',
      backend: 'باك إند (.NET)',
      fullstack: 'فول ستاك',
    },
    detailsBtn: 'الهندسة والتفاصيل',
    engineeringImpact: 'الأثر الهندسي',
    keyHighlights: 'أبرز النقاط التقنية',
    stackLabel: 'التقنيات المستخدمة',
    viewRepo: 'عرض الكود على GitHub',
    archLabel: 'هندسة الأنظمة',
    archTitle: 'مبنية بأساس هندسي متين',
    archSubtitle:
      'التجربة السلسة على الواجهة تبدأ دائماً من معمارية نظيفة ومنظمة تحت السطح.',
    liveFlowLabel: 'تدفق حي متكامل · FLUTTER ⇄ ASP.NET CORE',
    archNodes: [
      {
        title: '01. تطبيق Flutter',
        desc: 'إدارة حالة بـ Cubit/Bloc، كاش أوفلاين بـ Hive، وواجهة سلسة 60fps.',
      },
      {
        title: '02. باك إند ASP.NET Core',
        desc: 'Clean Architecture، توثيق JWT، تحديثات لحظية SignalR، ومبادئ SOLID.',
      },
      {
        title: '03. SQL Server و EF Core',
        desc: 'جداول مفهرسة، حماية التزامن بـ RowVersion، واستعلامات LINQ سريعة.',
      },
    ],
    expLabel: 'الخبرات العملية',
    expTitle: 'مسيرتي الهندسية',
    expSubtitle:
      'خبرة عملية في بناء وإطلاق منتجات حقيقية مع شركات تقنية وشركات ناشئة ومشاريع مستقلة.',
    skillsLabel: 'المهارات التقنية',
    skillsTitle: 'أدوات العمل والإنتاج',
    skillsSubtitle:
      'مجموعة أدوات عملية ومختبرة في الإنتاج تجمع بين تطوير تطبيقات Flutter وباك إند ASP.NET Core.',
    contactLabel: '05 / تواصل معي',
    contactTitle1: 'خلينا نبني منتج',
    contactTitleAccent: 'يستحق الإطلاق.',
    contactSub:
      'متاح لفرص العمل كـ Flutter Developer أو .NET Backend Developer وكذلك مشاريع الفريلانس الهندسية.',
    rights: 'جميع الحقوق محفوظة.',
  },
} as const;

export function getHeroCopy(lang: Language) {
  if (lang === 'en') return portfolio.hero;
  return {
    ...portfolio.hero,
    eyebrow: 'موبايل FLUTTER  ·  باك إند ASP.NET CORE',
    headlineLine1: 'ببني تطبيقات موبايل',
    headlineItalic: 'وباك إند .NET',
    headlineLine2: 'جاهزة للتوسع.',
    intro:
      'مطور Flutter وباك إند .NET بخبرة +3 سنوات في بناء وإطلاق تطبيقات iOS و Android تخطت +100 ألف تحميل على المتاجر، وـ APIs قوية بـ ASP.NET Core و SignalR.',
    metrics: [
      { value: '+100K', label: 'تحميل على Google Play و App Store' },
      { value: '+3 سنوات', label: 'خبرة في Flutter وباك إند .NET' },
      { value: '+9', label: 'تطبيقات ومشاريع باك إند منشورة' },
    ],
  };
}

export function getAboutCopy(lang: Language) {
  if (lang === 'en') return { about: portfolio.about, process: portfolio.process };
  return {
    about: {
      ...portfolio.about,
      lead: 'أنا أحمد بلال، خريج علوم حاسب (جامعة المنوفية) بجمع بين تطوير تطبيقات الموبايل بـ Flutter وبناء الباك إند بـ C# و .NET.',
      body: 'متخصص في بناء التطبيقات من الصفر حتى الرفع على المتاجر، وإعادة هيكلة التطبيقات القديمة غير المستقرة وتحويلها لتطبيقات بدون أعطال. خبرتي تشمل Clean Architecture و Bloc/Cubit و Riverpod وبوابات الدفع (فوري، Tap، بنك مصر، Stripe) وـ CI/CD.',
    },
    process: [
      {
        index: '01',
        title: 'حدود معمارية واضحة',
        text: 'فصل صارم بين Presentation و Domain و Data يسهل تطوير وصيانة تطبيقات Flutter وخوادم .NET.',
      },
      {
        index: '02',
        title: 'إدارة حالة متوقعة',
        text: 'استخدام Cubit و Bloc و Riverpod يجعل واجهات الموبايل المعقدة مستقرة وسهلة الاختبار.',
      },
      {
        index: '03',
        title: 'واجهات API متزامنة وآمنة',
        text: 'عقود ASP.NET Core واضحة مع حماية التزامن بـ RowVersion وتحديثات SignalR اللحظية.',
      },
      {
        index: '04',
        title: 'إطلاق آلي CI/CD',
        text: 'أتمتة البناء والاختبار والرفع على المتاجر باستخدام Codemagic و Fastlane و GitHub Actions.',
      },
    ],
  };
}
