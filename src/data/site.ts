export const siteName = "Negombo Cooking Class";

export const siteDescription =
  "Join a hands-on cooking class and learn to prepare flavorful dishes in a welcoming kitchen.";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://negombocookingclass.com",
);
