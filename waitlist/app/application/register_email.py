from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime

from app.application.waitlist_repository import WaitlistRepository
from app.domain.email_address import EmailAddress
from app.domain.language import Language
from app.domain.waitlist_entry import WaitlistEntry


@dataclass(frozen=True, slots=True)
class RegisterEmail:
    """Use case for registering an email address in the waitlist repository."""

    waitlist_repository: WaitlistRepository
    get_current_time_utc: Callable[[], datetime]

    def execute(self, raw_email: str, language: Language) -> None:
        """Registers an email address in the waitlist repository."""
        entry = WaitlistEntry(
            email_address=EmailAddress.parse(raw_email),
            language=language,
            registered_at_utc=self.get_current_time_utc(),
        )
        self.waitlist_repository.add_if_absent(entry)
