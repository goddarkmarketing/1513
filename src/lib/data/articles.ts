import type { Article } from "@/lib/types";

export const articles: Article[] = [
  {
    slug: "phuket-airport-to-patong-taxi",
    title: "Phuket Airport to Patong Taxi: Price, Time & How to Book",
    excerpt:
      "A clear guide to Phuket Airport (HKT) to Patong Beach: distance, travel time, starting ECO fare, vehicle choice, and how to book a private transfer.",
    category: "Airport",
    coverImage: "/images/hero-bg.jpg",
    publishedAt: "2026-12-01",
    readMinutes: 8,
    content: [],
  },
  {
    slug: "phuket-west-coast-beaches-transfer",
    title: "Phuket West Coast Beaches: Kamala, Karon & Kata Transfers",
    excerpt:
      "Private transfers from Phuket Airport to Kamala, Karon, and Kata — travel times, fares, and tips for west-coast hotel drop-offs with sea views.",
    category: "Beach",
    coverImage: "/images/why-phuket-links.jpg",
    publishedAt: "2026-11-28",
    readMinutes: 7,
    content: [],
  },
  {
    slug: "private-car-with-driver-phuket",
    title: "Private Car with Driver in Phuket: When It Makes Sense",
    excerpt:
      "How charter-by-day or by-hour differs from point-to-point taxis in Phuket, who it suits, and how to explore viewpoints and beaches with a driver.",
    category: "Beach",
    coverImage: "/images/article-airport-transfer.png",
    publishedAt: "2026-11-24",
    readMinutes: 7,
    content: [],
  },
  {
    slug: "phuket-airport-night-transfer",
    title: "Phuket Airport Night Transfer: What to Know Before You Land",
    excerpt:
      "Late arrival at HKT? Learn the night surcharge window, advance booking rule, and how to meet your driver after dark in Phuket.",
    category: "Airport",
    coverImage: "/images/article-airport-night.jpg",
    publishedAt: "2026-11-20",
    readMinutes: 7,
    content: [],
  },
  {
    slug: "phuket-viewpoint-day-transfer",
    title: "Phuket Viewpoint Day Trips: Scenic Stops with a Private Car",
    excerpt:
      "Plan a Phuket day with Big Buddha, coastal viewpoints, and beach stops — private car timing tips for photos without rushing.",
    category: "Beach",
    coverImage: "/images/hero-airport-sunset.png",
    publishedAt: "2026-11-16",
    readMinutes: 6,
    content: [],
  },
  {
    slug: "phuket-pier-island-transfer",
    title: "Phuket Pier Transfer for Island Trips: Rassada & Beyond",
    excerpt:
      "Hotel or airport to Phuket piers for Phi Phi and island boats — timing, luggage tips, and return pickups after sunset.",
    category: "Pier",
    coverImage: "/images/tours/phi-phi.jpg",
    publishedAt: "2026-11-12",
    readMinutes: 6,
    content: [],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(slug: string, limit = 3): Article[] {
  const current = getArticle(slug);
  const others = articles.filter((a) => a.slug !== slug);
  if (!current) return others.slice(0, limit);
  const same = others.filter((a) => a.category === current.category);
  const rest = others.filter((a) => a.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}
