from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.ai_recommendation_schema import (
    AIRecommendationCreate,
    AIRecommendationUpdate,
    AIRecommendationResponse,
)

from app.services.ai_recommendation_service import (
    create_recommendation,
    get_recommendations,
    get_recommendation_by_id,
    update_recommendation,
    delete_recommendation,
)

router = APIRouter(
    prefix="/ai-recommendations",
    tags=["AI Recommendations"],
)


@router.post(
    "/",
    response_model=AIRecommendationResponse,
)
def create(
    recommendation: AIRecommendationCreate,
    db: Session = Depends(get_db),
):
    return create_recommendation(
        db,
        recommendation,
    )


@router.get(
    "/",
    response_model=list[AIRecommendationResponse],
)
def get_all(
    db: Session = Depends(get_db),
):
    return get_recommendations(db)


@router.get(
    "/{recommendation_id}",
    response_model=AIRecommendationResponse,
)
def get_one(
    recommendation_id: int,
    db: Session = Depends(get_db),
):
    data = get_recommendation_by_id(
        db,
        recommendation_id,
    )

    if not data:
        raise HTTPException(
            status_code=404,
            detail="Recommendation not found",
        )

    return data


@router.put(
    "/{recommendation_id}",
    response_model=AIRecommendationResponse,
)
def update(
    recommendation_id: int,
    recommendation: AIRecommendationUpdate,
    db: Session = Depends(get_db),
):
    updated = update_recommendation(
        db,
        recommendation_id,
        recommendation,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Recommendation not found",
        )

    return updated


@router.delete("/{recommendation_id}")
def delete(
    recommendation_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_recommendation(
        db,
        recommendation_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Recommendation not found",
        )

    return {
        "message": "Recommendation deleted successfully"
    }