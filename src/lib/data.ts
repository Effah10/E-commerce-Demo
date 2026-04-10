export const SITE = {
  name: "GILCOLINA ENTERPRISE",
  shortName: "GILCOLINA",
  tagline:
    "Reliable supplies and neat installation work, delivered with care across Accra.",
  phone: "0246100015",
  phoneDisplay: "024 610 0015",
  address: "Newcastle Street, Tse Addo",
  city: "Accra, Ghana",
  gps: "GL 128 0800",
  email: "gilcolinaenterprise@gmail.com",
} as const;

export type ServiceCategory =
  | "curtains"
  | "beddings"
  | "electric"
  | "cctv"
  | "fire"
  | "ac"
  | "refrigeration";

export type Service = {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  icon: "curtains" | "bed" | "zap" | "camera" | "flame" | "wind" | "snowflake";
};

export const services: Service[] = [
  {
    id: "curtains",
    title: "Curtains and window treatments",
    description:
      "We measure, source, and install drapes and sheers so windows look finished and light behaves the way you want.",
    category: "curtains",
    icon: "curtains",
  },
  {
    id: "beddings",
    title: "Beddings and linens",
    description:
      "Comfort first bedding, mattress protectors, and crisp linens suited to bedrooms and guest spaces.",
    category: "beddings",
    icon: "bed",
  },
  {
    id: "electric",
    title: "Electric fittings",
    description:
      "Sockets, switches, and lighting accessories installed with tidy routing for homes and small commercial rooms.",
    category: "electric",
    icon: "zap",
  },
  {
    id: "cctv",
    title: "CCTV and surveillance",
    description:
      "High definition cameras, recorders, and neat cabling so you see the angles that matter most.",
    category: "cctv",
    icon: "camera",
  },
  {
    id: "fire",
    title: "Fire systems",
    description:
      "Detection, alarms, and extinguishers matched to everyday safety needs for people who use the building daily.",
    category: "fire",
    icon: "flame",
  },
  {
    id: "ac",
    title: "AC cooling systems",
    description:
      "Split units and practical cooling layouts tuned for heat and humidity in Ghana.",
    category: "ac",
    icon: "wind",
  },
  {
    id: "refrigeration",
    title: "Refrigeration systems",
    description:
      "Cold storage and display options for shops and kitchens, with supply support you can plan around.",
    category: "refrigeration",
    icon: "snowflake",
  },
];

export type Product = {
  id: string;
  name: string;
  category: ServiceCategory;
  priceGhs: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
};

function img(file: string) {
  return `/images/${encodeURIComponent(file)}`;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Premium blackout curtain set (3 m width)",
    category: "curtains",
    priceGhs: 890,
    image: img("curtains1.jpg"),
    rating: 4.8,
    reviews: 42,
  },
  {
    id: "p2",
    name: "Sheer panel pair with rails",
    category: "curtains",
    priceGhs: 520,
    image: img("curtains2.jpg"),
    rating: 4.6,
    reviews: 28,
  },
  {
    id: "p3",
    name: "Living room drapery bundle",
    category: "curtains",
    priceGhs: 1240,
    image: img("curtains3.jpg"),
    rating: 4.9,
    reviews: 19,
    badge: "Popular",
  },
  {
    id: "p4",
    name: "Hotel style bedding set (king)",
    category: "beddings",
    priceGhs: 680,
    image: img("curtains 4.jpg"),
    rating: 4.5,
    reviews: 36,
  },
  {
    id: "p5",
    name: "Modern wall switch pack (10 module)",
    category: "electric",
    priceGhs: 310,
    image: img("el1.jpg"),
    rating: 4.7,
    reviews: 54,
  },
  {
    id: "p6",
    name: "LED downlight kit (warm white)",
    category: "electric",
    priceGhs: 450,
    image: img("el2.jpg"),
    rating: 4.4,
    reviews: 21,
  },
  {
    id: "p7",
    name: "Distribution accessories bundle",
    category: "electric",
    priceGhs: 275,
    image: img("el3.jpg"),
    rating: 4.3,
    reviews: 17,
  },
  {
    id: "p8",
    name: "4 channel HD CCTV kit with HDD",
    category: "cctv",
    priceGhs: 3200,
    image: img("cctv.jpg"),
    rating: 4.9,
    reviews: 63,
    badge: "Featured",
  },
  {
    id: "p9",
    name: "Outdoor bullet cameras (pair)",
    category: "cctv",
    priceGhs: 1600,
    image: img("cctv2.jpg"),
    rating: 4.6,
    reviews: 31,
  },
  {
    id: "p10",
    name: "CCTV installation (demo scope)",
    category: "cctv",
    priceGhs: 950,
    image: img("cctv-installation.webp"),
    rating: 5,
    reviews: 12,
  },
  {
    id: "p11",
    name: "Smoke detector set (wired)",
    category: "fire",
    priceGhs: 420,
    image: img("el2.jpg"),
    rating: 4.5,
    reviews: 22,
  },
  {
    id: "p12",
    name: "Portable fire extinguisher (6 kg)",
    category: "fire",
    priceGhs: 380,
    image: img("el1.jpg"),
    rating: 4.6,
    reviews: 18,
  },
  {
    id: "p13",
    name: "1.5 HP split AC (supply)",
    category: "ac",
    priceGhs: 4850,
    image: img("ac-tech.jpg"),
    rating: 4.8,
    reviews: 47,
    badge: "Top seller",
  },
  {
    id: "p14",
    name: "AC service and maintenance (visit)",
    category: "ac",
    priceGhs: 280,
    image: img("Ac-techfemale.jpg"),
    rating: 4.9,
    reviews: 88,
  },
  {
    id: "p15",
    name: "Display chiller (demo listing)",
    category: "refrigeration",
    priceGhs: 6200,
    image: img("ac-tech.jpg"),
    rating: 4.4,
    reviews: 9,
  },
];

export const whyChooseUs = [
  {
    title: "One partner end to end",
    body: "From curtains through to CCTV, we align supply and installation so you speak to one crew instead of chasing several.",
  },
  {
    title: "Support rooted in Accra",
    body: "Walk into our Tse Addo office, call the line, and get dates you can plan around. No vague promises.",
  },
  {
    title: "Room to grow with you",
    body: "Begin with what you need now, then add phases as the house or workspace expands.",
  },
];

export const categoryLabels: Record<ServiceCategory, string> = {
  curtains: "Curtains",
  beddings: "Beddings",
  electric: "Electric fittings",
  cctv: "CCTV",
  fire: "Fire systems",
  ac: "AC cooling",
  refrigeration: "Refrigeration",
};
