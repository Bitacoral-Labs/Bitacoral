import os

from alembic import context
from alembic.ddl.postgresql import PostgresqlImpl

from app.infrastructure.database_engine import create_database_engine
from app.infrastructure.waitlist_entry_model import Base


class AuroraDsqlImpl(PostgresqlImpl):
    """Tell alembic to treat Aurora DSQL as PostgreSQL."""

    __dialect__ = "auroradsql"


engine = create_database_engine(os.environ["DATABASE_URL"])

with engine.connect().execution_options(isolation_level="AUTOCOMMIT") as connection:
    context.configure(connection=connection, target_metadata=Base.metadata)
    context.run_migrations()
