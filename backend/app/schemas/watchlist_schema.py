from pydantic import BaseModel


class WatchlistCreate(BaseModel):
    user_id: int
    content_id: int


class WatchlistResponse(BaseModel):
    id: int
    user_id: int
    content_id: int

    class Config:
        from_attributes = True