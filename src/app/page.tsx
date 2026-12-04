import HeroSection from "@/components/HeroSection";
import HeroCarousel from "@/components/HeroCarousel";
import ProjectsSection from "@/components/ProjectsSection";

export default function HomePage() {
  return (
    <div className="w-full">
      <HeroSection />
      <HeroCarousel />
      <ProjectsSection />
    </div>
  );
}
