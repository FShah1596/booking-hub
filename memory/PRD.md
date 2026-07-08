# Coreacle Physio — Product Requirements

## Original Problem Statement
Build a website for a local physiotherapist (Dr Kavya Parekh, "Coreacle Physio", Ghatkopar West, Mumbai). Patients should first learn about her work — built on trust, patient care, certifications, and Instagram awareness/education content — and then book appointments via a built-in form. Both patient and doctor receive confirmation emails. Design should feel calm, clean, warm, and homely.

## User Personas
- **Prospective patient**: has pain/injury, wants a trustworthy, warm practitioner; needs to understand her approach and easily book.
- **Returning patient**: quick access to booking + contact/location.
- **Doctor (Dr Kavya)**: receives booking notifications by email.

## Core Requirements (static)
- Content-rich single-page marketing site: Hero, About/approach, Services, Certificates/qualifications, Testimonials, Instagram awareness posts, FAQ, Contact + map, Footer.
- Built-in appointment booking form (name, email, phone, service, date, time, mode, concern).
- Email confirmations to both patient and doctor via Resend.
- Calm/clean/warm aesthetic (bone-white, sage, terracotta; Cormorant Garamond + Manrope).

## Architecture / Tasks Done (2026-07-08)
- FastAPI backend: `POST /api/bookings`, `GET /api/bookings`, `POST /api/contact`. Bookings persist to MongoDB; Resend emails sent gracefully (skipped when key absent). Booking persisted before email send.
- React single-page site with sections in `/app/frontend/src/sections/`, content in `/app/frontend/src/data/content.js`.
- Real business details pulled from Google Maps (name, address, phone, 5.0 rating, Instagram @coreacle_physio).
- Tested end-to-end via testing agent: 100% backend & frontend pass.

## What's Implemented
- [x] Full marketing site + booking form + email wiring (Resend) — 2026-07-08
- [x] Google Maps embed, Instagram links, testimonials, FAQ, certificates

## Backlog
- **P0**: User to add `RESEND_API_KEY` and `DOCTOR_EMAIL` in backend/.env for live emails; verify a sending domain on Resend for delivery to any recipient.
- **P1**: Admin dashboard to view/manage bookings; booking status updates (confirm/reschedule) with email.
- **P2**: Live Instagram feed integration; multi-language (Hindi/Marathi); WhatsApp booking; SMS reminders.

## Next Tasks
1. Collect Resend key + doctor email; enable live emails and retest delivery.
2. Optional admin bookings view.
