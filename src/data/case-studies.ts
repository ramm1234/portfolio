export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  year?: string;
  tags: string[];
  href: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "mysa-project-2026",
    title: "MySA Project 2026",
    category: "AI Assistant",
    year: "2026",
    description:
      "MySmartAssistant — an AI-powered personal assistant designed to simplify everyday productivity. An end-to-end UI/UX case study spanning research, personas, design direction, onboarding, and monetisation.",
    image: "/images/case-studies/mysa-project-2026.webp",
    tags: ["UI/UX Research", "Mobile App", "AI"],
    href: "https://www.figma.com/design/TJCvArJQazsfu7ClwFPCXL/PortFolio-2026?node-id=1-2013&t=KxFVkeefi1CmHQwY-1",
  },
  {
    id: "game-ui-projects",
    title: "Game UI Projects",
    category: "Gaming",
    description:
      "A high-fidelity game UI collection for mobile gaming — home and login flows, poker and 3 Patti tables, slot machines, reward systems, and store experiences built for immersive, fast-paced play.",
    image: "/images/case-studies/game-ui-projects.webp",
    tags: ["Game UI", "Visual Design", "Mobile"],
    href: "https://www.figma.com/design/cN5k0uNaKkHlvWkAnP0jjP/PortFolio-2026?node-id=7-38&t=VJc8tCu5rwrvo2VP-1",
  },
  {
    id: "ready-to-retire",
    title: "Ready to Retire (RTR)",
    category: "Fintech",
    description:
      "A retirement planning app that turns complex corpus calculations into a guided journey — from onboarding and digital KYC to a personalised retirement blueprint and curated mutual fund baskets.",
    image: "/images/case-studies/ready-to-retire.webp",
    tags: ["UX Strategy", "Fintech", "Retirement Planning"],
    href: "https://www.figma.com/design/ZCsAOFowsaO5Vz9MhBM5h4/RTR_case_studies?node-id=0-1&t=2svqP82256mOiaRD-1",
  },
];
