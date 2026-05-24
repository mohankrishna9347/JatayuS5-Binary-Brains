from app.services.gemini_service import analyze_incident


def generate_rca(
    alarm_name,
    metric,
    value,
    threshold="Unknown",
    resource_name="Unknown",
    timestamp="Unknown"
):

    analysis = analyze_incident(
        alarm_name=alarm_name,
        metric=metric,
        value=value,
        threshold=threshold,
        resource_name=resource_name,
        timestamp=timestamp
    )

    return {
        "alarm": alarm_name,
        "metric": metric,
        "value": value,
        "threshold": threshold,
        "resource_name": resource_name,
        "timestamp": timestamp,
        "analysis": analysis
    }