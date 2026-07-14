from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class SocialShare(Base):
    __tablename__ = "social_shares"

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

    platform = Column(
        String(100),
        nullable=False,
    )

    shared_url = Column(
        String(500),
        nullable=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )