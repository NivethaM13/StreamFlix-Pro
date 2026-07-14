from datetime import datetime
from pydantic import BaseModel


class LiveStreamingAnalyticsBase(BaseModel):
    live_stream_id: int
    live_viewers: int = 0
    peak_viewers: int = 0
    stream_health: str = "Excellent"
    buffer_percentage: float = 0


class LiveStreamingAnalyticsCreate(
    LiveStreamingAnalyticsBase
):
    pass


class LiveStreamingAnalyticsUpdate(BaseModel):
    live_viewers: int | None = None
    peak_viewers: int | None = None
    stream_health: str | None = None
    buffer_percentage: float | None = None


class LiveStreamingAnalyticsResponse(
    LiveStreamingAnalyticsBase
):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True