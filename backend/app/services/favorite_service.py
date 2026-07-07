from sqlalchemy.orm import Session

from app.models.favorite import Favorite
from app.schemas.favorite_schema import FavoriteCreate


def add_favorite(
    favorite: FavoriteCreate,
    db: Session,
):
    existing = (
        db.query(Favorite)
        .filter(
            Favorite.user_id == favorite.user_id,
            Favorite.content_id == favorite.content_id,
        )
        .first()
    )

    if existing:
        return existing

    new_favorite = Favorite(**favorite.model_dump())

    db.add(new_favorite)
    db.commit()
    db.refresh(new_favorite)

    return new_favorite


def get_favorites(
    user_id: int,
    db: Session,
):
    return (
        db.query(Favorite)
        .filter(Favorite.user_id == user_id)
        .all()
    )


def remove_favorite(
    favorite_id: int,
    db: Session,
):
    favorite = (
        db.query(Favorite)
        .filter(Favorite.id == favorite_id)
        .first()
    )

    if not favorite:
        return None

    db.delete(favorite)
    db.commit()

    return favorite