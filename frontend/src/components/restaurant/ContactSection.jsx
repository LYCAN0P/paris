import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, Navigation, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { RESTAURANT } from "@/lib/scroll";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputCls =
  "w-full rounded-lg bg-[#211d18] border gold-border px-4 py-2.5 text-sm text-[#F8F5EE] placeholder:text-[#A89F91]/60 focus:outline-none focus:border-[#E5A93C]/55";

export const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim())
      return toast.error("Please fill in your name, phone and message");
    setSending(true);
    try {
      await axios.post(`${API}/enquiries`, form);
      toast.success("Enquiry sent! We'll call you back soon.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Could not send your enquiry");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="relative py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-mono-accent tracking-[0.3em] uppercase text-[#E5A93C] mb-4">
            Find Us
          </p>
          <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8F5EE]">
            Dev Colony, <em className="gold-text not-italic">Rohtak</em>
          </h2>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <div data-testid="contact-address-card" className="bg-[#171411] rounded-2xl border gold-border p-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#E5A93C] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#F8F5EE]">{RESTAURANT.fullName}</p>
                  <p className="mt-1 text-sm text-[#A89F91]">{RESTAURANT.address}</p>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#E5A93C] mt-0.5 shrink-0" />
                <div className="text-sm text-[#A89F91]">
                  <p>Mon – Fri · 11:00 AM – 11:30 PM</p>
                  <p>Sat – Sun · 11:00 AM – 12:00 Midnight</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  data-testid="contact-phone-call-btn"
                  href={RESTAURANT.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E5A93C] px-5 py-2.5 text-sm font-bold text-[#0e0c0a] hover:bg-[#FAD074] transition-colors"
                >
                  <Phone className="w-4 h-4" /> {RESTAURANT.phone}
                </a>
                <a
                  data-testid="contact-whatsapp-btn"
                  href={RESTAURANT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-[#0e0c0a] hover:bg-[#4ade80] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us
                </a>
                <a
                  data-testid="contact-directions-btn"
                  href={RESTAURANT.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5A93C]/50 px-5 py-2.5 text-sm font-medium text-[#FAD074] hover:bg-[#E5A93C]/10 transition-colors"
                >
                  <Navigation className="w-4 h-4" /> Get Directions
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border gold-border">
              <iframe
                title="The Paris Restaurant location map"
                src="https://www.google.com/maps?q=Dev+Colony,+Rohtak,+Haryana&output=embed"
                className="w-full h-64 grayscale-[0.4] contrast-[1.05]"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#1c1814] rounded-2xl border gold-border p-6 sm:p-8 space-y-4 self-start"
          >
            <h3 className="font-serif-display text-xl font-semibold text-[#F8F5EE]">
              Catering &amp; party enquiries
            </h3>
            <p className="text-sm text-[#A89F91]">
              Planning a celebration, kitty party or corporate lunch? Tell us and we'll call you back.
            </p>
            <input
              data-testid="contact-enquiry-name-input"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your name"
              className={inputCls}
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                data-testid="contact-enquiry-phone-input"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="Phone number"
                className={inputCls}
              />
              <input
                data-testid="contact-enquiry-email-input"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="Email (optional)"
                className={inputCls}
              />
            </div>
            <textarea
              data-testid="contact-enquiry-message-input"
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Tell us about your event — date, guests, cuisines..."
              rows={5}
              className={`${inputCls} resize-none`}
            />
            <button
              data-testid="contact-enquiry-submit-btn"
              type="submit"
              disabled={sending}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E5A93C] py-3.5 text-sm font-bold text-[#0e0c0a] hover:bg-[#FAD074] transition-colors disabled:opacity-60"
            >
              <Send className="w-4 h-4" /> {sending ? "Sending..." : "Send Enquiry"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
