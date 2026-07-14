from datetime import datetime
from pydantic import BaseModel


class AudioSubtitleBase(BaseModel):
    content_id: int
    language: str
    audio_url: str | None = None
    subtitle_url: str | None = None
    is_default: bool = False


class AudioSubtitleCreate(AudioSubtitleBase):
    pass


class AudioSubtitleUpdate(BaseModel):
    language: str | None = None
    audio_url: str | None = None
    subtitle_url: str | None = None
    is_default: bool | None = None


class AudioSubtitleResponse(AudioSubtitleBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True