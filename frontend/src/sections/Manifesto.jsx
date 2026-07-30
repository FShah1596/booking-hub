import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const CHAPTERS = [
  {
    no: "01",
    title: "Listen",
    text: "Every recovery begins with truly hearing your story — your pain, your routine, your goals. No stopwatch, no assumptions.",
  },
  {
    no: "02",
    title: "Assess",
    text: "UK-trained clinical reasoning to find the real cause, not just the symptom, so treatment is precise from day one.",
  },
  {
    no: "03",
    title: "Restore",
    text: "Hands-on manual therapy and clinical Pilates to rebuild strength, control and confident, pain-free movement.",
  },
  {
    no: "04",
    title: "Sustain",
    text: "Simple habits and honest guidance, so the results last long after your final session — never over-treated.",
  },
];

const ChapterRow = ({ ch, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start py-10 md:py-14 border-t border-[#FDFBF7]/15"
  >
    <div className="md:col-span-3">
      <span className="font-serif-display text-6xl sm:text-7xl text-[#B08968] leading-none">
        {ch.no}
      </span>
    </div>
    <div className="md:col-span-4">
      <h3 className="font-serif-display text-4xl sm:text-5xl text-[#FDFBF7] tracking-tight group-hover:translate-x-2 transition-transform duration-500">
        {ch.title}
      </h3>
    </div>
    <div className="md:col-span-5">
      <p className="text-[#FDFBF7]/70 leading-relaxed text-lg max-w-md">{ch.text}</p>
    </div>
  </motion.div>
);

export const Manifesto = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      id="approach"
      className="relative bg-[#2D332A] overflow-hidden py-24 lg:py-36 scroll-mt-24"
    >
      <div className="absolute inset-0 noise-overlay opacity-50 pointer-events-none" />
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute -right-32 top-1/4 w-[32rem] h-[32rem] rounded-full bg-[#8B957E]/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <span className="text-sm tracking-[0.25em] uppercase text-[#B08968]">The Method</span>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl text-[#FDFBF7] mt-4 leading-[1.05] tracking-tight">
            A quiet, deliberate path back to moving well
          </h2>
        </motion.div>

        <div className="border-b border-[#FDFBF7]/15">
          {CHAPTERS.map((ch, i) => (
            <ChapterRow key={ch.no} ch={ch} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
