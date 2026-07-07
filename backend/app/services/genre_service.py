from sqlalchemy.orm import Session

from app.models.genre import Genre
from app.schemas.genre_schema import GenreCreate, GenreUpdate


def create_genre(genre: GenreCreate, db: Session):
    existing_genre = db.query(Genre).filter(Genre.name == genre.name).first()

    if existing_genre:
        return None

    new_genre = Genre(
        name=genre.name,
        description=genre.description
    )

    db.add(new_genre)
    db.commit()
    db.refresh(new_genre)

    return new_genre


def get_all_genres(db: Session):
    return db.query(Genre).all()


def get_genre_by_id(genre_id: int, db: Session):
    return db.query(Genre).filter(Genre.id == genre_id).first()


def update_genre(genre_id: int, genre: GenreUpdate, db: Session):
    existing_genre = db.query(Genre).filter(Genre.id == genre_id).first()

    if not existing_genre:
        return None

    if genre.name is not None:
        existing_genre.name = genre.name

    if genre.description is not None:
        existing_genre.description = genre.description

    db.commit()
    db.refresh(existing_genre)

    return existing_genre


def delete_genre(genre_id: int, db: Session):
    existing_genre = db.query(Genre).filter(Genre.id == genre_id).first()

    if not existing_genre:
        return None

    db.delete(existing_genre)
    db.commit()

    return existing_genre