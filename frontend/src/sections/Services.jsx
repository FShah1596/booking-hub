import { motion } from "framer-motion";
import { HandHeart, Activity, Bone, Dumbbell, Brain, Video, Flower2, Syringe, Ribbon, Wind, PersonStanding, HeartPulse } from "lucide-react";
import { SERVICES } from "../data/content";

const icons = { HandHeart, Activity, Bone, Dumbbell, Brain, Video, Flower2, Syringe, Ribbon, Wind, PersonStanding, HeartPulse };

export const Services = () => {
  return (
    <section id="services" className="py-24 lg:py-32 bg-[#F5F2EA] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-sm tracking-[0.2em] uppercase text-[#C68A71]">Our Specialities</span>
          <h2 className="font-serif-display text-4xl sm:text-5xl tracking-tight text-[#2D332A] mt-3 leading-tight">
            World-class care, close to home
          </h2>
          <p className="mt-5 text-[#5B6358] leading-relaxed">
            From clinical Pilates to advanced manual therapy, every treatment draws on
            UK-trained expertise and begins with a thorough assessment to find the real
            cause — not just the symptom.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <motion.div
                key={s.title}
                data-testid={`service-card-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group rounded-2xl bg-[#FDFBF7] border border-[#E2DCD0] p-8 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(45,51,42,0.08)] transition-[transform,box-shadow] duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#E8CFC1]/50 flex items-center justify-center mb-6 group-hover:bg-[#E8CFC1] transition-colors duration-300">
                  <Icon className="text-[#C68A71]" size={26} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif-display text-2xl text-[#2D332A]">{s.title}</h3>
                <p className="mt-3 text-[#5B6358] leading-relaxed text-sm">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
