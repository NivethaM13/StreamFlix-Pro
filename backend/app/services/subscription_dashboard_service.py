from sqlalchemy.orm import Session

from app.models.subscription_payment import SubscriptionPayment
from app.models.subscription_plan import SubscriptionPlan


def get_active_subscription(db: Session, user_id: int):
    return (
        db.query(SubscriptionPayment)
        .filter(
            SubscriptionPayment.user_id == user_id,
            SubscriptionPayment.cancelled == False,
        )
        .order_by(SubscriptionPayment.end_date.desc())
        .first()
    )


def get_subscription_history(db: Session, user_id: int):
    return (
        db.query(SubscriptionPayment)
        .filter(
            SubscriptionPayment.user_id == user_id
        )
        .order_by(SubscriptionPayment.created_at.desc())
        .all()
    )