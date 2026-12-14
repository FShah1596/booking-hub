import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { CalendarHeart, Loader2, Phone, Clock, CheckCircle2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { CONCERNS, COUNTRY_CODES, CLINIC } from "../data/content";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const MORNING_DAYS = new Set([2, 4, 6]); // Tuesday, Thursday, Saturday
const AFTERNOON_DAYS = new Set([1, 3, 5]); // Monday, Wednesday, Friday

const getAvailableTimes = (date) => {
  if (!date) return [];
  // Parse as a local calendar date to avoid UTC date shifts.
  const day = new Date(`${date}T00:00:00`).getDay();
  if (MORNING_DAYS.has(day)) return ["10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"];
  if (AFTERNOON_DAYS.has(day)) return ["4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"];
  return [];
};
const MODES = ["In-clinic", "Home visit", "Virtual consultation"];

const empty = {
  name: "",
  email: "",
  phone: "",
  service: "",
  preferred_date: "",
  preferred_time: "",
  mode: "In-clinic",
};

const inputCls =
  "w-full rounded-xl bg-[#F5F2EA] border border-transparent px-4 py-3 text-[#2D332A] placeholder:text-[#8B957E]/70 focus:outline-none focus:border-[#A8B39B] focus:ring-2 focus:ring-[#A8B39B]/30 transition-[border-color,box-shadow]";
const selectCls =
  "w-full rounded-xl bg-[#F5F2EA] border border-transparent px-4 py-3 h-auto text-[#2D332A] focus:ring-2 focus:ring-[#A8B39B]/30";

export const Booking = () => {
  const [form, setForm] = useState(empty);
  const [dial, setDial] = useState("+91");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const availableTimes = getAvailableTimes(form.preferred_date);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.service || !form.preferred_date || !form.preferred_time) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/bookings`, { ...form, phone: `${dial} ${form.phone.trim()}` });
      setDone(true);
      toast.success("Appointment request received. Our team will contact you to confirm.");
      setForm(empty);
    } catch (err) {
      toast.error("Something went wrong. Please try again or call us.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-[2rem] bg-[#FDFBF7] border border-[#E2DCD0] shadow-[0_20px_60px_rgba(45,51,42,0.08)] overflow-hidden grid lg:grid-cols-5">
          {/* Left panel */}
          <div className="lg:col-span-2 bg-[#8B957E] p-9 lg:p-11 relative overflow-hidden">
            <div className="absolute inset-0 noise-overlay opacity-50" />
            <div className="relative">
              <span className="text-sm tracking-[0.2em] uppercase text-[#FDFBF7]/70">Booking</span>
              <h2 className="font-serif-display text-4xl text-[#FDFBF7] mt-3 leading-tight">
                Let's plan your recovery
              </h2>
              <p className="mt-4 text-[#FDFBF7]/85 leading-relaxed text-sm">
                Share your details and preferred time. Our team will review your request
                and contact you to confirm your slot.
              </p>

              <div className="mt-10 space-y-5 text-[#FDFBF7]/90 text-sm">
                <div className="flex items-start gap-3">
                  <Phone size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
                  <a href={`tel:${CLINIC.phoneRaw}`}>{CLINIC.phone}</a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
                  <span>{CLINIC.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 p-8 lg:p-11">
            {done ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-10"
                data-testid="booking-success"
              >
                <CheckCircle2 size={56} className="text-[#8B957E] mb-5" strokeWidth={1.5} />
                <h3 className="font-serif-display text-3xl text-[#2D332A]">Request received 🌿</h3>
                <p className="mt-3 text-[#5B6358] max-w-sm">
                  Thank you! Your request has been received. Our team will contact you to
                  finalise your appointment. If you don't receive an email, please call the clinic.
                </p>
                <button
                  data-testid="booking-again-btn"
                  onClick={() => setDone(false)}
                  className="mt-8 rounded-full border border-[#8B957E] text-[#2D332A] px-7 py-3 hover:bg-[#F5F2EA] transition-colors"
                >
                  Book another appointment
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="grid sm:grid-cols-2 gap-5" data-testid="booking-form">
                <div className="flex items-center gap-2 sm:col-span-2 mb-1">
                  <CalendarHeart className="text-[#C68A71]" size={24} strokeWidth={1.5} />
                  <h3 className="font-serif-display text-2xl text-[#2D332A]">Initial Appointment Form</h3>
                </div>

                <div>
                  <label className="text-sm text-[#5B6358] mb-1.5 block">Full name *</label>
                  <input data-testid="booking-name" className={inputCls} value={form.name}
                    onChange={(e) => set("name", e.target.value)} placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm text-[#5B6358] mb-1.5 block">Phone *</label>
                  <div className="flex gap-2">
                    <Select value={dial} onValueChange={setDial}>
                      <SelectTrigger data-testid="booking-country-code" aria-label="Country code"
                        className={`${selectCls} w-[6.5rem] shrink-0`}>
                        <SelectValue>{dial}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {COUNTRY_CODES.map((c) => (
                          <SelectItem key={c.code + c.name} value={c.code}>
                            {c.name} ({c.code})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <input data-testid="booking-phone" type="tel" inputMode="tel"
                      className={`${inputCls} min-w-0`} value={form.phone}
                      onChange={(e) => set("phone", e.target.value.replace(/[^\d\s-]/g, ""))}
                      placeholder="98765 43210" />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm text-[#5B6358] mb-1.5 block">Email *</label>
                  <input data-testid="booking-email" type="email" className={inputCls} value={form.email}
                    onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm text-[#5B6358] mb-1.5 block">Select your concern / service *</label>
                  <Select value={form.service} onValueChange={(v) => set("service", v)}>
                    <SelectTrigger data-testid="booking-service" className={selectCls}>
                      <SelectValue placeholder="Select your concern / service" />
                    </SelectTrigger>
                    <SelectContent>
                      {CONCERNS.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm text-[#5B6358] mb-1.5 block">Preferred date *</label>
                  <input data-testid="booking-date" type="date" min={new Date().toISOString().split("T")[0]}
                    className={inputCls} value={form.preferred_date}
                    onChange={(e) => setForm((f) => ({ ...f, preferred_date: e.target.value, preferred_time: "" }))} />
                </div>
                <div>
                  <label className="text-sm text-[#5B6358] mb-1.5 block">Preferred time *</label>
                  <Select value={form.preferred_time} onValueChange={(v) => set("preferred_time", v)} disabled={!availableTimes.length}>
                    <SelectTrigger data-testid="booking-time" className={selectCls}>
                      <SelectValue placeholder={form.preferred_date ? (availableTimes.length ? "Pick a time" : "No slots available on this day") : "Select a date first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTimes.map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm text-[#5B6358] mb-1.5 block">Mode of consultation</label>
                  <Select value={form.mode} onValueChange={(v) => set("mode", v)}>
                    <SelectTrigger data-testid="booking-mode" className={selectCls}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MODES.map((m) => (
                        <SelectItem key={m} value={m}>{m}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <button
                  type="submit"
                  data-testid="booking-submit"
                  disabled={loading}
                  className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#C68A71] hover:bg-[#b3765d] text-[#FDFBF7] px-8 py-4 transition-[background-color,transform] duration-200 hover:scale-[1.01] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <><Loader2 size={18} className="animate-spin" /> Sending...</>
                  ) : (
                    <>Request Appointment</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
