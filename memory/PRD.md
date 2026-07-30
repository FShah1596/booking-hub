# Coreacle Physio — Product Requirements

## Original Problem Statement
Website for physiotherapist Dr Kavya Parekh ("Coreacle Physio", Ghatkopar West, Mumbai). Patients learn about her work (trust, UK credentials, certificates, Instagram awareness) and book appointments via a built-in form; patient + doctor receive emails. Design: calm, clean, warm, and premium/luxurious with award-worthy motion.

## User Personas
- Prospective patient with pain/injury seeking a trustworthy, UK-trained physiotherapist.
- Returning patient wanting quick booking + contact.
- Doctor (Dr Kavya) receiving booking notifications by email at kavyaparekh97@gmail.com.

## Core Requirements (static)
- Content-rich single-page site: Hero, Credentials bar, About, Manifesto (method), Statement marquee, Services/Specialities, Certificates, Testimonials, Awareness, FAQ, Booking, Contact + map, Footer.
- Built-in booking form; email confirmations to patient + doctor via Gmail SMTP.
- Premium calm/warm aesthetic (bone/sage/terracotta + gold accent; Cormorant Garamond + Manrope) with Lenis smooth scroll and framer-motion.

## Architecture / Implemented (dates)
- 2026-07-08: MVP — FastAPI (bookings/contact) + MongoDB + React single-page site. Content from Google Maps.
- Later: Real UK credentials (NHS London, MSc UK, HCPC, APPI Pilates, BPTH-MUHS, MOTPT/CKTP/CDNT); expanded 12 specialities; premium gold accent + animated credentials marquee.
- 5 real Google reviews with "Read full review" dialog.
- Navigation rebuilt as native anchors + JS smooth scroll + scroll-margin (verified working; preview visual-edit overlay can mask clicks in the editor canvas — works in a real tab/deployed).
- Email provider switched Resend → Gmail SMTP (smtplib, async via to_thread). DOCTOR_EMAIL=kavyaparekh97@gmail.com.
- Award-worthy motion: Lenis smooth scroll, kinetic hero (masked line reveal + image parallax), numbered Manifesto chapters (#approach), editorial StatementMarquee, scroll-reveals throughout.
- Tested: iterations 1–5 all pass (backend 7/7, frontend booking + modal + nav + new sections, 0 console errors).

## Backlog
- P0: User to add Gmail App Password to backend/.env SMTP_PASSWORD to enable live emails.
- P1: Admin dashboard to view/manage bookings; booking status updates with email.
- P2: Live Google Reviews widget; "Conditions we treat" SEO section; Hindi/Marathi; WhatsApp booking.

## Next Tasks
1. Add SMTP_PASSWORD (Gmail App Password) → verify live email delivery to patient + doctor.
2. Optional admin bookings view and "Conditions we treat" section.
