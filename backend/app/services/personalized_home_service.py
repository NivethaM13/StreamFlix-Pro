from sqlalchemy.orm import Session

from app.models.content import Content
from app.models.watch_history import WatchHistory
from app.models.favorite import Favorite
from app.models.content_analytics_model import ContentAnalytics


def get_home_feed(db: Session, user_id: int):
    return db.query(Content).limit(10).all()


def get_continue_watching(db: Session, user_id: int):
    return (
        db.query(WatchHistory)
        .filter(WatchHistory.user_id == user_id)
        .order_by(WatchHistory.updated_at.desc())
        .limit(10)
        .all()
    )


def get_trending(db: Session):
    return (
        db.query(ContentAnalytics)
        .order_by(ContentAnalytics.total_views.desc())
        .limit(10)
        .all()
    )


def get_favorites(db: Session, user_id: int):
    return (
        db.query(Favorite)
        .filter(Favorite.user_id == user_id)
        .limit(10)
        .all()
    )


def get_recommended_categories(db: Session):
    return (
        db.query(Content)
        .limit(10)
        .all()
    )