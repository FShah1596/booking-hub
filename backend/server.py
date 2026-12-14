from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import secrets
import html
import time
from collections import deque
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict, field_validator
from typing import List, Optional, Literal
import uuid
from datetime import datetime, timezone
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

SMTP_HOST = os.environ.get('SMTP_HOST', 'smtp.gmail.com')
SMTP_PORT = int(os.environ.get('SMTP_PORT', '587'))
SMTP_USERNAME = os.environ.get('SMTP_USERNAME', '')
SMTP_PASSWORD = os.environ.get('SMTP_PASSWORD', '')
SENDER_NAME = os.environ.get('SENDER_NAME', 'Coreacle Health')
DOCTOR_EMAIL = os.environ.get('DOCTOR_EMAIL', '')
CLINIC_NAME = os.environ.get('CLINIC_NAME', 'Coreacle Health')
ADMIN_API_TOKEN = os.environ.get('ADMIN_API_TOKEN', '')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---------- Models ----------
class BookingCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=30)
    service: Literal[
        "Low back pain",
        "Neck pain",
        "Shoulder pain",
        "Upper back pain",
        "Hand pain",
        "Wrist pain",
        "Elbow pain",
        "Hip pain",
        "Thigh pain",
        "Knee pain",
        "Calf pain",
        "Ankle and foot pain",
        "Mat Pilates",
    ]
    preferred_date: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    preferred_time: Literal["10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"]
    mode: Literal["In-clinic", "Home visit", "Virtual consultation"] = "In-clinic"
    @field_validator("preferred_date")
    @classmethod
    def validate_calendar_date(cls, value: str) -> str:
        try:
            datetime.strptime(value, "%Y-%m-%d")
        except ValueError as exc:
            raise ValueError("preferred_date must be a valid calendar date") from exc
        return value

    @field_validator("preferred_time")
    @classmethod
    def validate_time_for_booking_day(cls, value: str, info):
        preferred_date = info.data.get("preferred_date")
        if not preferred_date:
            return value
        day = datetime.strptime(preferred_date, "%Y-%m-%d").weekday()
        morning_days = {1, 3, 5}  # Tuesday, Thursday, Saturday
        afternoon_days = {0, 2, 4}  # Monday, Wednesday, Friday
        allowed = (
            {"10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"}
            if day in morning_days
            else {"4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"}
            if day in afternoon_days
            else set()
        )
        if value not in allowed:
            raise ValueError("The selected time is not available on this day")
        return value


class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    service: str
    preferred_date: str
    preferred_time: str
    mode: str
    status: str = "pending"
    email_sent: bool = False
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=1, max_length=2000)


class BookingCreatedResponse(BaseModel):
    message: str
    booking_reference: str


class ContactAcceptedResponse(BaseModel):
    message: str


async def require_admin(x_admin_token: str = Header(default="", alias="X-Admin-Token")):
    # Fail closed: never expose the booking list if an admin token has not
    # been configured in the deployment environment.
    if not ADMIN_API_TOKEN:
        raise HTTPException(status_code=503, detail="Admin access is not configured")
    if not secrets.compare_digest(x_admin_token.encode("utf-8"), ADMIN_API_TOKEN.encode("utf-8")):
        raise HTTPException(status_code=401, detail="Unauthorized")
    return True


# Best-effort per-process limiter. Production must also enforce limits at the trusted
# reverse proxy/API gateway so counters are shared across workers and instances.
_hits = {}
_MAX_RATE_LIMIT_KEYS = 10000


def _rate_limit(request: Request, bucket: str, limit: int, window_seconds: int) -> None:
    ip = request.client.host if request.client else "unknown"
    now = time.monotonic()
    expired_before = now - window_seconds
    for key, timestamps in list(_hits.items()):
        while timestamps and timestamps[0] <= expired_before:
            timestamps.popleft()
        if not timestamps:
            _hits.pop(key, None)
    key = (bucket, ip)
    if key not in _hits and len(_hits) >= _MAX_RATE_LIMIT_KEYS:
        _hits.pop(next(iter(_hits)))
    timestamps = _hits.setdefault(key, deque())
    if len(timestamps) >= limit:
        raise HTTPException(status_code=429, detail="Too many requests. Please try again later.")
    timestamps.append(now)


# ---------- Email helpers ----------
def _escape(value: str) -> str:
    return html.escape(str(value), quote=True)


def _patient_email_html(b: Booking) -> str:
    clinic = _escape(CLINIC_NAME)
    return f"""
    <div style="font-family: Arial, sans-serif; max-width:560px; margin:auto; background:#FDFBF7; border-radius:16px; overflow:hidden; border:1px solid #E2DCD0;">
      <div style="background:#8B957E; padding:28px 32px;">
        <h1 style="color:#FDFBF7; margin:0; font-size:22px;">{clinic}</h1>
      </div>
      <div style="padding:32px; color:#2D332A;">
        <h2 style="margin-top:0; color:#C68A71;">Your appointment request is received 🌿</h2>
        <p>Dear {_escape(b.name)},</p>
        <p>Thank you for reaching out. We've received your appointment request and Dr Kavya Parekh's team will confirm your slot shortly.</p>
        <table style="width:100%; border-collapse:collapse; margin:20px 0;">
          <tr><td style="padding:8px 0; color:#5B6358;">Service</td><td style="padding:8px 0; font-weight:bold;">{_escape(b.service)}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Date</td><td style="padding:8px 0; font-weight:bold;">{_escape(b.preferred_date)}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Time</td><td style="padding:8px 0; font-weight:bold;">{_escape(b.preferred_time)}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Mode</td><td style="padding:8px 0; font-weight:bold;">{_escape(b.mode)}</td></tr>
        </table>
        <p style="color:#5B6358; font-size:14px;">If you need to reschedule, simply reply to this email or call +91 80974 85556.</p>
        <p style="margin-top:24px;">Warm regards,<br/><strong>{clinic}</strong></p>
      </div>
    </div>
    """


