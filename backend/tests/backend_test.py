"""Backend API tests for Helix Insights"""
import os
import pytest
import requests
from dotenv import load_dotenv
from pathlib import Path

# Load frontend .env to get REACT_APP_BACKEND_URL
load_dotenv(Path(__file__).resolve().parents[2] / "frontend" / ".env")
BASE_URL = os.environ['REACT_APP_BACKEND_URL'].rstrip('/')

EXPECTED_IDS = ["market-pulse", "customer-signals", "risk-frontier", "growth-engine", "ai-operations"]
EXPECTED_ACCENTS = {
    "market-pulse": "#2563EB",
    "customer-signals": "#F97316",
    "risk-frontier": "#DB2777",
    "growth-engine": "#10B981",
    "ai-operations": "#8B5CF6",
}
EXPECTED_NEXT = {
    "market-pulse": "customer-signals",
    "customer-signals": "risk-frontier",
    "risk-frontier": "growth-engine",
    "growth-engine": "ai-operations",
    "ai-operations": "market-pulse",
}


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ── /api/chapters ──
class TestChaptersList:
    def test_list_chapters_returns_5_in_order(self, session):
        r = session.get(f"{BASE_URL}/api/chapters", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 5
        ids = [c["id"] for c in data]
        assert ids == EXPECTED_IDS, f"Order mismatch: {ids}"

    def test_chapter_fields_complete(self, session):
        r = session.get(f"{BASE_URL}/api/chapters", timeout=15)
        data = r.json()
        required = {"id", "order", "chapter_label", "category", "num", "headline",
                    "intro", "watch_for", "accent", "accent_name", "overall_assessment", "next_id"}
        for c in data:
            missing = required - set(c.keys())
            assert not missing, f"Chapter {c.get('id')} missing fields: {missing}"
            assert len(c["watch_for"]) == 6, f"{c['id']} should have 6 watch_for items"
            assert c["accent"] == EXPECTED_ACCENTS[c["id"]]
            assert c["next_id"] == EXPECTED_NEXT[c["id"]]


# ── /api/chapters/{id} ──
class TestChapterById:
    @pytest.mark.parametrize("cid", EXPECTED_IDS)
    def test_get_each_chapter(self, session, cid):
        r = session.get(f"{BASE_URL}/api/chapters/{cid}", timeout=15)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["id"] == cid
        assert d["accent"] == EXPECTED_ACCENTS[cid]
        assert d["next_id"] == EXPECTED_NEXT[cid]

    def test_get_unknown_chapter_returns_404(self, session):
        r = session.get(f"{BASE_URL}/api/chapters/does-not-exist", timeout=15)
        assert r.status_code == 404


# ── /api/status ──
class TestStatus:
    def test_post_and_get_status(self, session):
        payload = {"client_name": "TEST_pytest_client"}
        r = session.post(f"{BASE_URL}/api/status", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        created = r.json()
        assert created["client_name"] == "TEST_pytest_client"
        assert "id" in created and isinstance(created["id"], str)
        assert "timestamp" in created

        r2 = session.get(f"{BASE_URL}/api/status", timeout=15)
        assert r2.status_code == 200
        rows = r2.json()
        assert any(row["id"] == created["id"] for row in rows), "Created status not persisted"
