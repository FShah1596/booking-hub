import { motion } from "framer-motion";
import { Instagram, Heart, ArrowUpRight } from "lucide-react";
import { AWARENESS, IMAGES, CLINIC } from "../data/content";

export const Awareness = () => {
  return (
    <section id="awareness" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-sm tracking-[0.2em] uppercase text-[#C68A71]">Awareness</span>
            <h2 className="font-serif-display text-4xl sm:text-5xl tracking-tight text-[#2D332A] mt-3 leading-tight">
              Learn to listen to your body
            </h2>
            <p className="mt-5 text-[#5B6358] leading-relaxed">
              On Instagram, {CLINIC.doctor} shares simple, honest guidance so you know when
              pain is a signal — and when to seek help early.
            </p>
          </div>
          <a
            href={CLINIC.instagram}
            target="_blank"
            rel="noreferrer"
            data-testid="awareness-follow-btn"
            className="inline-flex items-center gap-2 rounded-full bg-[#2D332A] text-[#FDFBF7] px-6 py-3 hover:bg-[#3d453a] transition-colors duration-200 shrink-0"
          >
            <Instagram size={18} strokeWidth={1.5} /> Follow {CLINIC.instagramHandle}
          </a>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AWARENESS.map((a, i) => (
            <motion.a
              href={CLINIC.instagram}
              target="_blank"
              rel="noreferrer"
              key={i}
              data-testid={`awareness-post-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative rounded-2xl overflow-hidden border border-[#E2DCD0] block"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={IMAGES[a.img]}
                  alt={a.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D332A]/85 via-[#2D332A]/20 to-transparent" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FDFBF7]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight size={18} className="text-[#2D332A]" strokeWidth={1.5} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2 text-[#E8CFC1]">
                    <Heart size={15} className="fill-[#C68A71] text-[#C68A71]" strokeWidth={1.5} />
                    <span className="text-xs">Awareness post</span>
                  </div>
                  <h3 className="font-serif-display text-xl text-[#FDFBF7] leading-snug">{a.title}</h3>
                  <p className="text-sm text-[#FDFBF7]/80 mt-2 leading-relaxed line-clamp-2">{a.snippet}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
