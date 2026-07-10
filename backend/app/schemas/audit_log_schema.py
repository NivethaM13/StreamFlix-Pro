from datetime import datetime
from pydantic import BaseModel


class AuditLogBase(BaseModel):
    user_id: int
    action: str
    module: str
    ip_address: str
    status: str = "Success"


class AuditLogCreate(AuditLogBase):
    pass


class AuditLogResponse(AuditLogBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True