from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    ForeignKey,
)
from sqlalchemy.orm import relationship

from app.config.database import Base


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
    )

    profile_name = Column(String(100), nullable=False)

    avatar = Column(String(255), nullable=True)

    # Module 3 Fields
    kids_profile = Column(Boolean, default=False)

    profile_pin = Column(String(10), nullable=True)

    # Module 2 Fields
    date_of_birth = Column(String(20), nullable=True)

    gender = Column(String(20), nullable=True)

    language = Column(String(50), default="English")

    country = Column(String(100), nullable=True)

    bio = Column(Text, nullable=True)

    user = relationship(
        "User",
        back_populates="profiles",
    )