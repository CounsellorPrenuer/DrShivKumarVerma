import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ServicesSection } from "@/components/sections/services-section";
import { SpecialInitiativeSection } from "@/components/sections/special-initiative-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { BlogSection } from "@/components/sections/blog-section";
import { useCms } from "@/hooks/useCms";

export default function Home() {
  const { data } = useCms();

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection services={data?.services ?? []} />
        <SpecialInitiativeSection />
        <TestimonialsSection testimonials={data?.testimonials ?? []} />
        <BlogSection posts={data?.blogPosts ?? []} />
      </main>
      <Footer />
    </div>
  );
}
