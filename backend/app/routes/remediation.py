from fastapi import APIRouter
from datetime import datetime

from app.data.remediation_history import history

from app.services.remediation_service import (
    restart_nginx,
    cleanup_logs,
    reboot_instance
)

router = APIRouter()


@router.post("/restart-nginx")
def restart(payload: dict):

    instance_id = payload["instance_id"]

    response = restart_nginx(instance_id)

    history.append({

        "action": "restart-nginx",

        "status": "completed",

        "timestamp": str(datetime.utcnow())
    })

    return {
        "status": "executed",
        "action": "restart_nginx",
        "response": str(response)
    }


@router.post("/cleanup-logs")
def cleanup(payload: dict):

    instance_id = payload["instance_id"]

    response = cleanup_logs(instance_id)

    history.append({

        "action": "cleanup-logs",

        "status": "completed",

        "timestamp": str(datetime.utcnow())
    })

    return {
        "status": "executed",
        "action": "cleanup_logs",
        "response": str(response)
    }


@router.post("/reboot-instance")
def reboot(payload: dict):

    instance_id = payload["instance_id"]

    response = reboot_instance(instance_id)

    history.append({

        "action": "reboot-instance",

        "status": "completed",

        "timestamp": str(datetime.utcnow())
    })

    return {
        "status": "executed",
        "action": "reboot_instance",
        "response": str(response)
    }