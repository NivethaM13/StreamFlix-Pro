from typing import Optional
from pydantic import BaseModel


class SeasonCreate(BaseModel):
    content_id: int
    season_number: int
    title: str
    description: Optional[str] = None


class SeasonUpdate(BaseModel):
    content_id: Optional[int] = None
    season_number: Optional[int] = None
    title: Optional[str] = None
    description: Optional[str] = None


class SeasonResponse(BaseModel):
    id: int
    content_id: int
    season_number: int
    title: str
    description: Optional[str]

    class Config:
        from_attributes = True