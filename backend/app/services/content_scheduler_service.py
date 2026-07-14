from datetime import datetime
from sqlalchemy.orm import Session

from app.models.content_scheduler import ContentScheduler
from app.schemas.content_scheduler_schema import (
    ContentSchedulerCreate,
    ContentSchedulerUpdate,
)


def create_schedule(db: Session, schedule: ContentSchedulerCreate):
    db_schedule = ContentScheduler(**schedule.model_dump())

    db.add(db_schedule)
    db.commit()
    db.refresh(db_schedule)

    return db_schedule


def get_schedules(db: Session):
    schedules = db.query(ContentScheduler).all()

    now = datetime.now()

    updated = False

    for item in schedules:

        if not item.is_published and item.publish_date <= now:
            item.is_published = True
            updated = True

        if (
            item.expiry_date
            and not item.is_expired
            and item.expiry_date <= now
        ):
            item.is_expired = True
            updated = True

    if updated:
        db.commit()

    return schedules


def get_schedule(db: Session, schedule_id: int):
    return (
        db.query(ContentScheduler)
        .filter(ContentScheduler.id == schedule_id)
        .first()
    )


def update_schedule(
    db: Session,
    schedule_id: int,
    schedule: ContentSchedulerUpdate,
):
    db_schedule = get_schedule(db, schedule_id)

    if not db_schedule:
        return None

    for key, value in schedule.model_dump(exclude_unset=True).items():
        setattr(db_schedule, key, value)

    db.commit()
    db.refresh(db_schedule)

    return db_schedule


def delete_schedule(db: Session, schedule_id: int):
    db_schedule = get_schedule(db, schedule_id)

    if not db_schedule:
        return None

    db.delete(db_schedule)
    db.commit()

    return db_schedule