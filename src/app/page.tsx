import type { Metadata } from "next";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { HeroOrbit } from "@/components/home/HeroOrbit";
import { PopularFoods } from "@/components/home/PopularFoods";
import { UpcomingClasses } from "@/components/home/UpcomingClasses";
import { cookingClasses } from "@/data/classes";
import { heroOrbitDishes, homeDishes } from "@/data/dishes";

export const metadata: Metadata = {
  title: {
    absolute: "Sri Lankan Cooking Classes | Cook Like a Local in Sri Lanka",
  },
  description:
    "Join a hands-on Sri Lankan cooking class with a local host. Learn to make Sri Lankan Rice & Curry, Coconut Sambol, and other local favorites, then share the meal you made.",
};

export default function HomePage() {
  return (
    <>
      <HeroOrbit dishes={heroOrbitDishes} />
      <PopularFoods dishes={homeDishes} />
      <ExperienceSection />
      <UpcomingClasses cookingClasses={cookingClasses} />
    </>
  );
}
