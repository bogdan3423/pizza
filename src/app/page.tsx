import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedSection from "@/components/home/FeaturedSection";
import PromoSection from "@/components/home/PromoSection";
import BannerSection from "@/components/home/BannerSection";
import DeliverySection from "@/components/home/DeliverySection";
import AboutSection from "@/components/home/AboutSection";
import { getDemoCategories, getDemoFeaturedProducts } from "@/lib/firebase/seed-data";

export default function HomePage() {
  const categories = getDemoCategories();
  const featuredProducts = getDemoFeaturedProducts();

  return (
    <>
      <HeroSection />
      <PromoSection />
      <CategorySection categories={categories} />
      <FeaturedSection products={featuredProducts} />
      <BannerSection />
      <AboutSection />
      <DeliverySection />
    </>
  );
}
