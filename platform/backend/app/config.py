from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    environment: str = "local"
    gcp_project_id: str = ""
    firebase_project_id: str = ""

    # Placeholder — replace via Secret Manager in deployed environments,
    # or a local .env for dev. Never commit a real key.
    groq_api_key: str = "REPLACE_WITH_GROQ_API_KEY"
    groq_model: str = "llama-3.3-70b-versatile"
    groq_api_base: str = "https://api.groq.com/openai/v1"

    stripe_secret_key: str = "REPLACE_WITH_STRIPE_SECRET_KEY"

    # When true, uses an in-process fake instead of real Firestore/Firebase —
    # for local dev without GCP credentials and for tests. Deployed
    # environments (staging/production) must set this to false.
    use_in_memory_store: bool = True

    cors_allow_origins: list[str] = ["*"]

    @property
    def is_local_like(self) -> bool:
        return self.environment in ("local", "test")


@lru_cache
def get_settings() -> Settings:
    return Settings()
