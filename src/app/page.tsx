import type { Metadata } from "next";
import { socialMetadata } from "@/lib/seo";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { HeroOrbit } from "@/components/home/HeroOrbit";
import { HomeSections } from "@/components/home/HomeSections";
import {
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
import { CookingPackagesSection } from "@/components/classes/CookingPackagesSection";
import { heroFeastDish, heroOrbitDishes, popularFoodDishes } from "@/data/dishes";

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
      <HeroOrbit centerDish={heroFeastDish} dishes={heroOrbitDishes} />
      <IntroductionSection />
      <ExperienceSection />
      <PopularFoods dishes={popularFoodDishes} />
      <HostSection />
      <TimetableSection />
      <CookingPackagesSection />
      <WhyChooseUsSection />
      <PhotoGallerySection />
      <LocationSection />
      <ReviewsSection />
      <FaqSection />
      <FinalCtaSection />
    </HomeSections>
  );
}
