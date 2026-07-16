from datetime import datetime
from pydantic import BaseModel


class RevenueAnalyticsBase(BaseModel):
    month: str
    total_revenue: float = 0
    subscription_growth: float = 0
    active_subscribers: int = 0
    churn_rate: float = 0
    plan_name: str
    plan_revenue: float = 0


class RevenueAnalyticsCreate(RevenueAnalyticsBase):
    pass


class RevenueAnalyticsUpdate(BaseModel):
    total_revenue: float | None = None
    subscription_growth: float | None = None
    active_subscribers: int | None = None
    churn_rate: float | None = None
    plan_revenue: float | None = None


class RevenueAnalyticsResponse(RevenueAnalyticsBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True