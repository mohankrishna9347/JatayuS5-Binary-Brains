from fastapi import APIRouter

from app.services.cloudwatch_service import (
    get_live_metrics
)

router = APIRouter()


@router.get("/")
def metrics():

    return get_live_metrics()