from pydantic import BaseModel


class ContentInfo(BaseModel):
    id: int
    title: str
    poster_url: str
    language: str
    release_year: int
    duration_minutes: int

    class Config:
        from_attributes = True


class WatchHistoryCreate(BaseModel):
    user_id: int
    content_id: int
    watched_seconds: float
    completed: int = 0


class WatchHistoryUpdate(BaseModel):
    watched_seconds: float
    completed: int = 0


class WatchHistoryResponse(BaseModel):
    id: int
    user_id: int
    content_id: int
    watched_seconds: float
    completed: int

    content: ContentInfo

    class Config:
        from_attributes = True