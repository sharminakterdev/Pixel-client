
import FeaturedProducts from "../component/home/featured-products-section";
import HeroSection from "../component/home/hero-section";
import AiRecommendations from "../component/home/ai-recommendations";
import CommunityHighlights from "../component/home/community-highlights";
import ProductCollectionSection from "../component/home/product-collection-section";
import WhyChooseSection from "../component/home/why-choose-section";
import HowItWorksSection from "../component/home/how-it-works-section";

export const instant = false;

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <ProductCollectionSection
        sort="popular"
        eyebrow="Trending now"
        heading="Trending products"
        description="The most downloaded assets on PixelMart, ranked by real sales."
        accent="text-orange-600"
      />
      <CommunityHighlights />
      <WhyChooseSection />
      <ProductCollectionSection
        sort="newest"
        eyebrow="Fresh drops"
        heading="Recently added"
        description="The latest approved products published by our creators."
        accent="text-orange-600"
      />
      <HowItWorksSection />
      <AiRecommendations />
    </>
  );
}
