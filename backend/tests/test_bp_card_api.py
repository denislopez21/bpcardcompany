"""Backend API tests for BP Card Co / Bo Jack Battleground promotional site."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://bojack-battleground.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def _no_mongo_id(obj):
    if isinstance(obj, dict):
        assert "_id" not in obj, f"_id found in response: {obj}"
        for v in obj.values():
            _no_mongo_id(v)
    elif isinstance(obj, list):
        for it in obj:
            _no_mongo_id(it)


# ---------- Root ----------
class TestRoot:
    def test_root(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert "BP Card Co" in data["message"]
        assert data["game"] == "Bo Jack Battleground"


# ---------- Company ----------
class TestCompany:
    def test_company(self, client):
        r = client.get(f"{API}/company")
        assert r.status_code == 200
        data = r.json()
        for k in ["name", "tagline", "description", "whatnot_url", "linktree_url"]:
            assert k in data and data[k]
        assert data["whatnot_url"] == "https://www.whatnot.com/s/MVLR5SbQ"
        assert data["linktree_url"] == "https://linktr.ee/fds66yrs24"
        _no_mongo_id(data)


# ---------- Cards ----------
class TestCards:
    def test_get_all_cards(self, client):
        r = client.get(f"{API}/cards")
        assert r.status_code == 200
        cards = r.json()
        assert isinstance(cards, list)
        assert len(cards) == 6
        required = {"id", "name", "faction", "rarity", "attack", "defense", "ability", "flavor", "image_url"}
        for c in cards:
            assert required.issubset(c.keys())
        _no_mongo_id(cards)

    def test_filter_by_faction(self, client):
        r = client.get(f"{API}/cards", params={"faction": "Iron Pack"})
        assert r.status_code == 200
        cards = r.json()
        assert len(cards) >= 1
        assert all(c["faction"] == "Iron Pack" for c in cards)

    def test_filter_by_rarity_mythic(self, client):
        r = client.get(f"{API}/cards", params={"rarity": "Mythic"})
        assert r.status_code == 200
        cards = r.json()
        assert len(cards) >= 1
        assert all(c["rarity"] == "Mythic" for c in cards)

    def test_get_card_by_id_valid(self, client):
        all_cards = client.get(f"{API}/cards").json()
        cid = all_cards[0]["id"]
        r = client.get(f"{API}/cards/{cid}")
        assert r.status_code == 200
        assert r.json()["id"] == cid

    def test_get_card_by_id_invalid(self, client):
        r = client.get(f"{API}/cards/nonexistent-id-xyz")
        assert r.status_code == 404


# ---------- Streams ----------
class TestStreams:
    def test_get_streams(self, client):
        r = client.get(f"{API}/streams")
        assert r.status_code == 200
        streams = r.json()
        assert len(streams) == 4
        # Live first
        assert streams[0]["is_live"] is True
        _no_mongo_id(streams)

    def test_get_live_streams(self, client):
        r = client.get(f"{API}/streams/live")
        assert r.status_code == 200
        live = r.json()
        assert len(live) >= 1
        assert all(s["is_live"] is True for s in live)


# ---------- News ----------
class TestNews:
    def test_get_news(self, client):
        r = client.get(f"{API}/news")
        assert r.status_code == 200
        posts = r.json()
        assert len(posts) == 4
        # sorted desc by published_at
        dates = [p["published_at"] for p in posts]
        assert dates == sorted(dates, reverse=True)
        _no_mongo_id(posts)


# ---------- Gameplay ----------
class TestGameplay:
    def test_get_gameplay(self, client):
        r = client.get(f"{API}/gameplay")
        assert r.status_code == 200
        steps = r.json()
        assert len(steps) == 5
        orders = [s["order"] for s in steps]
        assert orders == sorted(orders)
        assert orders == [1, 2, 3, 4, 5]
        _no_mongo_id(steps)
