from datetime import datetime

from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    Integer,
    String,
)

from app.config.database import Base


class SubscriptionPlan(Base):
    __tablename__ = "subscription_plans"

    id = Column(Integer, primary_key=True, index=True)

    plan_name = Column(String(100), unique=True, nullable=False)

    description = Column(String(500), nullable=True)

    price = Column(Float, nullable=False)

    duration_days = Column(Integer, nullable=False)

    max_profiles = Column(Integer, default=1)

    screens = Column(Integer, default=1)

    video_quality = Column(String(50), default="HD")

    ads_enabled = Column(Boolean, default=False)

    created_at = Column(DateTime, default=datetime.utcnow)