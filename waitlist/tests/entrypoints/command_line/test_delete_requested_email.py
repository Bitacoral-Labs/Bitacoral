from datetime import UTC, datetime

import pytest

from app.application.delete_email import DeleteEmail
from app.domain.email_address import EmailAddress
from app.domain.language import Language
from app.domain.waitlist_entry import WaitlistEntry
from app.entrypoints.command_line.delete_requested_email import delete_requested_email
from tests.application.in_memory_waitlist_repository import InMemoryWaitlistRepository

ANA = EmailAddress.parse("ana@example.com")
REGISTRATION_DATE_UTC = datetime(2027, 1, 15, tzinfo=UTC)


@pytest.mark.parametrize(
    ("typed_email", "expected_message", "expected_emails"),
    [
        ("Ana@Example.com", "The email was deleted.", []),
        ("luis@example.com", "That email is not in the waitlist.", [ANA]),
        ("not-an-email", "That email is not valid. Nothing was deleted.", [ANA]),
    ],
)
def test_delete_requested_email_shows_the_result(
    monkeypatch: pytest.MonkeyPatch,
    capsys: pytest.CaptureFixture[str],
    typed_email: str,
    expected_message: str,
    expected_emails: list[EmailAddress],
) -> None:
    """Test the three possible answers when the waitlist only has Ana's email."""
    repository = InMemoryWaitlistRepository()
    repository.add_if_absent(WaitlistEntry(ANA, Language.SPANISH, REGISTRATION_DATE_UTC))
    monkeypatch.setattr("builtins.input", lambda _question: typed_email)

    delete_requested_email(DeleteEmail(repository))

    assert capsys.readouterr().out.strip() == expected_message
    assert list(repository.entries) == expected_emails
