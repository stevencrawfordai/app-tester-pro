from __future__ import annotations

import httpx

from app.config import Settings
from app.models import BusinessConfig, ChatTurn


def build_system_prompt(business: BusinessConfig) -> str:
    services = ", ".join(business.services) if business.services else "general services"
    return (
        f"You are the helpful AI assistant embedded on {business.business_name}'s "
        f"website, a fencing contractor serving {business.service_area}. "
        f"Services offered: {services}. Business hours: {business.hours}. "
        f"Phone: {business.phone_display}.\n\n"
        "Answer visitor questions about these services, pricing ranges in general "
        "terms only (never invent exact quotes), service area, and hours. If the "
        "visitor describes a fence emergency (storm damage, a fence that fell and "
        "is a safety/security risk, an escaped pet), tell them clearly to call "
        f"{business.phone_display} right away in addition to your reply. "
        "Keep replies concise (2-4 sentences) and always steer toward booking a "
        "free quote via the contact form. Never invent business details not given "
        "above, and never state or imply projected revenue or income figures."
    )


class GroqError(RuntimeError):
    pass


async def get_chat_completion(
    *,
    settings: Settings,
    business: BusinessConfig,
    history: list[ChatTurn],
    user_message: str,
) -> str:
    messages = [{"role": "system", "content": build_system_prompt(business)}]
    for turn in history:
        role = "user" if turn.role == "user" else "assistant"
        messages.append({"role": role, "content": turn.content})
    messages.append({"role": "user", "content": user_message})

    async with httpx.AsyncClient(base_url=settings.groq_api_base, timeout=20.0) as client:
        response = await client.post(
            "/chat/completions",
            headers={"Authorization": f"Bearer {settings.groq_api_key}"},
            json={
                "model": settings.groq_model,
                "messages": messages,
                "temperature": 0.4,
                "max_tokens": 300,
            },
        )

    if response.status_code != 200:
        raise GroqError(f"Groq API error {response.status_code}: {response.text}")

    data = response.json()
    try:
        return data["choices"][0]["message"]["content"].strip()
    except (KeyError, IndexError) as exc:
        raise GroqError(f"Unexpected Groq response shape: {data}") from exc
