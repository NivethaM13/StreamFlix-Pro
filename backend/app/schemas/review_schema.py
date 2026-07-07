from pydantic import BaseModel


class ReviewCreate(BaseModel):
    user_id: int
    content_id: int
    rating: int
    review: str | None = None


class ReviewUpdate(BaseModel):
    rating: int
    review: str | None = None


class ReviewResponse(BaseModel):
    id: int
    user_id: int
    content_id: int
    rating: int
    review: str | None = None

    class Config:
        from_attributes = True