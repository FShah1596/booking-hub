import { useState } from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "../components/ui/dialog";
import { TESTIMONIALS, CLINIC } from "../data/content";

const initials = (name) =>
  name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

const TestimonialCard = ({ t, index }) => {
  const isLong = t.text.length > 240;
  const preview = isLong ? t.text.slice(0, 235).trimEnd() + "…" : t.text;

  const Avatar = (
    <div className="w-11 h-11 rounded-full bg-[#C68A71] text-[#FDFBF7] flex items-center justify-center font-medium shrink-0">
      {initials(t.name)}
    </div>
  );

  return (
    <motion.div
      data-testid={`testimonial-${index}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="flex flex-col rounded-2xl bg-[#FDFBF7]/[0.04] border border-[#FDFBF7]/10 backdrop-blur-sm p-8"
    >
      <div className="flex items-center justify-between mb-4">
        <Quote className="text-[#B08968]" size={30} strokeWidth={1.5} />
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className="fill-[#B08968] text-[#B08968]" strokeWidth={1.5} />
          ))}
        </div>
      </div>

      <p className="text-[#FDFBF7]/85 leading-relaxed text-[15px] flex-1">{preview}</p>

      {isLong && (
        <Dialog>
          <DialogTrigger asChild>
            <button
              data-testid={`testimonial-readmore-${index}`}
              className="mt-3 text-left text-sm text-[#E8CFC1] hover:text-[#FDFBF7] underline underline-offset-4 decoration-[#B08968] transition-colors w-fit"
            >
              Read full review
            </button>
          </DialogTrigger>
          <DialogContent className="bg-[#FDFBF7] border-[#E2DCD0] max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-serif-display text-2xl text-[#2D332A] flex items-center gap-3 text-left">
                {Avatar}
                <span>
                  {t.name}
                  <span className="block text-xs font-sans text-[#8B957E] tracking-wide mt-0.5">
                    {t.tag}
                  </span>
                </span>
              </DialogTitle>
              <DialogDescription className="sr-only">
                Full patient review from {t.name}
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-[#B08968] text-[#B08968]" strokeWidth={1.5} />
              ))}
            </div>
            <p className="text-[#5B6358] leading-relaxed mt-2 whitespace-pre-line">{t.text}</p>
          </DialogContent>
        </Dialog>
      )}

      <div className="mt-6 flex items-center gap-3 pt-5 border-t border-[#FDFBF7]/10">
        {Avatar}
        <div className="flex-1 min-w-0">
          <span className="font-medium text-[#FDFBF7] block truncate">{t.name}</span>
          <span className="text-xs text-[#E8CFC1]">{t.tag}</span>
        </div>
      </div>
    </motion.div>
  );
};

export const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 lg:py-32 bg-[#2D332A] relative overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 noise-overlay opacity-60 pointer-events-none" />
      <div className="absolute -top-20 right-10 w-72 h-72 rounded-full bg-[#8B957E]/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-sm tracking-[0.2em] uppercase text-[#B08968]">Patient Stories</span>
            <h2 className="font-serif-display text-4xl sm:text-5xl tracking-tight text-[#FDFBF7] mt-3 leading-tight">
              Trusted, in their own words
            </h2>
          </div>
          <a
            href={CLINIC.mapsUrl}
            target="_blank"
            rel="noreferrer"
            data-testid="reviews-google-link"
            className="flex items-center gap-2 text-[#FDFBF7] hover:text-[#E8CFC1] transition-colors"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="fill-[#B08968] text-[#B08968]" strokeWidth={1.5} />
            ))}
            <span className="ml-1 text-sm text-[#E8CFC1]">{CLINIC.rating} on Google</span>
          </a>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
