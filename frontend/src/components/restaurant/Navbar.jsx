import { useEffect, useState } from "react";
import { Menu as MenuIcon, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { scrollToId, RESTAURANT } from "@/lib/scroll";

const LINKS = [
  { id: "menu", label: "Menu", testid: "navbar-link-menu" },
  { id: "story", label: "Story", testid: "navbar-link-story" },
  { id: "gallery", label: "Gallery", testid: "navbar-link-gallery" },
  { id: "reviews", label: "Reviews", testid: "navbar-link-reviews" },
  { id: "contact", label: "Contact", testid: "navbar-link-contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, setOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setMobileOpen(false);
    scrollToId(id);
  };

  return (
    <header
      data-testid="navbar-container"
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "bg-[#0e0c0a]/85 backdrop-blur-xl border-b gold-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <button
          data-testid="navbar-brand-logo"
          onClick={() => go("home")}
          className="text-left group"
        >
          <span className="font-serif-display text-xl sm:text-2xl font-bold tracking-tight gold-text">
            THE PARIS
          </span>
          <span className="block text-[10px] font-mono-accent tracking-[0.3em] uppercase text-[#A89F91] group-hover:text-[#E5A93C] transition-colors">
            Multicuisine · Rohtak
          </span>
        </button>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <button
              key={l.id}
              data-testid={l.testid}
              onClick={() => go(l.id)}
              className="relative text-sm text-[#A89F91] hover:text-[#F8F5EE] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#E5A93C] after:transition-[width] after:duration-300 hover:after:w-full"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            data-testid="navbar-reserve-cta-btn"
            onClick={() => go("reserve")}
            className="hidden sm:inline-flex items-center rounded-full border border-[#E5A93C]/50 px-5 py-2 text-sm font-medium text-[#FAD074] hover:bg-[#E5A93C] hover:text-[#0e0c0a] transition-colors duration-300"
          >
            Book a Table
          </button>
          <button
            data-testid="navbar-cart-pill-btn"
            onClick={() => setOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#E5A93C] px-4 py-2 text-sm font-semibold text-[#0e0c0a] hover:bg-[#FAD074] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span
                data-testid="navbar-cart-count"
                className="absolute -top-1.5 -right-1.5 min-w-5 h-5 rounded-full bg-[#5C1D24] text-[#FAD074] text-[11px] font-bold flex items-center justify-center px-1"
              >
                {count}
              </span>
            )}
          </button>
          <button
            data-testid="navbar-mobile-toggle-btn"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden text-[#F8F5EE] p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-[#171411]/95 backdrop-blur-xl border-t gold-border px-6 py-5 flex flex-col gap-4">
          {LINKS.map((l) => (
            <button
              key={l.id}
              data-testid={`navbar-mobile-${l.testid}`}
              onClick={() => go(l.id)}
              className="text-left text-[#F8F5EE] text-base"
            >
              {l.label}
            </button>
          ))}
          <button
            data-testid="navbar-mobile-reserve-btn"
            onClick={() => go("reserve")}
            className="text-left text-[#FAD074] font-medium"
          >
            Book a Table
          </button>
          <a href={RESTAURANT.phoneHref} className="text-[#A89F91] text-sm">
            {RESTAURANT.phone}
          </a>
        </div>
      )}
    </header>
  );
};
