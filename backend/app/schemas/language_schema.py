from pydantic import BaseModel


class LanguageBase(BaseModel):
    language_name: str
    language_code: str
    is_active: bool = True


class LanguageCreate(LanguageBase):
    pass


class LanguageUpdate(LanguageBase):
    pass


class LanguageResponse(LanguageBase):
    id: int

    class Config:
        from_attributes = True