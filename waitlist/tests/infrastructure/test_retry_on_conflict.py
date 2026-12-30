import pytest
from psycopg.errors import SerializationFailure, UndefinedTable
from sqlalchemy.exc import DBAPIError

from app.infrastructure.retry_on_conflict import MAXIMUM_ATTEMPTS, retry_on_conflict

CONFLICT = DBAPIError(statement=None, params=None, orig=SerializationFailure())
MISSING_TABLE = DBAPIError(statement=None, params=None, orig=UndefinedTable())


class FakeOperation:
    """Fails with the given error for the first `failures` attempts, then returns
    the given result."""

    def __init__(self, errors: list[DBAPIError]) -> None:
        self.pending_errors = errors
        self.attempts = 0

    def __call__(self) -> str:
        """Run the operation, failing with the next error if there is one."""
        self.attempts += 1
        if self.pending_errors:
            raise self.pending_errors.pop(0)
        return "stored"


def test_retry_on_conflict_again_after_a_conflict() -> None:
    """The operation should be retried if it fails with a SerializationFailure."""
    operation = FakeOperation(errors=[CONFLICT])

    assert retry_on_conflict(operation) == "stored"


def test_retry_on_conflict_stops_after_maximum_attempts() -> None:
    """The operation should be retried up to MAXIMUM_ATTEMPTS times."""
    operation = FakeOperation(errors=[CONFLICT] * 10)

    with pytest.raises(DBAPIError):
        retry_on_conflict(operation)
    assert operation.attempts == MAXIMUM_ATTEMPTS


def test_retry_on_conflict_does_not_retry_other_errors() -> None:
    """Test that an error that is not a conflict is raised immediately"""
    operation = FakeOperation(errors=[MISSING_TABLE])

    with pytest.raises(DBAPIError):
        retry_on_conflict(operation)
    assert operation.attempts == 1
