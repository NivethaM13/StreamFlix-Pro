from datetime import datetime
from pydantic import BaseModel


class DeviceBase(BaseModel):
    user_id: int
    device_name: str
    device_type: str
    operating_system: str | None = None
    browser: str | None = None
    ip_address: str | None = None
    trusted: bool = False
    active: bool = True


class DeviceCreate(DeviceBase):
    pass


class DeviceUpdate(BaseModel):
    trusted: bool | None = None
    active: bool | None = None


class DeviceResponse(DeviceBase):
    id: int
    last_login: datetime
    created_at: datetime

    class Config:
        from_attributes = True