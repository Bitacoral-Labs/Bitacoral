import os

from sqlalchemy.orm import sessionmaker

from app.application.delete_email import DeleteEmail
from app.entrypoints.command_line.delete_requested_email import delete_requested_email
from app.infrastructure.database_engine import create_database_engine
from app.infrastructure.sqlalchemy_waitlist_repository import (
    SqlAlchemyWaitlistRepository,
)

if __name__ == "__main__":
    engine = create_database_engine(os.environ["DATABASE_URL"])
    waitlist_repository = SqlAlchemyWaitlistRepository(sessionmaker(bind=engine))
    delete_requested_email(DeleteEmail(waitlist_repository))
