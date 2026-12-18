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
    image: "/images/home/batumoju.webp",
    alt: "Eggplant moju with sliced chilies and greens in a white bowl",
  },
  {
    id: "chicken-curry",
    name: "Sri Lankan Chicken Curry",
    shortDescription:
      "Dark-roasted curry powder, curry leaves, pandan, and coconut milk simmered until rich and aromatic.",
    image: "/images/home/chicken.webp",
    alt: "Bowl of red chicken curry with herbs and spices",
  },
  {
    id: "malu-ambul-thiyal",
    name: "Malu Ambul Thiyal",
    shortDescription:
      "Classic sour fish curry slow-cooked with goraka (garcinia), black pepper, and fragrant curry leaves.",
    image: "/images/home/rise_curry_2.webp",
    alt: "Rice and curry served on a banana leaf in a woven basket",
  },
  {
    id: "coconut-sambol",
    name: "Pol Sambol (Coconut Sambol)",
    shortDescription:
      "Freshly grated coconut pounded with red chili, shallots, lime juice, and Maldive fish.",
    image: "/images/home/sambola.webp",
    alt: "Bowl of orange coconut sambol with a serving spoon",
  },
];

export const popularFoodDishes: HomeDish[] = [
  {
    id: "beetroot-curry",
    name: "Beetroot Curry",
    shortDescription: "Earthy beetroot cooked with coconut, curry leaves, and gentle Sri Lankan spices.",
    image: "/images/dishes/BeetrootCurry.webp",
    alt: "Red beetroot curry in a clay bowl",
  },
  {
    id: "chicken-curry-gallery",
    name: "Chicken Curry",
    shortDescription: "A fragrant coconut curry finished with roasted spices and fresh curry leaves.",
    image: "/images/dishes/ChickenCurry.webp",
    alt: "Chicken pieces in red curry sauce in a cooking pan",
  },
  {
    id: "coconut-sambol-gallery",
    name: "Coconut Sambol",
    shortDescription: "Fresh coconut, red chili, lime, and Maldive fish pounded into a bright spicy sambol.",
    image: "/images/dishes/CoconutSambol.webp",
    alt: "Orange coconut sambol on a white plate",
  },
  {
    id: "dhal-curry",
    name: "Dhal Curry",
    shortDescription: "Creamy red lentils simmered with coconut milk, turmeric, and aromatic tempering.",
    image: "/images/dishes/DhalCurry.webp",
    alt: "Yellow lentil curry topped with dried chili and greens",
  },
  {
    id: "drumstick-curry",
    name: "Drumstick Curry",
    shortDescription: "Tender moringa pods cooked in a lightly spiced coconut gravy.",
    image: "/images/dishes/DrumstickCurry.webp",
    alt: "Moringa drumstick pods in curry sauce in a white bowl",
  },
  {
    id: "eggplant-moju-gallery",
    name: "Eggplant Moju",
    shortDescription: "Caramelized eggplant, shallots, and chilies balanced with sweet and tangy notes.",
    image: "/images/dishes/EggplantMoju.webp",
    alt: "Eggplant moju with red onions and green chilies in a clay bowl",
  },
  {
    id: "fried-bitter-gourd",
    name: "Fried Bitter Gourd",
    shortDescription: "Crisp bitter gourd tossed with onion, chili, and a bright squeeze of lime.",
    image: "/images/dishes/FriedBitterGourd.webp",
    alt: "Fried bitter gourd and onions on a white plate",
  },
  {
    id: "gotu-kola-salad",
    name: "Gotu Kola Salad",
    shortDescription: "A fresh herbal mallung with gotu kola, coconut, shallots, and lime.",
    image: "/images/dishes/GotuKolaSalad.webp",
    alt: "Chopped gotu kola salad with red onion in a bowl",
  },
  {
    id: "mushroom-curry",
    name: "Mushroom Curry",
    shortDescription: "Meaty mushrooms coated in a rich, peppery curry sauce with coconut milk.",
    image: "/images/dishes/MushroomCurry.webp",
    alt: "Mushroom curry in a dark serving bowl",
  },
  {
    id: "mukunu-wenna-mallung",
    name: "Mukunu Wenna Mallung",
    shortDescription: "A leafy green mallung tossed with coconut, onion, chili, and lime.",
    image: "/images/dishes/MukunuWennaMallung.webp",
    alt: "Finely chopped leafy greens in a white serving dish",
  },
  {
    id: "papadum",
    name: "Crispy Papadum",
    shortDescription: "Thin, crisp lentil crackers served as a crunchy side for rice and curry.",
    image: "/images/dishes/papadum.webp",
    alt: "Crisp golden papadum stacked in a bowl",
  },
  {
    id: "potato-curry",
    name: "Potato Curry",
    shortDescription: "Soft potatoes gently spiced with mustard seeds, curry leaves, and coconut.",
    image: "/images/dishes/PotataCurry.webp",
    alt: "Yellow potato curry served in a white bowl",
  },
  {
    id: "pumpkin-curry",
    name: "Pumpkin Curry",
    shortDescription: "Sweet pumpkin simmered with coconut milk, cinnamon, and roasted curry powder.",
    image: "/images/dishes/PumpkinCurry.webp",
    alt: "Orange pumpkin curry garnished with greens in a dark bowl",
  },
  {
    id: "sweet-potato-curry",
    name: "Sweet Potato Curry",
    shortDescription: "Tender sweet potato in a warming coconut gravy with a hint of chili.",
    image: "/images/dishes/SweetPotatoCurry.webp",
    alt: "Sweet potato curry with chopped greens in a bowl",
  },
  {
    id: "turkey-berry-curry",
    name: "Turkey Berry Curry",
    shortDescription: "Tiny turkey berries simmered in a creamy coconut curry with roasted spices.",
    image: "/images/dishes/TurkeyBerryCurry.webp",
    alt: "Green turkey berries mixed with grated coconut in a round bowl",
  },
  {
    id: "spicy-fish-curry",
    name: "Spicy Fish Curry",
    shortDescription: "Fresh fish cooked with goraka, pepper, chili, and a deeply aromatic spice blend.",
    image: "/images/dishes/SpicyFishCurry.webp",
    alt: "Fish steaks in red curry sauce on a white plate",
  },
  {
    id: "jackfruit-curry",
    name: "Young Jackfruit Curry",
    shortDescription: "Young jackfruit slow-cooked until tender with roasted spices and coconut.",
    image: "/images/dishes/jackfruitcurry.webp",
    alt: "Young jackfruit curry in a metal bowl",
  },
];

export const heroOrbitDishes: HomeDish[] = [
  ...homeDishes,
  {
    id: "rice-and-curry",
    name: "Sri Lankan Rice & Curry",
    shortDescription:
      "Fragrant steamed rice paired with slow-simmered lentil and seasonal vegetable curries.",
    image: "/images/home/rice_currt.webp",
    alt: "Plate of rice surrounded by vegetable curries and side dishes",
  },
];
