from dataclasses import dataclass

from app.application.waitlist_repository import WaitlistRepository
from app.domain.email_address import EmailAddress


@dataclass(frozen=True, slots=True)
class DeleteEmail:
    """Use case for deleting an email address from the waitlist."""

    waitlist_repository: WaitlistRepository

    def execute(self, raw_email: str) -> bool:
        """Deletes an email address from the waitlist."""
        email_address = EmailAddress.parse(raw_email)
        return self.waitlist_repository.delete(email_address)
