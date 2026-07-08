import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import { CERTIFICATES, IMAGES } from "../data/content";

export const Certificates = () => {
  return (
    <section id="certificates" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="text-sm tracking-[0.2em] uppercase text-[#C68A71]">Qualifications</span>
          <h2 className="font-serif-display text-4xl sm:text-5xl tracking-tight text-[#2D332A] mt-3 leading-tight">
            Credentials you can lean on
          </h2>
          <p className="mt-5 text-[#5B6358] leading-relaxed">
            Continuous learning keeps care safe and effective. Here are a few of the
            certifications behind every treatment plan.
          </p>

          <div className="mt-10 space-y-4">
            {CERTIFICATES.map((c, i) => (
              <motion.div
                key={c.title}
                data-testid={`certificate-${i}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-4 rounded-2xl bg-[#F5F2EA] border border-[#E2DCD0] p-5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#8B957E]/15 flex items-center justify-center shrink-0">
                  <BadgeCheck className="text-[#8B957E]" size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-medium text-[#2D332A]">{c.title}</h3>
                  <p className="text-sm text-[#5B6358]">{c.org}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="rounded-[2rem] overflow-hidden shadow-[0_16px_50px_rgba(45,51,42,0.1)]">
            <img src={IMAGES.certificate} alt="Certificates" className="w-full h-[460px] object-cover" />
          </div>
          <div className="absolute -bottom-5 left-6 bg-[#C68A71] text-[#FDFBF7] rounded-2xl px-6 py-4 shadow-lg flex items-center gap-3">
            <Award size={26} strokeWidth={1.5} />
            <div>
              <p className="font-serif-display text-xl leading-none">Certified &</p>
              <p className="text-sm opacity-90">Registered Physiotherapist</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
