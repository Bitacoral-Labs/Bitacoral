from datetime import UTC, datetime

from fastapi import status
from fastapi.testclient import TestClient

from app.application.register_email import RegisterEmail
from app.entrypoints.http.create_app import create_app
from tests.application.in_memory_waitlist_repository import InMemoryWaitlistRepository


def test_health_reports_that_the_service_is_running() -> None:
    """Test that the health endpoint reports that the service is running."""
    register_email = RegisterEmail(
        InMemoryWaitlistRepository(), get_current_time_utc=lambda: datetime.now(tz=UTC)
    )
    client = TestClient(create_app(register_email))

    response = client.get("/health")

    assert response.status_code == status.HTTP_200_OK
    assert response.json() == {"status": "ok"}
