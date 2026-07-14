from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey,
    Boolean,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class AudioSubtitle(Base):
    __tablename__ = "audio_subtitles"

    id = Column(Integer, primary_key=True, index=True)

    content_id = Column(
        Integer,
        ForeignKey("contents.id"),
        nullable=False,
    )

    language = Column(
        String(100),
        nullable=False,
    )

    audio_url = Column(
        String(500),
        nullable=True,
    )

    subtitle_url = Column(
        String(500),
        nullable=True,
    )

    is_default = Column(
        Boolean,
        default=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )