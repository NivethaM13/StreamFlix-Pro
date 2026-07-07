from sqlalchemy.orm import Session

from app.models.profile import Profile
from app.schemas.profile_schema import (
    ProfileCreate,
    ProfileUpdate,
)


MAX_PROFILES = 5


def create_profile(user_id: int, profile: ProfileCreate, db: Session):

    profile_count = (
        db.query(Profile)
        .filter(Profile.user_id == user_id)
        .count()
    )

    if profile_count >= MAX_PROFILES:
        raise Exception("Maximum 5 profiles allowed.")

    new_profile = Profile(
        user_id=user_id,
        profile_name=profile.profile_name,
        avatar=profile.avatar,
        kids_profile=profile.kids_profile,
        profile_pin=profile.profile_pin,
        date_of_birth=profile.date_of_birth,
        gender=profile.gender,
        language=profile.language,
        country=profile.country,
        bio=profile.bio,
    )

    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)

    return new_profile


def get_all_profiles(db: Session):
    return db.query(Profile).all()


def get_profile_by_id(profile_id: int, db: Session):
    return (
        db.query(Profile)
        .filter(Profile.id == profile_id)
        .first()
    )


def get_profiles_by_user(user_id: int, db: Session):
    return (
        db.query(Profile)
        .filter(Profile.user_id == user_id)
        .all()
    )


def update_profile(profile_id: int, profile: ProfileUpdate, db: Session):

    existing_profile = (
        db.query(Profile)
        .filter(Profile.id == profile_id)
        .first()
    )

    if not existing_profile:
        return None

    update_data = profile.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing_profile, key, value)

    db.commit()
    db.refresh(existing_profile)

    return existing_profile


def delete_profile(profile_id: int, db: Session):

    existing_profile = (
        db.query(Profile)
        .filter(Profile.id == profile_id)
        .first()
    )

    if not existing_profile:
        return None

    db.delete(existing_profile)
    db.commit()

    return {
        "message": "Profile deleted successfully"
    }


def get_profile_by_user_id(user_id: int, db: Session):
    return (
        db.query(Profile)
        .filter(Profile.user_id == user_id)
        .first()
    )


def switch_profile(profile_id: int, db: Session):
    profile = (
        db.query(Profile)
        .filter(Profile.id == profile_id)
        .first()
    )

    return profile