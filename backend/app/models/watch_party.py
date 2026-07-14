from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class WatchParty(Base):
    __tablename__ = "watch_parties"

    id = Column(Integer, primary_key=True, index=True)

    host_user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
    )

    content_id = Column(
        Integer,
        ForeignKey("contents.id"),
        nullable=False,
    )

    party_code = Column(
        String(100),
        unique=True,
        nullable=False,
    )

    status = Column(
        String(50),
        default="ACTIVE",
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )