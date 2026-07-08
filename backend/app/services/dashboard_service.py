from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.user import User
from app.models.content import Content
from app.models.subscription_plan import SubscriptionPlan
from app.models.subscription_payment import SubscriptionPayment
from app.models.live_stream_model import LiveStream
from app.models.language_model import Language
from app.models.notification import Notification


def get_dashboard_statistics(db: Session):
    total_users = db.query(User).count()

    total_contents = db.query(Content).count()

    total_subscription_plans = db.query(
        SubscriptionPlan
    ).count()

    total_payments = db.query(
        SubscriptionPayment
    ).count()

    total_revenue = (
        db.query(
            func.coalesce(
                func.sum(SubscriptionPayment.amount),
                0,
            )
        ).scalar()
    )

    total_live_streams = db.query(
        LiveStream
    ).count()

    total_languages = db.query(
        Language
    ).count()

    total_notifications = db.query(
        Notification
    ).count()

    return {
        "total_users": total_users,
        "total_contents": total_contents,
        "total_subscription_plans": total_subscription_plans,
        "total_payments": total_payments,
        "total_revenue": float(total_revenue),
        "total_live_streams": total_live_streams,
        "total_languages": total_languages,
        "total_notifications": total_notifications,
    }