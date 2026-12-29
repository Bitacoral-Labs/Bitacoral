from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session, sessionmaker

from app.domain.email_address import EmailAddress
from app.domain.waitlist_entry import WaitlistEntry
from app.infrastructure.waitlist_entry_model import WaitlistEntryModel


class SqlAlchemyWaitlistRepository:
    """Stores the waitlist entries in PostgreSQL"""

    def __init__(self, session_factory: sessionmaker[Session]) -> None:
        self.session_factory = session_factory

    def add_if_absent(self, entry: WaitlistEntry) -> None:
        statement = (
            insert(WaitlistEntryModel)
            .values(
                email_address=entry.email_address.value,
                language=entry.language,
                registered_at_utc=entry.registered_at_utc,
            )
            .on_conflict_do_nothing(index_elements=[WaitlistEntryModel.email_address])
        )
        with self.session_factory.begin() as session:
            session.execute(statement)

    def delete(self, email_address: EmailAddress) -> bool:
        with self.session_factory.begin() as session:
            stored_entry = session.get(WaitlistEntryModel, email_address.value)
            if stored_entry is None:
                return False
            session.delete(stored_entry)
            return True
