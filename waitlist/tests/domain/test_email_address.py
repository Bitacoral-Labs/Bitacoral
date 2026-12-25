import pytest

from app.domain.email_address import EmailAddress, InvalidEmailAddressError


def test_parse_accepts_a_valid_email_address() -> None:
    """Test that the parse method accept a valid email address."""
    assert EmailAddress.parse("ana@example.com").value == "ana@example.com"


def test_parse_treats_uppercase_as_lowercase() -> None:
    """Test that the parse method treats uppercase letters in the email address as lowercase."""
    assert EmailAddress.parse("Ana@example.COM") == EmailAddress.parse("ana@example.com")


@pytest.mark.parametrize(
    "raw_email",
    ["", "ana", "ana@", "@example.com", "ana@localhost", "ana maria@example.com"],
)
def test_parse_reject_an_invalid_email_address(raw_email: str) -> None:
    """Test that the parse method raises InvalidEmailAddressError for invalid email addresses."""
    with pytest.raises(InvalidEmailAddressError):
        EmailAddress.parse(raw_email)


def test_repr_does_not_expose_email_address() -> None:
    """Test that the repr of EmailAddress does not expose the email address."""
    assert "ana" not in repr(EmailAddress.parse("ana@example.com"))
