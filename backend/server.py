from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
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

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---------- Models ----------
class BookingCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    service: str
    preferred_date: str
    preferred_time: str
    mode: str = "In-clinic"
    concern: Optional[str] = ""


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
    concern: str = ""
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
    name: str
    email: EmailStr
    message: str


# ---------- Email helpers ----------
def _patient_email_html(b: Booking) -> str:
    return f"""
    <div style="font-family: Arial, sans-serif; max-width:560px; margin:auto; background:#FDFBF7; border-radius:16px; overflow:hidden; border:1px solid #E2DCD0;">
      <div style="background:#8B957E; padding:28px 32px;">
        <h1 style="color:#FDFBF7; margin:0; font-size:22px;">{CLINIC_NAME}</h1>
      </div>
      <div style="padding:32px; color:#2D332A;">
        <h2 style="margin-top:0; color:#C68A71;">Your appointment request is received 🌿</h2>
        <p>Dear {b.name},</p>
        <p>Thank you for reaching out. We've received your appointment request and Dr Kavya Parekh's team will confirm your slot shortly.</p>
        <table style="width:100%; border-collapse:collapse; margin:20px 0;">
          <tr><td style="padding:8px 0; color:#5B6358;">Service</td><td style="padding:8px 0; font-weight:bold;">{b.service}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Date</td><td style="padding:8px 0; font-weight:bold;">{b.preferred_date}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Time</td><td style="padding:8px 0; font-weight:bold;">{b.preferred_time}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Mode</td><td style="padding:8px 0; font-weight:bold;">{b.mode}</td></tr>
        </table>
        <p style="color:#5B6358; font-size:14px;">If you need to reschedule, simply reply to this email or call +91 80974 85556.</p>
        <p style="margin-top:24px;">Warm regards,<br/><strong>{CLINIC_NAME}</strong></p>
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
          <tr><td style="padding:8px 0; color:#5B6358;">Patient</td><td style="padding:8px 0; font-weight:bold;">{b.name}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Email</td><td style="padding:8px 0;">{b.email}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Phone</td><td style="padding:8px 0;">{b.phone}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Service</td><td style="padding:8px 0; font-weight:bold;">{b.service}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Date</td><td style="padding:8px 0; font-weight:bold;">{b.preferred_date}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Time</td><td style="padding:8px 0; font-weight:bold;">{b.preferred_time}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358;">Mode</td><td style="padding:8px 0;">{b.mode}</td></tr>
          <tr><td style="padding:8px 0; color:#5B6358; vertical-align:top;">Concern</td><td style="padding:8px 0;">{b.concern or '—'}</td></tr>
        </table>
      </div>
    </div>
    """


def _send_sync(to_email: str, subject: str, html: str) -> bool:
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = f"{SENDER_NAME} <{SMTP_USERNAME}>"
    msg["To"] = to_email
    msg.attach(MIMEText(html, "html"))
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=20) as server:
        server.starttls()
        server.login(SMTP_USERNAME, SMTP_PASSWORD)
        server.sendmail(SMTP_USERNAME, [to_email], msg.as_string())
    return True


async def _send(to_email: str, subject: str, html: str) -> bool:
    if not SMTP_USERNAME or not SMTP_PASSWORD or not to_email:
        logger.warning("SMTP not configured or recipient missing; skipping email to %s", to_email)
        return False
    try:
        await asyncio.to_thread(_send_sync, to_email, subject, html)
        return True
    except Exception as e:
        logger.error("Failed to send email to %s: %s", to_email, str(e))
        return False


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Coreacle Health API"}


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate):
    booking = Booking(**payload.model_dump())
    await db.bookings.insert_one(booking.model_dump())

    patient_ok = await _send(
        booking.email,
        f"Appointment request received — {CLINIC_NAME}",
        _patient_email_html(booking),
    )
    await _send(
        DOCTOR_EMAIL,
        f"New appointment: {booking.name} ({booking.service})",
        _doctor_email_html(booking),
    )
    if patient_ok:
        await db.bookings.update_one({"id": booking.id}, {"$set": {"email_sent": True}})
        booking.email_sent = True
    return booking


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings():
    docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return [Booking(**d) for d in docs]


@api_router.post("/contact", response_model=ContactMessage)
async def create_contact(payload: ContactCreate):
    msg = ContactMessage(**payload.model_dump())
    await db.contacts.insert_one(msg.model_dump())
    if DOCTOR_EMAIL:
        await _send(
            DOCTOR_EMAIL,
            f"New website message from {msg.name}",
            f"<p><strong>{msg.name}</strong> ({msg.email}) wrote:</p><p>{msg.message}</p>",
        )
    return msg


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
