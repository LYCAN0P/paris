import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Plus, Minus, Star, Flame, Search } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CATEGORIES = [
  { id: "all", label: "All", testid: "menu-category-tab-all" },
  { id: "North Indian", label: "North Indian", testid: "menu-category-tab-north-indian" },
  { id: "Biryani", label: "Biryani", testid: "menu-category-tab-biryani" },
  { id: "Chinese", label: "Chinese", testid: "menu-category-tab-chinese" },
  { id: "Seafood", label: "Seafood", testid: "menu-category-tab-seafood" },
  { id: "Kebab", label: "Kebab", testid: "menu-category-tab-kebab" },
  { id: "Pasta", label: "Pasta", testid: "menu-category-tab-pasta" },
  { id: "Pizza", label: "Pizza", testid: "menu-category-tab-pizza" },
  { id: "Beverages", label: "Cafe & Beverages", testid: "menu-category-tab-beverages" },
];

const VegDot = ({ type }) => (
  <span
    className={`inline-flex w-4 h-4 rounded-sm border-2 items-center justify-center ${
      type === "veg" ? "border-[#22C55E]" : "border-[#EF4444]"
    }`}
    title={type === "veg" ? "Vegetarian" : "Non-vegetarian"}
  >
    <span
      className={`w-1.5 h-1.5 rounded-full ${
        type === "veg" ? "bg-[#22C55E]" : "bg-[#EF4444]"
      }`}
    />
  </span>
);

const MenuCard = ({ item, index }) => {
  const { items, add, setQty } = useCart();
  const qty = items[item.id]?.qty || 0;

  return (
    <motion.article
      data-testid={`menu-item-card-${item.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-[#171411] rounded-2xl overflow-hidden border gold-border hover:border-[#E5A93C]/55 transition-colors duration-300"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171411] via-transparent to-transparent" />
        <span className="absolute top-3 left-3 rounded-full bg-[#0e0c0a]/80 backdrop-blur px-3 py-1 text-[10px] font-mono-accent tracking-[0.15em] uppercase text-[#FAD074]">
          {item.badge}
        </span>
        <span className="absolute top-3 right-3 bg-[#0e0c0a]/80 backdrop-blur rounded-sm p-1">
          <VegDot type={item.type} />
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif-display text-lg font-semibold text-[#F8F5EE] leading-snug">
            {item.name}
          </h3>
        </div>
        <div className="mt-2 flex items-center gap-3 text-xs text-[#A89F91]">
          <span className="inline-flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[#E5A93C] text-[#E5A93C]" />
            {item.rating} ({item.reviews_count})
          </span>
          <span
            data-testid={`menu-item-spice-badge-${item.id}`}
            className="inline-flex items-center gap-1"
          >
            <Flame
              className={`w-3.5 h-3.5 ${
                item.spice_level === "Spicy"
                  ? "text-[#EF4444]"
                  : item.spice_level === "Medium"
                  ? "text-[#E5A93C]"
                  : "text-[#22C55E]"
              }`}
            />
            {item.spice_level}
          </span>
        </div>
        <p className="mt-3 text-sm text-[#A89F91] leading-relaxed line-clamp-2">
          {item.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-[#FAD074]">₹{item.price}</span>
            <span className="ml-2 text-sm text-[#A89F91] line-through">
              ₹{item.original_price}
            </span>
          </div>
          {qty === 0 ? (
            <button
              data-testid={`menu-item-add-btn-${item.id}`}
              onClick={() => {
                add(item);
                toast.success(`${item.name} added to cart`);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E5A93C] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#0e0c0a] hover:bg-[#FAD074] hover:scale-105 active:scale-95 transition-transform"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          ) : (
            <div
              data-testid={`menu-item-qty-stepper-${item.id}`}
              className="inline-flex items-center gap-3 rounded-full border border-[#E5A93C]/50 px-2 py-1"
            >
              <button
                data-testid={`menu-item-qty-minus-${item.id}`}
                onClick={() => setQty(item.id, qty - 1)}
                className="p-1 text-[#FAD074] hover:scale-110 transition-transform"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold text-[#F8F5EE] w-4 text-center">{qty}</span>
              <button
                data-testid={`menu-item-qty-plus-${item.id}`}
                onClick={() => setQty(item.id, qty + 1)}
                className="p-1 text-[#FAD074] hover:scale-110 transition-transform"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export const MenuSection = () => {
  const [menu, setMenu] = useState([]);
  const [category, setCategory] = useState("all");
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get(`${API}/menu`)
      .then((res) => setMenu(res.data))
      .catch(() => toast.error("Could not load the menu"));
  }, []);

  const filtered = useMemo(
    () =>
      menu.filter(
        (m) =>
          (category === "all" || m.category === category) &&
          (!vegOnly || m.type === "veg") &&
          m.name.toLowerCase().includes(search.toLowerCase())
      ),
    [menu, category, vegOnly, search]
  );

  return (
    <section id="menu" data-testid="menu-section" className="relative py-24 sm:py-32 bg-[#0e0c0a]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-mono-accent tracking-[0.3em] uppercase text-[#E5A93C] mb-4">
            The Grand Menu
          </p>
          <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8F5EE]">
            Eight cuisines, <em className="gold-text not-italic">one fire</em>
          </h2>
        </motion.div>

        <div className="mt-10 flex flex-col lg:flex-row lg:items-center gap-5 justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                data-testid={c.testid}
                onClick={() => setCategory(c.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-300 ${
                  category === c.id
                    ? "bg-[#E5A93C] text-[#0e0c0a] font-bold"
                    : "border gold-border text-[#A89F91] hover:text-[#FAD074] hover:border-[#E5A93C]/55"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A89F91]" />
              <input
                data-testid="menu-search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes..."
                className="rounded-full bg-[#171411] border gold-border pl-9 pr-4 py-2 text-sm text-[#F8F5EE] placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55 w-44 sm:w-56"
              />
            </div>
            <button
              data-testid="menu-veg-filter-toggle"
              onClick={() => setVegOnly((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                vegOnly
                  ? "bg-[#22C55E]/20 border border-[#22C55E]/60 text-[#22C55E]"
                  : "border gold-border text-[#A89F91] hover:text-[#22C55E]"
              }`}
            >
              <VegDot type="veg" /> Veg only
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <p data-testid="menu-empty-state" className="mt-16 text-center text-[#A89F91]">
            No dishes match your search — try another craving.
          </p>
        ) : (
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
