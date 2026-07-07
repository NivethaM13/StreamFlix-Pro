from typing import Optional
from pydantic import BaseModel


class EpisodeCreate(BaseModel):
    season_id: int
    episode_number: int
    title: str
    description: Optional[str] = None
    duration_minutes: int
    thumbnail_url: Optional[str] = None
    video_url: Optional[str] = None


class EpisodeUpdate(BaseModel):
    season_id: Optional[int] = None
    episode_number: Optional[int] = None
    title: Optional[str] = None
    description: Optional[str] = None
    duration_minutes: Optional[int] = None
    thumbnail_url: Optional[str] = None
    video_url: Optional[str] = None


class EpisodeResponse(BaseModel):
    id: int
    season_id: int
    episode_number: int
    title: str
    description: Optional[str]
    duration_minutes: int
    thumbnail_url: Optional[str]
    video_url: Optional[str]

    class Config:
        from_attributes = True