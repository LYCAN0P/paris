import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Star, Quote, PenLine } from "lucide-react";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Stars = ({ value, onChange, size = "w-4 h-4", testidPrefix }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <button
        key={s}
        type="button"
        data-testid={onChange ? `${testidPrefix}-star-${s}` : undefined}
        onClick={onChange ? () => onChange(s) : undefined}
        disabled={!onChange}
        className={onChange ? "hover:scale-125 transition-transform" : "cursor-default"}
        aria-label={`${s} star`}
      >
        <Star
          className={`${size} ${s <= value ? "fill-[#E5A93C] text-[#E5A93C]" : "text-[#A89F91]/40"}`}
        />
      </button>
    ))}
  </div>
);

export const ReviewsSection = () => {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", rating: 5, review_type: "dining", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const load = () =>
    axios.get(`${API}/reviews`).then((res) => setReviews(res.data)).catch(() => {});

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim())
      return toast.error("Please add your name and review");
    setSubmitting(true);
    try {
      await axios.post(`${API}/reviews`, form);
      toast.success("Thank you! Your review is live.");
      setModalOpen(false);
      setForm({ name: "", rating: 5, review_type: "dining", text: "" });
      load();
    } catch {
      toast.error("Could not submit your review");
    } finally {
      setSubmitting(false);
    }
  };

  const visible = reviews.filter((r) => filter === "all" || r.review_type === filter);

  return (
    <section id="reviews" data-testid="reviews-section" className="relative py-24 sm:py-32 bg-[#171411]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-3 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-mono-accent tracking-[0.3em] uppercase text-[#E5A93C] mb-4">
              Honest Plates
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8F5EE]">
              Rohtak is <em className="gold-text not-italic">talking</em>
            </h2>

            <div data-testid="reviews-rating-summary-card" className="mt-8 space-y-4">
              <div className="bg-[#1c1814] rounded-2xl border gold-border p-5">
                <div className="flex items-end gap-3">
                  <span className="font-serif-display text-4xl font-bold text-[#FAD074]">3.9</span>
                  <Stars value={4} />
                </div>
                <p className="mt-1 text-sm text-[#A89F91]">Delivery · 5,296 ratings</p>
              </div>
              <div className="bg-[#1c1814] rounded-2xl border gold-border p-5">
                <div className="flex items-end gap-3">
                  <span className="font-serif-display text-4xl font-bold text-[#FAD074]">3.2</span>
                  <Stars value={3} />
                </div>
                <p className="mt-1 text-sm text-[#A89F91]">Dining · 15 ratings — and improving every week</p>
              </div>
            </div>

            <button
              data-testid="reviews-leave-review-btn"
              onClick={() => setModalOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E5A93C]/50 px-6 py-3 text-sm font-medium text-[#FAD074] hover:bg-[#E5A93C] hover:text-[#0e0c0a] transition-colors duration-300"
            >
              <PenLine className="w-4 h-4" /> Leave a Review
            </button>
          </motion.div>

          <div className="lg:col-span-2">
            <div data-testid="reviews-filter-tabs" className="flex gap-2 mb-6">
              {[
                { id: "all", label: "All stories" },
                { id: "dining", label: "Dining" },
                { id: "delivery", label: "Delivery" },
              ].map((t) => (
                <button
                  key={t.id}
                  data-testid={`reviews-filter-${t.id}`}
                  onClick={() => setFilter(t.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    filter === t.id
                      ? "bg-[#E5A93C] text-[#0e0c0a] font-bold"
                      : "border gold-border text-[#A89F91] hover:text-[#FAD074]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {visible.map((r, i) => (
                <motion.article
                  key={r.id}
                  data-testid={`reviews-testimonial-card-${i}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#1c1814] rounded-2xl border gold-border p-5"
                >
                  <Quote className="w-5 h-5 text-[#E5A93C]/60 mb-3" />
                  <p className="text-sm text-[#F8F5EE]/90 leading-relaxed">{r.text}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#F8F5EE]">{r.name}</p>
                      <p className="text-[10px] font-mono-accent tracking-[0.2em] uppercase text-[#A89F91]">
                        Verified {r.review_type}
                      </p>
                    </div>
                    <Stars value={r.rating} size="w-3.5 h-3.5" />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          data-testid="reviews-modal-form"
          className="bg-[#171411] border gold-border text-[#F8F5EE] sm:max-w-md"
        >
          <DialogHeader>
            <DialogTitle className="font-serif-display text-xl text-[#F8F5EE]">
              Share your experience
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <input
              data-testid="reviews-modal-name-input"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your name"
              className="w-full rounded-lg bg-[#211d18] border gold-border px-4 py-2.5 text-sm placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55"
            />
            <div data-testid="reviews-modal-stars-rating" className="flex items-center gap-3">
              <span className="text-xs text-[#A89F91]">Your rating</span>
              <Stars
                value={form.rating}
                onChange={(v) => setForm((f) => ({ ...f, rating: v }))}
                size="w-6 h-6"
                testidPrefix="reviews-modal"
              />
            </div>
            <div className="flex gap-2">
              {["dining", "delivery"].map((t) => (
                <button
                  key={t}
                  type="button"
                  data-testid={`reviews-modal-type-${t}`}
                  onClick={() => setForm((f) => ({ ...f, review_type: t }))}
                  className={`flex-1 rounded-full py-2 text-xs font-medium transition-colors ${
                    form.review_type === t
                      ? "bg-[#E5A93C] text-[#0e0c0a] font-bold"
                      : "border gold-border text-[#A89F91]"
                  }`}
                >
                  {t === "dining" ? "Dined in" : "Ordered delivery"}
                </button>
              ))}
            </div>
            <textarea
              data-testid="reviews-modal-text-input"
              value={form.text}
              onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
              placeholder="What did you love? What should we do better?"
              rows={4}
              className="w-full rounded-lg bg-[#211d18] border gold-border px-4 py-2.5 text-sm placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55 resize-none"
            />
            <button
              data-testid="reviews-modal-submit-btn"
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#E5A93C] py-3 text-sm font-bold text-[#0e0c0a] hover:bg-[#FAD074] transition-colors disabled:opacity-60"
            >
              {submitting ? "Posting..." : "Post Review"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};
