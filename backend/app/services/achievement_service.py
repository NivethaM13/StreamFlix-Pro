from datetime import datetime
from sqlalchemy.orm import Session

from app.models.achievement import Achievement
from app.schemas.achievement_schema import (
    AchievementCreate,
    AchievementUpdate,
)


def create_achievement(
    db: Session,
    achievement: AchievementCreate,
):
    db_achievement = Achievement(
        **achievement.model_dump()
    )

    db.add(db_achievement)
    db.commit()
    db.refresh(db_achievement)

    return db_achievement


def get_achievements(db: Session):
    return db.query(Achievement).all()


def get_user_achievements(
    db: Session,
    user_id: int,
):
    return (
        db.query(Achievement)
        .filter(Achievement.user_id == user_id)
        .all()
    )


def earn_badge(
    db: Session,
    achievement_id: int,
):
    achievement = (
        db.query(Achievement)
        .filter(Achievement.id == achievement_id)
        .first()
    )

    if not achievement:
        return None

    achievement.earned = True
    achievement.earned_at = datetime.now()

    db.commit()
    db.refresh(achievement)

    return achievement


def update_achievement(
    db: Session,
    achievement_id: int,
    achievement_data: AchievementUpdate,
):
    achievement = (
        db.query(Achievement)
        .filter(Achievement.id == achievement_id)
        .first()
    )

    if not achievement:
        return None

    for key, value in achievement_data.model_dump(
        exclude_unset=True
    ).items():
        setattr(achievement, key, value)

    db.commit()
    db.refresh(achievement)

    return achievement


def delete_achievement(
    db: Session,
    achievement_id: int,
):
    achievement = (
        db.query(Achievement)
        .filter(Achievement.id == achievement_id)
        .first()
    )

    if not achievement:
        return None

    db.delete(achievement)
    db.commit()

    return achievement