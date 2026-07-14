from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    ForeignKey,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class LiveStreamingAnalytics(Base):
    __tablename__ = "live_streaming_analytics"

    id = Column(Integer, primary_key=True, index=True)

    live_stream_id = Column(
        Integer,
        ForeignKey("live_streams.id"),
        nullable=False,
    )

    live_viewers = Column(
        Integer,
        default=0,
    )

    peak_viewers = Column(
        Integer,
        default=0,
    )

    stream_health = Column(
        String(50),
        default="Excellent",
    )

    buffer_percentage = Column(
        Float,
        default=0,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )