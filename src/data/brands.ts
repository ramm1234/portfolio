export interface Brand {
  name: string;
  category: "enterprise" | "retail" | "d2c" | "consulting";
  featured?: boolean;
  color?: string;
  logo?: string;
}

export const brands: Brand[] = [
  { 
    name: "Bajaj Capital", 
    category: "enterprise", 
    featured: true, 
    color: "#1e3a8a",
    logo: "/images/brand-logos/bajaj-capital.png"
  },
  { 
    name: "BigCash", 
    category: "enterprise", 
    featured: true, 
    color: "#dc2626",
    logo: "/images/brand-logos/big-cash-app.png"
  },
  { 
    name: "Cars24", 
    category: "retail", 
    featured: true, 
    color: "#ef4444",
    logo: "/images/brand-logos/cars24.png"
  },
  { 
    name: "MPL", 
    category: "enterprise", 
    featured: true, 
    color: "#e11d48",
    logo: "/images/brand-logos/mpl.png" 
  },
  { 
    name: "Fluper", 
    category: "consulting", 
    featured: true, 
    color: "#0ea5e9",
    logo: "/images/brand-logos/fluper.png"
  },
  { 
    name: "Growth Wings", 
    category: "consulting", 
    featured: true, 
    color: "#22c55e",
    logo: "/images/brand-logos/growth-wings.jpeg"
  },
  { 
    name: "Ameya", 
    category: "consulting", 
    featured: true, 
    color: "#8b5cf6",
    logo: "/images/brand-logos/ameya.png"
  },
  { 
    name: "RTR", 
    category: "enterprise", 
    featured: true, 
    color: "#3b82f6",
    logo: "/images/brand-logos/rtr.svg"
  },
  { 
    name: "B2C Info Solutions", 
    category: "consulting", 
    featured: true, 
    color: "#0ea5e9",
    logo: "/images/brand-logos/b2c.png"
  },
  {
    name: "Adam Vacations",
    category: "retail",
    featured: true,
    color: "#3b82f6",
    logo: "/images/brand-logos/adam-vacations.jpg"
  },
  {
    name: "Witzeal Technologies",
    category: "enterprise",
    featured: true,
    color: "#dc2626",
    logo: "/images/brand-logos/witzeal.webp"
  }
];

export const featuredBrands = brands.filter(b => b.featured);

export function getBrandInitials(name: string): string {
  const words = name.split(/[\s&-]+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function getBrandGradient(color: string): string {
  return `linear-gradient(135deg, ${color}, ${adjustColor(color, 30)})`;
}

function adjustColor(hex: string, percent: number): string {
  if (!hex) return "#ccc";
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, (num >> 16) + amt);
  const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
  const B = Math.min(255, (num & 0x0000FF) + amt);
  return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
}
