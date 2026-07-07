from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.notification_schema import (
    NotificationCreate,
    NotificationResponse,
)

from app.services.notification_service import (
    create_notification,
    get_notifications,
    mark_as_read,
    get_unread_count,
)

router = APIRouter(
    prefix="/notifications",
    tags=["Notifications"],
)


@router.post("/", response_model=NotificationResponse)
def add_notification(
    notification: NotificationCreate,
    db: Session = Depends(get_db),
):
    return create_notification(notification, db)


@router.get("/{user_id}", response_model=list[NotificationResponse])
def get_user_notifications(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_notifications(user_id, db)


@router.put("/read/{notification_id}", response_model=NotificationResponse)
def read_notification(
    notification_id: int,
    db: Session = Depends(get_db),
):
    return mark_as_read(notification_id, db)


@router.get("/unread/{user_id}")
def unread_notifications(
    user_id: int,
    db: Session = Depends(get_db),
):
    return {
        "unread_count": get_unread_count(user_id, db)
    }