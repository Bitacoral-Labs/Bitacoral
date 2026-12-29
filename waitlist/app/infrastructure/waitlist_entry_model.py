from datetime import datetime

from sqlalchemy import DateTime
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    """Base class for all SQLAlchemy models."""


class WaitlistEntryModel(Base):
    """Table model for waitlist entries."""

    __tablename__ = "waitlist_entries"

    email_address: Mapped[str] = mapped_column(primary_key=True)
    language: Mapped[str]
    registered_at_utc: Mapped[datetime] = mapped_column(DateTime(timezone=True))
