from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    ForeignKey,
)

from sqlalchemy.orm import relationship

from app.config.database import Base


class Episode(Base):
    __tablename__ = "episodes"

    id = Column(Integer, primary_key=True, index=True)

    season_id = Column(
        Integer,
        ForeignKey("seasons.id"),
        nullable=False,
    )

    episode_number = Column(
        Integer,
        nullable=False,
    )

    title = Column(
        String(255),
        nullable=False,
    )

    description = Column(
        Text,
        nullable=True,
    )

    duration_minutes = Column(Integer)

    thumbnail_url = Column(String(500))

    video_url = Column(String(500))

    season = relationship("Season")