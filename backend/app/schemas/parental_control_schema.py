from pydantic import BaseModel
from datetime import datetime


class ParentalControlBase(BaseModel):
    profile_id: int
    pin: str
    max_age_rating: str = "U"
    screen_time_limit: int = 120
    allow_live_tv: bool = True
    allow_downloads: bool = True
    profile_locked: bool = False


class ParentalControlCreate(ParentalControlBase):
    pass


class ParentalControlUpdate(ParentalControlBase):
    pass


class ParentalControlResponse(ParentalControlBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True