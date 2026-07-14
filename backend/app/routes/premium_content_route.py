from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.services.premium_content_service import (
    get_premium_contents,
    validate_membership,
    get_content_access,
)

router = APIRouter(
    prefix="/premium-content",
    tags=["Premium Content"],
)


@router.get("/")
def premium_contents(
    db: Session = Depends(get_db),
):
    return get_premium_contents(db)


@router.get("/validate/{user_id}")
def validate(
    user_id: int,
    db: Session = Depends(get_db),
):
    return {
        "has_membership": validate_membership(db, user_id)
    }


@router.get("/access/{user_id}/{content_id}")
def access(
    user_id: int,
    content_id: int,
    db: Session = Depends(get_db),
):
    return get_content_access(
        db,
        user_id,
        content_id,
    )