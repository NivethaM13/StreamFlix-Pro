from pydantic import BaseModel
from typing import Optional


class SubscriptionPlanCreate(BaseModel):
    plan_name: str
    description: Optional[str] = None
    price: float
    duration_days: int
    max_profiles: int
    screens: int
    video_quality: str
    ads_enabled: bool = False


class SubscriptionPlanUpdate(BaseModel):
    plan_name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    duration_days: Optional[int] = None
    max_profiles: Optional[int] = None
    screens: Optional[int] = None
    video_quality: Optional[str] = None
    ads_enabled: Optional[bool] = None


class SubscriptionPlanResponse(BaseModel):
    id: int
    plan_name: str
    description: Optional[str]
    price: float
    duration_days: int
    max_profiles: int
    screens: int
    video_quality: str
    ads_enabled: bool

    class Config:
        from_attributes = True