from datetime import datetime
from pydantic import BaseModel


class ContentSchedulerBase(BaseModel):
    content_id: int
    publish_date: datetime
    expiry_date: datetime | None = None


class ContentSchedulerCreate(ContentSchedulerBase):
    pass


class ContentSchedulerUpdate(BaseModel):
    publish_date: datetime | None = None
    expiry_date: datetime | None = None
    is_published: bool | None = None
    is_expired: bool | None = None


class ContentSchedulerResponse(ContentSchedulerBase):
    id: int
    is_published: bool
    is_expired: bool
    created_at: datetime

    class Config:
        from_attributes = True