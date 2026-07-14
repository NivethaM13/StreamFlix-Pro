from datetime import datetime
from pydantic import BaseModel


class AchievementBase(BaseModel):
    user_id: int
    badge_name: str
    badge_icon: str
    description: str
    earned: bool = False


class AchievementCreate(AchievementBase):
    pass


class AchievementUpdate(BaseModel):
    earned: bool | None = None
    earned_at: datetime | None = None


class AchievementResponse(AchievementBase):
    id: int
    earned_at: datetime | None
    created_at: datetime

    class Config:
        from_attributes = True