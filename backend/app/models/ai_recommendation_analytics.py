from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    ForeignKey,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class AIRecommendationAnalytics(Base):
    __tablename__ = "ai_recommendation_analytics"

    id = Column(Integer, primary_key=True, index=True)

    content_id = Column(
        Integer,
        ForeignKey("contents.id"),
        nullable=False,
    )

    recommendation_accuracy = Column(
        Float,
        default=0,
    )

    user_engagement = Column(
        Float,
        default=0,
    )

    click_through_rate = Column(
        Float,
        default=0,
    )

    recommendation_count = Column(
        Integer,
        default=0,
    )

    report_name = Column(
        String(150),
        nullable=False,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )