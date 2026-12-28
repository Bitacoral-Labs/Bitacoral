from datetime import UTC, datetime

import pytest

from app.application.register_email import RegisterEmail
from app.domain.email_address import EmailAddress, InvalidEmailAddressError
from app.domain.language import Language
from app.domain.waitlist_entry import WaitlistEntry
from tests.application.in_memory_waitlist_repository import InMemoryWaitlistRepository

FIRST_DATE_UTC = datetime(2027, 1, 15, 18, 30, tzinfo=UTC)
SECOND_DATE_UTC = datetime(2027, 1, 20, 9, 0, tzinfo=UTC)


def test_register_stores_the_email_language_and_date() -> None:
    """Tests that registering an email address stores the correct language
    and registration date in the repository."""
    repository = InMemoryWaitlistRepository()
    register_email = RegisterEmail(repository, get_current_time_utc=lambda: FIRST_DATE_UTC)

    register_email.execute("ana@example.com", Language.SPANISH)

    email_address = EmailAddress.parse("ana@example.com")
    assert repository.entries == {
        email_address: WaitlistEntry(
            email_address=email_address,
            language=Language.SPANISH,
            registered_at_utc=FIRST_DATE_UTC,
        )
    }


def test_register_keeps_the_first_date_when_register() -> None:
    """Tests that registering the same email address again does not overwrite"""
    repository = InMemoryWaitlistRepository()
    first_registration = RegisterEmail(repository, get_current_time_utc=lambda: FIRST_DATE_UTC)
    second_registration = RegisterEmail(repository, get_current_time_utc=lambda: SECOND_DATE_UTC)

    first_registration.execute("ana@example.com", Language.SPANISH)
    second_registration.execute("Ana@example.com", Language.ENGLISH)

    [stored_entry] = repository.entries.values()
    assert stored_entry.registered_at_utc == FIRST_DATE_UTC
    assert stored_entry.language is Language.SPANISH


def test_register_does_not_store_invalid_email() -> None:
    """Tests that registering an invalid email address raises an exception and does not store it in
    the repository."""
    repository = InMemoryWaitlistRepository()
    register_email = RegisterEmail(repository, get_current_time_utc=lambda: FIRST_DATE_UTC)

    with pytest.raises(InvalidEmailAddressError):
        register_email.execute("ana@localhost", Language.SPANISH)

    assert repository.entries == {}
