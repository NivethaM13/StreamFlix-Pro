from sqlalchemy import Column, Integer, Float, String, DateTime
from sqlalchemy.sql import func

from app.config.database import Base


class StreamingAnalytics(Base):
    __tablename__ = "streaming_analytics"

    id = Column(Integer, primary_key=True, index=True)

    content_id = Column(Integer, nullable=False)

    user_id = Column(Integer, nullable=False)

    video_quality = Column(String(20), default="1080p")

    buffering_time = Column(Float, default=0)

    playback_time = Column(Float, default=0)

    bandwidth_usage = Column(Float, default=0)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )