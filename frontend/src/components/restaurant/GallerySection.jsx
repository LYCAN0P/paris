import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";

const GALLERY = [
  { url: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBiaXJ5YW5pJTIwa2ViYWIlMjB0YW5kb29yaXxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85", cat: "Signature Biryanis", title: "Royal Dum Biryani" },
  { url: "https://images.unsplash.com/photo-1736680056325-ba2ade6250a3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxpbmRpYW4lMjBiaXJ5YW5pJTIwa2ViYWIlMjB0YW5kb29yaXxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85", cat: "Tandoori & Kebabs", title: "Charred Kebab Platter" },
  { url: "https://images.unsplash.com/photo-1571757392712-7c1052de7ce5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMHBpenphJTIwY2FmZSUyMGRyaW5rcyUyMGdvdXJtZXR8ZW58MHx8fHwxNzg3NTUyNDk4fDA&ixlib=rb-4.1.0&q=85", cat: "Continental & Cafe", title: "Woodfired Pizzas" },
  { url: "https://images.unsplash.com/photo-1621873495868-6c5774cf6012?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjByZXN0YXVyYW50JTIwZGluaW5nJTIwZm9vZHxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85", cat: "Continental & Cafe", title: "Parisian Cafe Corner" },
  { url: "https://images.pexels.com/photos/37731514/pexels-photo-37731514.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", cat: "Restaurant Vibes", title: "Evenings at The Paris" },
  { url: "https://images.pexels.com/photos/33144658/pexels-photo-33144658.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", cat: "Restaurant Vibes", title: "Family Dining Room" },
  { url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwZGluaW5nJTIwZm9vZHxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85", cat: "Restaurant Vibes", title: "The Chef's Table" },
  { url: "https://images.pexels.com/photos/4553374/pexels-photo-4553374.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", cat: "Continental & Cafe", title: "Fresh Coastal Catch" },
];

const FILTERS = ["All", "Signature Biryanis", "Tandoori & Kebabs", "Continental & Cafe", "Restaurant Vibes"];

export const GallerySection = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const visible = GALLERY.filter((g) => filter === "All" || g.cat === filter);

  return (
    <section id="gallery" data-testid="gallery-section" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-mono-accent tracking-[0.3em] uppercase text-[#E5A93C] mb-4">
            The Gallery
          </p>
          <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8F5EE]">
            Food worth <em className="gold-text not-italic">framing</em>
          </h2>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              data-testid={`gallery-filter-btn-${f.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors duration-300 ${
                filter === f
                  ? "bg-[#E5A93C] text-[#0e0c0a] font-bold"
                  : "border gold-border text-[#A89F91] hover:text-[#FAD074]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((g, i) => (
              <motion.button
                key={g.url + g.title}
                data-testid={`gallery-image-card-${i}`}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightbox(g)}
                className={`group relative overflow-hidden rounded-xl border gold-border text-left ${
                  i % 5 === 0 ? "row-span-2 h-full min-h-64" : "h-40 sm:h-48"
                }`}
              >
                <img
                  src={g.url}
                  alt={g.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/85 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 inset-x-0 p-3">
                  <p className="text-sm font-serif-display font-semibold text-[#F8F5EE]">{g.title}</p>
                  <p className="text-[10px] font-mono-accent tracking-[0.2em] uppercase text-[#FAD074]">
                    {g.cat}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <Dialog open={!!lightbox} onOpenChange={(v) => !v && setLightbox(null)}>
        <DialogContent
          data-testid="gallery-lightbox-modal"
          className="bg-[#0e0c0a] border gold-border sm:max-w-3xl p-2"
        >
          {lightbox && (
            <div className="relative">
              <img
                src={lightbox.url}
                alt={lightbox.title}
                className="w-full max-h-[70vh] object-cover rounded-lg"
              />
              <button
                data-testid="gallery-lightbox-close-btn"
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 rounded-full bg-[#0e0c0a]/80 backdrop-blur p-2 text-[#F8F5EE] hover:text-[#E5A93C] transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="p-4">
                <p className="font-serif-display text-lg font-semibold text-[#F8F5EE]">{lightbox.title}</p>
                <p className="text-xs font-mono-accent tracking-[0.2em] uppercase text-[#FAD074] mt-1">
                  {lightbox.cat}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
