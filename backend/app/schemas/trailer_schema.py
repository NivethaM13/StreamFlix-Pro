from datetime import datetime
from pydantic import BaseModel


class TrailerBase(BaseModel):
    content_id: int
    trailer_title: str
    trailer_url: str
    auto_play: bool = True


class TrailerCreate(TrailerBase):
    pass


class TrailerUpdate(BaseModel):
    trailer_title: str | None = None
    trailer_url: str | None = None
    auto_play: bool | None = None


class TrailerResponse(TrailerBase):
    id: int
    total_views: int
    created_at: datetime

    class Config:
        from_attributes = True