from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    Boolean,
    DateTime,
    ForeignKey,
)
from sqlalchemy.orm import relationship
from datetime import datetime

from app.config.database import Base


class SubscriptionPayment(Base):
    __tablename__ = "subscription_payments"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
    )

    plan_id = Column(
        Integer,
        ForeignKey("subscription_plans.id"),
        nullable=False,
    )

    amount = Column(Float, nullable=False)

    payment_method = Column(
        String(100),
        nullable=False,
    )

    payment_status = Column(
        String(50),
        default="Pending",
    )

    transaction_id = Column(
        String(255),
        unique=True,
        nullable=True,
    )

    start_date = Column(
        DateTime,
        nullable=False,
    )

    end_date = Column(
        DateTime,
        nullable=False,
    )

    auto_renew = Column(
        Boolean,
        default=True,
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
    )

    user = relationship(
        "User",
        backref="subscription_payments",
    )

    plan = relationship(
        "SubscriptionPlan",
        backref="subscription_payments",
    )

    auto_renew = Column(Boolean, default=True)

    cancelled = Column(Boolean, default=False)

    subscription_start = Column(DateTime)

    subscription_end = Column(DateTime)