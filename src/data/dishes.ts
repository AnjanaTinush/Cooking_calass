export type HomeDish = {
  id: string;
  name: string;
  shortDescription: string;
  image: string;
  alt: string;
};

export const heroOrbitDishes: HomeDish[] = [
  {
    id: "brinjal-moju",
    name: "Brinjal Moju",
    shortDescription:
      "Sweet, tangy, and caramelized eggplant pickle tempered with mustard seeds, shallots, and spices.",
    image: "/images/dishes/hero-eggplant-moju.webp",
    alt: "Caramelized Sri Lankan eggplant moju in a clay dish",
  },
  {
    id: "chicken-curry",
    name: "Sri Lankan Chicken Curry",
    shortDescription:
      "Dark-roasted curry powder, curry leaves, pandan, and coconut milk simmered until rich and aromatic.",
    image: "/images/dishes/hero-chicken-curry.webp",
    alt: "Sri Lankan chicken curry served in a clay pot",
  },
  {
    id: "coconut-sambol",
    name: "Pol Sambol (Coconut Sambol)",
    shortDescription:
      "Freshly grated coconut pounded with red chili, shallots, lime juice, and Maldive fish.",
    image: "/images/dishes/hero-coconut-sambol.webp",
    alt: "Fresh Sri Lankan coconut sambol in a clay dish",
  },
  {
    id: "papadam",
    name: "Papadam",
    shortDescription: "Golden, crisp lentil crackers served with rice and curry.",
    image: "/images/dishes/hero-papadam.webp",
    alt: "Golden Sri Lankan papadams in a clay dish",
  },
  {
    id: "gotukola-sambol",
    name: "Gotukola Sambol",
    shortDescription: "Fresh leafy greens tossed with coconut, onion and lime.",
    image: "/images/dishes/popular-gotukola-sambol.webp",
    alt: "Fresh Sri Lankan gotukola sambol in a clay dish",
  },
  {
    id: "parippu-dhal",
    name: "Parippu Dhal Curry",
    shortDescription: "Creamy lentils simmered with coconut milk and fragrant spices.",
    image: "/images/dishes/hero-dhal-curry.webp",
    alt: "Creamy Sri Lankan parippu dhal curry in a clay dish",
  },
];

export const heroFeastDish: HomeDish = {
  id: "rice-and-curry",
  name: "Sri Lankan Rice & Curry",
  shortDescription:
    "Fragrant steamed rice paired with traditional Sri Lankan curries and side dishes.",
  image: "/images/dishes/hero-rice-and-curry-optimized.webp",
  alt: "Sri Lankan rice and curry feast with dhal, eggplant moju, chicken, fish, sambols and papadam",
};

export const popularFoodDishes: HomeDish[] = [
  {
    id: "carrot-curry",
    name: "Carrot Curry",
    shortDescription: "Sliced carrots simmered with coconut milk and Sri Lankan spices.",
    image: "/images/dishes/popular-carrot-curry.webp",
    alt: "Sri Lankan carrot curry in a clay dish",
  },
  {
    id: "eggplant-curry",
    name: "Eggplant Curry (Batu)",
    shortDescription: "Tender eggplant cooked in a fragrant spiced coconut curry.",
    image: "/images/dishes/popular-eggplant-curry.webp",
    alt: "Sri Lankan eggplant curry served in a clay dish",
  },
  {
    id: "okra-curry",
    name: "Okra Curry (Bandakka)",
    shortDescription: "Fresh okra cooked with traditional Sri Lankan spices.",
    image: "/images/dishes/popular-okra-curry.webp",
    alt: "Sri Lankan okra curry in a clay dish",
  },
  {
    id: "green-bean-curry",
    name: "Green Bean Curry (Bonchi)",
    shortDescription: "Green beans simmered in a creamy coconut curry.",
    image: "/images/dishes/popular-green-bean-curry.webp",
    alt: "Sri Lankan green bean curry in a clay dish",
  },
  {
    id: "beetroot-curry",
    name: "Beetroot Curry",
    shortDescription: "Earthy beetroot cooked with coconut and mellow spices.",
    image: "/images/dishes/popular-beetroot-curry.webp",
    alt: "Bright Sri Lankan beetroot curry in a clay dish",
  },
  {
    id: "coconut-pancakes",
    name: "Sri Lankan Coconut Pancakes",
    shortDescription: "Traditional rolled pancakes with a sweet coconut filling.",
    image: "/images/dishes/popular-coconut-pancakes.webp",
    alt: "Golden Sri Lankan coconut-filled pancakes in a clay dish",
  },
  {
    id: "mushroom-curry",
    name: "Mushroom Curry",
    shortDescription: "Meaty mushrooms coated in a rich Sri Lankan curry sauce.",
    image: "/images/dishes/popular-mushroom-curry.webp",
    alt: "Sri Lankan mushroom curry served in a clay dish",
  },
  {
    id: "jackfruit-curry",
    name: "Young Jackfruit Curry (Polos)",
    shortDescription: "Young jackfruit slow-cooked until tender with roasted spices and coconut.",
    image: "/images/dishes/popular-jackfruit-curry.webp",
    alt: "Traditional Sri Lankan young jackfruit curry in a clay dish",
  },
  {
    id: "potato-curry",
    name: "Potato Curry",
    shortDescription: "Soft potatoes gently spiced with mustard seeds, curry leaves, and coconut.",
    image: "/images/dishes/popular-potato-curry.webp",
    alt: "Yellow Sri Lankan potato curry in a clay dish",
  },
  {
    id: "pumpkin-curry",
    name: "Pumpkin Curry (Wattakka)",
    shortDescription: "Sweet pumpkin simmered with coconut milk and aromatic Sri Lankan spices.",
    image: "/images/dishes/popular-pumpkin-curry.webp",
    alt: "Orange Sri Lankan pumpkin curry in a clay dish",
  },
  {
    id: "turkey-berry-curry",
    name: "Turkey Berry Curry (Thibbatu)",
    shortDescription: "Tender turkey berries simmered in a creamy coconut curry.",
    image: "/images/dishes/popular-turkey-berry-curry.webp",
    alt: "Green turkey berry curry served in a clay dish",
  },
  {
    id: "wew-malu-curry",
    name: "Wew Malu Curry",
    shortDescription: "Traditional Sri Lankan fish curry with aromatic spices.",
    image: "/images/dishes/popular-fish-curry.webp",
    alt: "Sri Lankan fish curry in a clay dish",
  },
  ...heroOrbitDishes.map((dish) => ({
    ...dish,
    image: dish.image.replace("/hero-", "/popular-"),
  })),
];
