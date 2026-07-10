from datetime import datetime
from pydantic import BaseModel


class AIRecommendationBase(BaseModel):
    user_id: int
    content_id: int
    recommendation_score: float


class AIRecommendationCreate(AIRecommendationBase):
    pass


class AIRecommendationUpdate(BaseModel):
    recommendation_score: float | None = None


class AIRecommendationResponse(AIRecommendationBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True