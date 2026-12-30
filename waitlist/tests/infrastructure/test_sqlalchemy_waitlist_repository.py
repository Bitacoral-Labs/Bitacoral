from collections.abc import Iterator
from datetime import UTC, datetime

import pytest
from alembic import command
from alembic.config import Config
from psycopg.errors import SerializationFailure
from sqlalchemy import create_engine, event, select, text
from sqlalchemy.exc import DBAPIError
from sqlalchemy.orm import Session, sessionmaker

from app.domain.email_address import EmailAddress
from app.domain.language import Language
from app.domain.waitlist_entry import WaitlistEntry
from app.infrastructure.sqlalchemy_waitlist_repository import (
    SqlAlchemyWaitlistRepository,
)
from app.infrastructure.waitlist_entry_model import WaitlistEntryModel

LOCAL_DATABASE_URL = "postgresql+psycopg://waitlist:waitlist@127.0.0.1:5433/waitlist"

ANA = EmailAddress.parse("ana@example.com")
LUIS = EmailAddress.parse("luis@example.com")
FIRST_DATE_UTC = datetime(2027, 1, 15, 18, 30, tzinfo=UTC)
SECOND_DATE_UTC = datetime(2027, 1, 16, 9, 0, tzinfo=UTC)


@pytest.fixture
def session_factory(monkeypatch: pytest.MonkeyPatch) -> Iterator[sessionmaker[Session]]:
    """Create an empty table in the local database and remove it after the test."""
    monkeypatch.setenv("DATABASE_URL", LOCAL_DATABASE_URL)
    alembic_config = Config("alembic.ini")
    command.downgrade(alembic_config, "base")
    command.upgrade(alembic_config, "head")
    engine = create_engine(LOCAL_DATABASE_URL, connect_args={"connect_timeout": 3})
    yield sessionmaker(engine)
    engine.dispose()
    command.downgrade(alembic_config, "base")


@pytest.fixture
def repository(session_factory: sessionmaker[Session]) -> SqlAlchemyWaitlistRepository:
    """Create the repository connected to the local database."""
    return SqlAlchemyWaitlistRepository(session_factory)


@pytest.fixture
def insert_only_session_factory(
    session_factory: sessionmaker[Session],
) -> Iterator[sessionmaker[Session]]:
    """Connect as a user that can only add rows, like the Lambda function in AWS."""
    with session_factory.begin() as session:
        session.execute(text("CREATE ROLE insert_only"))
        session.execute(text("GRANT INSERT ON waitlist_entries TO insert_only"))
    engine = create_engine(LOCAL_DATABASE_URL, connect_args={"options": "-c role=insert_only"})
    yield sessionmaker(engine)
    engine.dispose()
    with session_factory.begin() as session:
        session.execute(text("DROP OWNED BY insert_only"))
        session.execute(text("DROP ROLE insert_only"))


def read_stored_rows(
    session_factory: sessionmaker[Session],
) -> list[tuple[str, str, datetime]]:
    """Read the table directly, without using the repository under test."""
    with session_factory() as session:
        stored_entries = session.scalars(select(WaitlistEntryModel)).all()
        return [
            (entry.email_address, entry.language, entry.registered_at_utc)
            for entry in stored_entries
        ]


def test_add_if_absent_stores_the_entry(
    repository: SqlAlchemyWaitlistRepository, session_factory: sessionmaker[Session]
) -> None:
    """Test that the email, the language and the date are stored."""
    repository.add_if_absent(WaitlistEntry(ANA, Language.SPANISH, FIRST_DATE_UTC))

    assert read_stored_rows(session_factory) == [("ana@example.com", "es", FIRST_DATE_UTC)]


def test_add_if_absent_keeps_the_first_entry(
    repository: SqlAlchemyWaitlistRepository, session_factory: sessionmaker[Session]
) -> None:
    """Test that a repeated email does not create or change a row."""
    repository.add_if_absent(WaitlistEntry(ANA, Language.SPANISH, FIRST_DATE_UTC))
    repository.add_if_absent(WaitlistEntry(ANA, Language.ENGLISH, SECOND_DATE_UTC))

    assert read_stored_rows(session_factory) == [("ana@example.com", "es", FIRST_DATE_UTC)]


def test_delete_removes_only_that_email(
    repository: SqlAlchemyWaitlistRepository, session_factory: sessionmaker[Session]
) -> None:
    """Test that deleting an email leaves the other entries untouched."""
    repository.add_if_absent(WaitlistEntry(ANA, Language.SPANISH, FIRST_DATE_UTC))
    repository.add_if_absent(WaitlistEntry(LUIS, Language.ENGLISH, SECOND_DATE_UTC))

    assert repository.delete(ANA) is True
    assert read_stored_rows(session_factory) == [("luis@example.com", "en", SECOND_DATE_UTC)]


def test_delete_returns_false_when_the_email_is_not_registered(
    repository: SqlAlchemyWaitlistRepository,
) -> None:
    """Test that deleting an unknown email reports that nothing was deleted."""
    assert repository.delete(ANA) is False


def raise_conflict(*_: object) -> None:
    """Simulate that another transaction changed the same data first."""
    raise DBAPIError(statement=None, params=None, orig=SerializationFailure())


def test_add_if_absent_stores_the_entry_after_a_conflict(
    repository: SqlAlchemyWaitlistRepository, session_factory: sessionmaker[Session]
) -> None:
    """Test that a conflict does not lose the email."""
    event.listen(session_factory.kw["bind"], "before_cursor_execute", raise_conflict, once=True)

    repository.add_if_absent(WaitlistEntry(ANA, Language.SPANISH, FIRST_DATE_UTC))

    assert read_stored_rows(session_factory) == [("ana@example.com", "es", FIRST_DATE_UTC)]


def test_delete_removes_the_email_after_a_conflict(
    repository: SqlAlchemyWaitlistRepository, session_factory: sessionmaker[Session]
) -> None:
    """Test that a conflict does not prevent deleting an email."""
    repository.add_if_absent(WaitlistEntry(ANA, Language.SPANISH, FIRST_DATE_UTC))
    event.listen(session_factory.kw["bind"], "before_cursor_execute", raise_conflict, once=True)

    assert repository.delete(ANA) is True
    assert read_stored_rows(session_factory) == []


def test_add_if_absent_works_without_permission_to_read(
    session_factory: sessionmaker[Session],
    insert_only_session_factory: sessionmaker[Session],
) -> None:
    """Test that adding an email, even a repeated one, does not need to read the list."""
    repository = SqlAlchemyWaitlistRepository(insert_only_session_factory)
    entry = WaitlistEntry(ANA, Language.SPANISH, FIRST_DATE_UTC)

    repository.add_if_absent(entry)
    repository.add_if_absent(entry)

    assert read_stored_rows(session_factory) == [("ana@example.com", "es", FIRST_DATE_UTC)]
