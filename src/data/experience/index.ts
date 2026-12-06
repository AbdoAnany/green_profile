/**
 * Experience Data Module
 * 
 * This file contains structured data for professional experience items
 * displayed in the portfolio. All experience entries should be managed here
 * to maintain consistency.
 */

// Type definitions for experience items
export interface Experience {
  title: string;
  company: string;
  /** Year-level label. Months are not known, so the timeline shows this instead of a calculated duration. */
  period: string;
  startDate: string;
  endDate: string | null;
  description: string;
  technologies: string[];
  color: string;
}

/**
 * Array of professional experiences sorted from newest to oldest
 */
// Dates overlap between GLC, Dolato, and Miraathcom. The arrangement is unknown, so they are not labeled concurrent.
export const experiences: Experience[] = [
  {
    title: "Mobile Engineer",
    company: "Tawuniya",
    period: "2024 — Present",
    startDate: "2024-01-01",
    endDate: null,
    description:
      "Production insurance app for The Company for Cooperative Insurance. Worked on the V2 → V4 move, Motor, Travel, and MyFamily, and payments with Apple Pay, Tamara, and Sadad.",
    technologies: ["Flutter", "Riverpod", "GoRouter", "Melos", "Fastlane"],
    color: "from-teal-600 to-dark-700",
  },
  {
    title: "Flutter Engineer",
    company: "GLC Paints",
    period: "2021 — 2024",
    startDate: "2021-01-01",
    endDate: "2024-01-01",
    description:
      "Field apps for painters and agents: Express, Quick, Echo, and an Agent Panel. Worked on loyalty points, after-hours agent chat, and the agent dashboard. Express: 500K+ downloads, 4.3 store rating.",
    technologies: ["Flutter", "Firebase", "WebSocket", "Fastlane"],
    color: "from-yellow-500 to-teal-600",
  },
  {
    title: "Mobile App Developer",
    company: "Miraathcom",
    period: "2022",
    startDate: "2022-01-01",
    endDate: "2022-12-31",
    description:
      "Cross-platform Flutter for a real-estate platform. API-backed product surfaces and performance work.",
    technologies: ["Flutter", "REST APIs"],
    color: "from-dark-600 to-teal-600",
  },
  {
    title: "Software Developer",
    company: "Dolato Ice Cream",
    period: "2021 — 2022",
    startDate: "2021-01-01",
    endDate: "2022-01-01",
    description:
      "Customer ordering and store operations. Flutter ordering, maps, and inventory-facing flows.",
    technologies: ["Flutter", "Maps"],
    color: "from-teal-500 to-yellow-400",
  },
];
