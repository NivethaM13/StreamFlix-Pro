from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class WatchSync(Base):
    __tablename__ = "watch_sync"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)

    content_id = Column(Integer, nullable=False)

    device_name = Column(String(100))

    playback_position = Column(Float, default=0)

    progress_percentage = Column(Float, default=0)

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )