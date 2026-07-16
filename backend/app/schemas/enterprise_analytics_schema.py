from datetime import datetime
from pydantic import BaseModel


class EnterpriseAnalyticsBase(BaseModel):
    daily_active_users: int = 0
    monthly_active_users: int = 0
    watch_time_hours: float = 0
    total_revenue: float = 0
    device_usage: int = 0
    region_users: int = 0
    top_movies: int = 0
    top_categories: int = 0
    streaming_performance: float = 0
    business_growth: float = 0


class EnterpriseAnalyticsCreate(EnterpriseAnalyticsBase):
    pass


class EnterpriseAnalyticsUpdate(BaseModel):
    daily_active_users: int | None = None
    monthly_active_users: int | None = None
    watch_time_hours: float | None = None
    total_revenue: float | None = None
    device_usage: int | None = None
    region_users: int | None = None
    top_movies: int | None = None
    top_categories: int | None = None
    streaming_performance: float | None = None
    business_growth: float | None = None


class EnterpriseAnalyticsResponse(EnterpriseAnalyticsBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True