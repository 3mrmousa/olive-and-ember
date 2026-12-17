import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { MenuSection } from "@/components/MenuSection";
import { Visit } from "@/components/Visit";
import { marquee } from "@/content";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee items={marquee} />
        <MenuSection />
        <About />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
