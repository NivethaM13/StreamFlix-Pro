from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.content_schema import ContentResponse

from app.services.recommendation_service import (
    get_trending_movies,
    get_popular_movies,
    get_recommended_movies,
)

router = APIRouter(
    prefix="/recommendations",
    tags=["AI Recommendation"],
)


@router.get("/trending", response_model=list[ContentResponse])
def trending_movies(
    db: Session = Depends(get_db),
):
    return get_trending_movies(db)


@router.get("/popular", response_model=list[ContentResponse])
def popular_movies(
    db: Session = Depends(get_db),
):
    return get_popular_movies(db)


@router.get("/recommended/{user_id}", response_model=list[ContentResponse])
def recommended_movies(
    user_id: int,
    db: Session = Depends(get_db),
):
    return get_recommended_movies(user_id, db)