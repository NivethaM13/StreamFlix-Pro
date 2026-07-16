from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    DateTime,
)
from sqlalchemy.sql import func

from app.config.database import Base


class RevenueAnalytics(Base):
    __tablename__ = "revenue_analytics"

    id = Column(Integer, primary_key=True, index=True)

    month = Column(
        String(30),
        nullable=False,
    )

    total_revenue = Column(
        Float,
        default=0,
    )

    subscription_growth = Column(
        Float,
        default=0,
    )

    active_subscribers = Column(
        Integer,
        default=0,
    )

    churn_rate = Column(
        Float,
        default=0,
    )

    plan_name = Column(
        String(100),
        nullable=False,
    )

    plan_revenue = Column(
        Float,
        default=0,
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )