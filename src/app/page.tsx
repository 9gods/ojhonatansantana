import { HeroSection } from "@/components/hero/hero-section";
import { NavbarContainer } from "@/components/navbar/navbar-container";
import { getHeroData } from "@/lib/hero/get-hero-data";

export default async function Home() {
  const heroData = await getHeroData();

  return (
    <main className="flex flex-1 flex-col font-sans">
      <NavbarContainer />
      <HeroSection data={heroData} />
    </main>
  );
}
