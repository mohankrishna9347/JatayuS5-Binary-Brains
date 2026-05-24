from fastapi import APIRouter
from datetime import datetime
import random

router = APIRouter()

sample_logs = [

    {
        "timestamp": str(datetime.utcnow()),
        "service": "nginx",
        "level": "ERROR",
        "message": "502 Bad Gateway detected"
    },

    {
        "timestamp": str(datetime.utcnow()),
        "service": "system",
        "level": "WARNING",
        "message": "CPU utilization exceeded threshold"
    },

    {
        "timestamp": str(datetime.utcnow()),
        "service": "remediation-engine",
        "level": "INFO",
        "message": "Nginx restart remediation executed"
    },

    {
        "timestamp": str(datetime.utcnow()),
        "service": "ai-engine",
        "level": "INFO",
        "message": "AI RCA generated successfully"
    }
]


@router.get("/")
def get_logs():

    return {
        "count": len(sample_logs),
        "logs": sample_logs
    }