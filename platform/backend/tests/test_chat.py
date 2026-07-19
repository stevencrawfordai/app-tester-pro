import pytest

import app.routers.chat as chat_router
from tests.conftest import DEMO_CLIENT_ID


@pytest.fixture(autouse=True)
def fake_groq(monkeypatch):
    async def _fake_completion(*, settings, business, history, user_message):
        return f"Fake reply about: {user_message}"

    monkeypatch.setattr(chat_router, "get_chat_completion", _fake_completion)


def test_chat_reply_and_urgency(client):
    resp = client.post(
        f"/businesses/{DEMO_CLIENT_ID}/chat",
        json={"session_id": "sess-1", "message": "Do you install vinyl fencing?"},
    )
    assert resp.status_code == 200
    body = resp.json()
    assert body["reply"] == "Fake reply about: Do you install vinyl fencing?"
    assert body["urgency"] == "standard"


def test_chat_urgent_message(client):
    resp = client.post(
        f"/businesses/{DEMO_CLIENT_ID}/chat",
        json={"session_id": "sess-2", "message": "Emergency, my fence collapsed!"},
    )
    assert resp.status_code == 200
    assert resp.json()["urgency"] == "urgent"


def test_chat_unknown_client_404(client):
    resp = client.post(
        "/businesses/does-not-exist/chat",
        json={"session_id": "sess-3", "message": "hello"},
    )
    assert resp.status_code == 404


def test_chat_history_persists_across_turns(client):
    client.post(
        f"/businesses/{DEMO_CLIENT_ID}/chat",
        json={"session_id": "sess-4", "message": "first message"},
    )
    resp = client.post(
        f"/businesses/{DEMO_CLIENT_ID}/chat",
        json={"session_id": "sess-4", "message": "second message"},
    )
    assert resp.status_code == 200
    assert resp.json()["reply"] == "Fake reply about: second message"


def test_chat_groq_failure_returns_502(client, monkeypatch):
    from app.services.groq_service import GroqError

    async def _boom(*, settings, business, history, user_message):
        raise GroqError("upstream down")

    monkeypatch.setattr(chat_router, "get_chat_completion", _boom)

    resp = client.post(
        f"/businesses/{DEMO_CLIENT_ID}/chat",
        json={"session_id": "sess-5", "message": "hello"},
    )
    assert resp.status_code == 502
