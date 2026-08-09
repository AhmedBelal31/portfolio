export interface ProjectItem {
  id: string;
  name: string;
  type: string;
  description: string;
  role: string;
  tech: readonly string[];
  features: readonly string[];
  color: string;
  iconBg: string;
  iconText: string;
  github: string;
  playStore: string;
  appStore: string;
  image: string;
}

export const portfolio = {
  personal: { name: 'Ahmed Belal', fullName: 'Ahmed Belal El-Sawy', role: 'Flutter Developer', location: 'Egypt' },
  social: { github: 'https://github.com/AhmedBelal31', linkedin: 'https://www.linkedin.com/in/ahmedbelal31', email: 'ahmedbelal1.exe@gmail.com' },
  hero: { headline: 'Building high-quality, scalable mobile applications with Flutter.', intro: 'I build production-ready mobile experiences with Flutter, Dart, APIs, Firebase, and modern application architecture.', cvUrl: '/Ahmed_Belal_(Flutter_Developer).pdf' },
  about: "I'm Ahmed Belal, a Mid-Level Flutter Developer focused on designing, developing, and deploying high-performance mobile applications with clean architecture, reliable state management (Bloc/Riverpod), API integrations, and intuitive, responsive interfaces.",
  focus: ['Flutter', 'Dart', 'Bloc/Riverpod', 'Clean Architecture', 'REST APIs', 'Firebase', 'CI/CD', 'Payment Integration'],
  skills: {
    primary: ['Dart', 'Flutter', 'Bloc', 'Riverpod', 'GetX', 'RESTful APIs', 'Firebase', 'SQFlite', 'Hive', 'Git', 'CI/CD', 'Deployment', 'Payment Integration', 'Localization', 'Agile Methodologies'],
    engineering: ['Clean Architecture', 'MVVM', 'Caching', 'Local Storage', 'Performance Optimization', 'Push Notifications', 'Real-time Sync (SignalR)', 'Testing']
  },
  experience: [
    { title: 'Flutter Developer', company: 'CodenessLab', dates: 'Dec 2024 - Present', description: 'Developed and maintained 5+ production Flutter applications. Collaborated in Agile teams to deploy new features, enhancing user experience and functionality. Implemented advanced Flutter features and integrated complex APIs using Clean Architecture principles.' },
    { title: 'Freelance Flutter Developer', company: 'Freelance', dates: 'Jan 2024 - Present', description: 'Architected and developed a full-featured e-commerce bookstore application with secure payment gateways. Designed and implemented a comprehensive gym management system, streamlining operations. Managed end-to-end development cycles for client projects, ensuring high-quality deliverables.' },
    { title: 'Flutter Developer Intern', company: 'Sherkety', dates: 'Sep 2024 - Dec 2024', description: 'Contributed to the Sherkety App, integrating payment systems and ERP solutions for startup clients. Implemented scalable features and ensured code quality in a collaborative development environment.' }
  ],
  projects: [
    { id: 'mycic', name: 'MyCIC App', type: 'University / Education', description: 'Official student portal app for CIC University. Features class schedules, academic progress tracker, and student news, built with GetX and GetConnect.', role: 'Lead Flutter Developer', tech: ['GetX', 'GetConnect', 'REST APIs', 'Firebase FCM'], features: ['GetX state management & routing', 'GetConnect API client integrations', 'Firebase FCM notifications', 'Local student authentication'], color: '#00d8ef', iconBg: '#0a1628', iconText: 'CIC', github: '', playStore: 'https://play.google.com/store/apps/details?id=com.cic.mycic&hl=en&pli=1', appStore: 'https://apps.apple.com/eg/app/my-cic/id6471539081', image: '/images/projects/icons/cic.jpg' },
    { id: 'cicbus', name: 'CIC Bus', type: 'Campus / Transport', description: 'Real-time bus tracking and campus transport management system for CIC University, utilizing GetX controllers and GetConnect API sync.', role: 'Flutter Developer', tech: ['GetX', 'GetConnect', 'REST APIs', 'Location Services', 'Firebase FCM'], features: ['GetX routing and state management', 'GetConnect network client', 'Real-time GPS bus tracking', 'Firebase push alerts for route changes'], color: '#0284c7', iconBg: '#082f49', iconText: 'BUS', github: '', playStore: 'https://play.google.com/store/apps/details?id=com.zcic.cicbus&hl=en', appStore: 'https://apps.apple.com/eg/app/cic-bus/id6753695318', image: '/images/projects/icons/bus.png' },
    { id: 'edin', name: 'EDIN University', type: 'Student Management', description: 'Built from scratch for EDIN University with course schedules and announcements, using GetX for routing, localization, and offline storage.', role: 'Flutter Developer', tech: ['GetX', 'GetConnect', 'REST APIs', 'Firebase FCM'], features: ['GetX state and navigation', 'GetConnect REST client integrations', 'Firebase push notifications', 'Local caching and offline support'], color: '#10b981', iconBg: '#0d2318', iconText: 'EDN', github: '', playStore: 'https://play.google.com/store/apps/details?id=com.codenesslab.edin', appStore: 'https://apps.apple.com/eg/app/my-edin/id6760292852', image: '/images/projects/icons/edin.png' },
    { id: 'cadeau', name: 'Cadeau App', type: 'Social / Gifting', description: 'Fullstack community gifting platform. Built on Firebase backend with Bloc state management, and migrated to Supabase Storage for optimized image hosting.', role: 'Flutter Developer', tech: ['Bloc', 'Firebase Auth', 'Supabase Storage', 'Cloud Functions', 'Firebase FCM'], features: ['Bloc state management pattern', 'Firebase Firestore & Cloud Functions', 'Supabase image bucket integration', 'FCM push notifications'], color: '#ffab36', iconBg: '#1e1200', iconText: 'CDU', github: '', playStore: 'https://play.google.com/store/apps/details?id=com.sindoapps.cadeau', appStore: 'https://apps.apple.com/eg/app/cadeau/id1461914644', image: '/images/projects/icons/cadeau.png' },
    { id: 'weachieve', name: 'We Achieve', type: 'Social Challenge Platform', description: 'Social challenges app designed to build streaks and track goals, using Bloc state management, Dio networking, and Firebase FCM sync.', role: 'Flutter Developer', tech: ['Bloc', 'Dio', 'Firebase FCM', 'WebSockets'], features: ['Bloc reactive state handling', 'Dio HTTP client networking', 'Firebase cloud notifications', 'Streak tracking & leaderboards'], color: '#f97316', iconBg: '#1e0d00', iconText: 'WA', github: '', playStore: 'https://play.google.com/store/apps/details?id=com.codenesslab.achievers', appStore: 'https://apps.apple.com/eg/app/we-achieve-achievers-network/id6759280454', image: '/images/projects/icons/we_achieve.png' },
    { id: 'fitrix', name: 'Fitrix Fitness', type: 'Fitness Tracking App', description: 'Premium workout session and set tracker. Powered by Cubit state management, Dio networking, Firebase FCM, and a C# .NET backend API.', role: 'Flutter Developer', tech: ['Cubit', 'Dio', '.NET Backend', 'Hive', 'Firebase FCM'], features: ['Cubit state handling', 'Dio REST client connectivity', 'C# .NET backend API integration', 'Hive local database storage'], color: '#3b82f6', iconBg: '#030d1e', iconText: 'FTX', github: '', playStore: 'https://play.google.com/store/apps/details?id=com.fitrix.gym', appStore: '', image: '/images/projects/icons/fitrix.png' },
    { id: 'yallabuy', name: 'YallaBuy', type: 'E-commerce Marketplace', description: 'Full-scale e-commerce marketplace app built with Bloc and Dio, backed by a Laravel API and utilizing Hive local storage and Firebase Auth.', role: 'Flutter Developer', tech: ['Bloc', 'Dio', 'Laravel Backend', 'Hive', 'Firebase Auth', 'Firebase FCM'], features: ['Bloc architectural pattern', 'Dio API requests client', 'Firebase Auth (Gmail, Apple, Facebook login)', 'Laravel database synchronization'], color: '#ef4444', iconBg: '#1a0000', iconText: 'YB', github: '', playStore: '', appStore: '', image: '/images/projects/icons/yallbuy.png' },
    { id: 'kingsgym', name: 'KINGS GYM ERP', type: 'Gym Management ERP', description: 'Comprehensive private management ERP custom-tailored for the gym owner, built on Firebase Auth/Firestore and Supabase storage with Bloc.', role: 'Lead Flutter Developer', tech: ['Bloc', 'Firebase Auth', 'Supabase Storage', 'Firestore', 'Firebase FCM'], features: ['Bloc state management system', 'Firebase credentials authentication', 'Supabase file uploads', 'Internal operations reporting dashboard'], color: '#06b6d4', iconBg: '#001418', iconText: 'KG', github: '', playStore: '', appStore: '', image: '/images/projects/icons/kings.png' }
  ],
  process: [
    { title: 'Architecture', text: 'Clear boundaries keep features independent and maintainable.' },
    { title: 'State Management', text: 'Predictable UI states make complex experiences dependable.' },
    { title: 'Networking', text: 'Reliable API layers make data flow explicit and resilient.' },
    { title: 'Caching', text: 'Local storage supports fast, useful offline-aware experiences.' },
    { title: 'Performance', text: 'Small details in rendering and data handling add up.' },
    { title: 'Testing & CI/CD', text: 'Repeatable checks help move production work forward safely.' }
  ]
} as const;
