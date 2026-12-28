from typing import Protocol

from app.domain.waitlist_entry import EmailAddress, WaitlistEntry


class WaitlistRepository(Protocol):
    """Protocol for a waitlist repository."""

    def add_if_absent(self, entry: WaitlistEntry) -> None:
        """Adds a waitlist entry if it is not already present in the repository."""

    def delete(self, email_address: EmailAddress) -> bool:
        """Deletes a waitlist entry by email address. Returns True if the entry was deleted, False
        if it was not found."""
