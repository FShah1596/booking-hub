import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Instagram, Star } from "lucide-react";
import { CLINIC } from "../data/content";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#F5F2EA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <div>
            <span className="text-sm tracking-[0.2em] uppercase text-[#C68A71]">Visit</span>
            <h2 className="font-serif-display text-4xl sm:text-5xl tracking-tight text-[#2D332A] mt-3 leading-tight">
              Come say hello in Ghatkopar
            </h2>
            <p className="mt-5 text-[#5B6358] leading-relaxed max-w-lg">
              Warm, easy to reach, and always welcoming. Drop by, call, or follow along
              for everyday tips on staying pain-free.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { icon: MapPin, label: "Clinic address", value: CLINIC.address, href: CLINIC.mapsUrl },
                { icon: Phone, label: "Call / WhatsApp", value: CLINIC.phone, href: `tel:${CLINIC.phoneRaw}` },
                { icon: Clock, label: "Hours", value: CLINIC.hours },
                { icon: Instagram, label: "Instagram", value: CLINIC.instagramHandle, href: CLINIC.instagram },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-4 rounded-2xl bg-[#FDFBF7] border border-[#E2DCD0] p-5"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E8CFC1]/50 flex items-center justify-center shrink-0">
                    <item.icon className="text-[#C68A71]" size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[#8B957E]">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noreferrer"
                        data-testid={`contact-${i}`}
                        className="text-[#2D332A] hover:text-[#C68A71] transition-colors leading-relaxed">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[#2D332A] leading-relaxed">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FDFBF7] border border-[#E2DCD0] px-5 py-3">
              <Star size={16} className="fill-[#C68A71] text-[#C68A71]" strokeWidth={1.5} />
              <span className="text-sm text-[#5B6358]">{CLINIC.rating} rating on Google Maps</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] overflow-hidden border border-[#E2DCD0] min-h-[420px] shadow-[0_16px_50px_rgba(45,51,42,0.08)]"
          >
            <iframe
              title="Clinic location"
              data-testid="contact-map"
              src="https://www.google.com/maps?q=Dr+Kavya+Parekh+PT+Ghatkopar+West+Mumbai&output=embed"
              className="w-full h-full min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
