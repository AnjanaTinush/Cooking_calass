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
  HostSection,
  TimetableSection,
  LocationSection,
  PhotoGallerySection,
  ReviewsSection,
  WhyChooseUsSection,
} from "@/components/home/HomeSeoSections";
import { PopularFoods } from "@/components/home/PopularFoods";
import { cookingClasses } from "@/data/classes";
import { heroOrbitDishes, popularFoodDishes } from "@/data/dishes";

const pageTitle = "Negombo Cooking Class | Authentic Sri Lankan Cooking";
const pageDescription =
  "Discover authentic Sri Lankan cooking in Negombo. Learn traditional recipes with local hosts and enjoy a hands-on cooking experience. Book your class today.";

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
      <ExperienceSection />
      <PopularFoods dishes={popularFoodDishes} />
      <HostSection />
      <TimetableSection />
      <CookingPackagesSection cookingClasses={cookingClasses} />
      <WhyChooseUsSection />
      <ReviewsSection />
      <PhotoGallerySection />
      <LocationSection />
      <FaqSection />
      <FinalCtaSection />
    </HomeSections>
  );
}
