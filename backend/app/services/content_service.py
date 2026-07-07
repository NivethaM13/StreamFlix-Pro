from sqlalchemy.orm import Session

from app.models.content import Content
from app.schemas.content_schema import (
    ContentCreate,
    ContentUpdate,
)


def create_content(content: ContentCreate, db: Session):
    new_content = Content(**content.model_dump())

    db.add(new_content)
    db.commit()
    db.refresh(new_content)

    return new_content


def get_all_contents(db: Session):
    return db.query(Content).all()


def get_content_by_id(content_id: int, db: Session):
    return (
        db.query(Content)
        .filter(Content.id == content_id)
        .first()
    )


def update_content(
    content_id: int,
    content: ContentUpdate,
    db: Session,
):
    existing = (
        db.query(Content)
        .filter(Content.id == content_id)
        .first()
    )

    if not existing:
        return None

    update_data = content.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing, key, value)

    db.commit()
    db.refresh(existing)

    return existing


def delete_content(content_id: int, db: Session):
    existing = (
        db.query(Content)
        .filter(Content.id == content_id)
        .first()
    )

    if not existing:
        return None

    db.delete(existing)
    db.commit()

    return {
        "message": "Content deleted successfully"
    }


def search_contents(search: str, db: Session):
    return (
        db.query(Content)
        .filter(Content.title.ilike(f"%{search}%"))
        .all()
    )



def get_contents_by_genre(genre_id: int, db: Session):
    return (
        db.query(Content)
        .filter(Content.genre_id == genre_id)
        .all()
    )


def get_contents_by_language(language: str, db: Session):
    return (
        db.query(Content)
        .filter(Content.language == language)
        .all()
    )


def get_contents_by_year(release_year: int, db: Session):
    return (
        db.query(Content)
        .filter(Content.release_year == release_year)
        .all()
    )



def get_contents_by_year(release_year: int, db: Session):
    return (
        db.query(Content)
        .filter(Content.release_year == release_year)
        .all()
    )


def get_recently_added(db: Session):
    return (
        db.query(Content)
        .order_by(Content.id.desc())
        .limit(10)
        .all()
    )


def get_trending_movies(db: Session):
    return (
        db.query(Content)
        .order_by(Content.rating.desc())
        .limit(10)
        .all()
    )