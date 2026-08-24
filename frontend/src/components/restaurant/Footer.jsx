import { ArrowUp } from "lucide-react";
import { scrollToId, RESTAURANT } from "@/lib/scroll";

const LINKS = [
  { id: "menu", label: "Grand Menu" },
  { id: "story", label: "Our Story" },
  { id: "reserve", label: "Reservations" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export const Footer = () => (
  <footer data-testid="footer-container" className="relative border-t gold-border bg-[#0e0c0a] pt-16 pb-8 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 sm:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div>
          <p
            data-testid="footer-brand-wordmark"
            className="font-serif-display text-5xl sm:text-7xl font-bold gold-text leading-none"
          >
            THE PARIS
          </p>
          <p className="mt-3 text-sm text-[#A89F91] max-w-md">
            {RESTAURANT.fullName} — {RESTAURANT.address}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {LINKS.map((l) => (
            <button
              key={l.id}
              data-testid={`footer-link-${l.id}`}
              onClick={() => scrollToId(l.id)}
              className="text-sm text-[#A89F91] hover:text-[#FAD074] transition-colors"
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 pt-6 border-t gold-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#A89F91]">
          © 2026 {RESTAURANT.fullName}. FSSAI compliant kitchen · {RESTAURANT.phone}
        </p>
        <button
          data-testid="footer-back-to-top-btn"
          onClick={() => scrollToId("home")}
          className="inline-flex items-center gap-2 rounded-full border gold-border px-5 py-2 text-xs font-medium text-[#FAD074] hover:bg-[#E5A93C]/10 transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" /> Back to top
        </button>
      </div>
    </div>
  </footer>
);
