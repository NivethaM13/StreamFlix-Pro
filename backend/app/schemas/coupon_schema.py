from datetime import date
from pydantic import BaseModel


class CouponBase(BaseModel):
    code: str
    description: str
    discount_percentage: float
    expiry_date: date
    usage_limit: int
    is_active: bool = True


class CouponCreate(CouponBase):
    pass


class CouponUpdate(BaseModel):
    code: str | None = None
    description: str | None = None
    discount_percentage: float | None = None
    expiry_date: date | None = None
    usage_limit: int | None = None
    used_count: int | None = None
    is_active: bool | None = None


class CouponResponse(CouponBase):
    id: int
    used_count: int

    class Config:
        from_attributes = True