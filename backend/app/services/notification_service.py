from sqlalchemy.orm import Session

from app.models.notification import Notification
from app.schemas.notification_schema import NotificationCreate


def create_notification(
    notification: NotificationCreate,
    db: Session,
):
    new_notification = Notification(
        **notification.model_dump()
    )

    db.add(new_notification)
    db.commit()
    db.refresh(new_notification)

    return new_notification


def get_notifications(
    user_id: int,
    db: Session,
):
    return (
        db.query(Notification)
        .filter(Notification.user_id == user_id)
        .order_by(Notification.created_at.desc())
        .all()
    )


def mark_as_read(
    notification_id: int,
    db: Session,
):
    notification = (
        db.query(Notification)
        .filter(Notification.id == notification_id)
        .first()
    )

    if not notification:
        return None

    notification.is_read = 1

    db.commit()
    db.refresh(notification)

    return notification


def get_unread_count(
    user_id: int,
    db: Session,
):
    return (
        db.query(Notification)
        .filter(
            Notification.user_id == user_id,
            Notification.is_read == 0,
        )
        .count()
    )