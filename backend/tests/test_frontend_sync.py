"""Keep backend allowlists aligned with the booking form's dropdown options."""
import os
import re
import sys
from pathlib import Path

BACKEND = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND))
os.environ.setdefault("MONGO_URL", "mongodb://127.0.0.1:27017")
os.environ.setdefault("DB_NAME", "coreacle_test")
import server  # noqa: E402

FRONTEND = BACKEND.parent / "frontend" / "src"


def _server_choices(field):
    return list(server.BookingCreate.model_fields[field].annotation.__args__)


def _js_list(source, declaration):
    match = re.search(declaration + r"\\s*=\\s*\\[(.*?)\\];", source, re.S)
    assert match, f"Could not find {declaration} array in frontend source"
    return re.findall(r'"([^"]+)"', match.group(1))


def test_service_choices_match_booking_dropdown():
    content = (FRONTEND / "data" / "content.js").read_text(encoding="utf-8")
    assert _js_list(content, r"export const CONCERNS") == _server_choices("service")


def test_time_and_mode_choices_match_booking_form():
    booking = (FRONTEND / "sections" / "Booking.jsx").read_text(encoding="utf-8")
    assert _js_list(booking, r"const TIMES") == _server_choices("preferred_time")
    assert _js_list(booking, r"const MODES") == _server_choices("mode")
