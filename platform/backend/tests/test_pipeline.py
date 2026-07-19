from app.models import Urgency
from app.services.pipeline import classify_urgency


def test_standard_message():
    assert classify_urgency("Can I get a quote for a vinyl fence?") == Urgency.STANDARD


def test_urgent_keyword():
    assert classify_urgency("This is an emergency, please call") == Urgency.URGENT


def test_urgent_case_insensitive():
    assert classify_urgency("EMERGENCY!!") == Urgency.URGENT


def test_unknown_vertical_defaults_standard():
    assert classify_urgency("emergency", vertical="unknown-vertical") == Urgency.STANDARD
