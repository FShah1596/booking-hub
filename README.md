# Here are your Instructions
# Coreacle Health — Website

A single-page marketing + appointment-booking website for physiotherapist **Dr Kavya Parekh** ("Coreacle Health", Mumbai).

Stack: **React (CRA + CRACO)** frontend · **FastAPI** backend · **MongoDB** database · **Gmail SMTP** for emails.

---

## Table of Contents
1. [Features](#features)
2. [Project Structure](#project-structure)
3. [Prerequisites](#prerequisites)
4. [Environment Variables (Credentials & Tokens)](#environment-variables-credentials--tokens)
5. [How to get the Gmail App Password](#how-to-get-the-gmail-app-password)
6. [Local Setup & Run](#local-setup--run)
7. [API Reference](#api-reference)
8. [Editing Content](#editing-content)
9. [Troubleshooting](#troubleshooting)

---

## Features
- Kinetic hero, premium motion (Lenis smooth scroll + Framer Motion), numbered "method" manifesto, editorial marquee.
- About / UK credentials, 12 specialities, qualifications, 5 real patient reviews (with "Read full review" dialog).
- Instagram awareness section, FAQ, Google Maps location.
- Built-in booking form → saves to MongoDB and emails **both** the patient and the doctor via Gmail SMTP.

---

## Project Structure
```
/app
├── backend
│   ├── server.py           # FastAPI app: /api/bookings, /api/contact
│   ├── requirements.txt
│   └── .env                # backend secrets (NOT committed)
├── frontend
│   ├── src
│   │   ├── App.js          # page composition + routing
│   │   ├── index.css       # theme tokens + Lenis CSS
│   │   ├── data/content.js # ALL editable site content (name, services, reviews...)
│   │   ├── components/      # SmoothScroll + shadcn/ui
│   │   ├── lib/scroll.js    # anchor smooth-scroll helper
│   │   └── sections/        # Navbar, Hero, About, Services, etc.
│   ├── package.json
│   └── .env                # frontend config (NOT committed)
└── README.md
```

---

## Prerequisites
- **Node.js** 18+ and **Yarn** (this project uses yarn, NOT npm)
- **Python** 3.11+
- **MongoDB** running locally (or a MongoDB Atlas connection string)

---

## Environment Variables (Credentials & Tokens)

> `.env` files are **not** exported from Emergent for security — create them manually as below.

### `backend/.env`
| Key | Required | Example / Notes |
|-----|----------|-----------------|
| `MONGO_URL` | ✅ | `mongodb://localhost:27017` (or your Atlas URI) |
| `DB_NAME` | ✅ | `coreacle` (any name) |
| `CORS_ORIGINS` | ✅ | Comma-separated exact frontend origins; never use `*` in production. Example: `https://www.your-clinic-domain.in` |
| `SMTP_HOST` | ✅ | `smtp.gmail.com` |
| `SMTP_PORT` | ✅ | `587` |
| `SMTP_USERNAME` | ✅ | the clinic Gmail address that sends mail |
| `SMTP_PASSWORD` | ✅ for emails | **Gmail App Password** (16 chars) — see below. If empty, bookings still save but no email is sent. |
| `SENDER_NAME` | optional | `Coreacle Health` |
| `DOCTOR_EMAIL` | ✅ for doctor notifications | where booking alerts go |
| `CLINIC_NAME` | optional | `Coreacle Health` |
| `ADMIN_API_TOKEN` | ✅ for admin booking access | Long, randomly generated secret used only by trusted administrators to access `GET /api/bookings`. Keep it out of frontend code. |

Example `backend/.env`:
```env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="coreacle"
CORS_ORIGINS="http://localhost:3000"
ADMIN_API_TOKEN="generate-a-long-random-secret-and-store-it-only-on-the-server"
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USERNAME="your-clinic-gmail@gmail.com"
SMTP_PASSWORD="your-16-char-app-password"
SENDER_NAME="Coreacle Health"
DOCTOR_EMAIL="your-clinic-gmail@gmail.com"
CLINIC_NAME="Coreacle Health"
```

### `frontend/.env`
| Key | Required | Notes |
|-----|----------|-------|
| `REACT_APP_BACKEND_URL` | ✅ | Base URL of the backend. Local: `http://localhost:8001`. All API calls use `${REACT_APP_BACKEND_URL}/api/...` |

Example `frontend/.env`:
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

### Tokens summary
- The backend uses a **Gmail App Password** for email delivery and a separate **`ADMIN_API_TOKEN`** to protect administrator access.
- No Stripe / OAuth / third-party API keys are used. Admin booking-list access is protected by a server-side `ADMIN_API_TOKEN`; it is not a public website login.

---

### Admin booking access and production CORS

Generate a strong admin token on a trusted machine:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Set the resulting value as `ADMIN_API_TOKEN` in the backend environment. Never put this token in React code, `frontend/.env`, a URL, or a committed file. The admin endpoint is called with the `X-Admin-Token` request header. If the token is missing from the backend configuration, the endpoint fails closed.

For production, set `CORS_ORIGINS` to the exact HTTPS origin(s) serving the frontend, separated by commas. Do not use `*`. The default is localhost for development only.

The application includes best-effort per-process limits of 6 booking requests and 5 contact requests per hour per client IP. Because these counters are not shared across multiple workers or instances, enforce equivalent or stricter limits at your trusted production reverse proxy/API gateway. Do not trust arbitrary client-supplied `X-Forwarded-For` values when configuring IP-based limits.

**Existing data cleanup:** older booking documents may already contain a `concern` field. After taking a verified database backup, remove that legacy field from the intended database using:

```javascript
db.bookings.updateMany({}, { $unset: { concern: "" } })
```

This is a one-time destructive data cleanup. Confirm the database name and backup before running it; the application does not execute it automatically.

## How to get the Gmail App Password
1. Sign in to the clinic's Google account (the one in `SMTP_USERNAME`).
2. Enable **2-Step Verification**: Google Account → **Security** → **2-Step Verification**.
3. Go to **https://myaccount.google.com/apppasswords**.
4. Create a new app password (name it e.g. "Coreacle Website"). Google shows a **16-character** code.
5. Put that code (spaces removed) into `SMTP_PASSWORD` in `backend/.env`.

> Note: A plain Gmail login password will NOT work — Gmail requires an App Password with 2-Step Verification enabled.

---

## Local Setup & Run

### 1. MongoDB
Make sure MongoDB is running locally (default `mongodb://localhost:27017`), or set `MONGO_URL` to your Atlas URI.

### 2. Backend (FastAPI)
```bash
cd backend
python -m venv venv && source venv/bin/activate   # (Windows: venv\Scripts\activate)
pip install -r requirements.txt
# For local development and tests, install test tools too:
pip install -r requirements-dev.txt
# create backend/.env as shown above
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```
Backend runs at **http://localhost:8001** (health check: `GET http://localhost:8001/api/`).

### 2a. Backend tests

Run the isolated API tests from the `backend` directory:

```bash
pytest tests -n 0
```

These tests use an in-memory fake collection and a mocked email sender; they do not call a live API, write to your clinic database, or send real emails.

### 3. Frontend (React)
```bash
cd frontend
yarn install
# create frontend/.env with REACT_APP_BACKEND_URL=http://localhost:8001
yarn start
```
Frontend runs at **http://localhost:3000**.

Open http://localhost:3000 in your browser.

---

## API Reference
All routes are prefixed with `/api`.

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `GET` | `/api/` | — | Health check |
| `POST` | `/api/bookings` (max 6/hour per visitor) | `{ name, email, phone, service, preferred_date, preferred_time, mode }` | Create booking → saves to DB + emails patient & doctor |
| `GET` | `/api/bookings` | `X-Admin-Token` header | List bookings (newest first); requires the server-side admin token |
| `POST` | `/api/contact` (max 5/hour per visitor) | `{ name, email, message }` | Email a contact enquiry to the clinic; returns HTTP 503 if the recipient is not configured or email delivery fails. The message is not stored in MongoDB. |

Quick test:
```bash
curl -X POST http://localhost:8001/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"you@example.com","phone":"+91...","service":"Low back pain","preferred_date":"2026-12-20","preferred_time":"11:00 AM","mode":"In-clinic"}'
```
The public response contains only a confirmation message and a random booking reference; it does not return patient name, email, phone, appointment details, or internal email-delivery state. The booking form sends only the predefined service selection and appointment details; it does not collect a free-text concern. The booking list endpoint requires `X-Admin-Token` and must never be called directly from the public frontend.

---

## Editing Content
Almost all site text lives in **`frontend/src/data/content.js`**:
- `CLINIC` — name, doctor, phone, address, Instagram, rating.
- `SERVICES` — the "In Clinic" specialities; `CONCERNS` — booking-form options; `STATS` — hero stats.
- `CERTIFICATES` — qualifications.
- `TESTIMONIALS` — patient reviews.
- `AWARENESS`, `FAQS`, `CREDENTIAL_BADGES`.

Change values there and the site updates automatically (hot reload in dev).

---

## Production hosting preparation

The production hosting target is DigitalOcean App Platform in Bangalore (BLR) for the FastAPI service, with DigitalOcean Managed MongoDB in BLR. The React frontend is a static site; DigitalOcean serves static assets through its global CDN. See [docs/DEPLOYMENT_DIGITALOCEAN.md](docs/DEPLOYMENT_DIGITALOCEAN.md) for the security checklist and manual setup sequence.

The backend container definition is [backend/Dockerfile](backend/Dockerfile). It runs as a non-root user and listens on port 8080. No App Platform resources, databases, domains, production environment variables, or deployments are created by repository changes.

**Admin access warning:** `X-Admin-Token` is currently a shared bearer-token mechanism, not individual staff authentication. Do not expose the booking-list endpoint through a public admin UI or distribute one shared token among staff. Before production staff access, implement individual accounts, MFA, roles, short-lived sessions, and audit logging, or put the endpoint behind a separately authenticated private access layer.

## Troubleshooting
- **Emails not sending** → `SMTP_PASSWORD` missing/incorrect, or 2-Step Verification not enabled on the Gmail account. Bookings still save; contact submissions return HTTP 503 if email delivery fails. Backend logs record only the exception type, not recipient addresses or provider error text.
- **Frontend can't reach backend** → verify `REACT_APP_BACKEND_URL` matches where the backend runs; restart `yarn start` after changing `.env`.
- **MongoDB connection error** → ensure MongoDB is running and `MONGO_URL` is correct.
- **Blank page after restart** → give services a few seconds to compile, then refresh.
- **Use yarn, not npm** for the frontend to avoid dependency issues.

---

_Built on Emergent. Frontend React + FastAPI + MongoDB._
