from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, HTTPException, status

from app.deps import get_current_client_id, get_repository
from app.models import Lead, LeadCreate, LeadStageUpdate, PipelineStage
from app.repository import LeadsRepository
from app.services.pipeline import classify_urgency

router = APIRouter(prefix="/businesses/{client_id}/leads", tags=["leads"])


def _require_business(repo: LeadsRepository, client_id: str):
    business = repo.get_business_config(client_id)
    if business is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Unknown client_id")
    return business


def _require_owner(client_id: str, authenticated_client_id: str) -> None:
    if client_id != authenticated_client_id:
        raise HTTPException(
            status.HTTP_403_FORBIDDEN, "Not authorized for this business"
        )


@router.post("", response_model=Lead, status_code=status.HTTP_201_CREATED)
def create_lead(
    client_id: str,
    payload: LeadCreate,
    repo: LeadsRepository = Depends(get_repository),
) -> Lead:
    """Public — a visitor submitting the template site's contact/quote form."""
    business = _require_business(repo, client_id)
    lead = Lead(
        id=str(uuid.uuid4()),
        client_id=client_id,
        name=payload.name,
        phone=payload.phone,
        email=payload.email,
        message=payload.message,
        source=payload.source,
        pipeline_stage=PipelineStage.NEW,
        urgency=classify_urgency(payload.message, business.vertical),
    )
    return repo.create_lead(client_id, lead)


@router.get("", response_model=list[Lead])
def list_leads(
    client_id: str,
    repo: LeadsRepository = Depends(get_repository),
    authenticated_client_id: str = Depends(get_current_client_id),
) -> list[Lead]:
    """Dashboard-only — requires the caller's Firebase token to own this business."""
    _require_owner(client_id, authenticated_client_id)
    _require_business(repo, client_id)
    return repo.list_leads(client_id)


@router.get("/{lead_id}", response_model=Lead)
def get_lead(
    client_id: str,
    lead_id: str,
    repo: LeadsRepository = Depends(get_repository),
    authenticated_client_id: str = Depends(get_current_client_id),
) -> Lead:
    _require_owner(client_id, authenticated_client_id)
    lead = repo.get_lead(client_id, lead_id)
    if lead is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Lead not found")
    return lead


@router.patch("/{lead_id}/stage", response_model=Lead)
def update_lead_stage(
    client_id: str,
    lead_id: str,
    payload: LeadStageUpdate,
    repo: LeadsRepository = Depends(get_repository),
    authenticated_client_id: str = Depends(get_current_client_id),
) -> Lead:
    """Dashboard-only — moves a lead's Kanban column."""
    _require_owner(client_id, authenticated_client_id)
    lead = repo.update_lead_stage(client_id, lead_id, payload.pipeline_stage)
    if lead is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Lead not found")
    return lead
