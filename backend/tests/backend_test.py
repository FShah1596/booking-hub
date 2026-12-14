"""Isolated API tests. No live backend, MongoDB, or SMTP service is used."""
import os
import sys
from pathlib import Path
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_DIR))
os.environ.setdefault("MONGO_URL", "mongodb://127.0.0.1:27017")
os.environ.setdefault("DB_NAME", "coreacle_test")

import server  # noqa: E402


class FakeCursor:
    def __init__(self, documents):
        self.documents = list(documents)

    def sort(self, field, direction):
        self.documents.sort(key=lambda item: item.get(field, ""), reverse=direction < 0)
        return self

    async def to_list(self, length):
        return self.documents[:length]


class FakeCollection:
    def __init__(self):
        self.documents = []

    async def insert_one(self, document):
        self.documents.append(dict(document))
        return SimpleNamespace(inserted_id="test-id")

    async def update_one(self, query, update):
        for document in self.documents:
            if all(document.get(key) == value for key, value in query.items()):
                document.update(update.get("$set", {}))
                break

    def find(self, query=None, projection=None):
        return FakeCursor(self.documents)


@pytest.fixture
def api(monkeypatch):
    bookings = FakeCollection()
    contacts = FakeCollection()
    monkeypatch.setattr(server, "db", SimpleNamespace(bookings=bookings, contacts=contacts))
    monkeypatch.setattr(server, "ADMIN_API_TOKEN", "test-admin-token")
    monkeypatch.setattr(server, "DOCTOR_EMAIL", "doctor@example.com")
    server._hits.clear()

    async def fake_send(*args, **kwargs):
        return False

    monkeypatch.setattr(server, "_send", fake_send)
    with TestClient(server.app) as client:
        yield client, bookings, contacts


def booking_payload(**overrides):
    payload = {
        "name": "Test Patient",
        "email": "patient@example.com",
        "phone": "+91 99999 00000",
        "service": "Low back pain",
        "preferred_date": "2026-12-15",
        "preferred_time": "10:00 AM",
        "mode": "In-clinic",
    }
    payload.update(overrides)
    return payload


def test_health_endpoint(api):
    client, _, _ = api
    response = client.get("/api/")
    assert response.status_code == 200
    assert response.json()["message"] == "Coreacle Health API"


def test_booking_response_does_not_expose_patient_pii(api):
    client, bookings, _ = api
    response = client.post("/api/bookings", json=booking_payload())
    assert response.status_code == 200
    body = response.json()
    assert body["message"] == "Your appointment request has been received."
    assert body["booking_reference"] == bookings.documents[0]["id"]
    assert not {"name", "email", "phone", "service", "preferred_date", "preferred_time", "mode", "email_sent"} & body.keys()
    assert len(bookings.documents) == 1
    assert "concern" not in bookings.documents[0]


def test_booking_rejects_invalid_email(api):
    client, _, _ = api
    response = client.post("/api/bookings", json=booking_payload(email="not-an-email"))
    assert response.status_code == 422



def test_booking_rejects_service_not_in_dropdown(api):
    client, _, _ = api
    response = client.post("/api/bookings", json=booking_payload(service="Made-up service"))
    assert response.status_code == 422


def test_booking_rejects_time_not_in_dropdown(api):
    client, _, _ = api
    response = client.post("/api/bookings", json=booking_payload(preferred_time="9:30 AM"))
    assert response.status_code == 422


def test_booking_rejects_time_outside_selected_day_schedule(api):
    client, _, _ = api
    # Tuesday permits 10 AM–1 PM, not the afternoon schedule.
    response = client.post(
        "/api/bookings",
        json=booking_payload(preferred_date="2026-12-15", preferred_time="4:00 PM"),
    )
    assert response.status_code == 422


@pytest.mark.parametrize(
    ("date", "time"),
    [
        ("2026-12-15", "1:00 PM"),  # Tuesday, end of morning window
        ("2026-12-14", "7:00 PM"),  # Monday, end of afternoon window
        ("2026-12-17", "10:00 AM"), # Thursday
        ("2026-12-18", "4:00 PM"),  # Friday
    ],
)
def test_booking_accepts_times_for_selected_day_schedule(api, date, time):
    client, _, _ = api
    response = client.post(
        "/api/bookings",
        json=booking_payload(preferred_date=date, preferred_time=time),
    )
    assert response.status_code == 200


