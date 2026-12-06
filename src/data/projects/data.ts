export type ProjectStats = {
  downloads?: string;
  rating?: string;
  users?: string;
};

export type Project = {
  date?: string | number | Date;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl?: string | null;
  liveUrl: string;
  featured: boolean;
  stats: ProjectStats;
  category: string;
};

export const projects: Project[] = [
  {
    title: "Tawuniya Super App",
    date: "2024",
    description:
      "Official insurance app for The Company for Cooperative Insurance in Saudi Arabia. I worked on Motor, Travel, and MyFamily as the app moved from V2 toward V4, and contributed to Apple Pay, Tamara, and Sadad.",
    image: "/img/tawuniya.webp",
    technologies: ["Flutter", "Riverpod", "GoRouter", "Melos", "Fastlane"],
    githubUrl: null,
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.dxp.TawuniyaInsurance",
    featured: true,
    stats: { downloads: "1M+" },
    category: "Insurance",
  },
  {
    title: "GLC EXPRESS",
    date: "2021",
    description:
      "Loyalty app for painters. It tracks points earned with each purchase. Express has 500K+ downloads and a 4.3 store rating.",
    image: "/img/placeholder-image-6.webp",
    technologies: ["Flutter", "Firebase", "Fastlane"],
    githubUrl: null,
    liveUrl: "https://apps.apple.com/eg/app/glc-express/id1543854449",
    featured: true,
    stats: { downloads: "500K+", rating: "4.3" },
    category: "Mobile App",
  },
  {
    title: "GLC Quick",
    date: "2021",
    description:
      "After-hours agent replies: real-time chat, canned answers, and database search.",
    image: "/img/aaaaaa.webp",
    technologies: ["Flutter", "Firebase", "WebSocket"],
    githubUrl: null,
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.glcpaints.glcpaintshrweb&pcampaignid=web_share",
    featured: false,
    stats: {},
    category: "Communication",
  },
  {
    title: "Agent Panel",
    date: "2021",
    description:
      "Agent dashboard for the same conversation graph as GLC Quick.",
    image: "/img/placeholder-image-2.webp",
    technologies: ["Flutter", "Firebase"],
    githubUrl: null,
    liveUrl: "https://glcex.glcpaints.com:9009/#/",
    featured: false,
    stats: {},
    category: "Business Tools",
  },
  {
    title: "GameBoo",
    date: "2025",
    description:
      "Independent Flutter game platform. Useful as an experiment in game loops and Firebase config — not enterprise work.",
    image: "/img/game_view.webp",
    technologies: ["Flutter", "Firebase"],
    githubUrl: null,
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.abdoanany.gameboo&pli=1",
    featured: false,
    stats: {},
    category: "Independent",
  },
  {
    title: "سوق الجملة",
    date: "2023",
    description: "Wholesale catalog, cart, and checkout on Flutter.",
    image: "/img/placeholder-image-1.webp",
    technologies: ["Flutter"],
    githubUrl: null,
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.anany.souq1&pcampaignid=web_share",
    featured: false,
    stats: {},
    category: "Independent",
  },
  {
    title: "Dolato",
    date: "2021",
    description:
      "Ordering, branch locator, and loyalty for an ice-cream brand.",
    image: "/img/dd.jpg",
    technologies: ["Flutter", "Maps"],
    githubUrl: null,
    liveUrl: "https://youtu.be/1E5zrQcyINE",
    featured: false,
    stats: {},
    category: "Independent",
  },
  {
    title: "Muslim Life",
    date: "2023",
    description: "Prayer times, Qibla, and daily worship tools.",
    image: "/img/placeholder-image.webp",
    technologies: ["Flutter", "Location"],
    githubUrl: null,
    liveUrl: "https://play.google.com/store/apps/details?id=com.anany.azkar",
    featured: false,
    stats: {},
    category: "Independent",
  },
  // {
  //   title: "Weather Forecast App",
  //   date: "2023-03-20",
  //   description:
  //     "Beautiful weather application with location-based forecasts, interactive weather maps, severe weather alerts, and detailed meteorological data visualization.",
  //   image:
  //     "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
  //   technologies: ["Flutter", "OpenWeather API", "Geolocator", "Charts"],
  //   githubUrl: "https://github.com/AbdoAnany/weather-app",
  //   liveUrl: "https://weather-flutter-demo.web.app",
  //   featured: false,
  //   stats: { downloads: "6K+", rating: "4.4", users: "2K+" },
  //   category: "Utility",
  // },
  // {
  //   title: "Fitness Tracking App",
  //   date: "2023-04-10",
  //   description:
  //     "Comprehensive health and fitness tracker with personalized workout plans, progress monitoring, social sharing features, and integration with wearable devices.",
  //   image:
  //     "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
  //   technologies: ["Flutter", "HealthKit", "Firebase", "ML Kit"],
  //   githubUrl: "https://github.com/AbdoAnany/fitness-tracker",
  //   liveUrl: "https://fitness-app-demo.web.app",
  //   featured: false,
  //   stats: { users: "4K+", rating: "4.5", downloads: "7K+" },
  //   category: "Health",
  // },
  // {
  //   title: "Social Networking Platform",
  //   date: "2023-11-25",
  //   description:
  //     "Feature-rich social platform with real-time messaging, content sharing, and community engagement tools. Built with a focus on privacy and performance.",
  //   image:
  //     "https://images.unsplash.com/photo-1522989734594-0728e1b4f2ed?w=600&h=400&fit=crop",
  //   technologies: ["Flutter", "Firebase", "WebRTC", "Redux", "Cloud Storage"],
  //   githubUrl: "https://github.com/AbdoAnany/social-network",
  //   liveUrl: "https://social-app-demo.web.app",
  //   featured: false,
  //   stats: { users: "8K+", rating: "4.9", downloads: "15K+" },
  //   category: "Social",
  // },
];

// Helper function to get featured projects
export const getFeaturedProjects = () => {
  return projects.filter((project) => project.featured);
};

// Helper function to get regular projects
export const getRegularProjects = () => {
  return projects.filter((project) => !project.featured);
};

// Helper function to get projects by category
export const getProjectsByCategory = (category: string) => {
  return projects.filter((project) => project.category === category);
};

// Skills data (from the second document)
export const skills = [
  {
    id: "1",
    src: "/img/product-chain-1.png",
    title: "Front-End",
    description:
      "Crafting engaging and user-friendly interfaces using cutting-edge technologies to enhance the overall user experience.",
  },
  {
    id: "2",
    src: "/img/tag-1.png",
    title: "Back-End",
    description:
      "Building robust and scalable server-side applications, ensuring seamless functionality and optimal performance.",
  },
  {
    id: "3",
    src: "/img/feather-pen-2.png",
    title: "UI & UX Design",
    description:
      "Creating visually stunning and intuitive designs, focusing on user experience to elevate digital interactions.",
  },
  {
    id: "4",
    src: "/img/feather-pen-1.png",
    title: "Webflow Development",
    description:
      "Utilizing Webflow to bring designs to life, combining creativity with technical expertise for responsive and dynamic web solutions.",
  },
];
