from sqlalchemy.orm import Session

from app.models.streaming_analytics import StreamingAnalytics
from app.schemas.streaming_analytics_schema import (
    StreamingAnalyticsCreate,
    StreamingAnalyticsUpdate,
)


def create_streaming_analytics(
    db: Session,
    analytics: StreamingAnalyticsCreate,
):
    db_data = StreamingAnalytics(
        **analytics.model_dump()
    )

    db.add(db_data)
    db.commit()
    db.refresh(db_data)

    return db_data


def get_streaming_analytics(db: Session):
    return (
        db.query(StreamingAnalytics)
        .order_by(
            StreamingAnalytics.created_at.desc()
        )
        .all()
    )


def get_streaming_analytics_by_id(
    db: Session,
    analytics_id: int,
):
    return (
        db.query(StreamingAnalytics)
        .filter(
            StreamingAnalytics.id == analytics_id
        )
        .first()
    )


def update_streaming_analytics(
    db: Session,
    analytics_id: int,
    analytics: StreamingAnalyticsUpdate,
):
    db_data = get_streaming_analytics_by_id(
        db,
        analytics_id,
    )

    if not db_data:
        return None

    update_data = analytics.model_dump(
        exclude_unset=True
    )

    for key, value in update_data.items():
        setattr(db_data, key, value)

    db.commit()
    db.refresh(db_data)

    return db_data


def delete_streaming_analytics(
    db: Session,
    analytics_id: int,
):
    db_data = get_streaming_analytics_by_id(
        db,
        analytics_id,
    )

    if not db_data:
        return None

    db.delete(db_data)
    db.commit()

    return db_data