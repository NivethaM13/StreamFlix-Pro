from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.models.user import User
from app.utils.dependencies import get_current_user

from app.services.profile_service import get_profile_by_user_id
from app.config.database import get_db
from app.schemas.profile_schema import (
    ProfileCreate,
    ProfileUpdate,
    ProfileResponse,
)
from app.services.profile_service import (
    create_profile,
    get_all_profiles,
    get_profile_by_id,
    update_profile,
    delete_profile,
)

router = APIRouter(
    prefix="/profiles",
    tags=["Profile Management"],
)


@router.post("/", response_model=ProfileResponse)
def create(
    profile: ProfileCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_profile(current_user.id, profile, db)


@router.get("/me", response_model=ProfileResponse)
def get_my_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = get_profile_by_user_id(current_user.id, db)

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Profile not found",
        )

    return profile

@router.get("/", response_model=list[ProfileResponse])
def get_profiles(db: Session = Depends(get_db)):
    return get_all_profiles(db)


@router.get("/{profile_id}", response_model=ProfileResponse)
def get_profile(profile_id: int, db: Session = Depends(get_db)):
    profile = get_profile_by_id(profile_id, db)

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Profile not found",
        )

    return profile


@router.put("/{profile_id}", response_model=ProfileResponse)
def update(
    profile_id: int,
    profile: ProfileUpdate,
    db: Session = Depends(get_db),
):
    updated = update_profile(profile_id, profile, db)

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Profile not found",
        )

    return updated


@router.delete("/{profile_id}")
def delete(profile_id: int, db: Session = Depends(get_db)):
    deleted = delete_profile(profile_id, db)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Profile not found",
        )

    return deleted