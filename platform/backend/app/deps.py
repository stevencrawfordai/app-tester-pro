from __future__ import annotations

from functools import lru_cache

from fastapi import Depends, Header, HTTPException, status

from app.config import Settings, get_settings
from app.repository import (
    FirestoreLeadsRepository,
    InMemoryLeadsRepository,
    LeadsRepository,
)


@lru_cache
def _repository_singleton(use_in_memory: bool, project_id: str) -> LeadsRepository:
    if use_in_memory:
        return InMemoryLeadsRepository()
    return FirestoreLeadsRepository(project_id=project_id)


def get_repository(settings: Settings = Depends(get_settings)) -> LeadsRepository:
    return _repository_singleton(settings.use_in_memory_store, settings.gcp_project_id)


def get_current_client_id(
    authorization: str | None = Header(default=None),
    x_debug_client_id: str | None = Header(default=None),
    settings: Settings = Depends(get_settings),
) -> str:
    """Resolves the calling client's business ID from a Firebase Auth token.

    Gates dashboard-only endpoints (list leads, move pipeline stage) per
    ARCHITECTURE.md block 10 — the public template site's own /leads (create)
    and /chat endpoints do NOT use this dependency, since visitors aren't
    authenticated.
    """
    if settings.is_local_like and x_debug_client_id:
        # Local/test convenience only — real Firebase tokens carry the
        # client_id as a custom claim set during provisioning, see
        # infra/terraform/firestore.tf security rules for the same claim.
        return x_debug_client_id

    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or malformed Authorization header",
        )

    id_token = authorization.removeprefix("Bearer ").strip()

    try:
        from firebase_admin import auth as firebase_auth

        from app.firebase_app import get_firebase_app

        decoded = firebase_auth.verify_id_token(id_token, app=get_firebase_app())
    except Exception as exc:  # noqa: BLE001 - surface as 401, not 500
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        ) from exc

    client_id = decoded.get("client_id")
    if not client_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Token is missing the client_id custom claim",
        )
    return client_id
