from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config.database import get_db

from app.schemas.review_schema import (
    ReviewCreate,
    ReviewUpdate,
    ReviewResponse,
)

from app.services.review_service import (
    create_review,
    get_reviews,
    update_review,
    delete_review,
    get_average_rating,
)

router = APIRouter(
    prefix="/reviews",
    tags=["Ratings & Reviews"],
)


@router.post("/", response_model=ReviewResponse)
def add_review(
    review: ReviewCreate,
    db: Session = Depends(get_db),
):
    return create_review(review, db)


@router.get("/{content_id}", response_model=list[ReviewResponse])
def get_movie_reviews(
    content_id: int,
    db: Session = Depends(get_db),
):
    return get_reviews(content_id, db)


@router.put("/{review_id}", response_model=ReviewResponse)
def edit_review(
    review_id: int,
    review: ReviewUpdate,
    db: Session = Depends(get_db),
):
    updated = update_review(
        review_id,
        review,
        db,
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Review not found",
        )

    return updated


@router.delete("/{review_id}")
def remove_review(
    review_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_review(
        review_id,
        db,
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Review not found",
        )

    return {
        "message": "Review deleted successfully"
    }


@router.get("/average/{content_id}")
def average_rating(
    content_id: int,
    db: Session = Depends(get_db),
):
    return {
        "average_rating": get_average_rating(
            content_id,
            db,
        )
    }



@router.get("/", response_model=list[ReviewResponse])
def get_all_reviews(
    db: Session = Depends(get_db),
):
    return get_reviews(db)