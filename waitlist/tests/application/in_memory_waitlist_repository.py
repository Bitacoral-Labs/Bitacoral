from app.domain.email_address import EmailAddress
from app.domain.waitlist_entry import WaitlistEntry


class InMemoryWaitlistRepository:
    """In-memory implementation of the WaitlistRepository protocol for testing purposes."""

    def __init__(self) -> None:
        """Initializes an empty in-memory waitlist repository."""
        self.entries: dict[EmailAddress, WaitlistEntry] = {}

    def add_if_absent(self, entry: WaitlistEntry) -> None:
        """Adds a waitlist entry if it is not already present in the repository."""
        self.entries.setdefault(entry.email_address, entry)

    def delete(self, email_address: EmailAddress) -> bool:
        """Deletes the entry and returns whether the email was registered or not."""
        deleted_entry = self.entries.pop(email_address, None)
        return deleted_entry is not None
