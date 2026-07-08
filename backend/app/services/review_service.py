from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.review import Review
from app.schemas.review_schema import (
    ReviewCreate,
    ReviewUpdate,
)


def create_review(
    review: ReviewCreate,
    db: Session,
):
    new_review = Review(**review.model_dump())

    db.add(new_review)
    db.commit()
    db.refresh(new_review)

    return new_review


def get_reviews(
    content_id: int,
    db: Session,
):
    return (
        db.query(Review)
        .filter(Review.content_id == content_id)
        .all()
    )


def update_review(
    review_id: int,
    review: ReviewUpdate,
    db: Session,
):
    existing = (
        db.query(Review)
        .filter(Review.id == review_id)
        .first()
    )

    if not existing:
        return None

    existing.rating = review.rating
    existing.review = review.review

    db.commit()
    db.refresh(existing)

    return existing


def delete_review(
    review_id: int,
    db: Session,
):
    review = (
        db.query(Review)
        .filter(Review.id == review_id)
        .first()
    )

    if not review:
        return None

    db.delete(review)
    db.commit()

    return review


def get_average_rating(
    content_id: int,
    db: Session,
):
    avg = (
        db.query(func.avg(Review.rating))
        .filter(Review.content_id == content_id)
        .scalar()
    )

    return round(avg, 1) if avg else 0



def get_reviews(db: Session):
    return (
        db.query(Review)
        .all()
    )