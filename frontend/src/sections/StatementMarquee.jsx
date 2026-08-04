import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const WORDS = ["Move well", "Heal gently", "Live fully", "UK-trained care"];

export const StatementMarquee = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-16%"]);

  const line = [...WORDS, ...WORDS, ...WORDS];

  return (
    <section ref={ref} className="relative bg-[#FDFBF7] py-16 lg:py-24 overflow-hidden">
      <motion.div style={{ x }} className="whitespace-nowrap will-change-transform">
        <div className="inline-flex items-center gap-10">
          {line.map((w, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span className="font-serif-display text-6xl sm:text-7xl lg:text-8xl tracking-tight text-[#2D332A]">
                {w}
              </span>
              <span className="text-[#C68A71] text-5xl lg:text-7xl leading-none">&mdash;</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
