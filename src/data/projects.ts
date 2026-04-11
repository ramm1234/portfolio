export interface Project {
  id: string;
  title: string;
  client: string;
  description: string;
  platform: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  image?: string;
  region: string;
  year: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "mutual-fund-platform",
    title: "Mutual Fund & Retirement Platforms",
    client: "Bajaj Capital Ltd",
    description: "End-to-end UX design for mutual fund and retirement platforms, optimizing workflows for financial goals.",
    platform: "Fintech Platform",
    highlights: [
      "Improved task completion by ~25%",
      "Reduced user drop-offs significantly",
      "Built scalable design systems and dashboards"
    ],
    metrics: [
      { label: "Task Completion", value: "+25%" },
      { label: "Handoff Time", value: "-30%" }
    ],
    region: "India",
    year: "2025",
    featured: true
  },
  {
    id: "gaming-products",
    title: "BigCash Gaming Ecosystem",
    client: "Witzeal Technologies",
    description: "End-to-end UX for multiple real-money and casual gaming titles, ensuring high engagement and retention.",
    platform: "Mobile Gaming & Web",
    image: "/projects/Group 48098418.png",
    highlights: [
      "Boosted engagement by ~35%",
      "Improved new user conversion by ~20%",
      "Conducted extensive usability testing"
    ],
    metrics: [
      { label: "Engagement", value: "+35%" },
      { label: "Conversion", value: "+20%" }
    ],
    region: "India",
    year: "2022-2024",
    featured: true
  },
  {
    id: "ai-website",
    title: "AI Agent Platform",
    client: "Tech Start-up",
    description: "Modern web interface for an AI agent platform, focusing on complex data visualization and intuitive agent controls.",
    platform: "Web Application",
    image: "/projects/Group 48098419.png",
    highlights: [
      "Interactive AI workflow builder",
      "Real-time data streaming dashboard",
      "High-fidelity glassmorphic design"
    ],
    region: "Global",
    year: "2024",
    featured: true
  },
  {
    id: "ubique-clothing",
    title: "Ubique Clothing App",
    client: "D2C Fashion Brand",
    description: "Premium e-commerce experience for a luxury clothing brand, featuring immersive lookbooks and frictionless checkout.",
    platform: "iOS & Android",
    image: "/projects/Group 48098427.png",
    highlights: [
      "Immersive video lookbooks",
      "One-tap checkout integration",
      "Personalized styling algorithm"
    ],
    region: "India",
    year: "2023",
    featured: true
  },
  {
    id: "rocket-skill-game",
    title: "Rocket Skill Game",
    client: "BigCash / Witzeal",
    description: "High-stakes skill-based game design with real-time feedback loops and competitive social features.",
    platform: "Mobile Game",
    image: "/projects/Group 48098421.png",
    highlights: [
      "Optimized interaction for fast-paced gameplay",
      "Designed real-time leaderboard systems",
      "Implemented rewarding visual feedback"
    ],
    metrics: [
      { label: "ARPU Boost", value: "+12%" }
    ],
    region: "India",
    year: "2024",
    featured: true
  },
  {
    id: "tastometer-food-app",
    title: "Tastometer Food App",
    client: "Product Concept",
    description: "Intuitive food discovery and ordering experience with a focus on visual storytelling and personalized recommendations.",
    platform: "Mobile Application",
    image: "/projects/Group 48098425.png",
    highlights: [
      "Visual-first discovery interface",
      "Seamless checkout and delivery tracking",
      "Personalized flavor mapping"
    ],
    region: "India",
    year: "2022",
    featured: true
  },
  {
    id: "rtr-app",
    title: "RTR App (Resource Tracking)",
    client: "Enterprise Solution",
    description: "Advanced resource tracking and management platform for high-impact industrial operations.",
    platform: "Industrial App",
    image: "/projects/Group 48098441.png",
    highlights: [
      "Real-time data visualization",
      "Scalable infrastructure monitoring",
      "Reduced operational friction by 20%"
    ],
    region: "India",
    year: "2025-2026",
    featured: true
  },
  {
    id: "finplan",
    title: "FinPlan Ecosystem",
    client: "B2C Info Solutions / FinPlan",
    description: "Designed a comprehensive financial planning tool aimed at increasing user engagement.",
    platform: "Web Application",
    highlights: [
      "Led design for FinPlan ecosystem",
      "Built reusable UI components",
      "Managed design delivery with a 4-person team"
    ],
    metrics: [
      { label: "Engagement", value: "+15%" }
    ],
    region: "India",
    year: "2021-2022",
    featured: true
  }
];
