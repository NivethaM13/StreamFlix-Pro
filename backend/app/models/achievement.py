from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    ForeignKey,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
    )

    badge_name = Column(
        String(100),
        nullable=False,
    )

    badge_icon = Column(
        String(50),
        nullable=False,
    )

    description = Column(
        String(255),
        nullable=False,
    )

    earned = Column(
        Boolean,
        default=False,
    )

    earned_at = Column(
        DateTime(timezone=True),
        nullable=True,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )