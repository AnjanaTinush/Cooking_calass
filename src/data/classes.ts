import { RICE_AND_CURRY_MENU } from "@/data/timetable";

export type CookingClass = {
  slug: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  format: string;
  menu: string[];
};

export const cookingClasses: CookingClass[] = [
  {
    slug: "sri-lankan-rice-and-curry",
    title: "Sri Lankan Rice and Curry",
    description:
      "Learn to balance fragrant spices, seasonal vegetables, and comforting rice in a classic curry spread.",
    duration: "3 hours",
    level: "All levels",
    format: "Hands-on, small group",
    menu: RICE_AND_CURRY_MENU,
  },
  {
    slug: "hoppers-and-sambols",
    title: "Hoppers and Sambols",
    description:
      "Explore the techniques behind crisp-edged hoppers and the bright sambols served alongside them.",
    duration: "2.5 hours",
    level: "All levels",
    format: "Hands-on, small group",
    menu: ["Plain hoppers", "Coconut sambol", "Fresh accompaniments"],
  },
  {
    slug: "sri-lankan-street-food",
    title: "Sri Lankan Street Food",
    description:
      "Prepare a selection of lively street-food favorites and discover the flavors that bring them together.",
    duration: "3 hours",
    level: "All levels",
    format: "Hands-on, small group",
    menu: ["Vegetable roti", "Spiced snacks", "Homemade dipping sauce"],
  },
];
