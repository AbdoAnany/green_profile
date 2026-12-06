// Hero section data configuration
export interface HeroData {
  profile: {
    name: string;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  status: {
    available: boolean;
    message: string;
  };
  social: {
    github: string;
    linkedin: string;
    resume: string;
    email: string;
  };
  story: {
    title: string;
    content: [string, string?, string?]; // Array to allow for multi-paragraph content
  };
  headline: [string, string, string];
  stats: ReadonlyArray<{ value: string; label: string }>;
  buttons: {
    primary: {
      text: string;
      action: string; // scroll target or URL
    };
    secondary: {
      text: string;
      action: string; // scroll target or URL
    };
  };
}

export const heroData: HeroData = {
  profile: {
    name: "Abdelrahman Anany",
    title: "Senior Mobile Engineer",
    subtitle: "specializing in Flutter",
    description:
      "I build and improve production-grade mobile products with Flutter — from architecture and complex product journeys to performance, payments, reliability, and release engineering.",
    image: "/img/me.jpg",
    imageAlt: "Profile picture of Abdelrahman Anany",
  },
  story: {
    title: "Production Flutter, from architecture through release.",
    content: [
      "I build and improve production-grade mobile products with Flutter — from architecture and complex product journeys to performance, payments, reliability, and release engineering.",
      "Currently building production mobile experiences at Tawuniya, across complex insurance journeys and large-scale releases.",
    ],
  },
  status: {
    available: true,
    message: "Available for senior mobile roles",
  },
  social: {
    github: "https://github.com/AbdoAnany",
    linkedin: "https://www.linkedin.com/in/abd-elrahman-anany-8132071b1/",
    resume:
      "https://drive.google.com/file/d/1BPAUQVC15DQ021R_03zxnddgWXsoRwGf/view?pli=1",
    email: "mailto:hello@anany.io",
  },
  headline: ["Senior", "Mobile", "Engineer"],
  stats: [
    { value: "5+", label: "Years building software" },
    { value: "1M+", label: "Google Play users" },
    { value: "V2 → V4", label: "Platform migration" },
    { value: "15+", label: "Engineers on the mobile team" },
  ],
  buttons: {
    primary: {
      text: "Contact",
      action: "#contact",
    },
    secondary: {
      text: "View work",
      action: "#projects",
    },
  },
};
