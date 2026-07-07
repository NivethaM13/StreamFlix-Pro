from typing import Optional
from pydantic import BaseModel


class CategoryCreate(BaseModel):
    category_name: str
    description: Optional[str] = None
    image: Optional[str] = None
    is_active: bool = True


class CategoryUpdate(BaseModel):
    category_name: Optional[str] = None
    description: Optional[str] = None
    image: Optional[str] = None
    is_active: Optional[bool] = None


class CategoryResponse(BaseModel):
    id: int
    category_name: str
    description: Optional[str]
    image: Optional[str]
    is_active: bool

    class Config:
        from_attributes = True