from datetime import datetime
from pydantic import BaseModel


class WatchPartyBase(BaseModel):
    host_user_id: int
    content_id: int


class WatchPartyCreate(WatchPartyBase):
    pass


class WatchPartyUpdate(BaseModel):
    status: str | None = None


class WatchPartyResponse(WatchPartyBase):
    id: int
    party_code: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True