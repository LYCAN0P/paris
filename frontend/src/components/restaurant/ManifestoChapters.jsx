import { motion } from "framer-motion";

const CHAPTERS = [
  {
    num: "01",
    testid: "manifesto-chapter-01",
    title: "The Parisian Bistro Meets the Indian Hearth",
    text: "Born in the lanes of Dev Colony, The Paris was imagined as Rohtak's gathering room — a place where the slow ritual of a French cafe sits comfortably beside the smoke and ceremony of a North Indian kitchen.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwZGluaW5nJTIwZm9vZHxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85",
    alt: "Candlelit chef's table",
  },
  {
    num: "02",
    testid: "manifesto-chapter-02",
    title: "Claypot Charcoal & Modern Wok Mastery",
    text: "Hand-ground spices every morning, a live clay tandoor breathing fire since 11 AM, woks that never cool and dough that proofs for 48 hours. Eight cuisines, zero shortcuts.",
    image:
      "https://images.unsplash.com/photo-1736680056325-ba2ade6250a3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxpbmRpYW4lMjBiaXJ5YW5pJTIwa2ViYWIlMjB0YW5kb29yaXxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85",
    alt: "Charred tandoori kebab platter",
  },
  {
    num: "03",
    testid: "manifesto-chapter-03",
    title: "A Table for Every Generation",
    text: "Family booths for Sunday reunions, quiet cafe corners for long conversations, and candlelight tables for the evenings that matter. Grandparents to toddlers — everyone has a seat here.",
    image:
      "https://images.pexels.com/photos/33144658/pexels-photo-33144658.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Family dining table set for dinner",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

export const ManifestoChapters = () => (
  <section id="story" data-testid="manifesto-section" className="relative py-24 sm:py-32">
    <div className="max-w-6xl mx-auto px-6 sm:px-8">
      <motion.p {...fadeUp} className="text-xs font-mono-accent tracking-[0.3em] uppercase text-[#E5A93C] mb-4">
        Our Manifesto
      </motion.p>
      <motion.h2
        {...fadeUp}
        className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8F5EE] mb-20"
      >
        Three chapters of one warm kitchen
      </motion.h2>

      <div className="space-y-24 sm:space-y-32">
        {CHAPTERS.map((c, i) => (
          <motion.div
            key={c.num}
            data-testid={c.testid}
            {...fadeUp}
            className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
              i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="relative">
              <span className="absolute -top-10 -left-2 font-serif-display text-8xl sm:text-9xl font-bold text-transparent [-webkit-text-stroke:1px_rgba(229,169,60,0.35)] select-none">
                {c.num}
              </span>
              <div className="relative overflow-hidden rounded-2xl border gold-border">
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  className="w-full h-72 sm:h-96 object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/50 to-transparent pointer-events-none" />
              </div>
            </div>
            <div>
              <span className="text-xs font-mono-accent tracking-[0.3em] uppercase text-[#E5A93C]">
                Chapter {c.num}
              </span>
              <h3 className="font-serif-display text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-[#F8F5EE] mt-3 mb-5">
                {c.title}
              </h3>
              <p className="text-base text-[#A89F91] leading-relaxed">{c.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
