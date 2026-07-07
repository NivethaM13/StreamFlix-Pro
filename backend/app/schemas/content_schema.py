from typing import Optional
from pydantic import BaseModel


class ContentCreate(BaseModel):
    title: str
    description: Optional[str] = None
    content_type: str
    category_id: int
    genre_id: int
    release_year: int
    duration_minutes: int
    language: str
    age_rating: str
    poster_url: Optional[str] = None
    trailer_url: Optional[str] = None
    video_url: Optional[str] = None
    featured: bool = False
    trending: bool = False
    is_active: bool = True


class ContentUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    content_type: Optional[str] = None
    category_id: Optional[int] = None
    genre_id: Optional[int] = None
    release_year: Optional[int] = None
    duration_minutes: Optional[int] = None
    language: Optional[str] = None
    age_rating: Optional[str] = None
    poster_url: Optional[str] = None
    trailer_url: Optional[str] = None
    video_url: Optional[str] = None
    featured: Optional[bool] = None
    trending: Optional[bool] = None
    is_active: Optional[bool] = None


class ContentResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    content_type: str
    category_id: int
    genre_id: int
    release_year: int
    duration_minutes: int
    language: str
    age_rating: str
    poster_url: Optional[str]
    trailer_url: Optional[str]
    video_url: Optional[str]
    featured: bool
    trending: bool
    is_active: bool

    class Config:
        from_attributes = True