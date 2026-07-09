from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.subscription_payment import SubscriptionPayment
from app.models.watch_history import WatchHistory


def get_reports(db: Session):
    total_subscriptions = db.query(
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

    total_watch_records = db.query(
        WatchHistory
    ).count()

    total_watch_time = (
        db.query(
            func.coalesce(
                func.sum(WatchHistory.watched_seconds),
                0,
            )
        ).scalar()
    )

    return {
        "total_subscriptions": total_subscriptions,
        "total_revenue": float(total_revenue),
        "total_watch_records": total_watch_records,
        "total_watch_time": float(total_watch_time),
    }