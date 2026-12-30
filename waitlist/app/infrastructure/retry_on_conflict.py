import time
from collections.abc import Callable

from psycopg.errors import SerializationFailure
from sqlalchemy.exc import DBAPIError

MAXIMUM_ATTEMPTS = 3
DELAY_IN_SECONDS = 0.05


def retry_on_conflict[Result](operation: Callable[[], Result]) -> Result:
    """Run a database operation again if another one changed the same data first."""
    for attempt in range(1, MAXIMUM_ATTEMPTS):
        try:
            return operation()
        except DBAPIError as error:
            if not isinstance(error.orig, SerializationFailure):
                raise
            time.sleep(DELAY_IN_SECONDS * attempt)
    return operation()
