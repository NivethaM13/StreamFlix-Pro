from sqlalchemy import (
    Column,
    Integer,
    Float,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class EnterpriseAnalytics(Base):
    __tablename__ = "enterprise_analytics"

    id = Column(Integer, primary_key=True, index=True)

    daily_active_users = Column(Integer, default=0)

    monthly_active_users = Column(Integer, default=0)

    watch_time_hours = Column(Float, default=0)

    total_revenue = Column(Float, default=0)

    device_usage = Column(Integer, default=0)

    region_users = Column(Integer, default=0)

    top_movies = Column(Integer, default=0)

    top_categories = Column(Integer, default=0)

    streaming_performance = Column(Float, default=0)

    business_growth = Column(Float, default=0)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )