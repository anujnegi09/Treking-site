export type Region = {
  name: string;
  country: string;
  description: string;
  image: string;
  accent: string;
  slug: string;
};

export type Trek = {
  name: string;
  slug: string;
  region: string;
  regionSlug: string;
  country: string;
  location: string;
  detail: string;
  description: string;
  image: string;
  durationDays: number;
  keywords: string[];
};

export const regions: Region[] = [
  { name: "Uttarakhand", country: "India", description: "Alpine meadows, quiet valleys, and some of the Himalayas’ most welcoming trails.", image: "/images/himalayan-trek.jpg", accent: "01", slug: "uttarakhand" },
  { name: "Himachal Pradesh", country: "India", description: "Pine forests, high passes, and routes that reward every extra step.", image: "/images/about-hero.jpg", accent: "02", slug: "himachal-pradesh" },
  { name: "Nepal", country: "Nepal", description: "Legendary mountain paths, warm villages, and views that reach beyond the clouds.", image: "/images/himalayan-trek.jpg", accent: "03", slug: "nepal" },
  { name: "Kashmir", country: "India", description: "Wildflower meadows, glacial lakes, and wide-open Himalayan horizons.", image: "/images/about-hero.jpg", accent: "04", slug: "kashmir" },
];

export const treks: Trek[] = [
  { name: "Valley of Flowers", slug: "valley-of-flowers", region: "Uttarakhand", regionSlug: "uttarakhand", country: "India", location: "Chamoli, Uttarakhand", detail: "6 days · Moderate", description: "A summer trail through a high-altitude valley painted with wildflowers.", image: "/images/himalayan-trek.jpg", durationDays: 6, keywords: ["flowers", "forest", "meadows", "sunrise", "sunset", "scenic", "himalayas"] },
  { name: "Kedarkantha Summit", slug: "kedarkantha-summit", region: "Uttarakhand", regionSlug: "uttarakhand", country: "India", location: "Sankri, Uttarakhand", detail: "5 days · Beginner friendly", description: "A rewarding summit climb with snowy ridgelines and a sunrise to remember.", image: "/images/about-hero.jpg", durationDays: 5, keywords: ["summit", "sunrise", "sunset", "snow", "forest", "himalayas", "views"] },
  { name: "Hampta Pass", slug: "hampta-pass", region: "Himachal Pradesh", regionSlug: "himachal-pradesh", country: "India", location: "Manali, Himachal Pradesh", detail: "5 days · Moderate", description: "Cross from lush valleys into the dramatic high-desert landscape of Spiti.", image: "/images/about-hero.jpg", durationDays: 5, keywords: ["forest", "valley", "pass", "views", "scenic"] },
  { name: "Pin Parvati Pass", slug: "pin-parvati-pass", region: "Himachal Pradesh", regionSlug: "himachal-pradesh", country: "India", location: "Parvati Valley, Himachal Pradesh", detail: "11 days · Challenging", description: "A beautiful, demanding traverse for trekkers ready to go further.", image: "/images/himalayan-trek.jpg", durationDays: 11, keywords: ["long", "pass", "forest", "himalayas", "challenging"] },
  { name: "Everest Base Camp", slug: "everest-base-camp", region: "Nepal", regionSlug: "nepal", country: "Nepal", location: "Khumbu, Nepal", detail: "14 days · Challenging", description: "Walk beneath the world’s highest peaks through legendary Sherpa country.", image: "/images/himalayan-trek.jpg", durationDays: 14, keywords: ["long", "himalayas", "mountains", "sunrise", "challenging"] },
  { name: "Annapurna Circuit", slug: "annapurna-circuit", region: "Nepal", regionSlug: "nepal", country: "Nepal", location: "Annapurna, Nepal", detail: "12 days · Moderate", description: "A classic Himalayan circuit of villages, passes, and changing landscapes.", image: "/images/about-hero.jpg", durationDays: 12, keywords: ["long", "forest", "pass", "himalayas", "scenic"] },
  { name: "Great Lakes Trek", slug: "great-lakes-trek", region: "Kashmir", regionSlug: "kashmir", country: "India", location: "Sonamarg, Kashmir", detail: "7 days · Moderate", description: "A string of turquoise alpine lakes set among Kashmir’s flower-filled meadows.", image: "/images/himalayan-trek.jpg", durationDays: 7, keywords: ["lakes", "flowers", "meadows", "scenic", "sunset"] },
  { name: "Tarsar Marsar", slug: "tarsar-marsar", region: "Kashmir", regionSlug: "kashmir", country: "India", location: "Pahalgam, Kashmir", detail: "6 days · Moderate", description: "A peaceful route through pine forests, high passes, and twin alpine lakes.", image: "/images/about-hero.jpg", durationDays: 6, keywords: ["lakes", "forest", "pass", "sunrise", "scenic"] },
];

export const whatsappHref = (trek?: Trek, request?: string) => {
  const subject = trek ? `the ${trek.name} package in ${trek.region}` : "a trekking package";
  const details = request ? `\nMy requirements: ${request}` : "";
  const message = `Hi Trailcrew, I want to book ${subject}.${details}\nPlease share availability, inclusions, dates, and pricing.`;
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const destination = number ? `https://wa.me/${number}` : "https://wa.me/";
  return `${destination}?text=${encodeURIComponent(message)}`;
};
