import type { Metadata } from "next";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { HeroOrbit } from "@/components/home/HeroOrbit";
import { HomeSections } from "@/components/home/HomeSections";
import {
  CookingPackagesSection,
  FaqSection,
  FinalCtaSection,
  IntroductionSection,
  LocationSection,
  PhotoGallerySection,
  ReviewsSection,
  WhyChooseUsSection,
} from "@/components/home/HomeSeoSections";
import { PopularFoods } from "@/components/home/PopularFoods";
import { UpcomingClasses } from "@/components/home/UpcomingClasses";
import { cookingClasses } from "@/data/classes";
import { heroOrbitDishes, popularFoodDishes } from "@/data/dishes";

export const metadata: Metadata = {
  title: {
    absolute: "Sri Lankan Cooking Class in Negombo | Cook Like a Local",
  },
  description:
    "Discover authentic Sri Lankan cooking in Negombo. Learn traditional recipes, explore local spices and enjoy a hands-on cooking experience. Book your class today.",
};

export default function HomePage() {
  return (
    <HomeSections>
      <HeroOrbit dishes={heroOrbitDishes} />
      <IntroductionSection />
      <CookingPackagesSection cookingClasses={cookingClasses} />
      <PopularFoods dishes={popularFoodDishes} />
      <WhyChooseUsSection />
      <ExperienceSection />
      <UpcomingClasses cookingClasses={cookingClasses} />
      <PhotoGallerySection />
      <ReviewsSection />
      <LocationSection />
      <FaqSection />
      <FinalCtaSection />
    </HomeSections>
  );
}
