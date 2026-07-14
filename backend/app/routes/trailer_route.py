from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.trailer_schema import (
    TrailerCreate,
    TrailerUpdate,
    TrailerResponse,
)

from app.services.trailer_service import (
    create_trailer,
    get_trailers,
    update_trailer,
    delete_trailer,
    increment_trailer_views,
)

router = APIRouter(
    prefix="/trailers",
    tags=["Trailer Management"],
)


@router.post("/", response_model=TrailerResponse)
def create(
    trailer: TrailerCreate,
    db: Session = Depends(get_db),
):
    return create_trailer(db, trailer)


@router.get("/", response_model=list[TrailerResponse])
def get_all(
    db: Session = Depends(get_db),
):
    return get_trailers(db)


@router.put("/{trailer_id}", response_model=TrailerResponse)
def update(
    trailer_id: int,
    trailer: TrailerUpdate,
    db: Session = Depends(get_db),
):
    updated = update_trailer(
        db,
        trailer_id,
        trailer,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Trailer not found",
        )

    return updated


@router.delete("/{trailer_id}")
def delete(
    trailer_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_trailer(
        db,
        trailer_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Trailer not found",
        )

    return {
        "message": "Trailer deleted successfully"
    }


@router.put("/view/{trailer_id}")
def add_view(
    trailer_id: int,
    db: Session = Depends(get_db),
):
    trailer = increment_trailer_views(
        db,
        trailer_id,
    )

    if not trailer:
        raise HTTPException(
            status_code=404,
            detail="Trailer not found",
        )

    return trailer