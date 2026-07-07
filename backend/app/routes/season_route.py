from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.season_schema import (
    SeasonCreate,
    SeasonUpdate,
    SeasonResponse,
)

from app.services.season_service import (
    create_season,
    get_all_seasons,
    get_season_by_id,
    update_season,
    delete_season,
)

router = APIRouter(
    prefix="/seasons",
    tags=["Season Management"],
)


@router.post("/", response_model=SeasonResponse)
def create_new_season(
    season: SeasonCreate,
    db: Session = Depends(get_db),
):
    return create_season(season, db)


@router.get("/", response_model=list[SeasonResponse])
def get_seasons(
    db: Session = Depends(get_db),
):
    return get_all_seasons(db)


@router.get("/{season_id}", response_model=SeasonResponse)
def get_season(
    season_id: int,
    db: Session = Depends(get_db),
):
    season = get_season_by_id(season_id, db)

    if not season:
        raise HTTPException(
            status_code=404,
            detail="Season not found",
        )

    return season


@router.put("/{season_id}", response_model=SeasonResponse)
def update_existing_season(
    season_id: int,
    season: SeasonUpdate,
    db: Session = Depends(get_db),
):
    updated = update_season(
        season_id,
        season,
        db,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Season not found",
        )

    return updated


@router.delete("/{season_id}")
def delete_existing_season(
    season_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_season(
        season_id,
        db,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Season not found",
        )

    return deleted