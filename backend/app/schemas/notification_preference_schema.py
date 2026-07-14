from datetime import datetime
from pydantic import BaseModel


class NotificationPreferenceBase(BaseModel):
    user_id: int
    episode_alerts: bool = True
    season_alerts: bool = True
    renewal_reminders: bool = True
    recommendation_notifications: bool = True
    promotional_notifications: bool = True


class NotificationPreferenceCreate(NotificationPreferenceBase):
    pass


class NotificationPreferenceUpdate(BaseModel):
    episode_alerts: bool | None = None
    season_alerts: bool | None = None
    renewal_reminders: bool | None = None
    recommendation_notifications: bool | None = None
    promotional_notifications: bool | None = None


class NotificationPreferenceResponse(NotificationPreferenceBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True