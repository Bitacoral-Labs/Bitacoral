from datetime import UTC, datetime, timedelta, timezone

import pytest

from app.domain.email_address import EmailAddress
from app.domain.language import Language
from app.domain.waitlist_entry import RegistrationDateNotValidError, WaitlistEntry


def create_entry(registered_at_utc: datetime) -> WaitlistEntry:
    return WaitlistEntry(
        email_address=EmailAddress.parse("ana@example.com"),
        language=Language.SPANISH,
        registered_at_utc=registered_at_utc,
    )


def test_entry_accepts_a_utc_date() -> None:
    registered_at_utc = datetime(2027, 1, 15, 18, 30, tzinfo=UTC)

    assert create_entry(registered_at_utc).registered_at_utc == registered_at_utc


def test_entry_rejects_a_date_without_time_zone() -> None:
    date_without_time_zone = datetime(2027, 1, 15, 18, 30)  # noqa: DTZ001

    with pytest.raises(RegistrationDateNotValidError):
        create_entry(date_without_time_zone)


def test_repr_does_not_reveal_the_email() -> None:
    assert "ana" not in repr(create_entry(datetime(2027, 1, 15, tzinfo=UTC)))


def test_entry_rejects_a_date_from_another_time_zone() -> None:
    mexico_city_time_zone = timezone(timedelta(hours=-6))
    date_in_mexico_city = datetime(2027, 1, 15, 18, 30, tzinfo=mexico_city_time_zone)

    with pytest.raises(RegistrationDateNotValidError):
        create_entry(date_in_mexico_city)
