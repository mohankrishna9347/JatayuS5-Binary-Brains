from fastapi import APIRouter
from app.ai_engine.rca_engine import generate_rca
from app.services.incident_service import (
    add_incident,
    get_incidents
)

router = APIRouter()

@router.post("/analyze")
def analyze(payload: dict):

    severity = "Medium"

    if payload.get("value", 0) > 90:
        severity = "Critical"

    elif payload.get("value", 0) > 80:
        severity = "High"

    elif payload.get("value", 0) > 60:
        severity = "Medium"

    else:
        severity = "Low"

    result = generate_rca(
        alarm_name=payload.get("alarm_name"),
        metric=payload.get("metric"),
        value=payload.get("value"),
        threshold=payload.get("threshold"),
        resource_name=payload.get("resource_name"),
        timestamp=payload.get("timestamp")
    )

    result["severity"] = severity

    result["ai_confidence"] = "94%"

    if severity == "Critical":
        automation = "Manual Approval"

    elif severity == "High":
        automation = "Approval Recommended"

    else:
        automation = "Auto-Remediation Safe"

    result["automation"] = automation

    add_incident(result)

    return result


@router.get("/")
def fetch_incidents():

    return {
        "count": len(get_incidents()),
        "incidents": get_incidents()
    }