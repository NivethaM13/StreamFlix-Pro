from datetime import datetime
from pydantic import BaseModel


class AdvertisementBase(BaseModel):
    ad_title: str
    ad_type: str
    media_url: str
    redirect_url: str | None = None
    skip_enabled: bool = True
    display_order: int = 1
    start_date: datetime | None = None
    end_date: datetime | None = None
    is_active: bool = True


class AdvertisementCreate(AdvertisementBase):
    pass


class AdvertisementUpdate(BaseModel):
    ad_title: str | None = None
    ad_type: str | None = None
    media_url: str | None = None
    redirect_url: str | None = None
    skip_enabled: bool | None = None
    display_order: int | None = None
    start_date: datetime | None = None
    end_date: datetime | None = None
    is_active: bool | None = None


class AdvertisementResponse(AdvertisementBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True