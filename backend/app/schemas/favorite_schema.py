from pydantic import BaseModel


class FavoriteCreate(BaseModel):
    user_id: int
    content_id: int


class FavoriteResponse(BaseModel):
    id: int
    user_id: int
    content_id: int

    class Config:
        from_attributes = True