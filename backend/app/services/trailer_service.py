from sqlalchemy.orm import Session

from app.models.trailer import Trailer
from app.schemas.trailer_schema import (
    TrailerCreate,
    TrailerUpdate,
)


def create_trailer(
    db: Session,
    trailer: TrailerCreate,
):
    db_trailer = Trailer(**trailer.model_dump())

    db.add(db_trailer)
    db.commit()
    db.refresh(db_trailer)

    return db_trailer


def get_trailers(db: Session):
    return db.query(Trailer).all()


def get_trailer(
    db: Session,
    trailer_id: int,
):
    return (
        db.query(Trailer)
        .filter(Trailer.id == trailer_id)
        .first()
    )


def update_trailer(
    db: Session,
    trailer_id: int,
    trailer: TrailerUpdate,
):
    db_trailer = get_trailer(
        db,
        trailer_id,
    )

    if not db_trailer:
        return None

    for key, value in trailer.model_dump(
        exclude_unset=True
    ).items():
        setattr(db_trailer, key, value)

    db.commit()
    db.refresh(db_trailer)

    return db_trailer


def delete_trailer(
    db: Session,
    trailer_id: int,
):
    db_trailer = get_trailer(
        db,
        trailer_id,
    )

    if not db_trailer:
        return None

    db.delete(db_trailer)
    db.commit()

    return db_trailer


def increment_trailer_views(
    db: Session,
    trailer_id: int,
):
    trailer = get_trailer(
        db,
        trailer_id,
    )

    if not trailer:
        return None

    trailer.total_views += 1

    db.commit()
    db.refresh(trailer)

    return trailer