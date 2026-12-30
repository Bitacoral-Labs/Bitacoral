import pytest
from sqlalchemy import text
from sqlalchemy.exc import ProgrammingError

from app.infrastructure.database_engine import create_database_engine

LOCAL_DATABASE_URL = "postgresql+psycopg://waitlist:waitlist@127.0.0.1:5433/waitlist"
DSQL_DATABASE_URL = "auroradsql+psycopg://waitlist@example.dsql.us-east-2.on.aws/postgres"


def test_database_errors_do_not_show_emails() -> None:
    """Test that a failed query does not write the email address to the error message."""
    engine = create_database_engine(LOCAL_DATABASE_URL)

    query = text("SELECT * FROM missing_table WHERE email_address = :email_address")

    with engine.connect() as connection, pytest.raises(ProgrammingError) as error:
        connection.execute(query, {"email_address": "ana@example.com"})

    assert "ana@example.com" not in str(error.value)


def test_dsql_address_creates_a_dsql_engine_that_hides_emails() -> None:
    """Test that an Aurora DSQL address uses its own dialect and hides the query values."""
    engine = create_database_engine(DSQL_DATABASE_URL)

    assert engine.dialect.name == "auroradsql"
    assert engine.hide_parameters is True


def test_dsql_address_without_a_host_is_rejected() -> None:
    """Test that an incomplete Aurora DSQL address fails with a clear message."""
    with pytest.raises(ValueError, match="needs a user and a host"):
        create_database_engine("auroradsql+psycopg:///postgres")