def test_booking_rejects_sunday_booking(api):
    client, _, _ = api
    response = client.post(
        "/api/bookings",
        json=booking_payload(preferred_date="2026-12-20", preferred_time="10:00 AM"),
    )
    assert response.status_code == 422


def test_booking_rejects_invalid_calendar_date(api):
    client, _, _ = api
    response = client.post("/api/bookings", json=booking_payload(preferred_date="2026-02-30"))
    assert response.status_code == 422

def test_booking_rejects_oversized_fields(api):
    client, _, _ = api
    response = client.post("/api/bookings", json=booking_payload(name="x" * 121))
    assert response.status_code == 422


def test_booking_list_requires_admin_token(api):
    client, _, _ = api
    response = client.get("/api/bookings")
    assert response.status_code == 401


def test_booking_list_rejects_non_ascii_admin_token(api):
    client, _, _ = api
    response = client.get("/api/bookings", headers={"X-Admin-Token": b"t\xf6k\xe9n"})
    assert response.status_code == 401


def test_booking_list_accepts_admin_token(api):
    client, bookings, _ = api
    bookings.documents.append({
        "id": "booking-1",
        "name": "Test Patient",
        "email": "patient@example.com",
        "phone": "+91 99999 00000",
        "service": "Sports Rehabilitation",
        "preferred_date": "2026-12-20",
        "preferred_time": "10:00 AM",
        "mode": "In-clinic",
        "status": "pending",
        "email_sent": False,
        "created_at": "2026-12-13T12:00:00+00:00",
    })
    response = client.get("/api/bookings", headers={"X-Admin-Token": "test-admin-token"})
    assert response.status_code == 200
    assert response.json()[0]["id"] == "booking-1"


def test_contact_message_returns_error_when_email_fails(api, monkeypatch):
    client, _, contacts = api
    monkeypatch.setattr(server, "DOCTOR_EMAIL", "clinic@example.com")
    response = client.post("/api/contact", json={
        "name": "Website Visitor",
        "email": "visitor@example.com",
        "message": "Please contact me.",
    })
    assert response.status_code == 503
    assert contacts.documents == []


def test_contact_message_returns_success_only_after_email_acceptance(api, monkeypatch):
    client, _, contacts = api
    monkeypatch.setattr(server, "DOCTOR_EMAIL", "clinic@example.com")

    async def successful_send(*args, **kwargs):
        return True

    monkeypatch.setattr(server, "_send", successful_send)
    response = client.post("/api/contact", json={
        "name": "Website Visitor",
        "email": "visitor@example.com",
        "message": "Please contact me.",
    })
    assert response.status_code == 200
    assert response.json() == {"message": "Your message has been sent to the clinic."}
    assert "visitor@example.com" not in response.text
    assert "Please contact me." not in response.text
    assert contacts.documents == []



def test_booking_endpoint_is_rate_limited(api):
    client, _, _ = api
    codes = [client.post("/api/bookings", json=booking_payload()).status_code for _ in range(7)]
    assert codes[:6] == [200] * 6 and codes[6] == 429


def test_contact_endpoint_is_rate_limited(api, monkeypatch):
    client, _, _ = api

    async def successful_send(*args, **kwargs):
        return True

    monkeypatch.setattr(server, "_send", successful_send)
    body = {"name": "V", "email": "v@example.com", "message": "hi"}
    codes = [client.post("/api/contact", json=body).status_code for _ in range(6)]
    assert codes[:5] == [200] * 5 and codes[5] == 429

def test_email_templates_escape_untrusted_html():
    booking = server.Booking(
        name='<img src=x onerror="alert(1)">',
        email="patient@example.com",
        phone="+91 99999 00000",
        service="<script>alert(1)</script>",
        preferred_date="2026-12-15",
        preferred_time="10:00 AM",
        mode="In-clinic",
    )
    html = server._patient_email_html(booking)
    assert "<script>" not in html
    assert "&lt;script&gt;" in html
    assert "<img src=x" not in html
