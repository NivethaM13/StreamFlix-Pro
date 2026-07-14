from datetime import datetime
from pydantic import BaseModel


class WatchSyncBase(BaseModel):
    user_id: int
    content_id: int
    device_name: str
    playback_position: float
    progress_percentage: float


class WatchSyncCreate(WatchSyncBase):
    pass


class WatchSyncUpdate(BaseModel):
    device_name: str | None = None
    playback_position: float | None = None
    progress_percentage: float | None = None


class WatchSyncResponse(WatchSyncBase):
    id: int
    updated_at: datetime

    class Config:
        from_attributes = True