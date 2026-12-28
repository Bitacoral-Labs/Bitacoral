from datetime import UTC, datetime

import pytest
from fastapi import status
from fastapi.testclient import TestClient

from app.application.register_email import RegisterEmail
from app.entrypoints.http.create_app import create_app
from tests.application.in_memory_waitlist_repository import InMemoryWaitlistRepository

REGISTRATION_DATE_UTC = datetime(2027, 1, 15, 18, 30, tzinfo=UTC)


@pytest.fixture
def client() -> TestClient:
    """Create a TestClient for the FastAPI application with an in-memory waitlist repository."""
    register_email = RegisterEmail(
        InMemoryWaitlistRepository(), get_current_time_utc=lambda: REGISTRATION_DATE_UTC
    )
    return TestClient(create_app(register_email))


def build_preflight_headers(origin: str) -> dict[str, str]:
    """Build headers for a CORS preflight request."""
    return {
        "Origin": origin,
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "Content-Type",
    }


@pytest.mark.parametrize("allowed_origin", ["https://bitacoral.com", "http://localhost:5173"])
def test_preflight_accepts_the_landing_page(client: TestClient, allowed_origin: str) -> None:
    """Test that the CORS preflight request is accepted for allowed origins."""
    response = client.options("/waitlist", headers=build_preflight_headers(allowed_origin))

    assert response.status_code == status.HTTP_200_OK
    assert response.headers["access-control-allow-origin"] == allowed_origin


@pytest.mark.parametrize(
    "unknown_origin",
    [
        "https://example.com",
        "http://bitacoral.com",
        "https://bitacoral.com.example.com",
    ],
)
def test_preflight_rejects_other_websites(client: TestClient, unknown_origin: str) -> None:
    """Test that the browser gets no permission to send the form from another website."""
    response = client.options("/waitlist", headers=build_preflight_headers(unknown_origin))

    assert response.status_code == status.HTTP_400_BAD_REQUEST
    assert "access-control-allow-origin" not in response.headers


def test_join_waitlist_response_can_be_read_by_the_landing(client: TestClient) -> None:
    """Test that the real response also carries the permission, not only the preflight."""
    response = client.post(
        "/waitlist",
        json={"email": "ana@example.com", "language": "es"},
        headers={"Origin": "https://bitacoral.com"},
    )

    assert response.status_code == status.HTTP_204_NO_CONTENT
    assert response.headers["access-control-allow-origin"] == "https://bitacoral.com"
