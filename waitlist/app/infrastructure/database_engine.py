import certifi
from aurora_dsql_sqlalchemy import create_dsql_engine
from sqlalchemy import URL, create_engine, make_url
from sqlalchemy.engine import Engine

MAXIMUM_CONNECTION_AGE_IN_SECONDS = 3300


def create_database_engine(database_url: str) -> Engine:
    """Create the engine for PostgreSQL or Aurora DSQL without showing emails in errors."""
    url = make_url(database_url)
    if url.get_backend_name() == "auroradsql":
        return create_aurora_dsql_engine(url)
    return create_engine(url, hide_parameters=True, pool_pre_ping=True)


def create_aurora_dsql_engine(url: URL) -> Engine:
    """Create the engine for Aurora DSQL, which uses temporary AWS permissions."""
    if url.host is None or url.username is None:
        message = "The Aurora DSQL address needs a user and a host"
        raise ValueError(message)
    engine: Engine = create_dsql_engine(
        host=url.host,
        user=url.username,
        sslrootcert=certifi.where(),
        hide_parameters=True,
        pool_pre_ping=True,
        pool_recycle=MAXIMUM_CONNECTION_AGE_IN_SECONDS,
    )
    return engine
