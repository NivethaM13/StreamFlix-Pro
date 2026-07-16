from datetime import datetime
from pydantic import BaseModel


class AIRecommendationAnalyticsBase(BaseModel):
    content_id: int
    recommendation_accuracy: float = 0
    user_engagement: float = 0
    click_through_rate: float = 0
    recommendation_count: int = 0
    report_name: str


class AIRecommendationAnalyticsCreate(
    AIRecommendationAnalyticsBase
):
    pass


class AIRecommendationAnalyticsUpdate(BaseModel):
    recommendation_accuracy: float | None = None
    user_engagement: float | None = None
    click_through_rate: float | None = None
    recommendation_count: int | None = None
    report_name: str | None = None


class AIRecommendationAnalyticsResponse(
    AIRecommendationAnalyticsBase
):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True