from sqlalchemy import (
    Column,
    Integer,
    Boolean,
    ForeignKey,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class NotificationPreference(Base):
    __tablename__ = "notification_preferences"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
        unique=True,
    )

    episode_alerts = Column(
        Boolean,
        default=True,
    )

    season_alerts = Column(
        Boolean,
        default=True,
    )

    renewal_reminders = Column(
        Boolean,
        default=True,
    )

    recommendation_notifications = Column(
        Boolean,
        default=True,
    )

    promotional_notifications = Column(
        Boolean,
        default=True,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )