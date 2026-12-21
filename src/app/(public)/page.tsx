
import CategorySection from "@/components/home/CategorySection";
import CTASection from "@/components/home/CTASection";
import HeroSection from "@/components/home/HeroSection";
import SearchSection from "@/components/home/SearchSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SearchSection />
      <CategorySection />
      <WhyChooseUs />
      <CTASection/>
    </>
  );
}
