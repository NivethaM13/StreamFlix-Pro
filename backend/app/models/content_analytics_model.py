from sqlalchemy import (
    Column,
    Integer,
    ForeignKey,
    Float,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class ContentAnalytics(Base):
    __tablename__ = "content_analytics"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    content_id = Column(
        Integer,
        ForeignKey("contents.id"),
        nullable=False,
    )

    total_views = Column(
        Integer,
        default=0,
    )

    total_watch_time = Column(
        Float,
        default=0,
    )

    average_rating = Column(
        Float,
        default=0,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )