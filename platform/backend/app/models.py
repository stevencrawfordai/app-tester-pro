from __future__ import annotations

import enum
from datetime import datetime, timezone

from pydantic import BaseModel, Field


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class PipelineStage(str, enum.Enum):
    NEW = "new"
    CONTACTED = "contacted"
    QUOTED = "quoted"
    WON = "won"
    LOST = "lost"


class Urgency(str, enum.Enum):
    URGENT = "urgent"
    STANDARD = "standard"


class LeadSource(str, enum.Enum):
    FORM = "form"
    CHAT = "chat"


class LeadCreate(BaseModel):
    name: str
    phone: str | None = None
    email: str | None = None
    message: str
    source: LeadSource = LeadSource.FORM


class Lead(BaseModel):
    id: str
    client_id: str
    name: str
    phone: str | None = None
    email: str | None = None
    message: str
    source: LeadSource
    pipeline_stage: PipelineStage = PipelineStage.NEW
    urgency: Urgency = Urgency.STANDARD
    created_at: datetime = Field(default_factory=utcnow)
    stage_updated_at: datetime = Field(default_factory=utcnow)


class LeadStageUpdate(BaseModel):
    pipeline_stage: PipelineStage


class ChatMessageIn(BaseModel):
    session_id: str
    message: str


class ChatMessageOut(BaseModel):
    session_id: str
    reply: str
    urgency: Urgency


class ChatTurn(BaseModel):
    id: str
    client_id: str
    session_id: str
    role: str  # "user" | "assistant"
    content: str
    urgency: Urgency | None = None
    created_at: datetime = Field(default_factory=utcnow)


class BusinessConfig(BaseModel):
    schema_version: str = "1.0"
    client_id: str
    vertical: str = "fence-lead-gen"
    business_name: str
    phone: str
    phone_display: str
    service_area: str
    brand_color_primary: str
    logo_url: str = ""
    owner_email: str
    hours: str
    services: list[str] = Field(default_factory=list)
