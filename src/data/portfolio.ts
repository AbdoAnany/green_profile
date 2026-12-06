export const portfolio = {
  name: "Abdelrahman Anany",
  role: "Senior Mobile Engineer",
  specialty: "specializing in Flutter",
  location: "Open to Saudi / GCC and remote roles",
  summary:
    "I build and improve production-grade mobile products with Flutter — from architecture and complex product journeys to performance, payments, reliability, and release engineering.",
  now: "Currently building production mobile experiences at Tawuniya, across complex insurance journeys and large-scale releases.",
  availability: "Available for senior mobile roles",
  image: "/img/me.jpg",
  imageAlt: "Portrait of Abdelrahman Anany",
  email: "hello@anany.io",
  mailto: "mailto:hello@anany.io",
  whatsapp: "https://wa.me/201118836732",
  github: "https://github.com/AbdoAnany",
  linkedin: "https://www.linkedin.com/in/abd-elrahman-anany-8132071b1/",
  resume:
    "https://drive.google.com/file/d/1BPAUQVC15DQ021R_03zxnddgWXsoRwGf/view?pli=1",
};

export const proof = [
  { value: "5+", label: "Years building software" },
  { value: "1M+", label: "Google Play users" },
  { value: "V2 → V4", label: "Mobile platform migration" },
  { value: "15+", label: "Engineers on the mobile team" },
] as const;

export const principles = [
  {
    title: "Build for production",
    body: "Architecture and implementation should survive real users, real APIs, and real releases.",
  },
  {
    title: "Measure the experience",
    body: "Performance, crashes, reliability, and delivery speed matter more than architectural fashion.",
  },
  {
    title: "Own the outcome",
    body: "I focus on the product problem, not just the code assigned to me.",
  },
] as const;

export const caseStudies = [
  {
    id: "tawuniya",
    kicker: "Current · Insurance",
    title: "Tawuniya Super App",
    subtitle: "From legacy mobile journeys to a V4 architecture",
    product:
      "Official insurance app for The Company for Cooperative Insurance in Saudi Arabia. Customers manage policies, file and track claims, renew coverage, find providers, and pay.",
    image: "/img/tawuniya.webp",
    imageAlt: "Tawuniya Super App on a phone",
    href: "https://play.google.com/store/apps/details?id=com.dxp.TawuniyaInsurance",
    context:
      "A large production Flutter app used daily across Motor, Travel, MyFamily, payments, and claims. The work sits inside a mobile team of 15+ engineers shipping regular releases.",
    challenge:
      "Move the product from V2 toward V4 without freezing sales journeys. The hard parts were modular boundaries, shared design-system adoption, payment reliability, and keeping crash/jank down while the app stayed in stores.",
    role: "Mobile engineer on the production Flutter app: journeys, architecture, debugging, performance, and release work alongside QA/QC and UAT.",
    approach: [
      "Clean Architecture with a path from Provider toward Riverpod / StateNotifier",
      "GoRouter for navigation across sales and servicing journeys",
      "Melos monorepo so feature modules and shared packages can move independently",
      "Design system work from Figma / DLS instead of one-off screens",
    ],
    implementation: [
      "Motor, Travel, and MyFamily sales journeys",
      "Payments: Apple Pay, Tamara, Sadad",
      "REST integrations, production debugging, crash and jank work",
      "CI/CD, Fastlane, TestFlight, and Android store releases",
    ],
    owned: [
      "I worked on Motor, Travel, and MyFamily sales journeys as the app moved from V2 toward V4.",
      "I contributed to payments — Apple Pay, Tamara, and Sadad — and to production debugging when those journeys failed in the wild.",
      "I shipped through QA/QC and UAT, with PR ownership on Fastlane, TestFlight, and Android releases.",
    ],
    results: [
      "1M+ downloads on Google Play",
      "Improved the responsiveness and completion time of critical mobile journeys",
      "Improved application stability and reduced production crashes",
      "Regular UAT → production delivery inside a mobile team of 15+",
    ],
    lesson:
      "On an app this size, architecture is a delivery tool. Module boundaries and a shared DLS are what let a large team ship without breaking Motor to pay a Travel ticket.",
  },
  {
    id: "glc",
    kicker: "Previous · Operations",
    title: "GLC Paints mobile suite",
    subtitle: "Field apps for loyalty, chat, and agent work",
    product:
      "A set of Flutter apps for painters and internal agents: Express (loyalty), Quick (after-hours agent replies), Echo, and an Agent Panel.",
    image: "/img/placeholder-image-6.webp",
    imageAlt: "GLC Express mobile app",
    href: "https://apps.apple.com/eg/app/glc-express/id1543854449",
    context:
      "GLC treats painters as operating partners. The apps have to work in shops and on job sites — points, chat, and lookups — not only on a demo device.",
    challenge:
      "Customer and agent workflows with live chat, offline-first use, and notification-driven follow-up. After-hours agents needed fast, searchable answers instead of a full desk tool.",
    role: "Flutter engineer across Express, Quick, Echo, and the Agent Panel: architecture, Firebase messaging, chat, and store releases.",
    approach: [
      "Clean Architecture shared across customer and agent clients",
      "Offline-first UX for field use",
      "Firebase notifications plus WebSocket / API chat",
      "Fastlane, TestFlight, and Android test/release loops",
    ],
    implementation: [
      "Express loyalty and purchase-point tracking",
      "Quick: real-time chat, canned answers, database search after hours",
      "Agent Panel dashboard for the same conversation graph",
      "WhatsApp / Telegram-adjacent communication channels",
    ],
    results: [
      "GLC Express: 500K+ downloads, 4.3 store rating",
      "Shipped customer and agent surfaces that stay in production use",
      "Release engineering on iOS and Android, not only feature UI",
    ],
    lesson:
      "Operational apps are won on reliability and the agent loop. Chat and offline state are product, not extras.",
  },
] as const;

