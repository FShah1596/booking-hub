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
            <img src={IMAGES.portrait} alt={CLINIC.doctor} className="w-full h-[480px] object-cover" />
          </div>
          <div className="absolute -top-5 -right-3 sm:right-6 bg-[#8B957E] text-[#FDFBF7] rounded-2xl px-6 py-4 shadow-lg">
            <p className="font-serif-display text-xl">{CLINIC.doctor}</p>
            <p className="text-xs tracking-wide opacity-90">{CLINIC.credential}</p>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <span className="text-sm tracking-[0.2em] uppercase text-[#C68A71]">About</span>
          <h2 className="font-serif-display text-4xl sm:text-5xl tracking-tight text-[#2D332A] mt-3 leading-tight">
            Healing built on trust, not haste
          </h2>
          <p className="mt-6 text-[#5B6358] leading-relaxed">
            My journey took me from Mumbai to the United Kingdom, where I earned an MSc in
            Advanced Physiotherapy, became an HCPC-licensed physiotherapist, and treated
            patients within the NHS in London. Over the past five years I've seen how often
            recovery stalls simply because someone wasn't listened to.
          </p>
          <p className="mt-4 text-[#5B6358] leading-relaxed">
            That's why my practice is different — unhurried assessments, honest advice, and
            treatment plans shaped entirely around your life and goals. As a certified Clinical
            Pilates instructor (APPI, UK), I don't just relieve pain; I help you move well for
            years to come — at the clinic in Ghatkopar, at home, or virtually.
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
