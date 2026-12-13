import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, MapPin, ArrowRight, Instagram } from "lucide-react";
import { CLINIC, IMAGES, STATS } from "../data/content";
import { handleNavClick } from "../lib/scroll";

const HEAD_LINES = ["Expert physiotherapy", "and Mat Pilates", "that puts you first."];

const ease = [0.22, 1, 0.36, 1];

const lineWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const lineItem = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease } },
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative pt-28 lg:pt-36 pb-20 overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E8CFC1]/40 blur-3xl pointer-events-none" />
      <div className="absolute top-40 -left-24 w-80 h-80 rounded-full bg-[#A8B39B]/30 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#F5F2EA] border border-[#E2DCD0] px-4 py-2 mb-8"
          >
            <Star size={15} className="text-[#B08968] fill-[#B08968]" strokeWidth={1.5} />
            <span className="text-sm text-[#5B6358]">
              Rated {CLINIC.rating} · UK-trained
            </span>
          </motion.div>

          <motion.h1
            variants={lineWrap}
            initial="hidden"
            animate="show"
            className="font-serif-display text-4xl sm:text-5xl lg:text-[4.2rem] leading-[1.12] tracking-tight text-[#2D332A]"
          >
            {HEAD_LINES.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.12em]">
                <motion.span variants={lineItem} className="block">
                  {line.includes("you") ? (
                    <>
                      that puts <span className="text-[#C68A71] italic">you</span> first.
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
            className="mt-7 text-base sm:text-lg text-[#5B6358] leading-relaxed max-w-xl"
          >
            {CLINIC.doctor} is a former NHS London physiotherapist with an MSc in Advanced
            Physiotherapy (UK) and is certified in Clinical Pilates by the Australian
            Physiotherapy and Pilates Institute (APPI). From persistent back pain to
            post-surgery recovery, from weakness to becoming stronger, she creates
            personalised care plans around your needs and goals — never rushed, never
            over-treated.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease }}
            className="mt-9 flex flex-col sm:flex-row gap-4"
          >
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0, ease }}
            data-testid="hero-stats"
            className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5"
          >
            {STATS.map((st) => (
              <div key={st.label} className="border-t border-[#E2DCD0] pt-4">
                <p className="font-serif-display text-3xl text-[#8B957E]">
                  {st.value} <span className="text-xl">{st.unit}</span>
                </p>
                <p className="text-sm text-[#5B6358] mt-1 leading-snug">{st.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 flex items-center gap-6 text-sm text-[#5B6358]"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-[#8B957E]" strokeWidth={1.5} /> Mumbai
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
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease }}
          className="relative"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-[0_28px_70px_rgba(45,51,42,0.16)] h-[420px] lg:h-[520px]">
            <motion.img
              style={{ y: imgY, scale: imgScale }}
              src={IMAGES.hero}
              alt="Calm physiotherapy clinic"
              className="w-full h-[124%] object-cover will-change-transform"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-[#2D332A]/5 rounded-[2rem]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
