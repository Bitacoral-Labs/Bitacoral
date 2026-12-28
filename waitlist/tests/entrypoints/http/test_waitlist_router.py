from datetime import UTC, datetime

import pytest
from fastapi import status
from fastapi.testclient import TestClient

from app.application.register_email import RegisterEmail
from app.domain.email_address import EmailAddress
from app.domain.language import Language
from app.entrypoints.http.create_app import create_app
from tests.application.in_memory_waitlist_repository import InMemoryWaitlistRepository

REGISTRATION_DATE_UTC = datetime(2027, 1, 15, 18, 30, tzinfo=UTC)


@pytest.fixture
def repository() -> InMemoryWaitlistRepository:
    """Create an in-memory waitlist repository for testing."""
    return InMemoryWaitlistRepository()


@pytest.fixture
def client(repository: InMemoryWaitlistRepository) -> TestClient:
    """Create a TestClient for the FastAPI application with the in-memory repository."""
    register_email = RegisterEmail(repository, get_current_time_utc=lambda: REGISTRATION_DATE_UTC)
    return TestClient(create_app(register_email))


def test_join_waitlist_register_email(
    client: TestClient, repository: InMemoryWaitlistRepository
) -> None:
    """Test that a user can join the waitlist by providing their email and preferred language."""
    response = client.post("/waitlist", json={"email": "ana@example.com", "language": "en"})

    assert response.status_code == status.HTTP_204_NO_CONTENT
    [stored_entry] = repository.entries.values()
    assert stored_entry.email_address == EmailAddress.parse("ana@example.com")
    assert stored_entry.language is Language.ENGLISH


def test_join_waitlist_does_not_reveal_that_an_email_is_already_registered(
    client: TestClient, repository: InMemoryWaitlistRepository
) -> None:
    """Test that the API does not reveal whether an email is already registered in the waitlist."""
    request_body = {"email": "ana@example.com", "language": "es"}
    first_response = client.post("/waitlist", json=request_body)
    second_response = client.post("/waitlist", json=request_body)

    assert second_response.status_code == first_response.status_code
    assert second_response.content == first_response.content
    assert len(repository.entries) == 1


@pytest.mark.parametrize(
    "invalid_body",
    [
        {"email": "ana@localhost", "language": "es"},
        {"email": "ana@example.com", "language": "fr"},
        {"email": "ana@example.com"},
        {"language": "es"},
    ],
)
def test_join_waitlist_rejects_invalid_data(
    client: TestClient,
    repository: InMemoryWaitlistRepository,
    invalid_body: dict[str, str],
) -> None:
    """Test that invalid or incomplete data is rejected and nothing is stored."""
    response = client.post("/waitlist", json=invalid_body)

    assert response.status_code == status.HTTP_422_UNPROCESSABLE_CONTENT
    assert repository.entries == {}
