from __future__ import annotations

import uuid
from abc import ABC, abstractmethod

from app.models import BusinessConfig, ChatTurn, Lead, PipelineStage


class LeadsRepository(ABC):
    """Everything that touches Firestore goes through this interface.

    Enforces ARCHITECTURE.md's "nothing talks to the database except the
    backend" rule at the code level: routers never import google.cloud.firestore
    directly, only this interface.
    """

    @abstractmethod
    def get_business_config(self, client_id: str) -> BusinessConfig | None: ...

    @abstractmethod
    def create_lead(self, client_id: str, lead: Lead) -> Lead: ...

    @abstractmethod
    def list_leads(self, client_id: str) -> list[Lead]: ...

    @abstractmethod
    def get_lead(self, client_id: str, lead_id: str) -> Lead | None: ...

    @abstractmethod
    def update_lead_stage(
        self, client_id: str, lead_id: str, stage: PipelineStage
    ) -> Lead | None: ...

    @abstractmethod
    def add_chat_turn(self, client_id: str, turn: ChatTurn) -> ChatTurn: ...

    @abstractmethod
    def list_chat_turns(self, client_id: str, session_id: str) -> list[ChatTurn]: ...


class InMemoryLeadsRepository(LeadsRepository):
    """Fake used for local dev without GCP credentials and for tests.

    Seeded with the Fence Co demo business so /chat and /leads are usable
    out of the box with `use_in_memory_store=true` (the default).
    """

    def __init__(self) -> None:
        self._businesses: dict[str, BusinessConfig] = {}
        self._leads: dict[str, dict[str, Lead]] = {}
        self._chats: dict[str, list[ChatTurn]] = {}
        self._seed_demo_business()

    def _seed_demo_business(self) -> None:
        demo = BusinessConfig(
            client_id="demo-fence-co",
            vertical="fence-lead-gen",
            business_name="Demo Fence Co",
            phone="6195551234",
            phone_display="(619) 555-1234",
            service_area="San Diego County, CA",
            brand_color_primary="#3B5323",
            logo_url="",
            owner_email="demo@example.com",
            hours="Mon-Fri 7am-6pm, Sat 8am-2pm",
            services=[
                "Wood Fencing",
                "Vinyl Fencing",
                "Chain Link",
                "Gate Installation",
                "Fence Repair",
            ],
        )
        self._businesses[demo.client_id] = demo
        self._leads[demo.client_id] = {}

    def get_business_config(self, client_id: str) -> BusinessConfig | None:
        return self._businesses.get(client_id)

    def create_lead(self, client_id: str, lead: Lead) -> Lead:
        self._leads.setdefault(client_id, {})
        stored = lead.model_copy(update={"id": lead.id or str(uuid.uuid4())})
        self._leads[client_id][stored.id] = stored
        return stored

    def list_leads(self, client_id: str) -> list[Lead]:
        return list(self._leads.get(client_id, {}).values())

    def get_lead(self, client_id: str, lead_id: str) -> Lead | None:
        return self._leads.get(client_id, {}).get(lead_id)

    def update_lead_stage(
        self, client_id: str, lead_id: str, stage: PipelineStage
    ) -> Lead | None:
        lead = self.get_lead(client_id, lead_id)
        if lead is None:
            return None
        from app.models import utcnow

        updated = lead.model_copy(
            update={"pipeline_stage": stage, "stage_updated_at": utcnow()}
        )
        self._leads[client_id][lead_id] = updated
        return updated

    def add_chat_turn(self, client_id: str, turn: ChatTurn) -> ChatTurn:
        self._chats.setdefault(client_id, []).append(turn)
        return turn

    def list_chat_turns(self, client_id: str, session_id: str) -> list[ChatTurn]:
        return [
            t for t in self._chats.get(client_id, []) if t.session_id == session_id
        ]


class FirestoreLeadsRepository(LeadsRepository):
    """Real implementation — /businesses/{client_id}/leads|chats subcollections.

    Requires google.cloud.firestore application-default credentials, which
    this dev environment does not have; exercised in a deployed environment
    only. Kept import-light so this module can be imported (but not
    instantiated) without the google-cloud-firestore extra present.
    """

    def __init__(self, project_id: str) -> None:
        from google.cloud import firestore  # imported lazily, see docstring

        self._db = firestore.Client(project=project_id)

    def get_business_config(self, client_id: str) -> BusinessConfig | None:
        doc = self._db.collection("businesses").document(client_id).get()
        if not doc.exists:
            return None
        return BusinessConfig(**doc.to_dict())

    def _leads_collection(self, client_id: str):
        return self._db.collection("businesses").document(client_id).collection(
            "leads"
        )

    def create_lead(self, client_id: str, lead: Lead) -> Lead:
        lead_id = lead.id or self._leads_collection(client_id).document().id
        stored = lead.model_copy(update={"id": lead_id})
        self._leads_collection(client_id).document(lead_id).set(
            stored.model_dump(mode="json")
        )
        return stored

    def list_leads(self, client_id: str) -> list[Lead]:
        docs = self._leads_collection(client_id).stream()
        return [Lead(**d.to_dict()) for d in docs]

    def get_lead(self, client_id: str, lead_id: str) -> Lead | None:
        doc = self._leads_collection(client_id).document(lead_id).get()
        if not doc.exists:
            return None
        return Lead(**doc.to_dict())

    def update_lead_stage(
        self, client_id: str, lead_id: str, stage: PipelineStage
    ) -> Lead | None:
        from google.cloud import firestore

        ref = self._leads_collection(client_id).document(lead_id)
        if not ref.get().exists:
            return None
        ref.update(
            {
                "pipeline_stage": stage.value,
                "stage_updated_at": firestore.SERVER_TIMESTAMP,
            }
        )
        return self.get_lead(client_id, lead_id)

    def _chats_collection(self, client_id: str):
        return self._db.collection("businesses").document(client_id).collection(
            "chats"
        )

    def add_chat_turn(self, client_id: str, turn: ChatTurn) -> ChatTurn:
        turn_id = turn.id or self._chats_collection(client_id).document().id
        stored = turn.model_copy(update={"id": turn_id})
        self._chats_collection(client_id).document(turn_id).set(
            stored.model_dump(mode="json")
        )
        return stored

    def list_chat_turns(self, client_id: str, session_id: str) -> list[ChatTurn]:
        docs = (
            self._chats_collection(client_id)
            .where("session_id", "==", session_id)
            .order_by("created_at")
            .stream()
        )
        return [ChatTurn(**d.to_dict()) for d in docs]
