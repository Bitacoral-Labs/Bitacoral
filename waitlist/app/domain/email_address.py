from dataclasses import dataclass, field
from typing import Self

from email_validator import EmailNotValidError, validate_email


class InvalidEmailAddressError(ValueError):
    """Raised when an invalid email address is provided."""

    def __init__(self) -> None:
        super().__init__("The email address is not valid")


@dataclass(frozen=True, slots=True)
class EmailAddress:
    """Represents a validated email address."""

    value: str = field(
        repr=False
    )  # ? repr = False to avoid exposing the email address in logs or debug output

    @classmethod
    def parse(cls, raw_email: str) -> Self:
        try:
            validated_email = validate_email(raw_email, check_deliverability=False)
        except EmailNotValidError:
            raise InvalidEmailAddressError from None
        return cls(value=validated_email.normalized.lower())
