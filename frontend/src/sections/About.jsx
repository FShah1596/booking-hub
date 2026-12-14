import { motion } from "framer-motion";
import { Heart, ShieldCheck, MessageCircleHeart } from "lucide-react";
import { CLINIC, IMAGES } from "../data/content";

const values = [
  { icon: MessageCircleHeart, title: "Truly listened to", desc: "Every plan starts with your story, not a stopwatch." },
  { icon: ShieldCheck, title: "Never over-treated", desc: "Only the sessions you genuinely need — no more." },
  { icon: Heart, title: "Cared for like family", desc: "A warm, judgment-free space to heal at your pace." },
];

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

export const About = () => {
  return (
    <section id="about" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative order-2 lg:order-1"
        >
          <div className="rounded-[2rem] overflow-hidden shadow-[0_16px_50px_rgba(45,51,42,0.1)]">
            <img src={IMAGES.portrait} alt={CLINIC.doctor} className="block w-full h-auto max-h-[640px] object-contain object-center bg-[#F5F2EA]" />
          </div>
          <div className="absolute -top-5 -right-3 sm:right-6 bg-[#8B957E] text-[#FDFBF7] rounded-2xl px-6 py-4 shadow-lg">
            <p className="font-serif-display text-xl">{CLINIC.doctor}</p>
            <p className="text-xs tracking-wide opacity-90">{CLINIC.credential}</p>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <span className="text-sm tracking-[0.2em] uppercase text-[#C68A71]">About</span>
          <h2 className="font-serif-display text-4xl sm:text-5xl tracking-tight text-[#2D332A] mt-3 leading-tight">
            Healing built on trust
            <span className="block text-[#8B957E]">Physiotherapy built around you</span>
          </h2>
          <p className="mt-6 text-[#5B6358] leading-relaxed">
            Dr. Kavya Parekh’s journey took her from Mumbai to the United
            Kingdom, where she earned an MSc in Advanced Physiotherapy, became a
            HCPC-registered physiotherapist, and worked with NHS patients as well as in
            private practice across London.
          </p>
          <p className="mt-4 text-[#5B6358] leading-relaxed">
            Over the years, she has seen how often recovery can stall when people feel
            rushed, unheard, or given a treatment plan that doesn’t fit their life.
          </p>
          <p className="mt-4 text-[#5B6358] leading-relaxed">
            That’s why her approach is different — thorough assessments, clear clinical
            reasoning, honest advice, and treatment plans shaped around your goals.
          </p>
          <p className="mt-4 text-[#5B6358] leading-relaxed">
            As a Clinical Pilates instructor certified by the Australian Physiotherapy and
            Pilates Institute (APPI), UK, she combines physiotherapy, movement, Pilates and
            strength-based rehabilitation to help people not only manage pain, but build
            confidence in their bodies and move well for the long term.
          </p>
          <p className="mt-4 text-[#5B6358] leading-relaxed">
            Care is available in clinic in Mumbai, through home visits by Dr. Kavya or her
            team, and virtually for clients in India and internationally.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                custom={i}
                variants={fade}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="rounded-2xl bg-[#F5F2EA] border border-[#E2DCD0] p-5"
              >
                <v.icon className="text-[#C68A71] mb-3" size={26} strokeWidth={1.5} />
                <h3 className="font-medium text-[#2D332A]">{v.title}</h3>
                <p className="text-sm text-[#5B6358] mt-1 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
