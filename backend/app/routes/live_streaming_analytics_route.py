from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.live_streaming_analytics_schema import *

from app.services.live_streaming_analytics_service import *

router = APIRouter(
    prefix="/live-streaming-analytics",
    tags=["Live Streaming Analytics"],
)


@router.post(
    "/",
    response_model=LiveStreamingAnalyticsResponse,
)
def create(
    data: LiveStreamingAnalyticsCreate,
    db: Session = Depends(get_db),
):
    return create_analytics(db, data)


@router.get(
    "/",
    response_model=list[
        LiveStreamingAnalyticsResponse
    ],
)
def read(db: Session = Depends(get_db)):
    return get_all(db)


@router.put(
    "/{record_id}",
    response_model=LiveStreamingAnalyticsResponse,
)
def edit(
    record_id: int,
    data: LiveStreamingAnalyticsUpdate,
    db: Session = Depends(get_db),
):
    item = update(db, record_id, data)

    if not item:
        raise HTTPException(
            status_code=404,
            detail="Analytics not found",
        )

    return item


@router.delete("/{record_id}")
def remove(
    record_id: int,
    db: Session = Depends(get_db),
):
    item = delete(db, record_id)

    if not item:
        raise HTTPException(
            status_code=404,
            detail="Analytics not found",
        )

    return {
        "message": "Deleted Successfully"
    }