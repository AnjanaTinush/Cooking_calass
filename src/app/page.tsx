import type { Metadata } from "next";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { HeroOrbit } from "@/components/home/HeroOrbit";
import { HomeSections } from "@/components/home/HomeSections";
import { PopularFoods } from "@/components/home/PopularFoods";
import { UpcomingClasses } from "@/components/home/UpcomingClasses";
import { cookingClasses } from "@/data/classes";
import { heroOrbitDishes, homeDishes } from "@/data/dishes";

export const metadata: Metadata = {
  title: {
    absolute: "Hands-On Cooking Classes in Sri Lanka",
  },
  description:
    "Learn to cook traditional Sri Lankan rice and curry with a local host, then enjoy the meal you made. Daily lunch and dinner classes for groups of 2 or more.",
};

export default function HomePage() {
  return (
    <HomeSections>
      <HeroOrbit dishes={heroOrbitDishes} />
      <ExperienceSection />
      <PopularFoods dishes={homeDishes} />
      <UpcomingClasses cookingClasses={cookingClasses} />
    </HomeSections>
  );
}
