from pydantic import BaseModel


class CollectionItemBase(BaseModel):
    collection_id: int
    content_id: int


class CollectionItemCreate(CollectionItemBase):
    pass


class CollectionItemResponse(CollectionItemBase):
    id: int

    class Config:
        from_attributes = True