"""Backend tests for Coreacle Physio API (bookings + contact)."""
import os
import pytest
import requests
from pathlib import Path
from dotenv import load_dotenv

# Load frontend .env explicitly to get REACT_APP_BACKEND_URL used by user
load_dotenv(Path(__file__).resolve().parents[2] / "frontend" / ".env")
BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")


@pytest.fixture(scope="session")
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_root(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        data = r.json()
        assert "message" in data


# ---------- Bookings ----------
class TestBookings:
    def test_create_booking_valid(self, api_client):
        payload = {
            "name": "TEST_Kavya Patient",
            "email": "test_patient@example.com",
            "phone": "+919999900000",
            "service": "Sports Rehabilitation",
            "preferred_date": "2026-02-15",
            "preferred_time": "10:00 AM",
            "mode": "In-clinic",
            "concern": "TEST_lower back stiffness",
        }
        r = api_client.post(f"{BASE_URL}/api/bookings", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        # Structure assertions
        for k in ["id", "status", "email_sent", "created_at", "name", "email", "phone",
                  "service", "preferred_date", "preferred_time", "mode", "concern"]:
            assert k in data, f"missing {k} in response"
        assert data["status"] == "pending"
        assert isinstance(data["email_sent"], bool)
        # Because RESEND_API_KEY is intentionally empty
        assert data["email_sent"] is False
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        # Persistence check via GET
        listing = api_client.get(f"{BASE_URL}/api/bookings")
        assert listing.status_code == 200
        ids = [b["id"] for b in listing.json()]
        assert data["id"] in ids

    def test_create_booking_invalid_email(self, api_client):
        payload = {
            "name": "TEST_Bad Email",
            "email": "not-an-email",
            "phone": "+911111111111",
            "service": "Sports Rehabilitation",
            "preferred_date": "2026-02-16",
            "preferred_time": "11:00 AM",
        }
        r = api_client.post(f"{BASE_URL}/api/bookings", json=payload)
        assert r.status_code == 422, r.text

    def test_create_booking_missing_fields(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/bookings", json={"name": "TEST_only"})
        assert r.status_code == 422

    def test_list_bookings_sorted_desc(self, api_client):
        # Create two, ensure second is at top
        p1 = {
            "name": "TEST_First",
            "email": "test_first@example.com",
            "phone": "+911",
            "service": "Sports Rehabilitation",
            "preferred_date": "2026-02-17",
            "preferred_time": "10:00 AM",
        }
        p2 = {
            "name": "TEST_Second",
            "email": "test_second@example.com",
            "phone": "+912",
            "service": "Sports Rehabilitation",
            "preferred_date": "2026-02-18",
            "preferred_time": "11:00 AM",
        }
        r1 = api_client.post(f"{BASE_URL}/api/bookings", json=p1)
        assert r1.status_code == 200
        r2 = api_client.post(f"{BASE_URL}/api/bookings", json=p2)
        assert r2.status_code == 200

        listing = api_client.get(f"{BASE_URL}/api/bookings")
        assert listing.status_code == 200
        arr = listing.json()
        assert isinstance(arr, list)
        assert len(arr) >= 2
        # Sorted by created_at desc
        ts = [b["created_at"] for b in arr]
        assert ts == sorted(ts, reverse=True), "bookings not sorted desc by created_at"
        # Latest one on top should be r2
        assert arr[0]["id"] == r2.json()["id"]


# ---------- Contact ----------
class TestContact:
    def test_create_contact_valid(self, api_client):
        payload = {
            "name": "TEST_Contact Person",
            "email": "test_contact@example.com",
            "message": "TEST_This is a website inquiry.",
        }
        r = api_client.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["message"] == payload["message"]
        assert "created_at" in data

    def test_create_contact_invalid_email(self, api_client):
        r = api_client.post(
            f"{BASE_URL}/api/contact",
            json={"name": "TEST_x", "email": "bad", "message": "m"},
        )
        assert r.status_code == 422
