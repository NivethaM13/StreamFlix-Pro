from pydantic import BaseModel
from datetime import datetime


class ContentAnalyticsBase(BaseModel):
    content_id: int
    total_views: int = 0
    total_watch_time: float = 0
    average_rating: float = 0


class ContentAnalyticsCreate(ContentAnalyticsBase):
    pass


class ContentAnalyticsUpdate(ContentAnalyticsBase):
    pass


class ContentAnalyticsResponse(ContentAnalyticsBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True