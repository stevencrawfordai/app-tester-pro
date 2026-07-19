from tests.conftest import DEMO_CLIENT_ID

AUTH_HEADERS = {"X-Debug-Client-Id": DEMO_CLIENT_ID}


def test_create_lead_public_no_auth_required(client):
    resp = client.post(
        f"/businesses/{DEMO_CLIENT_ID}/leads",
        json={"name": "Jane Homeowner", "phone": "6195559999", "message": "Need a quote for wood fencing"},
    )
    assert resp.status_code == 201
    body = resp.json()
    assert body["pipeline_stage"] == "new"
    assert body["urgency"] == "standard"
    assert body["client_id"] == DEMO_CLIENT_ID


def test_create_lead_unknown_client_404(client):
    resp = client.post(
        "/businesses/does-not-exist/leads",
        json={"name": "Jane", "message": "hi"},
    )
    assert resp.status_code == 404


def test_create_lead_urgent_message_tagged(client):
    resp = client.post(
        f"/businesses/{DEMO_CLIENT_ID}/leads",
        json={"name": "Bob", "message": "My fence fell down in the storm, this is an emergency!"},
    )
    assert resp.status_code == 201
    assert resp.json()["urgency"] == "urgent"


def test_list_leads_requires_auth(client):
    resp = client.get(f"/businesses/{DEMO_CLIENT_ID}/leads")
    assert resp.status_code == 401


def test_list_leads_rejects_other_client(client):
    resp = client.get(
        f"/businesses/{DEMO_CLIENT_ID}/leads",
        headers={"X-Debug-Client-Id": "someone-else"},
    )
    assert resp.status_code == 403


def test_list_leads_returns_created_leads(client):
    client.post(
        f"/businesses/{DEMO_CLIENT_ID}/leads",
        json={"name": "Jane", "message": "Need a quote"},
    )
    resp = client.get(f"/businesses/{DEMO_CLIENT_ID}/leads", headers=AUTH_HEADERS)
    assert resp.status_code == 200
    leads = resp.json()
    assert len(leads) == 1
    assert leads[0]["name"] == "Jane"


def test_update_lead_stage(client):
    create = client.post(
        f"/businesses/{DEMO_CLIENT_ID}/leads",
        json={"name": "Jane", "message": "Need a quote"},
    )
    lead_id = create.json()["id"]

    resp = client.patch(
        f"/businesses/{DEMO_CLIENT_ID}/leads/{lead_id}/stage",
        json={"pipeline_stage": "contacted"},
        headers=AUTH_HEADERS,
    )
    assert resp.status_code == 200
    assert resp.json()["pipeline_stage"] == "contacted"


def test_update_lead_stage_rejects_invalid_value(client):
    create = client.post(
        f"/businesses/{DEMO_CLIENT_ID}/leads",
        json={"name": "Jane", "message": "Need a quote"},
    )
    lead_id = create.json()["id"]

    resp = client.patch(
        f"/businesses/{DEMO_CLIENT_ID}/leads/{lead_id}/stage",
        json={"pipeline_stage": "not-a-real-stage"},
        headers=AUTH_HEADERS,
    )
    assert resp.status_code == 422


def test_update_lead_stage_404_for_missing_lead(client):
    resp = client.patch(
        f"/businesses/{DEMO_CLIENT_ID}/leads/does-not-exist/stage",
        json={"pipeline_stage": "won"},
        headers=AUTH_HEADERS,
    )
    assert resp.status_code == 404
