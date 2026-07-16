from sqlalchemy.orm import Session

from app.models.ai_recommendation_analytics import (
    AIRecommendationAnalytics,
)

from app.schemas.ai_recommendation_analytics_schema import (
    AIRecommendationAnalyticsCreate,
    AIRecommendationAnalyticsUpdate,
)


def create_record(db: Session, data: AIRecommendationAnalyticsCreate):
    record = AIRecommendationAnalytics(**data.model_dump())

    db.add(record)
    db.commit()
    db.refresh(record)

    return record


def get_all_records(db: Session):
    return db.query(
        AIRecommendationAnalytics
    ).all()


def get_record(db: Session, record_id: int):
    return (
        db.query(AIRecommendationAnalytics)
        .filter(
            AIRecommendationAnalytics.id == record_id
        )
        .first()
    )


def update_record(
    db: Session,
    record_id: int,
    data: AIRecommendationAnalyticsUpdate,
):
    record = get_record(db, record_id)

    if not record:
        return None

    for key, value in data.model_dump(
        exclude_unset=True
    ).items():
        setattr(record, key, value)

    db.commit()
    db.refresh(record)

    return record


def delete_record(db: Session, record_id: int):
    record = get_record(db, record_id)

    if not record:
        return None

    db.delete(record)
    db.commit()

    return record