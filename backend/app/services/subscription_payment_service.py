from datetime import datetime, timedelta
import uuid

from sqlalchemy.orm import Session

from app.models.subscription_payment import SubscriptionPayment
from app.models.subscription_plan import SubscriptionPlan
from app.schemas.subscription_payment_schema import (
    SubscriptionPaymentCreate,
)


def create_subscription_payment(
    user_id: int,
    payment: SubscriptionPaymentCreate,
    db: Session,
):
    plan = (
        db.query(SubscriptionPlan)
        .filter(SubscriptionPlan.id == payment.plan_id)
        .first()
    )

    if not plan:
        return None

    start_date = datetime.utcnow()
    end_date = start_date + timedelta(days=plan.duration_days)

    new_payment = SubscriptionPayment(
        user_id=user_id,
        plan_id=payment.plan_id,
        amount=payment.amount,
        payment_method=payment.payment_method,
        payment_status="Success",
        transaction_id=str(uuid.uuid4()),
        start_date=start_date,
        end_date=end_date,
        auto_renew=payment.auto_renew,
    )

    db.add(new_payment)
    db.commit()
    db.refresh(new_payment)

    return new_payment


def get_all_payments(db: Session):
    return db.query(SubscriptionPayment).all()


def get_payment_by_id(payment_id: int, db: Session):
    return (
        db.query(SubscriptionPayment)
        .filter(SubscriptionPayment.id == payment_id)
        .first()
    )


def get_user_payments(user_id: int, db: Session):
    return (
        db.query(SubscriptionPayment)
        .filter(SubscriptionPayment.user_id == user_id)
        .all()
    )