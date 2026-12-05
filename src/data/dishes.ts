export type HomeDish = {
  id: string;
  name: string;
  shortDescription: string;
  image: string;
  alt: string;
};

export const homeDishes: HomeDish[] = [
  {
    id: "rice-and-curry",
    name: "Sri Lankan Rice & Curry",
    shortDescription:
      "Fragrant steamed rice paired with slow-simmered lentil and seasonal vegetable curries.",
    image: "/images/home/rice_currt.png",
    alt: "Sri Lankan Rice and Curry served with spiced vegetable curries and accompaniments",
  },
  {
    id: "coconut-sambol",
    name: "Coconut Sambol",
    shortDescription:
      "Freshly grated coconut pounded with red chili, shallots, lime juice, and Maldive fish.",
    image: "/images/home/sambola.png",
    alt: "Fresh Sri Lankan Coconut Sambol garnished in a serving bowl",
  },
  {
    id: "brinjal-moju",
    name: "Brinjal Moju",
    shortDescription:
      "Sweet, tangy, and caramelized eggplant pickle tempered with mustard seeds and spices.",
    image: "/images/home/batumoju.png",
    alt: "Sri Lankan Brinjal Moju caramelized eggplant dish in a bowl",
  },
  {
    id: "chicken-curry",
    name: "Sri Lankan Chicken Curry",
    shortDescription:
      "Roasted curry powder, curry leaves, pandan, and coconut milk simmered until rich and aromatic.",
    image: "/images/home/chicken.png",
    alt: "Traditional Sri Lankan Chicken Curry cooked with dark roasted spices",
  },
];

export const heroOrbitDishes: HomeDish[] = [
  ...homeDishes,
  {
    id: "village-curry-feast",
    name: "Village Curry Spread",
    shortDescription:
      "A colorful home-style Sri Lankan table of rice, curries, sambols, and crisp papadam.",
    image: "/images/home/rise_curry_2.png",
    alt: "Traditional Sri Lankan village rice and curry spread in clay pots",
  },
];
