from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.models.content import Content
from app.models.watch_history import WatchHistory


def get_trending_movies(db: Session):
    return (
        db.query(Content)
        .order_by(desc(Content.release_year))
        .limit(10)
        .all()
    )


def get_popular_movies(db: Session):
    return (
        db.query(Content)
        .order_by(desc(Content.id))
        .limit(10)
        .all()
    )


def get_recommended_movies(user_id: int, db: Session):
    watched_ids = (
        db.query(WatchHistory.content_id)
        .filter(WatchHistory.user_id == user_id)
        .all()
    )

    watched_ids = [item[0] for item in watched_ids]

    return (
        db.query(Content)
        .filter(~Content.id.in_(watched_ids))
        .limit(10)
        .all()
    )