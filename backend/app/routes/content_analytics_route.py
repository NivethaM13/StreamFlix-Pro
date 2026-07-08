from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.content_analytics_schema import (
    ContentAnalyticsCreate,
    ContentAnalyticsUpdate,
    ContentAnalyticsResponse,
)

from app.services.content_analytics_service import (
    create_content_analytics,
    get_content_analytics,
    get_content_analytics_by_id,
    update_content_analytics,
    delete_content_analytics,
)

router = APIRouter(
    prefix="/content-analytics",
    tags=["Content Analytics"],
)


@router.post(
    "/",
    response_model=ContentAnalyticsResponse,
)
def create(
    analytics: ContentAnalyticsCreate,
    db: Session = Depends(get_db),
):
    return create_content_analytics(db, analytics)


@router.get(
    "/",
    response_model=list[ContentAnalyticsResponse],
)
def get_all(
    db: Session = Depends(get_db),
):
    return get_content_analytics(db)


@router.get(
    "/{analytics_id}",
    response_model=ContentAnalyticsResponse,
)
def get_one(
    analytics_id: int,
    db: Session = Depends(get_db),
):
    analytics = get_content_analytics_by_id(
        db,
        analytics_id,
    )

    if not analytics:
        raise HTTPException(
            status_code=404,
            detail="Analytics not found",
        )

    return analytics


@router.put(
    "/{analytics_id}",
    response_model=ContentAnalyticsResponse,
)
def update(
    analytics_id: int,
    analytics: ContentAnalyticsUpdate,
    db: Session = Depends(get_db),
):
    updated = update_content_analytics(
        db,
        analytics_id,
        analytics,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Analytics not found",
        )

    return updated


@router.delete("/{analytics_id}")
def delete(
    analytics_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_content_analytics(
        db,
        analytics_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Analytics not found",
        )

    return deleted