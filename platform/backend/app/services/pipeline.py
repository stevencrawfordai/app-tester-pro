from __future__ import annotations

from app.models import Urgency

# Per-vertical urgency keywords (ARCHITECTURE.md: "urgency ... defined
# per-vertical in that template's chatbot logic"). Fence-lead-gen only for
# now — new verticals add their own list here rather than a shared one,
# since "urgent" means something different per business type.
_URGENCY_KEYWORDS: dict[str, list[str]] = {
    "fence-lead-gen": [
        "emergency",
        "asap",
        "urgent",
        "today",
        "right away",
        "fell down",
        "fell over",
        "collapsed",
        "storm",
        "safety",
        "dog got out",
        "dog escaped",
        "security",
    ],
}


def classify_urgency(message: str, vertical: str = "fence-lead-gen") -> Urgency:
    text = message.lower()
    keywords = _URGENCY_KEYWORDS.get(vertical, [])
    if any(keyword in text for keyword in keywords):
        return Urgency.URGENT
    return Urgency.STANDARD
