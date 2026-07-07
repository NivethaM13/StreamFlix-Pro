from sqlalchemy import Boolean, Column, DateTime, Enum, Integer, String
from datetime import datetime
import enum
from sqlalchemy.orm import relationship
from app.config.database import Base


class UserRole(str, enum.Enum):
    USER = "USER"
    CONTENT_MANAGER = "CONTENT_MANAGER"
    ADMIN = "ADMIN"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False, index=True)
    password = Column(String(255), nullable=False)
    phone = Column(String(20), nullable=True)

    role = Column(
        Enum(UserRole),
        default=UserRole.USER,
        nullable=False
    )

    is_verified = Column(Boolean, default=False)

    otp = Column(String(10), nullable=True)
    otp_expiry = Column(DateTime, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)

    profiles = relationship(
        "Profile",
        back_populates="user",
        cascade="all, delete-orphan"
    )