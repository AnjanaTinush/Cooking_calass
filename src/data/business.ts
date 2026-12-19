export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
};

/**
 * Business, host, and kitchen details. Leave unverified fields empty until
 * confirmed.
 */
export const businessInfo = {
  town: "Negombo",

  // Host details from the business's Airbnb experience listing.
  hostName: "Nuwan Sameera and Erangi",

  // TODO: Supply a verified sentence about how the host learned to cook (e.g., who taught them or first dish).
  hostLearningStory: null as string | null,

  // TODO: Supply one short, verified family recipe or kitchen tradition example, if available.
  familyTradition: "Nuwan and Erangi share recipes from their family and teach guests to prepare traditional rice and curry in their Katunayake home.",

  // Add the owner's verified portrait at /images/home/sri-lankan-cooking-host.webp when supplied.
  hostPortrait: null as { src: string; alt: string } | null,

  // Original class photos from the existing guest gallery.
  kitchenGallery: [
    { src: "/images/home/negombo-cooking-class.webp", alt: "Two guests preparing vegetable curries in clay pots at Negombo Cooking Class", caption: "Hands-on cooking" },
    { src: "/images/home/traditional-sri-lankan-spices.webp", alt: "Turmeric, lentils and fresh vegetables ready to cook in Sri Lankan clay pots", caption: "Local ingredients and spices" },
    { src: "/images/home/sri-lankan-rice-and-curry.webp", alt: "Traditional Sri Lankan rice and vegetable curries served in clay pots", caption: "Our traditional rice and curry feast" },
  ] as GalleryPhoto[],

  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+94 77 980 8899"
  ).replace(/\D/g, ""),
  email: "negombocookingclass@gmail.com",

  address: "No. 401/B7, Saranathissa Mawatha, Andiambalama, Katunayake, Negombo 11450",
  airportDistance: "about 2 km (approximately 10 minutes by road, depending on traffic)",

  // TODO: Supply verified business coordinates and opening hours.
  coordinates: null as { latitude: number; longitude: number } | null,
  openingHours: [] as string[],

  // TODO: Supply exact meeting point if guests wait/meet the host somewhere specific.
  meetingPoint: null as string | null,

  // TODO: Supply verified sign, entrance, or nearby landmark to look for.
  lookFor: null as string | null,

  // TODO: Supply short verified directions from a useful landmark.
  gettingHere: null as string | null,

  // TODO: Supply verified tuk-tuk, taxi, parking, or walking instructions.
  transportNotes: null as string | null,

  // TODO: Supply verified Google Maps location pin URL (e.g., "https://maps.app.goo.gl/...").
  googleMapsPinUrl: null as string | null,

  // TODO: Supply verified Google Maps embed iframe URL.
  googleMapsEmbedUrl: null as string | null,

  // TODO: Supply a real photo of the kitchen entrance (e.g., { src: "/images/contact/entrance.jpg", alt: "..." }).
  entrancePhoto: null as { src: string; alt: string } | null,
};

export const whatsappHref = `https://wa.me/${businessInfo.whatsappNumber}`;

export const hostListingUrl = "https://www.airbnb.com.sg/experiences/3117240";

export const guestReviews = [
  {
    name: "Alice",
    country: "Australia",
    date: "June 2026",
    quote: "Clear concise instructions on spices.",
    source: "Airbnb",
    href: hostListingUrl,
  },
  {
    name: "Sue",
    country: "Australia",
    date: "April 2026",
    quote: "All in a very friendly and relaxed environment.",
    source: "Airbnb",
    href: hostListingUrl,
  },
  {
    name: "Allipascal",
    country: "United Kingdom",
    date: "May 2025",
    quote: "What a fantastic experience! We have all learnt so much.",
    source: "Tripadvisor",
    href: "https://www.tripadvisor.co.uk/Attraction_Review-g297897-d14904620-Reviews-Negombo_Cooking_Class-Negombo_Western_Province.html",
  },
];

export const reviewAndBookingLinks = [
  {
    label: "Tripadvisor Reviews",
    href: "https://www.tripadvisor.co.uk/Attraction_Review-g297897-d14904620-Reviews-Negombo_Cooking_Class-Negombo_Western_Province.html",
  },
  {
    label: "Airbnb",
    href: "https://www.airbnb.co.uk/rp/nuwans168?p=recommendations&product=experience&listing_id=3117240",
  },
  { label: "GetYourGuide", href: "https://gyg.me/qj6q1fn5" },
  {
    label: "The Foodies Services",
    href: "https://www.thefoodiesservices.com/p/negombo-cooking-class-negombo",
  },
];

export const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1JgsSC7ZyM/?mibextid=wwXIfr",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@negombocooking?_r=1&_t=ZS-9C24nhA8bsV",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/negombocookingclass?bqrl=MXRucGRsNmRlcnoyZQ%3D%3D&utm_source=qr",
  },
];

export function getLocationLabel(): string {
  return businessInfo.town;
}
