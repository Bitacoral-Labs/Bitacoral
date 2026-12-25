from dataclasses import dataclass
from datetime import datetime, timedelta

from app.domain.email_address import EmailAddress
from app.domain.language import Language


class RegistrationDateNotValidError(ValueError):
    """Raised when the registration date is not valid."""

    def __init__(self) -> None:
        super().__init__("Registration date is not valid must be in UTC")


@dataclass(frozen=True, slots=True)
class WaitlistEntry:
    """Represents a waitlist entry."""

    email_address: EmailAddress
    language: Language
    registered_at_utc: datetime

    def __post_init__(self) -> None:
        if self.registered_at_utc.utcoffset() != timedelta(0):
            raise RegistrationDateNotValidError
