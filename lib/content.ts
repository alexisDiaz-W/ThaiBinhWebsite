// All editable site content lives here. Change text, hours, addresses and photos
// in this one file. Set an image `src` to a file in /public/images (e.g. "/images/store-front.jpg").
// While `src` is null, a warm placeholder is shown instead.

export const site = {
  name: "Thai Binh",
  tagline: "Family-run grocery, twenty years strong.",
  description:
    "Thai Binh is a family-owned grocery with two stores, serving the neighborhood for 20 years.",
  years: 20,
  since: 2006, // TODO: confirm opening year
};

export type Photo = { src: string | null; alt: string };

export const photos: Record<string, Photo> = {
  hero: { src: null, alt: "Inside the Thai Binh store" },
  produce: { src: null, alt: "Fresh produce display" },
  shelves: { src: null, alt: "Shelves stocked with groceries" },
  celebration: { src: null, alt: "20 year anniversary celebration" },
  family: { src: null, alt: "The family holding the city award" },
  storeA: { src: null, alt: "Thai An storefront" },
  storeB: { src: null, alt: "Thai Binh storefront" },
};

export const highlights = [
  { title: "Fresh every day", text: "Produce, meat and seafood picked with care, restocked daily." },
  { title: "Specialty goods", text: "Hard-to-find pantry staples, sauces, noodles and snacks." },
  { title: "Family service", text: "You'll know the faces behind the counter, and they'll know you." },
];

export const story = {
  intro:
    "TODO: A short paragraph about how the family started the store and why.",
  chapters: [
    { year: "TODO", title: "The first store", text: "TODO: How it began." },
    { year: "TODO", title: "A second home", text: "TODO: Opening the second location." },
    { year: "TODO", title: "Twenty years", text: "TODO: The celebration last month." },
  ],
  award: {
    title: "City award",
    text: "TODO: Name of the award, who gave it, and what it recognized.",
  },
};

export type Store = {
  slug: string;
  name: string;
  address: string[];
  phone: string;
  hours: { days: string; time: string }[];
  mapUrl: string;
  photo: string; // key in `photos`
};

export const stores: Store[] = [
  {
    slug: "thai-an",
    name: "Thai An",
    address: ["123 Main Street", "City, ST 00000"],
    phone: "(555) 555-0101",
    hours: [
      { days: "Mon – Sat", time: "8am – 8pm" },
      { days: "Sunday", time: "9am – 6pm" },
    ],
    mapUrl: "https://maps.google.com/?q=123+Main+Street",
    photo: "storeA",
  },
  {
    slug: "thai-binh",
    name: "Thai Binh",
    address: ["456 Oak Avenue", "City, ST 00000"],
    phone: "(555) 555-0102",
    hours: [
      { days: "Mon – Sat", time: "8am – 8pm" },
      { days: "Sunday", time: "9am – 6pm" },
    ],
    mapUrl: "https://maps.google.com/?q=456+Oak+Avenue",
    photo: "storeB",
  },
];
