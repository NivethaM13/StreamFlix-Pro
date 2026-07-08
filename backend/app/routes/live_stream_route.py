from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.live_stream_schema import (
    LiveStreamCreate,
    LiveStreamUpdate,
    LiveStreamResponse,
)

from app.services.live_stream_service import (
    create_live_stream,
    get_live_streams,
    get_live_stream,
    update_live_stream,
    delete_live_stream,
)

router = APIRouter(
    prefix="/live-streams",
    tags=["Live Streams"],
)


@router.post(
    "/",
    response_model=LiveStreamResponse,
)
def create(
    live_stream: LiveStreamCreate,
    db: Session = Depends(get_db),
):
    return create_live_stream(db, live_stream)


@router.get(
    "/",
    response_model=list[LiveStreamResponse],
)
def get_all(
    db: Session = Depends(get_db),
):
    return get_live_streams(db)


@router.get(
    "/{live_stream_id}",
    response_model=LiveStreamResponse,
)
def get_one(
    live_stream_id: int,
    db: Session = Depends(get_db),
):
    live_stream = get_live_stream(
        db,
        live_stream_id,
    )

    if not live_stream:
        raise HTTPException(
            status_code=404,
            detail="Live stream not found",
        )

    return live_stream


@router.put(
    "/{live_stream_id}",
    response_model=LiveStreamResponse,
)
def update(
    live_stream_id: int,
    live_stream: LiveStreamUpdate,
    db: Session = Depends(get_db),
):
    updated = update_live_stream(
        db,
        live_stream_id,
        live_stream,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Live stream not found",
        )

    return updated


@router.delete(
    "/{live_stream_id}",
)
def delete(
    live_stream_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_live_stream(
        db,
        live_stream_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Live stream not found",
        )

    return deleted