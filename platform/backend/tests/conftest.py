import pytest
from fastapi.testclient import TestClient

from app.deps import _repository_singleton
from app.main import app


@pytest.fixture(autouse=True)
def fresh_in_memory_repo():
    """Each test gets a brand-new InMemoryLeadsRepository (fresh demo seed,
    no leads/chats leaking between tests)."""
    _repository_singleton.cache_clear()
    yield
    _repository_singleton.cache_clear()


@pytest.fixture
def client():
    return TestClient(app)


DEMO_CLIENT_ID = "demo-fence-co"
