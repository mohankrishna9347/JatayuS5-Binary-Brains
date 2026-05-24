from fastapi import APIRouter

from app.data.remediation_history import history

router = APIRouter()


@router.get("/")
def remediation_history():

    return {
        "history": history
    }