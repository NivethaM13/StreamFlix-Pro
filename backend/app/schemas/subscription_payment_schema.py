from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class SubscriptionPaymentCreate(BaseModel):
    plan_id: int
    amount: float
    payment_method: str
    auto_renew: bool = True


class SubscriptionPaymentUpdate(BaseModel):
    payment_status: Optional[str] = None
    transaction_id: Optional[str] = None
    auto_renew: Optional[bool] = None


class SubscriptionPaymentResponse(BaseModel):
    id: int
    user_id: int
    plan_id: int
    amount: float
    payment_method: str
    payment_status: str
    transaction_id: Optional[str]
    start_date: datetime
    end_date: datetime
    auto_renew: bool

    class Config:
        from_attributes = True