// All editable site content lives here. Change text, hours, addresses and photos
// in this one file. Set an image `src` to a file in /public/images (e.g. "/images/store-front.jpg").
// While `src` is null, a warm placeholder is shown instead.

export const site = {
  name: "Thai Binh Company",
  tagline: "Family-run grocery in Wichita.",
  description:
    "Thai Binh Company is a family-owned grocery in Wichita with two stores: Thai Binh, serving the community for over 40 years, and Thai An, which just celebrated 20.",
};

export type Photo = { src: string | null; alt: string; position?: string };

export const photos: Record<string, Photo> = {
  mascot: { src: "/images/mascot.jpg", alt: "Fortune God mascot with a customer at the 20 year celebration" },
  backdrop: { src: "/images/anniversary-backdrop.jpg", alt: "Thai An 20 year celebration balloon backdrop" },
  shelves: { src: "/images/aisle.jpg", alt: "Lion dancers walking down a stocked aisle" },
  celebration: { src: "/images/lion-dance.jpg", alt: "Lion dancers inside the store at the 20 year celebration" },
  family: { src: null, alt: "The family holding the city award" },
  storeA: { src: "/images/thai-an-ceremony.jpg", alt: "Thai An Oriental Food Market storefront" },
  storeB: { src: null, alt: "Thai Binh storefront" },
};

// Home page slideshow: add, remove or reorder entries. Each one fades in after the last.
// `position` controls which part is kept when the photo is cropped (CSS object-position).
export const slides: Photo[] = [
  { src: "/images/thai-an-group.jpg", alt: "The Thai An team and community at the 20 year celebration", position: "center 60%" },
  { src: "/images/thai-an-balloons.jpg", alt: "Thai An storefront with a balloon arch", position: "center 25%" },
  { src: "/images/thai-an-ceremony.jpg", alt: "Lion dance ceremony in front of Thai An", position: "center 70%" },
  { src: "/images/lion-dance.jpg", alt: "Lion dancers inside the store", position: "center 40%" },
  { src: "/images/anniversary-shirt.jpg", alt: "Staff in 20 year anniversary shirts at the register", position: "center 40%" },
];

export const highlights = [
  { title: "Fresh every day", text: "Produce, meat and seafood picked with care, restocked daily." },
  { title: "Specialty goods", text: "Hard-to-find pantry staples, sauces, noodles and snacks." },
  { title: "Family service", text: "You'll know the faces behind the counter, and they'll know you." },
];

export const story = {
  intro:
    "TODO: A short paragraph about how the family started the store and why.",
  chapters: [
    { year: "c. 1984", title: "Thai Binh opens", text: "TODO: How it began. (Opening year is approximate, please confirm.)" },
    { year: "2006", title: "Thai An opens", text: "TODO: Opening the second location." },
    { year: "2026", title: "Thai An turns twenty", text: "TODO: The celebration last month." },
  ],
  award: {
    title: "City award",
    text: "TODO: Name of the award, who gave it, and what it recognized.",
  },
};

export type Store = {
  slug: string;
  name: string;
  since: string; // shown as "Serving Wichita since ..."
  address: string[];
  phone: string;
  hours: { days: string; time: string }[];
  mapUrl: string;
  photo: string; // key in `photos`
};

// Addresses and phones come from public business listings; hours come from the most recent
// listings (Yelp, Oct/Nov 2026), which disagree with older directories. TODO: confirm hours with the family.
export const stores: Store[] = [
  {
    slug: "thai-an",
    name: "Thai An",
    since: "2006",
    address: ["2425 S Hillside St", "Wichita, KS 67216"],
    phone: "(316) 440-7888",
    hours: [
      { days: "Monday", time: "Closed" },
      { days: "Tue – Sat", time: "9am – 8pm" },
      { days: "Sunday", time: "9am – 7:30pm" },
    ],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Thai+An+Oriental+Market+2425+S+Hillside+St+Wichita+KS+67216",
    photo: "storeA",
  },
  {
    slug: "thai-binh",
    name: "Thai Binh",
    since: "1984", // TODO: approximate, confirm
    address: ["1530 W 21st St N", "Wichita, KS 67203"],
    phone: "(316) 838-8882",
    hours: [
      { days: "Monday", time: "Closed" },
      { days: "Tue – Sun", time: "9am – 8pm" },
    ],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Thai+Binh+Supermarket+1530+W+21st+St+N+Wichita+KS+67203",
    photo: "storeB",
  },
];
