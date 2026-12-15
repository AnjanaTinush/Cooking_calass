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

export const popularFoodDishes: HomeDish[] = [
  {
    id: "beetroot-curry",
    name: "Beetroot Curry",
    shortDescription: "Earthy beetroot cooked with coconut, curry leaves, and gentle Sri Lankan spices.",
    image: "/images/dishes/BeetrootCurry.png",
    alt: "Sri Lankan beetroot curry",
  },
  {
    id: "chicken-curry-gallery",
    name: "Chicken Curry",
    shortDescription: "A fragrant coconut curry finished with roasted spices and fresh curry leaves.",
    image: "/images/dishes/ChickenCurry.png",
    alt: "Sri Lankan chicken curry",
  },
  {
    id: "coconut-sambol-gallery",
    name: "Coconut Sambol",
    shortDescription: "Fresh coconut, red chili, lime, and Maldive fish pounded into a bright spicy sambol.",
    image: "/images/dishes/CoconutSambol.png",
    alt: "Sri Lankan coconut sambol",
  },
  {
    id: "dhal-curry",
    name: "Dhal Curry",
    shortDescription: "Creamy red lentils simmered with coconut milk, turmeric, and aromatic tempering.",
    image: "/images/dishes/DhalCurry.png",
    alt: "Sri Lankan dhal curry",
  },
  {
    id: "drumstick-curry",
    name: "Drumstick Curry",
    shortDescription: "Tender moringa pods cooked in a lightly spiced coconut gravy.",
    image: "/images/dishes/DrumstickCurry.png",
    alt: "Sri Lankan drumstick curry",
  },
  {
    id: "eggplant-moju-gallery",
    name: "Eggplant Moju",
    shortDescription: "Caramelized eggplant, shallots, and chilies balanced with sweet and tangy notes.",
    image: "/images/dishes/EggplantMoju.png",
    alt: "Sri Lankan eggplant moju",
  },
  {
    id: "fried-bitter-gourd",
    name: "Fried Bitter Gourd",
    shortDescription: "Crisp bitter gourd tossed with onion, chili, and a bright squeeze of lime.",
    image: "/images/dishes/FriedBitterGourd.png",
    alt: "Sri Lankan fried bitter gourd",
  },
  {
    id: "gotu-kola-salad",
    name: "Gotu Kola Salad",
    shortDescription: "A fresh herbal mallung with gotu kola, coconut, shallots, and lime.",
    image: "/images/dishes/GotuKolaSalad.png",
    alt: "Sri Lankan gotu kola salad",
  },
  {
    id: "mushroom-curry",
    name: "Mushroom Curry",
    shortDescription: "Meaty mushrooms coated in a rich, peppery curry sauce with coconut milk.",
    image: "/images/dishes/MushroomCurry.png",
    alt: "Sri Lankan mushroom curry",
  },
  {
    id: "mukunu-wenna-mallung",
    name: "Mukunu Wenna Mallung",
    shortDescription: "A leafy green mallung tossed with coconut, onion, chili, and lime.",
    image: "/images/dishes/MukunuWennaMallung.png",
    alt: "Sri Lankan mukunu wenna mallung",
  },
  {
    id: "papadum",
    name: "Crispy Papadum",
    shortDescription: "Thin, crisp lentil crackers served as a crunchy side for rice and curry.",
    image: "/images/dishes/papadum.png",
    alt: "Crispy Sri Lankan papadum",
  },
  {
    id: "potato-curry",
    name: "Potato Curry",
    shortDescription: "Soft potatoes gently spiced with mustard seeds, curry leaves, and coconut.",
    image: "/images/dishes/PotataCurry.png",
    alt: "Sri Lankan potato curry",
  },
  {
    id: "pumpkin-curry",
    name: "Pumpkin Curry",
    shortDescription: "Sweet pumpkin simmered with coconut milk, cinnamon, and roasted curry powder.",
    image: "/images/dishes/PumpkinCurry.png",
    alt: "Sri Lankan pumpkin curry",
  },
  {
    id: "sweet-potato-curry",
    name: "Sweet Potato Curry",
    shortDescription: "Tender sweet potato in a warming coconut gravy with a hint of chili.",
    image: "/images/dishes/SweetPotatoCurry.png",
    alt: "Sri Lankan sweet potato curry",
  },
  {
    id: "turkey-berry-curry",
    name: "Turkey Berry Curry",
    shortDescription: "Tiny turkey berries simmered in a creamy coconut curry with roasted spices.",
    image: "/images/dishes/TurkeyBerryCurry.png",
    alt: "Sri Lankan turkey berry curry",
  },
  {
    id: "spicy-fish-curry",
    name: "Spicy Fish Curry",
    shortDescription: "Fresh fish cooked with goraka, pepper, chili, and a deeply aromatic spice blend.",
    image: "/images/dishes/SpicyFishCurry.png",
    alt: "Sri Lankan spicy fish curry",
  },
  {
    id: "jackfruit-curry",
    name: "Young Jackfruit Curry",
    shortDescription: "Young jackfruit slow-cooked until tender with roasted spices and coconut.",
    image: "/images/dishes/jackfruitcurry.png",
    alt: "Sri Lankan young jackfruit curry",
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
