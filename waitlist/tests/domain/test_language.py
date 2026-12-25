import pytest

from app.domain.language import Language


@pytest.mark.parametrize(
    ("language_code", "expected_language"),
    [("es", Language.SPANISH), ("en", Language.ENGLISH)],
)
def test_language_enum(language_code: str, expected_language: Language) -> None:
    assert Language(language_code) == expected_language


def test_language_rejects_unsupported_code() -> None:
    with pytest.raises(ValueError, match="fr"):
        Language("fr")
