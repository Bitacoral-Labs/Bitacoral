from sqlalchemy import create_engine
from sqlalchemy.engine import Engine


def create_database_engine(database_url: str) -> Engine:
    """Create a SQLAlchemy database engine."""
    return create_engine(database_url, hide_parameters=True, pool_pre_ping=True)
