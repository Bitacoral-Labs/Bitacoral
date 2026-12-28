from datetime import UTC, datetime

import pytest

from app.application.delete_email import DeleteEmail
from app.domain.email_address import EmailAddress, InvalidEmailAddressError
from app.domain.language import Language
from app.domain.waitlist_entry import WaitlistEntry
from tests.application.in_memory_waitlist_repository import InMemoryWaitlistRepository


def create_repository_with(*raw_emails: str) -> InMemoryWaitlistRepository:
    """Creates an in-memory waitlist repository pre-populated with the given email addresses."""
    repository = InMemoryWaitlistRepository()
    for raw_email in raw_emails:
        repository.add_if_absent(
            WaitlistEntry(
                email_address=EmailAddress.parse(raw_email),
                language=Language.SPANISH,
                registered_at_utc=datetime(2027, 1, 15, tzinfo=UTC),
            )
        )
    return repository


def test_delete_removes_only_the_requested_email() -> None:
    """Tests that deleting an email address removes only the requested email from the repository."""
    repository = create_repository_with("ana@example.com", "luis@example.com")

    was_deleted = DeleteEmail(repository).execute("Ana@Example.com")

    assert was_deleted is True
    assert list(repository.entries) == [EmailAddress.parse("luis@example.com")]


def test_delete_reports_when_the_email_is_not_registered() -> None:
    """Tests that deleting an email address that is not registered returns False and does not"""
    repository = create_repository_with("luis@example.com")

    was_deleted = DeleteEmail(repository).execute("ana@example.com")

    assert was_deleted is False
    assert list(repository.entries) == [EmailAddress.parse("luis@example.com")]


def test_delete_rejects_an_invalid_email() -> None:
    """Tests that deleting an invalid email address raises an exception and does not modify the
    repository."""
    with pytest.raises(InvalidEmailAddressError):
        DeleteEmail(create_repository_with()).execute("ana@localhost")
