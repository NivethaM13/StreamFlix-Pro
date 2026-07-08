from sqlalchemy.orm import Session

from app.models.language_model import Language
from app.schemas.language_schema import (
    LanguageCreate,
    LanguageUpdate,
)


def create_language(db: Session, language: LanguageCreate):
    db_language = Language(**language.model_dump())

    db.add(db_language)
    db.commit()
    db.refresh(db_language)

    return db_language


def get_languages(db: Session):
    return db.query(Language).all()


def get_language(db: Session, language_id: int):
    return (
        db.query(Language)
        .filter(Language.id == language_id)
        .first()
    )


def update_language(
    db: Session,
    language_id: int,
    language: LanguageUpdate,
):
    db_language = get_language(db, language_id)

    if not db_language:
        return None

    for key, value in language.model_dump().items():
        setattr(db_language, key, value)

    db.commit()
    db.refresh(db_language)

    return db_language


def delete_language(db: Session, language_id: int):
    db_language = get_language(db, language_id)

    if not db_language:
        return None

    db.delete(db_language)
    db.commit()

    return {
        "message": "Language deleted successfully"
    }