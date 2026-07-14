from datetime import datetime
from pydantic import BaseModel


class SocialShareBase(BaseModel):
    user_id: int
    content_id: int
    platform: str
    shared_url: str


class SocialShareCreate(SocialShareBase):
    pass


class SocialShareUpdate(BaseModel):
    platform: str | None = None
    shared_url: str | None = None


class SocialShareResponse(SocialShareBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True