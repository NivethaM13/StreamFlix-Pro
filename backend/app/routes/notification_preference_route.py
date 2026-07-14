from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.notification_preference_schema import (
    NotificationPreferenceCreate,
    NotificationPreferenceUpdate,
    NotificationPreferenceResponse,
)

from app.services.notification_preference_service import (
    create_preference,
    get_preferences,
    get_user_preference,
    update_preference,
    delete_preference,
)

router = APIRouter(
    prefix="/notification-preferences",
    tags=["Notification Preferences"],
)


@router.post("/", response_model=NotificationPreferenceResponse)
def create(
    preference: NotificationPreferenceCreate,
    db: Session = Depends(get_db),
):
    return create_preference(db, preference)


@router.get("/", response_model=list[NotificationPreferenceResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_preferences(db)


@router.get("/{user_id}", response_model=NotificationPreferenceResponse)
def get_one(
    user_id: int,
    db: Session = Depends(get_db),
):
    preference = get_user_preference(
        db,
        user_id,
    )

    if not preference:
        raise HTTPException(
            status_code=404,
            detail="Preferences not found",
        )

    return preference


@router.put("/{user_id}", response_model=NotificationPreferenceResponse)
def update(
    user_id: int,
    preference: NotificationPreferenceUpdate,
    db: Session = Depends(get_db),
):
    updated = update_preference(
        db,
        user_id,
        preference,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Preferences not found",
        )

    return updated


@router.delete("/{user_id}")
def delete(
    user_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_preference(
        db,
        user_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Preferences not found",
        )

    return {
        "message": "Notification preferences deleted successfully"
    }