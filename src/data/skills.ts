export interface Skill {
  name: string;
  category: string;
}

export const skills: Skill[] = [
  // Design & Architecture
  { name: "Interaction Design", category: "Design" },
  { name: "Visual Design", category: "Design" },
  { name: "Information Architecture", category: "Design" },
  { name: "Design Systems", category: "Design" },
  { name: "Wireframing & Prototyping", category: "Design" },
  { name: "User Flows & Mockups", category: "Design" },
  
  // Strategy & Research
  { name: "Product Thinking", category: "Strategy" },
  { name: "UX Strategy", category: "Strategy" },
  { name: "User Research", category: "Strategy" },
  { name: "Usability Testing", category: "Strategy" },
  
  // Tools
  { name: "Figma", category: "Tools" },
  { name: "Adobe XD", category: "Tools" },
  { name: "Photoshop & Illustrator", category: "Tools" },
  { name: "After Effects", category: "Tools" },
  
  // Tech & AI Tools
  { name: "Supabase & Netlify", category: "Tech" },
  { name: "Antigravity", category: "AI Tools" },
  { name: "Lovable & Stitch", category: "AI Tools" },
  { name: "Vibecode app", category: "AI Tools" },
  { name: "ChatGPT & Gemini", category: "AI Tools" },
  
  // Transferable & Soft Skills
  { name: "Team Leadership", category: "Leadership" }
];

export const skillCategories = [...new Set(skills.map(s => s.category))];
