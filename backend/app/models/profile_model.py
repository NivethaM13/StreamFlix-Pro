from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship

from app.config.database import Base


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    profile_name = Column(String(100), nullable=False)

    avatar = Column(String(255), default="")

    kids_profile = Column(Boolean, default=False)

    profile_pin = Column(String(10), nullable=True)

    language = Column(String(50), default="English")

    user = relationship("User", back_populates="profiles")