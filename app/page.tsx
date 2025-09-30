import FeaturesSection from "@/components/sections/Features";
import HeroSection from "@/components/sections/Hero";

const HomeRoute = () => {
  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <HeroSection />
      <FeaturesSection />
    </div>
  );
};

export default HomeRoute;
