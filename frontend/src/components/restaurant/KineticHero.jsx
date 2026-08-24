import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Phone } from "lucide-react";
import { scrollToId, RESTAURANT } from "@/lib/scroll";

const HERO_IMG =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwZGluaW5nJTIwZm9vZHxlbnwwfHx8fDE3ODc1NTI0OTh8MA&ixlib=rb-4.1.0&q=85";

const Line = ({ children, delay }) => (
  <span className="block overflow-hidden pb-1">
    <motion.span
      className="block"
      initial={{ y: "110%", opacity: 0 }}
      animate={{ y: "0%", opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.span>
  </span>
);

export const KineticHero = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let raf;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const motes = Array.from({ length: 80 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.8 + 0.4,
      s: Math.random() * 0.0006 + 0.0002,
      drift: (Math.random() - 0.5) * 0.0004,
      o: Math.random() * 0.5 + 0.15,
    }));

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of motes) {
        p.y -= p.s;
        p.x += p.drift;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;
        let px = p.x * w;
        let py = p.y * h;
        const dx = px - mouse.x;
        const dy = py - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 0.1) {
          const force = (140 - dist) / 140;
          px += (dx / dist) * force * 22;
          py += (dy / dist) * force * 22;
        }
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 169, 60, ${p.o})`;
        ctx.shadowColor = "rgba(250, 208, 116, 0.8)";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <motion.img
        src={HERO_IMG}
        alt="Candlelit fine dining at The Paris"
        style={{ y: imgY }}
        className="absolute inset-0 w-full h-[115%] object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0e0c0a]/70 via-[#0e0c0a]/60 to-[#0e0c0a]" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <motion.div
        style={{ y }}
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 pt-32 pb-24 w-full"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="inline-flex items-center gap-2 rounded-full border gold-border bg-[#171411]/70 backdrop-blur px-4 py-1.5 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C] animate-pulse" />
          <span className="text-xs font-mono-accent tracking-[0.2em] uppercase text-[#FAD074]">
            Multicuisine Family Bistro &amp; Cafe — Rohtak
          </span>
        </motion.div>

        <h1
          data-testid="hero-headline"
          className="font-serif-display text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-[#F8F5EE]"
        >
          <Line delay={0.25}>Where Parisian Elegance</Line>
          <Line delay={0.4}>
            <em className="gold-text not-italic">Meets the Heart</em>
          </Line>
          <Line delay={0.55}>of Rohtak.</Line>
        </h1>

        <motion.p
          data-testid="hero-subtext"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-6 max-w-xl text-base sm:text-lg text-[#A89F91] leading-relaxed"
        >
          Royal dum biryanis, charred tandoori kebabs, woodfired pizzas and slow-brewed
          coffees — eight cuisines under one warm roof in Dev Colony.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            data-testid="hero-explore-menu-btn"
            onClick={() => scrollToId("menu")}
            className="rounded-full bg-[#E5A93C] px-8 py-3.5 text-sm font-semibold text-[#0e0c0a] hover:bg-[#FAD074] hover:scale-[1.03] active:scale-95 transition-transform duration-300"
          >
            Explore the Grand Menu
          </button>
          <button
            data-testid="hero-book-table-btn"
            onClick={() => scrollToId("reserve")}
            className="rounded-full border border-[#E5A93C]/50 px-8 py-3.5 text-sm font-medium text-[#FAD074] hover:bg-[#E5A93C]/10 transition-colors duration-300"
          >
            Book a Table
          </button>
          <a
            data-testid="hero-call-quick-link"
            href={RESTAURANT.phoneHref}
            className="inline-flex items-center gap-2 text-sm text-[#A89F91] hover:text-[#FAD074] transition-colors"
          >
            <Phone className="w-4 h-4" /> {RESTAURANT.phone}
          </a>
        </motion.div>

        <motion.div
          data-testid="hero-ratings-pill"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3"
        >
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 fill-[#E5A93C] text-[#E5A93C]" />
            <span className="text-sm text-[#F8F5EE] font-semibold">3.9</span>
            <span className="text-sm text-[#A89F91]">Delivery · 5,296 ratings</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 fill-[#E5A93C] text-[#E5A93C]" />
            <span className="text-sm text-[#F8F5EE] font-semibold">3.2</span>
            <span className="text-sm text-[#A89F91]">Dining · 15 ratings</span>
          </div>
          <span className="text-xs font-mono-accent tracking-[0.2em] uppercase text-[#A89F91]">
            Tandoor · Biryani · Woodfired · Cafe
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
};
