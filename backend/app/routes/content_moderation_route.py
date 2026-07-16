from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.content_moderation_schema import (
    ContentModerationCreate,
    ContentModerationUpdate,
    ContentModerationResponse,
)

from app.services.content_moderation_service import *

router = APIRouter(
    prefix="/content-moderation",
    tags=["Content Moderation"],
)


@router.post("/", response_model=ContentModerationResponse)
def create(
    data: ContentModerationCreate,
    db: Session = Depends(get_db),
):
    return create_record(db, data)


@router.get("/", response_model=list[ContentModerationResponse])
def get_all(db: Session = Depends(get_db)):
    return get_all_records(db)


@router.put(
    "/{record_id}",
    response_model=ContentModerationResponse,
)
def update(
    record_id: int,
    data: ContentModerationUpdate,
    db: Session = Depends(get_db),
):
    record = update_record(
        db,
        record_id,
        data,
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return record


@router.delete("/{record_id}")
def delete(
    record_id: int,
    db: Session = Depends(get_db),
):
    record = delete_record(db, record_id)

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return {
        "message": "Deleted successfully"
    }


@router.put("/approve/{record_id}")
def approve(
    record_id: int,
    db: Session = Depends(get_db),
):
    record = get_record(db, record_id)

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    record.moderation_status = "Approved"

    db.commit()

    return {
        "message": "Content Approved"
    }


@router.put("/reject/{record_id}")
def reject(
    record_id: int,
    db: Session = Depends(get_db),
):
    record = get_record(db, record_id)

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    record.moderation_status = "Rejected"

    db.commit()

    return {
        "message": "Content Rejected"
    }


@router.put("/hide/{record_id}")
def hide(
    record_id: int,
    db: Session = Depends(get_db),
):
    record = get_record(db, record_id)

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    record.is_hidden = True

    db.commit()

    return {
        "message": "Content Hidden"
    }


@router.put("/unhide/{record_id}")
def unhide(
    record_id: int,
    db: Session = Depends(get_db),
):
    record = get_record(db, record_id)

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    record.is_hidden = False

    db.commit()

    return {
        "message": "Content Visible"
    }


@router.put("/flag/{record_id}")
def flag(
    record_id: int,
    db: Session = Depends(get_db),
):
    record = get_record(db, record_id)

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    record.report_count += 1

    db.commit()

    return {
        "message": "Content Flagged"
    }