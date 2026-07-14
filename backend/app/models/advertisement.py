from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class Advertisement(Base):
    __tablename__ = "advertisements"

    id = Column(Integer, primary_key=True, index=True)

    ad_title = Column(
        String(255),
        nullable=False,
    )

    ad_type = Column(
        String(50),
        nullable=False,
    )  # PRE_ROLL, MID_ROLL, BANNER

    media_url = Column(
        String(500),
        nullable=False,
    )

    redirect_url = Column(
        String(500),
        nullable=True,
    )

    skip_enabled = Column(
        Boolean,
        default=True,
    )

    display_order = Column(
        Integer,
        default=1,
    )

    start_date = Column(
        DateTime,
        nullable=True,
    )

    end_date = Column(
        DateTime,
        nullable=True,
    )

    is_active = Column(
        Boolean,
        default=True,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )