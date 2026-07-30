// Smooth-scrolls to a section by id, offsetting for the fixed navbar height.
export const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const navOffset = 88;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -navOffset, duration: 1.3 });
    return;
  }
  const top = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
  window.scrollTo({ top, behavior: "smooth" });
};

// Anchor click enhancement: smooth-scroll via JS when possible,
// while the native href="#id" remains a reliable fallback.
export const handleNavClick = (e, id) => {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  scrollToSection(id);
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, "", `#${id}`);
  }
};
