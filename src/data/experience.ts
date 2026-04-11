export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  type: "work" | "entrepreneurship";
  description: string;
  highlights: string[];
  roles?: string[];
}

export const experiences: Experience[] = [
  {
    id: "bajaj-capital",
    title: "Manager UI/UX",
    company: "Bajaj Capital Ltd",
    location: "India",
    period: "Dec 2024 – Present",
    type: "work",
    description: "Led end-to-end UX design for mutual fund and retirement platforms, improving task completion by ~25% and reducing drop-offs for thousands of users. Built scalable design systems and das boards, reducing handoff time by 30% and improving team efficiency by ~20%",
    highlights: [
      "Led end-to-end UX design for mutual fund and retirement platforms",
      "Improved task completion by ~25% and reduced drop-offs for thousands of users",
      "Built scalable design systems and dashboards, reducing handoff time by 30% and improving team efficiency by ~20%",
      "Owned UX strategy and collaborated with stakeholders to align business goals with user needs"
    ],
    roles: ["Manager UI/UX", "UX Strategy"]
  },
  {
    id: "witzeal",
    title: "Product Designer",
    company: "Witzeal Technologies Pvt. Ltd",
    location: "India",
    period: "Dec 2022 – Nov 2024",
    type: "work",
    description: "Designed end-to-end UX for highly engaging gaming products. Conducted user research and usability testing to identify friction points, enhancing retention across mobile and web platforms.",
    highlights: [
      "Designed UX for gaming products (Poker, Callbreak, Teen Patti)",
      "Boosted engagement by ~35% and improved new user conversion by ~20%",
      "Conducted user research and usability testing to identify friction points",
      "Delivered scalable design solutions and received Silver Coin Award for outstanding performance"
    ],
    roles: ["Product Designer", "User Researcher"]
  },
  {
    id: "b2c-info",
    title: "Senior UI/UX Designer",
    company: "B2C Info Solutions",
    location: "India",
    period: "Nov 2021 – Nov 2022",
    type: "work",
    description: "Designed UX across various sectors including healthcare, e-commerce, food, and travel. Managed a team of 4 designers, ensuring timely delivery and high-quality output.",
    highlights: [
      "Designed UX across healthcare, e-commerce, food, and travel platforms",
      "Led FinPlan to boost engagement by ~15%",
      "Managed a team of 4 designers, ensuring timely delivery and high-quality output",
      "Improved design consistency by building reusable UI components and scalable systems"
    ],
    roles: ["Senior Designer", "Team Lead"]
  },
  {
    id: "growth-wings",
    title: "UI/UX Designer",
    company: "Growth Wings",
    location: "India",
    period: "Feb 2020 – Oct 2021",
    type: "work",
    description: "Created foundational UI/UX designs for web and mobile applications. Collaborated with cross-functional teams to deliver iterative, user-focused solutions",
    highlights: [
      "Created wireframes, prototypes, and high-fidelity designs for web and mobile applications",
      "Conducted user research and usability testing to validate decisions and improve UX",
      "Collaborated with cross-functional teams to deliver iterative, user-focused solutions"
    ],
    roles: ["Designer", "Prototyper"]
  }
];
