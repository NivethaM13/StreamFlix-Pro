from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.streaming_analytics_schema import (
    StreamingAnalyticsCreate,
    StreamingAnalyticsUpdate,
    StreamingAnalyticsResponse,
)

from app.services.streaming_analytics_service import (
    create_streaming_analytics,
    get_streaming_analytics,
    get_streaming_analytics_by_id,
    update_streaming_analytics,
    delete_streaming_analytics,
)

router = APIRouter(
    prefix="/streaming-analytics",
    tags=["Streaming Analytics"],
)


@router.post(
    "/",
    response_model=StreamingAnalyticsResponse,
)
def create(
    analytics: StreamingAnalyticsCreate,
    db: Session = Depends(get_db),
):
    return create_streaming_analytics(
        db,
        analytics,
    )


@router.get(
    "/",
    response_model=list[StreamingAnalyticsResponse],
)
def get_all(
    db: Session = Depends(get_db),
):
    return get_streaming_analytics(db)


@router.get(
    "/{analytics_id}",
    response_model=StreamingAnalyticsResponse,
)
def get_one(
    analytics_id: int,
    db: Session = Depends(get_db),
):
    data = get_streaming_analytics_by_id(
        db,
        analytics_id,
    )

    if not data:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return data


@router.put(
    "/{analytics_id}",
    response_model=StreamingAnalyticsResponse,
)
def update(
    analytics_id: int,
    analytics: StreamingAnalyticsUpdate,
    db: Session = Depends(get_db),
):
    updated = update_streaming_analytics(
        db,
        analytics_id,
        analytics,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return updated


@router.delete("/{analytics_id}")
def delete(
    analytics_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_streaming_analytics(
        db,
        analytics_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return {
        "message": "Streaming analytics deleted successfully"
    }