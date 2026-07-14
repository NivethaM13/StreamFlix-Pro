from sqlalchemy.orm import Session

from app.models.content import Content
from app.models.subscription_payment import SubscriptionPayment


def get_premium_contents(db: Session):
    return (
        db.query(Content)
        .filter(Content.is_premium == True)
        .all()
    )


def validate_membership(db: Session, user_id: int):
    subscription = (
        db.query(SubscriptionPayment)
        .filter(
            SubscriptionPayment.user_id == user_id,
            SubscriptionPayment.payment_status == "SUCCESS",
            SubscriptionPayment.cancelled == False,
        )
        .order_by(SubscriptionPayment.end_date.desc())
        .first()
    )

    return subscription is not None


def get_content_access(db: Session, user_id: int, content_id: int):
    content = (
        db.query(Content)
        .filter(Content.id == content_id)
        .first()
    )

    if not content:
        return {
            "message": "Content not found"
        }

    if not content.is_premium:
        return {
            "access": True,
            "preview": False,
            "content": content,
        }

    has_subscription = validate_membership(db, user_id)

    if has_subscription:
        return {
            "access": True,
            "preview": False,
            "content": content,
        }

    return {
        "access": False,
        "preview": True,
        "preview_duration": content.preview_duration,
        "message": "Premium subscription required",
    }