from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.watch_party_schema import (
    WatchPartyCreate,
    WatchPartyUpdate,
    WatchPartyResponse,
)

from app.services.watch_party_service import (
    create_party,
    get_parties,
    join_party,
    update_party,
    delete_party,
)

router = APIRouter(
    prefix="/watch-party",
    tags=["Watch Party"],
)


@router.post("/", response_model=WatchPartyResponse)
def create(
    party: WatchPartyCreate,
    db: Session = Depends(get_db),
):
    return create_party(db, party)


@router.get("/", response_model=list[WatchPartyResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_parties(db)


@router.get("/join/{party_code}")
def join(
    party_code: str,
    db: Session = Depends(get_db),
):
    party = join_party(db, party_code)

    if not party:
        raise HTTPException(
            status_code=404,
            detail="Party not found",
        )

    return party


@router.put("/{party_id}", response_model=WatchPartyResponse)
def update(
    party_id: int,
    party: WatchPartyUpdate,
    db: Session = Depends(get_db),
):
    updated = update_party(
        db,
        party_id,
        party,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Party not found",
        )

    return updated


@router.delete("/{party_id}")
def delete(
    party_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_party(
        db,
        party_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Party not found",
        )

    return {
        "message": "Watch party deleted successfully"
    }