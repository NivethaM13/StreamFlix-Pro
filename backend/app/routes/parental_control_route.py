from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.parental_control_schema import (
    ParentalControlCreate,
    ParentalControlUpdate,
    ParentalControlResponse,
)

from app.services.parental_control_service import (
    create_parental_control,
    get_parental_controls,
    get_parental_control,
    update_parental_control,
    delete_parental_control,
)

router = APIRouter(
    prefix="/parental-controls",
    tags=["Parental Controls"],
)


@router.post(
    "/",
    response_model=ParentalControlResponse,
)
def create(
    parental_control: ParentalControlCreate,
    db: Session = Depends(get_db),
):
    return create_parental_control(db, parental_control)


@router.get(
    "/",
    response_model=list[ParentalControlResponse],
)
def get_all(
    db: Session = Depends(get_db),
):
    return get_parental_controls(db)


@router.get(
    "/{parental_control_id}",
    response_model=ParentalControlResponse,
)
def get_one(
    parental_control_id: int,
    db: Session = Depends(get_db),
):
    parental_control = get_parental_control(
        db,
        parental_control_id,
    )

    if not parental_control:
        raise HTTPException(
            status_code=404,
            detail="Parental Control not found",
        )

    return parental_control


@router.put(
    "/{parental_control_id}",
    response_model=ParentalControlResponse,
)
def update(
    parental_control_id: int,
    parental_control: ParentalControlUpdate,
    db: Session = Depends(get_db),
):
    updated = update_parental_control(
        db,
        parental_control_id,
        parental_control,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Parental Control not found",
        )

    return updated


@router.delete(
    "/{parental_control_id}",
)
def delete(
    parental_control_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_parental_control(
        db,
        parental_control_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Parental Control not found",
        )

    return deleted