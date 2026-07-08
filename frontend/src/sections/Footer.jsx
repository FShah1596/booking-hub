import { Instagram, Phone, MapPin, Heart } from "lucide-react";
import { CLINIC } from "../data/content";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export const Footer = () => {
  return (
    <footer className="bg-[#2D332A] text-[#FDFBF7] relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay opacity-50 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <p className="font-serif-display text-3xl">{CLINIC.brand}</p>
            <p className="text-sm text-[#E8CFC1] mt-1">{CLINIC.doctor} · {CLINIC.credential}</p>
            <p className="mt-5 text-[#FDFBF7]/70 text-sm leading-relaxed max-w-xs">
              {CLINIC.tagline} Compassionate physiotherapy in the heart of Ghatkopar West, Mumbai.
            </p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#FDFBF7]/60 mb-4">Explore</p>
            <div className="flex flex-col gap-2.5 text-sm">
              {["about", "services", "reviews", "awareness", "booking"].map((id) => (
                <button key={id} onClick={() => scrollTo(id)}
                  data-testid={`footer-${id}`}
                  className="text-left text-[#FDFBF7]/80 hover:text-[#E8CFC1] transition-colors capitalize w-fit">
                  {id === "booking" ? "Book appointment" : id}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#FDFBF7]/60 mb-4">Reach us</p>
            <div className="flex flex-col gap-3 text-sm text-[#FDFBF7]/80">
              <a href={`tel:${CLINIC.phoneRaw}`} className="flex items-center gap-2 hover:text-[#E8CFC1] transition-colors">
                <Phone size={16} strokeWidth={1.5} /> {CLINIC.phone}
              </a>
              <a href={CLINIC.mapsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-2 hover:text-[#E8CFC1] transition-colors">
                <MapPin size={16} strokeWidth={1.5} className="mt-0.5" /> Ghatkopar West, Mumbai
              </a>
              <a href={CLINIC.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#E8CFC1] transition-colors">
                <Instagram size={16} strokeWidth={1.5} /> {CLINIC.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#FDFBF7]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#FDFBF7]/60">
          <p>© {new Date().getFullYear()} {CLINIC.brand}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart size={14} className="fill-[#C68A71] text-[#C68A71]" /> for better healing
          </p>
        </div>
      </div>
    </footer>
  );
};
