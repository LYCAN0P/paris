import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { scrollToId, RESTAURANT } from "@/lib/scroll";

export const FloatingDock = () => (
  <div
    data-testid="floating-dock-container"
    className="fixed bottom-6 right-5 z-40 flex flex-col gap-3"
  >
    <a
      data-testid="floating-call-btn"
      href={RESTAURANT.phoneHref}
      aria-label="Call the restaurant"
      className="relative w-12 h-12 rounded-full bg-[#171411] border gold-border flex items-center justify-center text-[#FAD074] hover:bg-[#E5A93C] hover:text-[#0e0c0a] transition-colors duration-300 shadow-lg shadow-black/40"
    >
      <Phone className="w-5 h-5" />
    </a>
    <a
      data-testid="floating-whatsapp-btn"
      href={RESTAURANT.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="relative w-12 h-12 rounded-full bg-[#22C55E] flex items-center justify-center text-[#0e0c0a] hover:bg-[#4ade80] transition-colors duration-300 shadow-lg shadow-black/40"
    >
      <span className="absolute inset-0 rounded-full bg-[#22C55E] animate-ping opacity-20" />
      <MessageCircle className="w-5 h-5 relative" />
    </a>
    <button
      data-testid="floating-reserve-trigger"
      onClick={() => scrollToId("reserve")}
      aria-label="Book a table"
      className="w-12 h-12 rounded-full bg-[#E5A93C] flex items-center justify-center text-[#0e0c0a] hover:bg-[#FAD074] transition-colors duration-300 shadow-lg shadow-black/40"
    >
      <CalendarCheck className="w-5 h-5" />
    </button>
  </div>
);
