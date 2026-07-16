from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.ai_recommendation_analytics_schema import (
    AIRecommendationAnalyticsCreate,
    AIRecommendationAnalyticsUpdate,
    AIRecommendationAnalyticsResponse,
)

from app.services.ai_recommendation_analytics_service import (
    create_record,
    get_all_records,
    update_record,
    delete_record,
)

router = APIRouter(
    prefix="/ai-recommendation-analytics",
    tags=["AI Recommendation Analytics"],
)


@router.post(
    "/",
    response_model=AIRecommendationAnalyticsResponse,
)
def create(
    data: AIRecommendationAnalyticsCreate,
    db: Session = Depends(get_db),
):
    return create_record(db, data)


@router.get(
    "/",
    response_model=list[AIRecommendationAnalyticsResponse],
)
def get_all(
    db: Session = Depends(get_db),
):
    return get_all_records(db)


@router.put(
    "/{record_id}",
    response_model=AIRecommendationAnalyticsResponse,
)
def update(
    record_id: int,
    data: AIRecommendationAnalyticsUpdate,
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
    record = delete_record(
        db,
        record_id,
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Record not found",
        )

    return {
        "message": "Deleted successfully"
    }