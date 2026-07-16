from datetime import datetime
from pydantic import BaseModel


class ContentModerationBase(BaseModel):
    content_id: int
    moderation_status: str = "Pending"
    admin_comment: str | None = None
    report_count: int = 0
    is_hidden: bool = False


class ContentModerationCreate(ContentModerationBase):
    pass


class ContentModerationUpdate(BaseModel):
    moderation_status: str | None = None
    admin_comment: str | None = None
    report_count: int | None = None
    is_hidden: bool | None = None


class ContentModerationResponse(ContentModerationBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True