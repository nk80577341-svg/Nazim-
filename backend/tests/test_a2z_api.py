"""Backend API tests for A2Z Windows & Doors."""
import os
import pytest
import requests

BASE_URL = os.environ.get("EXPO_PUBLIC_BACKEND_URL")
if not BASE_URL:
    # fallback: read from frontend/.env
    from pathlib import Path
    env = Path(__file__).resolve().parents[2] / "frontend" / ".env"
    if env.exists():
        for line in env.read_text().splitlines():
            if line.startswith("EXPO_PUBLIC_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().strip('"')
                break
BASE_URL = (BASE_URL or "").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# --- health ---
class TestHealth:
    def test_root(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        body = r.json()
        assert body.get("status") == "ok"
        assert "message" in body


# --- testimonials ---
class TestTestimonials:
    def test_list_returns_five_seeded(self, client):
        r = client.get(f"{API}/testimonials")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 5
        # schema check
        first = data[0]
        for k in ("id", "name", "location", "rating", "quote"):
            assert k in first
        assert first["rating"] == 5
        # no mongo _id leak
        assert "_id" not in first


# --- enquiries ---
class TestEnquiries:
    def test_create_valid_enquiry_persists(self, client):
        payload = {
            "name": "TEST_John Doe",
            "phone": "+911234567890",
            "email": "test_john@example.com",
            "service": "Aluminium Windows",
            "message": "TEST enquiry",
        }
        r = client.post(f"{API}/enquiries", json=payload)
        assert r.status_code == 200, r.text
        created = r.json()
        assert created["name"] == payload["name"]
        assert created["phone"] == payload["phone"]
        assert created["email"] == payload["email"]
        assert "id" in created and created["id"]
        assert "created_at" in created
        assert "_id" not in created

        # Verify via GET list
        rg = client.get(f"{API}/enquiries")
        assert rg.status_code == 200
        items = rg.json()
        assert any(it["id"] == created["id"] for it in items)
        # ensure no _id in any item
        for it in items:
            assert "_id" not in it

    def test_create_with_minimal_required_fields(self, client):
        payload = {"name": "TEST_Minimal", "phone": "9999999999"}
        r = client.post(f"{API}/enquiries", json=payload)
        assert r.status_code == 200, r.text
        body = r.json()
        assert body["email"] is None
        assert body["service"] is None
        assert body["message"] is None

    def test_create_missing_name_returns_400(self, client):
        r = client.post(f"{API}/enquiries", json={"name": "", "phone": "1234567890"})
        assert r.status_code == 400

    def test_create_missing_phone_returns_400(self, client):
        r = client.post(f"{API}/enquiries", json={"name": "TEST_NoPhone", "phone": ""})
        assert r.status_code == 400

    def test_create_missing_body_fields_returns_422(self, client):
        # Missing required field entirely -> Pydantic 422
        r = client.post(f"{API}/enquiries", json={"name": "TEST_NoPhoneField"})
        assert r.status_code in (400, 422)

    def test_list_sorted_desc_by_created_at(self, client):
        # Insert two in sequence
        first = client.post(f"{API}/enquiries", json={"name": "TEST_Sort_A", "phone": "1"}).json()
        second = client.post(f"{API}/enquiries", json={"name": "TEST_Sort_B", "phone": "2"}).json()
        r = client.get(f"{API}/enquiries")
        assert r.status_code == 200
        items = r.json()
        idx_first = next(i for i, it in enumerate(items) if it["id"] == first["id"])
        idx_second = next(i for i, it in enumerate(items) if it["id"] == second["id"])
        # second (created later) should appear before first (desc order)
        assert idx_second < idx_first
