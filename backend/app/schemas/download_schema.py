from pydantic import BaseModel


class ContentInfo(BaseModel):
    id: int
    title: str
    poster_url: str
    language: str
    release_year: int

    class Config:
        from_attributes = True


class DownloadCreate(BaseModel):
    user_id: int
    content_id: int


class DownloadResponse(BaseModel):
    id: int
    user_id: int
    content_id: int
    status: str

    content: ContentInfo

    class Config:
        from_attributes = True