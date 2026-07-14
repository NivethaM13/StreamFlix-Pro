from sqlalchemy import (
    Column,
    Integer,
    Boolean,
    DateTime,
    ForeignKey,
)
from sqlalchemy.sql import func

from app.config.database import Base


class ContentScheduler(Base):
    __tablename__ = "content_scheduler"

    id = Column(Integer, primary_key=True, index=True)

    content_id = Column(
        Integer,
        ForeignKey("contents.id"),
        nullable=False,
    )

    publish_date = Column(
        DateTime,
        nullable=False,
    )

    expiry_date = Column(
        DateTime,
        nullable=True,
    )

    is_published = Column(
        Boolean,
        default=False,
    )

    is_expired = Column(
        Boolean,
        default=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )