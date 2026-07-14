from datetime import datetime
from pydantic import BaseModel


class CollectionBase(BaseModel):
    user_id: int
    name: str
    description: str | None = None
    is_private: bool = True


class CollectionCreate(CollectionBase):
    pass


class CollectionUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    is_private: bool | None = None


class CollectionResponse(CollectionBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True