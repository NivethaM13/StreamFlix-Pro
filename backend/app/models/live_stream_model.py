from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class LiveStream(Base):
    __tablename__ = "live_streams"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(
        String(255),
        nullable=False,
    )

    description = Column(
        String(1000),
    )

    stream_type = Column(
        String(50),
        nullable=False,
    )

    thumbnail_url = Column(
        String(500),
    )

    stream_url = Column(
        String(500),
        nullable=False,
    )

    start_time = Column(
        DateTime,
        nullable=False,
    )

    end_time = Column(
        DateTime,
        nullable=False,
    )

    status = Column(
        String(30),
        default="Upcoming",
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )