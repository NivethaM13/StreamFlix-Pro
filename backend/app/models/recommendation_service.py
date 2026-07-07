from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.models.content import Content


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


def get_recommended_movies(db: Session):
    return (
        db.query(Content)
        .limit(10)
        .all()
    )