import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Minus, Plus, CalendarCheck, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { RESTAURANT } from "@/lib/scroll";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const TIME_SLOTS = ["Lunch · 12–3 PM", "High Tea · 4–6 PM", "Dinner · 7–10 PM", "Candlelight · 9–11:30 PM"];
const SEATING = ["Family Dining Room", "Cafe Lounge", "Cozy Corner"];
const OCCASIONS = ["Birthday", "Anniversary", "Family Get-Together", "Business Lunch"];

const inputCls =
  "w-full rounded-lg bg-[#211d18] border gold-border px-4 py-2.5 text-sm text-[#F8F5EE] placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55";

const Chip = ({ active, onClick, children, testid }) => (
  <button
    type="button"
    data-testid={testid}
    onClick={onClick}
    className={`rounded-full px-4 py-2 text-xs font-medium transition-colors duration-300 ${
      active
        ? "bg-[#E5A93C] text-[#0e0c0a] font-bold"
        : "border gold-border text-[#A89F91] hover:text-[#FAD074] hover:border-[#E5A93C]/55"
    }`}
  >
    {children}
  </button>
);

export const ReservationSection = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time_slot: "",
    guests: 2,
    seating: "Family Dining Room",
    occasion: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return toast.error("Please add your name and phone");
    if (!form.date) return toast.error("Please pick a date");
    if (!form.time_slot) return toast.error("Please choose a time slot");
    setSubmitting(true);
    try {
      const { data } = await axios.post(`${API}/reservations`, form);
      setConfirmation(data);
      toast.success("Table reserved!");
    } catch {
      toast.error("Could not complete the reservation");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappReminder = () => {
    if (!confirmation) return;
    const text = encodeURIComponent(
      `Hello The Paris! Reminder for my table booking\nBooking ID: ${confirmation.id.slice(0, 8)}\nDate: ${confirmation.date}\nSlot: ${confirmation.time_slot}\nGuests: ${confirmation.guests}\nName: ${confirmation.name}`
    );
    window.open(`${RESTAURANT.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <section id="reserve" data-testid="reservation-section" className="relative py-24 sm:py-32 bg-[#171411]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 grid lg:grid-cols-5 gap-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-2"
        >
          <p className="text-xs font-mono-accent tracking-[0.3em] uppercase text-[#E5A93C] mb-4">
            Reservations
          </p>
          <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8F5EE]">
            Your table is <em className="gold-text not-italic">already waiting</em>
          </h2>
          <p className="mt-5 text-base text-[#A89F91] leading-relaxed">
            Birthdays, anniversaries, long-overdue family dinners — tell us the occasion and
            we'll set the mood. Instant confirmation, no waiting on hold.
          </p>
          <div className="mt-8 rounded-2xl overflow-hidden border gold-border">
            <img
              src="https://images.pexels.com/photos/37731514/pexels-photo-37731514.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Warm bistro entrance at night"
              loading="lazy"
              className="w-full h-56 object-cover"
            />
          </div>
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-3 bg-[#1c1814] rounded-2xl border gold-border p-6 sm:p-8 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              data-testid="reservation-name-input"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Your name"
              className={inputCls}
            />
            <input
              data-testid="reservation-phone-input"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="Phone number"
              className={inputCls}
            />
          </div>

          <div>
            <label className="block text-xs font-mono-accent tracking-[0.2em] uppercase text-[#A89F91] mb-2">
              Date
            </label>
            <input
              data-testid="reservation-date-picker"
              type="date"
              value={form.date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => set("date", e.target.value)}
              className={inputCls}
            />
          </div>

          <div>
            <label className="block text-xs font-mono-accent tracking-[0.2em] uppercase text-[#A89F91] mb-2">
              Time slot
            </label>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map((t) => (
                <Chip
                  key={t}
                  testid={`reservation-time-slot-btn-${t.split(" ")[0].toLowerCase()}`}
                  active={form.time_slot === t}
                  onClick={() => set("time_slot", t)}
                >
                  {t}
                </Chip>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-mono-accent tracking-[0.2em] uppercase text-[#A89F91] mb-2">
                Guests
              </label>
              <div
                data-testid="reservation-guests-stepper"
                className="inline-flex items-center gap-4 rounded-full border gold-border px-3 py-2"
              >
                <button
                  type="button"
                  data-testid="reservation-guests-minus-btn"
                  onClick={() => set("guests", Math.max(1, form.guests - 1))}
                  className="p-1 text-[#FAD074] hover:scale-110 transition-transform"
                  aria-label="Fewer guests"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span data-testid="reservation-guests-count" className="text-base font-bold w-8 text-center">
                  {form.guests}
                </span>
                <button
                  type="button"
                  data-testid="reservation-guests-plus-btn"
                  onClick={() => set("guests", Math.min(20, form.guests + 1))}
                  className="p-1 text-[#FAD074] hover:scale-110 transition-transform"
                  aria-label="More guests"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-mono-accent tracking-[0.2em] uppercase text-[#A89F91] mb-2">
                Seating
              </label>
              <div data-testid="reservation-seating-select" className="flex flex-wrap gap-2">
                {SEATING.map((s) => (
                  <Chip
                    key={s}
                    testid={`reservation-seating-${s.split(" ")[0].toLowerCase()}`}
                    active={form.seating === s}
                    onClick={() => set("seating", s)}
                  >
                    {s}
                  </Chip>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono-accent tracking-[0.2em] uppercase text-[#A89F91] mb-2">
              Occasion (optional)
            </label>
            <div data-testid="reservation-occasion-select" className="flex flex-wrap gap-2">
              {OCCASIONS.map((o) => (
                <Chip
                  key={o}
                  testid={`reservation-occasion-${o.split(" ")[0].toLowerCase()}`}
                  active={form.occasion === o}
                  onClick={() => set("occasion", form.occasion === o ? "" : o)}
                >
                  {o}
                </Chip>
              ))}
            </div>
          </div>

          <input
            data-testid="reservation-special-requests-input"
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            placeholder="Special requests — cake, decorations, wheelchair access..."
            className={inputCls}
          />

          <button
            data-testid="reservation-submit-btn"
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#E5A93C] py-3.5 text-sm font-bold text-[#0e0c0a] hover:bg-[#FAD074] transition-colors disabled:opacity-60"
          >
            {submitting ? "Reserving..." : "Reserve My Table"}
          </button>
        </motion.form>
      </div>

      <Dialog open={!!confirmation} onOpenChange={(v) => !v && setConfirmation(null)}>
        <DialogContent
          data-testid="reservation-confirmation-modal"
          className="bg-[#171411] border gold-border text-[#F8F5EE] sm:max-w-md"
        >
          {confirmation && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif-display text-xl flex items-center gap-2 text-[#F8F5EE]">
                  <CalendarCheck className="w-5 h-5 text-[#22C55E]" /> Table Reserved
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-2 text-sm text-[#A89F91]">
                <p>
                  Booking{" "}
                  <span className="font-mono-accent text-[#FAD074]">
                    #{confirmation.id.slice(0, 8)}
                  </span>
                </p>
                <p>
                  {confirmation.date} · {confirmation.time_slot}
                </p>
                <p>
                  {confirmation.guests} guests · {confirmation.seating}
                  {confirmation.occasion ? ` · ${confirmation.occasion}` : ""}
                </p>
                <p>We'll hold your table for 15 minutes past the slot.</p>
                <button
                  data-testid="reservation-whatsapp-reminder-btn"
                  onClick={whatsappReminder}
                  className="w-full mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#22C55E] py-3 text-sm font-bold text-[#0e0c0a] hover:bg-[#4ade80] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Get WhatsApp Reminder
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
