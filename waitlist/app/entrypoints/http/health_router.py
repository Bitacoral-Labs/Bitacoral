from fastapi import APIRouter

health_router = APIRouter()


@health_router.get("/health")
def get_health_status() -> dict[str, str]:
    """Returns the health status of the service."""
    return {"status": "ok"}
