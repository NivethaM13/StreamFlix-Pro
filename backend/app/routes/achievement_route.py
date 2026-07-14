from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.achievement_schema import (
    AchievementCreate,
    AchievementUpdate,
    AchievementResponse,
)

from app.services.achievement_service import (
    create_achievement,
    get_achievements,
    get_user_achievements,
    earn_badge,
    update_achievement,
    delete_achievement,
)

router = APIRouter(
    prefix="/achievements",
    tags=["Achievements"],
)


@router.post("/", response_model=AchievementResponse)
def create(
    achievement: AchievementCreate,
    db: Session = Depends(get_db),
):
    return create_achievement(db, achievement)


@router.get("/", response_model=list[AchievementResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_achievements(db)


@router.get("/user/{user_id}")
def get_user(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_user_achievements(db, user_id)


@router.put("/earn/{achievement_id}")
def earn(
    achievement_id: int,
    db: Session = Depends(get_db),
):
    badge = earn_badge(db, achievement_id)

    if not badge:
        raise HTTPException(
            status_code=404,
            detail="Achievement not found",
        )

    return badge


@router.put("/{achievement_id}")
def update(
    achievement_id: int,
    achievement: AchievementUpdate,
    db: Session = Depends(get_db),
):
    updated = update_achievement(
        db,
        achievement_id,
        achievement,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Achievement not found",
        )

    return updated


@router.delete("/{achievement_id}")
def delete(
    achievement_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_achievement(
        db,
        achievement_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Achievement not found",
        )

    return {
        "message": "Achievement deleted successfully"
    }