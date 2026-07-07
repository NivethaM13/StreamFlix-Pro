from sqlalchemy import (
    Column,
    Integer,
    ForeignKey,
    Float,
    DateTime,
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.config.database import Base


class WatchHistory(Base):
    __tablename__ = "watch_history"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
    )

    content_id = Column(
        Integer,
        ForeignKey("contents.id"),
        nullable=False,
    )

    watched_seconds = Column(
        Float,
        default=0,
    )

    completed = Column(
        Integer,
        default=0,
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )

    user = relationship("User")
    content = relationship("Content")