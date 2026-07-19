from __future__ import annotations

from functools import lru_cache


@lru_cache
def get_firebase_app():
    """Lazily initializes the default Firebase Admin app.

    Only imported/called from the auth dependency when a real Bearer token
    needs verifying — never during local/test runs with use_in_memory_store,
    so this never requires credentials in dev.
    """
    import firebase_admin

    from app.config import get_settings

    settings = get_settings()
    try:
        return firebase_admin.get_app()
    except ValueError:
        return firebase_admin.initialize_app(
            options={"projectId": settings.firebase_project_id}
        )
