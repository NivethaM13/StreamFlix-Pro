from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    ForeignKey,
    Text,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class ContentModeration(Base):
    __tablename__ = "content_moderation"

    id = Column(Integer, primary_key=True, index=True)

    content_id = Column(
        Integer,
        ForeignKey("contents.id"),
        nullable=False,
    )

    moderation_status = Column(
        String(30),
        default="Pending",
    )

    admin_comment = Column(
        Text,
        nullable=True,
    )

    report_count = Column(
        Integer,
        default=0,
    )

    is_hidden = Column(
        Boolean,
        default=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )