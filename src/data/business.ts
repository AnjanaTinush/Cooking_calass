export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
};

/**
 * Development placeholders for verified business, host, and kitchen details.
 * Leave any unverified field as `null` (or `[]` for arrays) so it is excluded
 * from the published About and Contact pages until confirmed.
 */
export const businessInfo = {
  // TODO: Supply verified town name (e.g., "Kandy", "Galle", "Ella"). Falls back to "Sri Lanka" when null.
  town: null as string | null,

  // TODO: Supply verified host name.
  hostName: null as string | null,

  // TODO: Supply a verified sentence about how the host learned to cook (e.g., who taught them or first dish).
  hostLearningStory: null as string | null,

  // TODO: Supply one short, verified family recipe or kitchen tradition example, if available.
  familyTradition: null as string | null,

  // TODO: Supply a real portrait photo of the host in their kitchen (e.g., { src: "/images/about/host.jpg", alt: "..." }).
  hostPortrait: null as { src: string; alt: string } | null,

  // TODO: Supply real photos of the kitchen, host cooking, and food preparation.
  kitchenGallery: [] as GalleryPhoto[],

  // TODO: Supply verified WhatsApp number in international format without "+" or spaces (e.g., "94771234567").
  whatsappNumber: null as string | null,

  // TODO: Supply verified business email address (e.g., "hello@example.com").
  email: null as string | null,

  // TODO: Supply verified full street address.
  address: null as string | null,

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

export const DIETARY_WHATSAPP_MESSAGE =
  "Hi! I’m interested in your Sri Lankan cooking class. Could you let me know if you can accommodate my dietary requirements?";

export function getLocationLabel(): string {
  return businessInfo.town ?? "Sri Lanka";
}

export function getDietaryWhatsAppHref(): string | null {
  if (!businessInfo.whatsappNumber) return null;
  const cleanNumber = businessInfo.whatsappNumber.replace(/[^\d]/g, "");
  if (!cleanNumber) return null;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(DIETARY_WHATSAPP_MESSAGE)}`;
}
