from pydantic import BaseModel
from datetime import datetime


class LiveStreamBase(BaseModel):
    title: str
    description: str
    stream_type: str
    thumbnail_url: str
    stream_url: str
    start_time: datetime
    end_time: datetime
    status: str = "Upcoming"


class LiveStreamCreate(LiveStreamBase):
    pass


class LiveStreamUpdate(LiveStreamBase):
    pass


class LiveStreamResponse(LiveStreamBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True