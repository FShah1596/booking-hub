import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { CLINIC } from "../data/content";
import { handleNavClick } from "../lib/scroll";

const links = [
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Trust", id: "certificates" },
  { label: "Reviews", id: "reviews" },
  { label: "Learn", id: "awareness" },
  { label: "Contact", id: "contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "bg-[#FDFBF7]/85 backdrop-blur-xl border-b border-[#E2DCD0]/60 shadow-[0_4px_24px_rgba(45,51,42,0.05)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <a
          data-testid="nav-logo"
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex flex-col items-start leading-tight"
        >
          <span className="font-serif-display text-2xl text-[#2D332A]">{CLINIC.brand}</span>
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#8B957E]">
            {CLINIC.doctor}
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.id}
              data-testid={`nav-${l.id}`}
              href={`#${l.id}`}
              onClick={(e) => handleNavClick(e, l.id)}
              className="text-sm text-[#5B6358] hover:text-[#C68A71] transition-colors duration-200 relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C68A71] group-hover:w-full transition-[width] duration-300" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            data-testid="nav-book-btn"
            href="#booking"
            onClick={(e) => handleNavClick(e, "booking")}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C68A71] hover:bg-[#b3765d] text-[#FDFBF7] text-sm px-6 py-3 transition-[background-color,transform] duration-200 hover:scale-[1.03]"
          >
            Book Appointment
          </a>
          <button
            data-testid="mobile-menu-toggle"
            className="lg:hidden text-[#2D332A]"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-[#FDFBF7] border-t border-[#E2DCD0]"
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.id}
                  data-testid={`mobile-nav-${l.id}`}
                  href={`#${l.id}`}
                  onClick={(e) => { handleNavClick(e, l.id); setOpen(false); }}
                  className="text-left text-[#5B6358] py-1"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`tel:${CLINIC.phoneRaw}`}
                className="flex items-center gap-2 text-[#8B957E] text-sm mt-2"
              >
                <Phone size={16} /> {CLINIC.phone}
              </a>
              <a
                data-testid="mobile-book-btn"
                href="#booking"
                onClick={(e) => { handleNavClick(e, "booking"); setOpen(false); }}
                className="rounded-full bg-[#C68A71] text-[#FDFBF7] px-6 py-3 mt-2 text-center"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
