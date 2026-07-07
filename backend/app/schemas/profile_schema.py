from pydantic import BaseModel
from typing import Optional


class ProfileCreate(BaseModel):
    profile_name: str
    avatar: Optional[str] = None
    kids_profile: Optional[bool] = False
    profile_pin: Optional[str] = None
    date_of_birth: Optional[str] = None
    gender: Optional[str] = None
    language: Optional[str] = "English"
    country: Optional[str] = None
    bio: Optional[str] = None


class ProfileUpdate(BaseModel):
    profile_name: Optional[str] = None
    avatar: Optional[str] = None
    kids_profile: Optional[bool] = None
    profile_pin: Optional[str] = None
    date_of_birth: Optional[str] = None
    gender: Optional[str] = None
    language: Optional[str] = None
    country: Optional[str] = None
    bio: Optional[str] = None


class ProfileResponse(BaseModel):
    id: int
    user_id: int
    profile_name: str
    avatar: Optional[str]
    kids_profile: bool
    profile_pin: Optional[str]
    date_of_birth: Optional[str]
    gender: Optional[str]
    language: Optional[str]
    country: Optional[str]
    bio: Optional[str]

    class Config:
        from_attributes = True