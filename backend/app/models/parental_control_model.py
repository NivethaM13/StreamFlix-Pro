from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    ForeignKey,
    DateTime,
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.config.database import Base


class ParentalControl(Base):
    __tablename__ = "parental_controls"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    profile_id = Column(
        Integer,
        ForeignKey("profiles.id"),
        nullable=False,
        unique=True,
    )

    pin = Column(
        String(10),
        nullable=False,
    )

    max_age_rating = Column(
        String(10),
        default="U",
    )

    screen_time_limit = Column(
        Integer,
        default=120,
    )

    allow_live_tv = Column(
        Boolean,
        default=True,
    )

    allow_downloads = Column(
        Boolean,
        default=True,
    )

    profile_locked = Column(
        Boolean,
        default=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    profile = relationship("Profile")