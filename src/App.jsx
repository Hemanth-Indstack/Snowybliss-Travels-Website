import Navbar from "./components/Navbar";
import AboutHero from "./components/AboutHero";
import BookVisit from "./components/BookVisit";
import StatsSection from "./components/StatsSection";
import GallerySection from "./components/GallerySection";
import AdvantagesSection from "./components/AdvantagesSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="w-full overflow-x-hidden">
      <Navbar />

      <main className="pt-20">
        <AboutHero />
        <BookVisit />
        <StatsSection />
        <GallerySection />
        <AdvantagesSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
