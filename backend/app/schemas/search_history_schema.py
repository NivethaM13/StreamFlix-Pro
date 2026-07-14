from datetime import datetime
from pydantic import BaseModel


class SearchHistoryBase(BaseModel):
    user_id: int
    keyword: str


class SearchHistoryCreate(SearchHistoryBase):
    pass


class SearchHistoryResponse(SearchHistoryBase):
    id: int
    searched_at: datetime

    class Config:
        from_attributes = True