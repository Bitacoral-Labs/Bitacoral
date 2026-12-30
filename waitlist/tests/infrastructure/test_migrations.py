import pytest
from alembic import command
from alembic.config import Config

LOCAL_DATABASE_URL = "postgresql+psycopg://waitlist:waitlist@127.0.0.1:5433/waitlist"


def test_migrations_create_the_same_tables_as_the_models(monkeypatch: pytest.MonkeyPatch) -> None:
    """Test that nobody changed a model without adding its migration."""
    monkeypatch.setenv("DATABASE_URL", LOCAL_DATABASE_URL)
    alembic_config = Config("alembic.ini")

    command.upgrade(alembic_config, "head")

    command.check(alembic_config)
