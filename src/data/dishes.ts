export type HomeDish = {
  id: string;
  name: string;
  shortDescription: string;
  image: string;
  alt: string;
};

export const homeDishes: HomeDish[] = [
  {
    id: "brinjal-moju",
    name: "Brinjal Moju",
    shortDescription:
      "Sweet, tangy, and caramelized eggplant pickle tempered with mustard seeds, shallots, and spices.",
    image: "/images/home/batumoju.png",
    alt: "Sri Lankan Brinjal Moju caramelized eggplant dish in a bowl",
  },
  {
    id: "chicken-curry",
    name: "Sri Lankan Chicken Curry",
    shortDescription:
      "Dark-roasted curry powder, curry leaves, pandan, and coconut milk simmered until rich and aromatic.",
    image: "/images/home/chicken.png",
    alt: "Traditional Sri Lankan Chicken Curry cooked with dark roasted spices",
  },
  {
    id: "malu-ambul-thiyal",
    name: "Malu Ambul Thiyal",
    shortDescription:
      "Classic sour fish curry slow-cooked with goraka (garcinia), black pepper, and fragrant curry leaves.",
    image: "/images/home/rise_curry_2.png",
    alt: "Traditional Sri Lankan Malu Ambul Thiyal sour fish curry in a clay pot",
  },
  {
    id: "coconut-sambol",
    name: "Pol Sambol (Coconut Sambol)",
    shortDescription:
      "Freshly grated coconut pounded with red chili, shallots, lime juice, and Maldive fish.",
    image: "/images/home/sambola.png",
    alt: "Fresh Sri Lankan Coconut Sambol garnished in a serving bowl",
  },
];

export const heroOrbitDishes: HomeDish[] = [
  ...homeDishes,
  {
    id: "rice-and-curry",
    name: "Sri Lankan Rice & Curry",
    shortDescription:
      "Fragrant steamed rice paired with slow-simmered lentil and seasonal vegetable curries.",
    image: "/images/home/rice_currt.png",
    alt: "Sri Lankan Rice and Curry served with spiced vegetable curries and accompaniments",
  },
];
