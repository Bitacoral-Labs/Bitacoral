import os
from datetime import UTC, datetime

from sqlalchemy.orm import sessionmaker

from app.application.register_email import RegisterEmail
from app.entrypoints.http.create_app import create_app
from app.infrastructure.database_engine import create_database_engine
from app.infrastructure.sqlalchemy_waitlist_repository import (
    SqlAlchemyWaitlistRepository,
)


def get_current_time_utc() -> datetime:
    """Returns the current time in UTC timezone."""
    return datetime.now(tz=UTC)


database_url = os.environ["DATABASE_URL"]
engine = create_database_engine(database_url)
waitlist_repository = SqlAlchemyWaitlistRepository(sessionmaker(bind=engine))
register_email = RegisterEmail(waitlist_repository, get_current_time_utc)

app = create_app(register_email)