def _doctor_email_html(b: Booking) -> str:
    return f"""
    <div style="font-family: Arial, sans-serif; max-width:560px; margin:auto; background:#FDFBF7; border-radius:16px; overflow:hidden; border:1px solid #E2DCD0;">
      <div style="background:#C68A71; padding:24px 32px;">
        <h1 style="color:#FDFBF7; margin:0; font-size:20px;">New Appointment Request</h1>
      </div>
      <div style="padding:32px; color:#2D332A;">
        <table style="width:100%; border-collapse:collapse;">
          <tr><td style="padding:8px 0; color:#5B6358;">Patient</td><td style="padding:8px 0; font-weight:bold;">{_escape(b.name)}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Email</td><td style="padding:8px 0;">{_escape(b.email)}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Phone</td><td style="padding:8px 0;">{_escape(b.phone)}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Service</td><td style="padding:8px 0; font-weight:bold;">{_escape(b.service)}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Date</td><td style="padding:8px 0; font-weight:bold;">{_escape(b.preferred_date)}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Time</td><td style="padding:8px 0; font-weight:bold;">{_escape(b.preferred_time)}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Mode</td><td style="padding:8px 0;">{_escape(b.mode)}</td></tr>
        </table>
      </div>
    </div>
    """


def _send_sync(to_email: str, subject: str, html_body: str) -> bool:
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = f"{SENDER_NAME} <{SMTP_USERNAME}>"
    msg["To"] = to_email
    msg.attach(MIMEText(html_body, "html"))
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=20) as server:
        server.starttls()
        server.login(SMTP_USERNAME, SMTP_PASSWORD)
        server.sendmail(SMTP_USERNAME, [to_email], msg.as_string())
    return True


async def _send(to_email: str, subject: str, html_body: str) -> bool:
    if not SMTP_USERNAME or not SMTP_PASSWORD or not to_email:
        logger.warning("SMTP not configured or recipient missing; skipping email")
        return False
    try:
        await asyncio.to_thread(_send_sync, to_email, subject, html_body)
        return True
    except Exception as exc:
        # Avoid logging exception messages or tracebacks: SMTP errors can
        # include patient/recipient addresses supplied to the mail provider.
        logger.error("Email delivery failed (exception type: %s)", type(exc).__name__)
        return False


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Coreacle Health API"}


@api_router.post("/bookings", response_model=BookingCreatedResponse)
async def create_booking(payload: BookingCreate, request: Request):
    _rate_limit(request, "booking", limit=6, window_seconds=3600)
    # BookingCreate has no free-text concern field; extra client fields are ignored.
    booking = Booking(**payload.model_dump())
    await db.bookings.insert_one(booking.model_dump())

    patient_ok = await _send(
        booking.email,
        f"Appointment request received — {CLINIC_NAME}",
        _patient_email_html(booking),
    )
    await _send(
        DOCTOR_EMAIL,
        f"New appointment request — {CLINIC_NAME}",
        _doctor_email_html(booking),
    )
    if patient_ok:
        await db.bookings.update_one({"id": booking.id}, {"$set": {"email_sent": True}})
    # Never echo patient PII or internal delivery state to the public browser.
    return BookingCreatedResponse(
        message="Your appointment request has been received.",
        booking_reference=booking.id,
    )


@api_router.get("/bookings", response_model=List[Booking], dependencies=[Depends(require_admin)])
async def list_bookings():
    docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return [Booking(**d) for d in docs]


@api_router.post("/contact", response_model=ContactAcceptedResponse)
async def create_contact(payload: ContactCreate, request: Request):
    _rate_limit(request, "contact", limit=5, window_seconds=3600)
    msg = ContactMessage(**payload.model_dump())
    # Contact enquiries are not retained in MongoDB. Do not report success
    # unless the clinic email provider accepted the message for delivery.
    if not DOCTOR_EMAIL:
        raise HTTPException(status_code=503, detail="Contact service is temporarily unavailable")
    delivered = await _send(
        DOCTOR_EMAIL,
        "New website contact message",
        f"<p><strong>{_escape(msg.name)}</strong> ({_escape(msg.email)}) wrote:</p><p>{_escape(msg.message)}</p>",
    )
    if not delivered:
        raise HTTPException(status_code=503, detail="Contact service is temporarily unavailable")
    # Do not echo the submitted name, email address, or message in the response.
    return ContactAcceptedResponse(message="Your message has been sent to the clinic.")


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=False,
    allow_origins=[origin.strip() for origin in os.environ.get('CORS_ORIGINS', 'http://localhost:3000').split(',') if origin.strip()],
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "X-Admin-Token"],
)



@app.middleware("http")
async def add_security_headers(request, call_next):
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    response.headers.setdefault("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
    if request.url.path.startswith("/api/"):
        response.headers["Cache-Control"] = "no-store"
    return response


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
