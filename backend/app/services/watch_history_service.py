from sqlalchemy.orm import Session, joinedload

from app.models.watch_history import WatchHistory
from app.schemas.watch_history_schema import (
    WatchHistoryCreate,
    WatchHistoryUpdate,
)


def save_watch_history(
    history: WatchHistoryCreate,
    db: Session,
):
    existing = (
        db.query(WatchHistory)
        .filter(
            WatchHistory.user_id == history.user_id,
            WatchHistory.content_id == history.content_id,
        )
        .first()
    )

    if existing:
        existing.watched_seconds = history.watched_seconds
        existing.completed = history.completed

        db.commit()
        db.refresh(existing)

        return existing

    new_history = WatchHistory(**history.model_dump())

    db.add(new_history)
    db.commit()
    db.refresh(new_history)

    return new_history


def get_continue_watching(
    user_id: int,
    db: Session,
):
    return (
        db.query(WatchHistory)
        .options(joinedload(WatchHistory.content))
        .filter(WatchHistory.user_id == user_id)
        .all()
    )