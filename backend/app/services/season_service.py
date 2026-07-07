from sqlalchemy.orm import Session

from app.models.season import Season
from app.schemas.season_schema import (
    SeasonCreate,
    SeasonUpdate,
)


def create_season(season: SeasonCreate, db: Session):
    new_season = Season(**season.model_dump())

    db.add(new_season)
    db.commit()
    db.refresh(new_season)

    return new_season


def get_all_seasons(db: Session):
    return db.query(Season).all()


def get_season_by_id(season_id: int, db: Session):
    return db.query(Season).filter(Season.id == season_id).first()


def update_season(
    season_id: int,
    season: SeasonUpdate,
    db: Session,
):
    existing = db.query(Season).filter(
        Season.id == season_id
    ).first()

    if not existing:
        return None

    update_data = season.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing, key, value)

    db.commit()
    db.refresh(existing)

    return existing


def delete_season(season_id: int, db: Session):
    existing = db.query(Season).filter(
        Season.id == season_id
    ).first()

    if not existing:
        return None

    db.delete(existing)
    db.commit()

    return {"message": "Season deleted successfully"}