// [NEEDS CONFIRMATION] GLC 2021–2024 overlaps Dolato 2021–2022 and Miraathcom 2022.
// Arrangement is not in source. Dates are preserved. Do not label them concurrent.
export const experience = [
  {
    featured: true,
    title: "Mobile Engineer",
    company: "Tawuniya",
    dates: "2024 — Present",
    context:
      "Production insurance app for The Company for Cooperative Insurance. Policies, claims, renewals, providers, and payments, at Google Play scale.",
    points: [
      "Worked on the V2 → V4 move: modular boundaries, Riverpod / StateNotifier, GoRouter, and a Melos monorepo, while the app stayed in stores.",
      "Contributed to Motor, Travel, and MyFamily, and to Apple Pay, Tamara, and Sadad.",
      "Debugged production issues, worked on jank and crash stability, and shipped with QA/QC, UAT, Fastlane, and TestFlight in a mobile team of 15+.",
    ],
  },
  {
    featured: false,
    title: "Flutter Engineer",
    company: "GLC Paints",
    dates: "2021 — 2024",
    context:
      "Field apps for painters and agents: Express, Quick, Echo, and an Agent Panel.",
    points: [
      "Worked on loyalty points, after-hours agent chat, and the agent dashboard.",
      "Offline-first field use, Firebase notifications, and WebSocket / API chat.",
      "Release engineering with Fastlane and TestFlight. Express: 500K+ downloads, 4.3 store rating.",
    ],
  },
  {
    featured: false,
    title: "Mobile App Developer",
    company: "Miraathcom",
    dates: "2022",
    context: "Cross-platform Flutter for a real-estate platform.",
    points: [
      "API-backed product surfaces and performance work.",
    ],
  },
  {
    featured: false,
    title: "Software Developer",
    company: "Dolato Ice Cream",
    dates: "2021 — 2022",
    context: "Customer ordering and store operations.",
    points: [
      "Flutter ordering, maps, and inventory-facing flows.",
    ],
  },
] as const;

export const expertise = [
  {
    title: "Mobile engineering",
    items: ["Flutter", "Dart", "iOS", "Android"],
  },
  {
    title: "Architecture",
    items: [
      "Clean Architecture",
      "Provider",
      "Riverpod",
      "StateNotifier",
      "Repository pattern",
      "Melos monorepo",
    ],
  },
  {
    title: "Production",
    items: [
      "Performance / jank",
      "Crash analysis",
      "CI/CD",
      "Fastlane",
      "TestFlight",
      "Play / App Store releases",
    ],
  },
  {
    title: "Integration",
    items: [
      "REST APIs",
      "WebSockets",
      "Firebase",
      "Apple Pay",
      "Tamara",
      "Sadad",
    ],
  },
  {
    title: "Delivery",
    items: ["Git / code review", "QA / QC", "UAT", "Agile release trains"],
  },
] as const;

export const independent = [
  {
    title: "GameBoo",
    blurb:
      "Independent Flutter game platform. Useful as an experiment in game loops and Firebase config — not enterprise work.",
    href: "https://play.google.com/store/apps/details?id=com.abdoanany.gameboo&pli=1",
    tags: ["Flutter", "Firebase"],
  },
  {
    title: "سوق الجملة",
    blurb: "Wholesale catalog, cart, and checkout on Flutter.",
    href: "https://play.google.com/store/apps/details?id=com.anany.souq1&pcampaignid=web_share",
    tags: ["Flutter", "E-commerce"],
  },
  {
    title: "Muslim Life",
    blurb: "Prayer times, Qibla, and daily worship tools.",
    href: "https://play.google.com/store/apps/details?id=com.anany.azkar",
    tags: ["Flutter", "Location"],
  },
  {
    title: "Dolato",
    blurb: "Ordering, branch locator, and loyalty for an ice-cream brand.",
    href: "https://youtu.be/1E5zrQcyINE",
    tags: ["Flutter", "Maps"],
  },
] as const;

export const nav = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Independent" },
  { href: "#contact", label: "Contact" },
] as const;
