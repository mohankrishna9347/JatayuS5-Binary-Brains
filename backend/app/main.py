from fastapi import FastAPI
from app.routes import remediation_history
from fastapi.middleware.cors import CORSMiddleware

from app.routes.incidents import (
    router as incident_router
)

from app.routes.remediation import (
    router as remediation_router
)

from app.routes.metrics import (
    router as metrics_router
)

from app.routes.logs import (
    router as logs_router
)
from app.routes.alarms import (
    router as alarms_router
)

app = FastAPI(
    title="Dynamic IT Ops Orchestrator"
)

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)

app.include_router(
    incident_router,
    prefix="/incidents",
    tags=["Incidents"]
)

app.include_router(
    remediation_router,
    prefix="/remediation",
    tags=["Remediation"]
)

app.include_router(
    metrics_router,
    prefix="/metrics",
    tags=["Metrics"]
)

app.include_router(
    logs_router,
    prefix="/logs",
    tags=["Logs"]
)

app.include_router(
    alarms_router,
    prefix="/alarms",
    tags=["Alarms"]
)

app.include_router(
    remediation_history.router,
    prefix="/remediation-history",
    tags=["Remediation History"]
)


@app.get("/")
def root():

    return {
        "message": "Dynamic IT Ops Orchestrator Backend Running"
    }


@app.get("/health")
def health():

    return {
        "status": "healthy"
    }