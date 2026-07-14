from sqlalchemy.orm import Session

from app.models.live_streaming_analytics import (
    LiveStreamingAnalytics,
)

from app.schemas.live_streaming_analytics_schema import (
    LiveStreamingAnalyticsCreate,
    LiveStreamingAnalyticsUpdate,
)


def create_analytics(db: Session, data):
    item = LiveStreamingAnalytics(**data.model_dump())

    db.add(item)
    db.commit()
    db.refresh(item)

    return item


def get_all(db: Session):
    return db.query(
        LiveStreamingAnalytics
    ).all()


def get_one(db: Session, record_id: int):
    return (
        db.query(LiveStreamingAnalytics)
        .filter(
            LiveStreamingAnalytics.id == record_id
        )
        .first()
    )


def update(db: Session, record_id: int, data):
    item = get_one(db, record_id)

    if not item:
        return None

    for key, value in data.model_dump(
        exclude_unset=True
    ).items():
        setattr(item, key, value)

    db.commit()
    db.refresh(item)

    return item


def delete(db: Session, record_id: int):
    item = get_one(db, record_id)

    if not item:
        return None

    db.delete(item)
    db.commit()

    return item