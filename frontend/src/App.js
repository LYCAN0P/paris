import { useEffect } from "react";
import Lenis from "lenis";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/restaurant/Navbar";
import { KineticHero } from "@/components/restaurant/KineticHero";
import { EditorialMarquee } from "@/components/restaurant/EditorialMarquee";
import { ManifestoChapters } from "@/components/restaurant/ManifestoChapters";
import { MenuSection } from "@/components/restaurant/MenuSection";
import { CartDrawer } from "@/components/restaurant/CartDrawer";
import { ReservationSection } from "@/components/restaurant/ReservationSection";
import { GallerySection } from "@/components/restaurant/GallerySection";
import { ReviewsSection } from "@/components/restaurant/ReviewsSection";
import { ContactSection } from "@/components/restaurant/ContactSection";
import { Footer } from "@/components/restaurant/Footer";
import { FloatingDock } from "@/components/restaurant/FloatingDock";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 });
    window.__lenis = lenis;
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#0e0c0a] text-[#F8F5EE] font-sans antialiased">
        <Navbar />
        <main>
          <KineticHero />
          <EditorialMarquee />
          <ManifestoChapters />
          <MenuSection />
          <ReservationSection />
          <GallerySection />
          <ReviewsSection />
          <ContactSection />
        </main>
        <Footer />
        <CartDrawer />
        <FloatingDock />
        <Toaster position="top-center" richColors />
      </div>
    </CartProvider>
  );
}
