from sqlalchemy.orm import Session

from app.models.ai_recommendation import AIRecommendation
from app.schemas.ai_recommendation_schema import (
    AIRecommendationCreate,
    AIRecommendationUpdate,
)


def create_recommendation(
    db: Session,
    recommendation: AIRecommendationCreate,
):
    db_data = AIRecommendation(
        **recommendation.model_dump()
    )

    db.add(db_data)
    db.commit()
    db.refresh(db_data)

    return db_data


def get_recommendations(db: Session):
    return (
        db.query(AIRecommendation)
        .order_by(
            AIRecommendation.recommendation_score.desc()
        )
        .all()
    )


def get_recommendation_by_id(
    db: Session,
    recommendation_id: int,
):
    return (
        db.query(AIRecommendation)
        .filter(
            AIRecommendation.id == recommendation_id
        )
        .first()
    )


def update_recommendation(
    db: Session,
    recommendation_id: int,
    recommendation: AIRecommendationUpdate,
):
    db_data = get_recommendation_by_id(
        db,
        recommendation_id,
    )

    if not db_data:
        return None

    update_data = recommendation.model_dump(
        exclude_unset=True
    )

    for key, value in update_data.items():
        setattr(db_data, key, value)

    db.commit()
    db.refresh(db_data)

    return db_data


def delete_recommendation(
    db: Session,
    recommendation_id: int,
):
    db_data = get_recommendation_by_id(
        db,
        recommendation_id,
    )

    if not db_data:
        return None

    db.delete(db_data)
    db.commit()

    return db_data