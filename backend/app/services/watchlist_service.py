from sqlalchemy.orm import Session

from app.models.watchlist import Watchlist
from app.schemas.watchlist_schema import WatchlistCreate


def add_to_watchlist(
    watchlist: WatchlistCreate,
    db: Session,
):
    existing = (
        db.query(Watchlist)
        .filter(
            Watchlist.user_id == watchlist.user_id,
            Watchlist.content_id == watchlist.content_id,
        )
        .first()
    )

    if existing:
        return existing

    new_item = Watchlist(**watchlist.model_dump())

    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    return new_item


def get_watchlist(
    user_id: int,
    db: Session,
):
    return (
        db.query(Watchlist)
        .filter(Watchlist.user_id == user_id)
        .all()
    )


def remove_from_watchlist(
    watchlist_id: int,
    db: Session,
):
    item = (
        db.query(Watchlist)
        .filter(Watchlist.id == watchlist_id)
        .first()
    )

    if not item:
        return None

    db.delete(item)
    db.commit()

    return item