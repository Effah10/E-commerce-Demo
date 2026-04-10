import { HeroSection } from "@/components/sections/hero-section";
import { FeaturedServices } from "@/components/sections/featured-services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { ContactPreview } from "@/components/sections/contact-preview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedServices />
      <WhyChooseUs />
      <FeaturedProducts />
      <ContactPreview />
    </>
  );
}
