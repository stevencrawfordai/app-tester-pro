from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, HTTPException, status

from app.config import Settings, get_settings
from app.deps import get_repository
from app.models import ChatMessageIn, ChatMessageOut, ChatTurn
from app.repository import LeadsRepository
from app.services.groq_service import GroqError, get_chat_completion
from app.services.pipeline import classify_urgency

router = APIRouter(prefix="/businesses/{client_id}/chat", tags=["chat"])


@router.post("", response_model=ChatMessageOut)
async def send_chat_message(
    client_id: str,
    payload: ChatMessageIn,
    repo: LeadsRepository = Depends(get_repository),
    settings: Settings = Depends(get_settings),
) -> ChatMessageOut:
    """Public — the Groq-powered widget on the template site."""
    business = repo.get_business_config(client_id)
    if business is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Unknown client_id")

    urgency = classify_urgency(payload.message, business.vertical)
    history = repo.list_chat_turns(client_id, payload.session_id)

    user_turn = ChatTurn(
        id=str(uuid.uuid4()),
        client_id=client_id,
        session_id=payload.session_id,
        role="user",
        content=payload.message,
        urgency=urgency,
    )
    repo.add_chat_turn(client_id, user_turn)

    try:
        reply_text = await get_chat_completion(
            settings=settings,
            business=business,
            history=history,
            user_message=payload.message,
        )
    except GroqError as exc:
        raise HTTPException(
            status.HTTP_502_BAD_GATEWAY, f"Chatbot is temporarily unavailable: {exc}"
        ) from exc

    assistant_turn = ChatTurn(
        id=str(uuid.uuid4()),
        client_id=client_id,
        session_id=payload.session_id,
        role="assistant",
        content=reply_text,
    )
    repo.add_chat_turn(client_id, assistant_turn)

    return ChatMessageOut(
        session_id=payload.session_id, reply=reply_text, urgency=urgency
    )
