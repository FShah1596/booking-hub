import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { FAQS } from "../data/content";

export const Faq = () => {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#F5F2EA]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="text-center lg:text-left">
          <span className="text-sm tracking-[0.2em] uppercase text-[#C68A71]">Good to know</span>
          <h2 className="font-serif-display text-4xl sm:text-5xl tracking-tight text-[#2D332A] mt-3 leading-tight">
            Questions, answered honestly
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                data-testid={`faq-${i}`}
                className="rounded-2xl bg-[#FDFBF7] border border-[#E2DCD0] px-6"
              >
                <AccordionTrigger className="text-left font-medium text-[#2D332A] hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#5B6358] leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
