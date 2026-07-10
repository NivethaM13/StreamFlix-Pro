from sqlalchemy import Column, Integer, Float, DateTime
from sqlalchemy.sql import func

from app.config.database import Base


class AIRecommendation(Base):
    __tablename__ = "ai_recommendations"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)

    content_id = Column(Integer, nullable=False)

    recommendation_score = Column(Float, default=0)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )