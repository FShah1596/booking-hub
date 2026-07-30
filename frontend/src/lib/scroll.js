// Smooth-scrolls to a section by id, offsetting for the fixed navbar height.
export const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const navOffset = 88;
  const top = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
  window.scrollTo({ top, behavior: "smooth" });
};
