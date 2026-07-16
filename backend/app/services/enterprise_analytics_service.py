from sqlalchemy.orm import Session

from app.models.enterprise_analytics import EnterpriseAnalytics
from app.schemas.enterprise_analytics_schema import (
    EnterpriseAnalyticsCreate,
    EnterpriseAnalyticsUpdate,
)


def create_record(db: Session, data: EnterpriseAnalyticsCreate):
    record = EnterpriseAnalytics(**data.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


def get_all_records(db: Session):
    return db.query(EnterpriseAnalytics).all()


def get_record(db: Session, record_id: int):
    return (
        db.query(EnterpriseAnalytics)
        .filter(EnterpriseAnalytics.id == record_id)
        .first()
    )


def update_record(db: Session, record_id: int, data: EnterpriseAnalyticsUpdate):
    record = get_record(db, record_id)

    if not record:
        return None

    for key, value in data.model_dump(exclude_unset=True).items():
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