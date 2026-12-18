import type { Metadata } from "next";
import { socialMetadata } from "@/lib/seo";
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
import { cookingClasses } from "@/data/classes";
import { heroOrbitDishes, popularFoodDishes } from "@/data/dishes";

const pageTitle = "Negombo Cooking Class – Authentic Sri Lankan Experience";
const pageDescription =
  "Discover authentic Sri Lankan cuisine with a hands-on cooking class in Negombo. Learn traditional recipes and book your local cooking experience.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  ...socialMetadata(pageTitle, pageDescription, "/"),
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
      <PhotoGallerySection />
      <ReviewsSection />
      <LocationSection />
      <FaqSection />
      <FinalCtaSection />
    </HomeSections>
  );
}
