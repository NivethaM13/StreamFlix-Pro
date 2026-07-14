from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.advertisement_schema import (
    AdvertisementCreate,
    AdvertisementUpdate,
    AdvertisementResponse,
)

from app.services.advertisement_service import (
    create_ad,
    get_ads,
    update_ad,
    delete_ad,
)

router = APIRouter(
    prefix="/advertisements",
    tags=["Advertisement Management"],
)


@router.post("/", response_model=AdvertisementResponse)
def create(
    advertisement: AdvertisementCreate,
    db: Session = Depends(get_db),
):
    return create_ad(db, advertisement)


@router.get("/", response_model=list[AdvertisementResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_ads(db)


@router.put("/{ad_id}", response_model=AdvertisementResponse)
def update(
    ad_id: int,
    advertisement: AdvertisementUpdate,
    db: Session = Depends(get_db),
):
    updated = update_ad(
        db,
        ad_id,
        advertisement,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Advertisement not found",
        )

    return updated


@router.delete("/{ad_id}")
def delete(
    ad_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_ad(
        db,
        ad_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Advertisement not found",
        )

    return {
        "message": "Advertisement deleted successfully"
    }