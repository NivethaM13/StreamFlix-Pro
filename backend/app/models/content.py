from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    DateTime,
    ForeignKey,
)
from sqlalchemy.orm import relationship
from datetime import datetime

from sqlalchemy import Boolean, Integer

from app.config.database import Base


class Content(Base):
    __tablename__ = "contents"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(255), nullable=False)

    description = Column(Text, nullable=True)

    content_type = Column(
        String(50),
        nullable=False,
    )  # Movie / Series

    category_id = Column(
        Integer,
        ForeignKey("categories.id"),
        nullable=False,
    )

    genre_id = Column(
        Integer,
        ForeignKey("genres.id"),
        nullable=False,
    )

    release_year = Column(Integer)

    duration_minutes = Column(Integer)

    language = Column(String(100))

    age_rating = Column(String(20))

    poster_url = Column(String(500))

    trailer_url = Column(String(500))

    video_url = Column(String(500))

    featured = Column(Boolean, default=False)

    trending = Column(Boolean, default=False)

    is_active = Column(Boolean, default=True)

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
    )

    category = relationship("Category")

    genre = relationship("Genre")

    is_premium = Column(Boolean, default=False)

preview_duration = Column(Integer, default=60)