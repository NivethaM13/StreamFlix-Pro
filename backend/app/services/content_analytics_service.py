from sqlalchemy.orm import Session

from app.models.content_analytics_model import ContentAnalytics
from app.schemas.content_analytics_schema import (
    ContentAnalyticsCreate,
    ContentAnalyticsUpdate,
)


def create_content_analytics(
    db: Session,
    analytics: ContentAnalyticsCreate,
):
    db_analytics = ContentAnalytics(
        **analytics.model_dump()
    )

    db.add(db_analytics)
    db.commit()
    db.refresh(db_analytics)

    return db_analytics


def get_content_analytics(db: Session):
    return db.query(ContentAnalytics).all()


def get_content_analytics_by_id(
    db: Session,
    analytics_id: int,
):
    return (
        db.query(ContentAnalytics)
        .filter(ContentAnalytics.id == analytics_id)
        .first()
    )


def update_content_analytics(
    db: Session,
    analytics_id: int,
    analytics: ContentAnalyticsUpdate,
):
    db_analytics = get_content_analytics_by_id(
        db,
        analytics_id,
    )

    if not db_analytics:
        return None

    for key, value in analytics.model_dump().items():
        setattr(db_analytics, key, value)

    db.commit()
    db.refresh(db_analytics)

    return db_analytics


def delete_content_analytics(
    db: Session,
    analytics_id: int,
):
    db_analytics = get_content_analytics_by_id(
        db,
        analytics_id,
    )

    if not db_analytics:
        return None

    db.delete(db_analytics)
    db.commit()

    return {
        "message": "Analytics deleted successfully"
    }