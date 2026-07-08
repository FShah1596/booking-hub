import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS, CLINIC } from "../data/content";

export const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 lg:py-32 bg-[#2D332A] relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay opacity-60 pointer-events-none" />
      <div className="absolute -top-20 right-10 w-72 h-72 rounded-full bg-[#8B957E]/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-sm tracking-[0.2em] uppercase text-[#E8CFC1]">Patient Stories</span>
            <h2 className="font-serif-display text-4xl sm:text-5xl tracking-tight text-[#FDFBF7] mt-3 leading-tight">
              Trusted, in their own words
            </h2>
          </div>
          <div className="flex items-center gap-2 text-[#FDFBF7]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="fill-[#C68A71] text-[#C68A71]" strokeWidth={1.5} />
            ))}
            <span className="ml-2 text-sm text-[#E8CFC1]">{CLINIC.rating} on Google</span>
          </div>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              data-testid={`testimonial-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.12 }}
              className="rounded-2xl bg-[#FDFBF7]/[0.04] border border-[#FDFBF7]/10 backdrop-blur-sm p-8"
            >
              <Quote className="text-[#C68A71] mb-4" size={30} strokeWidth={1.5} />
              <p className="text-[#FDFBF7]/90 leading-relaxed font-serif-display text-xl">"{t.text}"</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-medium text-[#FDFBF7]">{t.name}</span>
                <span className="text-xs text-[#E8CFC1] bg-[#8B957E]/25 px-3 py-1 rounded-full">{t.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
