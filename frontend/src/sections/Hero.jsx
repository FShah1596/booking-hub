import { motion } from "framer-motion";
import { Star, MapPin, ArrowRight, Instagram } from "lucide-react";
import { CLINIC, IMAGES } from "../data/content";
import { handleNavClick } from "../lib/scroll";

export const Hero = () => {
  return (
    <section id="home" className="relative pt-28 lg:pt-32 pb-16 overflow-hidden">
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E8CFC1]/40 blur-3xl pointer-events-none" />
      <div className="absolute top-40 -left-24 w-80 h-80 rounded-full bg-[#A8B39B]/30 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F2EA] border border-[#E2DCD0] px-4 py-2 mb-7">
            <Star size={15} className="text-[#B08968] fill-[#B08968]" strokeWidth={1.5} />
            <span className="text-sm text-[#5B6358]">
              Rated {CLINIC.rating} · UK-trained · Trusted in Ghatkopar
            </span>
          </div>

          <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#2D332A] text-balance">
            Gentle, expert physiotherapy that puts{" "}
            <span className="text-[#C68A71] italic">you</span> first.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#5B6358] leading-relaxed max-w-xl">
            I'm {CLINIC.doctor} — a former NHS London physiotherapist with an MSc in Advanced
            Physiotherapy (UK) and certified in Clinical Pilates. From nagging back pain to
            post-surgery recovery, I create calm, personalised care plans — never rushed,
            never over-treated.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              data-testid="hero-book-btn"
              href="#booking"
              onClick={(e) => handleNavClick(e, "booking")}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#C68A71] hover:bg-[#b3765d] text-[#FDFBF7] px-8 py-4 transition-[background-color,transform] duration-200 hover:scale-[1.03]"
            >
              Book Your Appointment
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
            </a>
            <a
              data-testid="hero-services-btn"
              href="#services"
              onClick={(e) => handleNavClick(e, "services")}
              className="inline-flex items-center justify-center rounded-full bg-transparent border border-[#8B957E] text-[#2D332A] px-8 py-4 hover:bg-[#F5F2EA] transition-colors duration-200"
            >
              Explore Treatments
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-[#5B6358]">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-[#8B957E]" strokeWidth={1.5} /> Ghatkopar West, Mumbai
            </span>
            <a
              href={CLINIC.instagram}
              target="_blank"
              rel="noreferrer"
              data-testid="hero-instagram-link"
              className="inline-flex items-center gap-2 hover:text-[#C68A71] transition-colors"
            >
              <Instagram size={16} strokeWidth={1.5} /> {CLINIC.instagramHandle}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(45,51,42,0.12)]">
            <img
              src={IMAGES.hero}
              alt="Calm physiotherapy clinic"
              className="w-full h-[420px] lg:h-[540px] object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-6 -left-4 sm:left-6 bg-[#FDFBF7] rounded-2xl p-5 shadow-[0_12px_40px_rgba(45,51,42,0.1)] border border-[#E2DCD0] max-w-[230px]"
          >
            <p className="font-serif-display text-3xl text-[#8B957E]">{CLINIC.experience} yrs</p>
            <p className="text-sm text-[#5B6358] mt-1">
              of UK & India clinical experience, helping patients move pain-free.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
