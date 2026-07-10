from datetime import datetime
from pydantic import BaseModel


class StreamingAnalyticsBase(BaseModel):
    content_id: int
    user_id: int
    video_quality: str
    buffering_time: float
    playback_time: float
    bandwidth_usage: float


class StreamingAnalyticsCreate(StreamingAnalyticsBase):
    pass


class StreamingAnalyticsUpdate(BaseModel):
    video_quality: str | None = None
    buffering_time: float | None = None
    playback_time: float | None = None
    bandwidth_usage: float | None = None


class StreamingAnalyticsResponse(StreamingAnalyticsBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True